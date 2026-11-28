(function () {
  "use strict";

  var WA = "256702383220";
  var CATS = window.CHASE.CATS, NEEDS = window.CHASE.NEEDS, P = window.CHASE.P;
  var BYID = {};
  P.forEach(function (x) { BYID[x.id] = x; });

  var state = { cat: "all", need: "", q: "", sort: "featured" };
  var cart = [];
  try { cart = JSON.parse(localStorage.getItem("chase-cart") || "[]").filter(function (l) { return BYID[l.id]; }); } catch (e) { cart = []; }

  var $ = function (s) { return document.querySelector(s); };
  function fmt(n) { return "UGX " + Number(n).toLocaleString("en-US"); }
  function img(x) { return "images/p/" + x.i + ".webp"; }
  function esc(s) { return String(s).replace(/[&<>"']/g, function (c) { return { "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" }[c]; }); }
  function waLink(text) { return "https://wa.me/" + WA + (text ? "?text=" + encodeURIComponent(text) : ""); }
  function catName(id) { var c = CATS.filter(function (x) { return x.id === id; })[0]; return c ? c.name : ""; }
  function saveCart() { try { localStorage.setItem("chase-cart", JSON.stringify(cart)); } catch (e) {} }
  var toastT;
  function toast(msg) {
    var t = $("#toast"); t.textContent = msg; t.classList.add("show");
    clearTimeout(toastT); toastT = setTimeout(function () { t.classList.remove("show"); }, 2200);
  }

  /* ---------- categories ---------- */
  function renderCats() {
    var counts = { all: P.length };
    P.forEach(function (x) { counts[x.c] = (counts[x.c] || 0) + 1; });
    var html = '<button role="tab" class="cat' + (state.cat === "all" && !state.need ? " on" : "") + '" data-cat="all"><span class="cat-ph all-ph">All</span><b>All products</b><small>' + counts.all + "</small></button>";
    CATS.forEach(function (c) {
      html += '<button role="tab" class="cat' + (state.cat === c.id ? " on" : "") + '" data-cat="' + c.id + '"><span class="cat-ph"><img src="images/p/' + c.img + '.webp" alt="" loading="lazy" width="64" height="64"></span><b>' + esc(c.name) + "</b><small>" + counts[c.id] + "</small></button>";
    });
    $("#catRail").innerHTML = html;
  }
  $("#catRail").addEventListener("click", function (e) {
    var b = e.target.closest("[data-cat]"); if (!b) return;
    state.cat = b.getAttribute("data-cat"); state.need = "";
    renderCats(); renderGrid();
  });

  /* ---------- needs ---------- */
  function renderNeeds() {
    $("#needGrid").innerHTML = NEEDS.map(function (n) {
      return '<button class="need" data-need="' + n.id + '"><img src="images/p/' + n.img + '.webp" alt="" loading="lazy" width="96" height="96"><span><b>' + esc(n.title) + "</b><small>" + esc(n.text) + "</small></span></button>";
    }).join("");
  }
  $("#needGrid").addEventListener("click", function (e) {
    var b = e.target.closest("[data-need]"); if (!b) return;
    state.need = b.getAttribute("data-need"); state.cat = "all"; state.q = "";
    $("#searchInput").value = ""; $("#quickInput").value = "";
    renderCats(); renderGrid();
    document.getElementById("shop").scrollIntoView({ behavior: "smooth", block: "start" });
  });

  /* ---------- grid ---------- */
  function filtered() {
    var q = state.q.trim().toLowerCase();
    var list = P.filter(function (x) {
      if (state.cat !== "all" && x.c !== state.cat) return false;
      if (state.need && x.t.indexOf(state.need) < 0) return false;
      if (q) {
        var hay = (x.n + " " + x.d + " " + x.s + " " + catName(x.c)).toLowerCase();
        return q.split(/\s+/).every(function (w) { return hay.indexOf(w) >= 0; });
      }
      return true;
    });
    if (state.sort === "low") list.sort(function (a, b) { return a.p - b.p; });
    else if (state.sort === "high") list.sort(function (a, b) { return b.p - a.p; });
    else if (state.sort === "az") list.sort(function (a, b) { return a.n.localeCompare(b.n); });
    return list;
  }
  function renderGrid() {
    var list = filtered();
    var title = "All products";
    if (state.need) { var nn = NEEDS.filter(function (n) { return n.id === state.need; })[0]; title = nn ? nn.title : title; }
    else if (state.cat !== "all") title = catName(state.cat);
    if (state.q.trim()) title = "Results for “" + state.q.trim() + "”";
    $("#shopTitle").textContent = title;
    var cnt = list.length + (list.length === 1 ? " product" : " products");
    $("#resultCount").innerHTML = cnt + ((state.need || state.q.trim()) ? ' · <button class="link" id="clearF">Show everything</button>' : "");
    $("#empty").hidden = list.length > 0;
    $("#grid").innerHTML = list.map(function (x) {
      return '<article class="card" data-id="' + x.id + '">' +
        '<button class="card-img" data-open="' + x.id + '" aria-label="View ' + esc(x.n) + '"><img src="' + img(x) + '" alt="' + esc(x.n) + '" loading="lazy" width="400" height="400"></button>' +
        '<div class="card-body"><p class="tag">' + esc(catName(x.c)) + '</p>' +
        '<h3><button data-open="' + x.id + '">' + esc(x.n) + "</button></h3>" +
        (x.s ? '<p class="size">' + esc(x.s) + "</p>" : "") +
        '<div class="card-foot"><span class="price">' + fmt(x.p) + '</span><button class="add" data-add="' + x.id + '" aria-label="Add ' + esc(x.n) + ' to cart">+</button></div></div></article>';
    }).join("");
  }
  $("#grid").addEventListener("click", function (e) {
    var a = e.target.closest("[data-add]");
    if (a) { addToCart(+a.getAttribute("data-add"), 1); return; }
    var o = e.target.closest("[data-open]");
    if (o) openDetail(+o.getAttribute("data-open"));
  });
  $("#resultCount").addEventListener("click", function (e) {
    if (e.target.id === "clearF") { state.need = ""; state.q = ""; $("#searchInput").value = ""; $("#quickInput").value = ""; renderCats(); renderGrid(); }
  });

  function setQuery(v, from) {
    state.q = v;
    if (from !== "main") $("#searchInput").value = v;
    if (from !== "quick") $("#quickInput").value = v;
    if (v.trim()) { state.need = ""; }
    renderCats(); renderGrid();
  }
  $("#searchInput").addEventListener("input", function (e) { setQuery(e.target.value, "main"); });
  $("#quickInput").addEventListener("input", function (e) {
    setQuery(e.target.value, "quick");
    if (e.target.value.trim()) document.getElementById("shop").scrollIntoView({ behavior: "smooth", block: "start" });
  });
  $("#sortSel").addEventListener("change", function (e) { state.sort = e.target.value; renderGrid(); });
  $("#searchToggle").addEventListener("click", function () {
    var box = $("#quickSearch"), open = box.hidden;
    box.hidden = !open; this.setAttribute("aria-expanded", String(open));
    if (open) $("#quickInput").focus();
  });

  /* ---------- detail ---------- */
  var cur = null, curQty = 1, lastFocus = null;
  function openDetail(id) {
    var x = BYID[id]; if (!x) return;
    cur = x; curQty = 1; lastFocus = document.activeElement;
    $("#dImg").src = img(x); $("#dImg").alt = x.n;
    $("#dCat").textContent = catName(x.c);
    $("#dName").textContent = x.n;
    $("#dSize").textContent = x.s; $("#dSize").hidden = !x.s;
    $("#dPrice").textContent = fmt(x.p);
    $("#dDesc").textContent = x.d + (x.c === "within" ? " Dietary supplement, not a medicine." : "");
    $("#dQty").textContent = "1";
    $("#dFirst").textContent = x.c === "salon" ? "Brand new" : "Original product";
    $("#dWa").href = waLink("Hello Chase Beautyline 👋 I would like to order:\n1. " + x.n + " x1 – " + fmt(x.p) + "\n\nPlease confirm availability and delivery. Thank you.");
    var more = P.filter(function (y) { return y.c === x.c && y.id !== x.id; }).slice(0, 4);
    $("#dMore").innerHTML = more.length ? "<h4>You may also like</h4><div class=\"mini\">" + more.map(function (y) {
      return '<button data-open="' + y.id + '"><img src="' + img(y) + '" alt="" loading="lazy" width="80" height="80"><span>' + esc(y.n) + "<b>" + fmt(y.p) + "</b></span></button>";
    }).join("") + "</div>" : "";
    showModal($("#detail"));
  }
  $("#dMore").addEventListener("click", function (e) { var o = e.target.closest("[data-open]"); if (o) { openDetail(+o.getAttribute("data-open")); $("#detail .sheet").scrollTop = 0; } });
  $("#dMinus").addEventListener("click", function () { curQty = Math.max(1, curQty - 1); $("#dQty").textContent = curQty; });
  $("#dPlus").addEventListener("click", function () { curQty = Math.min(20, curQty + 1); $("#dQty").textContent = curQty; });
  $("#dAdd").addEventListener("click", function () { if (cur) { addToCart(cur.id, curQty, true); hideModal($("#detail"), true); openCart(); } });

  /* ---------- modal helpers ---------- */
  function showModal(m) { m.hidden = false; document.body.classList.add("lock"); requestAnimationFrame(function () { m.classList.add("open"); }); var c = m.querySelector(".close"); if (c) c.focus(); }
  function hideModal(m, keepLock) {
    m.classList.remove("open"); setTimeout(function () { m.hidden = true; }, 220);
    if (!keepLock) document.body.classList.remove("lock");
    if (lastFocus && lastFocus.focus && !keepLock) { try { lastFocus.focus(); } catch (e) {} }
  }
  document.addEventListener("click", function (e) {
    if (e.target.closest("[data-close]")) { var m = e.target.closest(".modal"); if (m) hideModal(m); }
  });
  document.addEventListener("keydown", function (e) {
    if (e.key === "Escape") { document.querySelectorAll(".modal.open").forEach(function (m) { hideModal(m); }); }
  });

  /* ---------- cart ---------- */
  function addToCart(id, q, silent) {
    var l = cart.filter(function (c) { return c.id === id; })[0];
    if (l) l.q = Math.min(50, l.q + q); else cart.push({ id: id, q: q });
    saveCart(); renderCart(); if (!silent) toast("Added to your cart");
    var b = $("#cartBtn"); b.classList.remove("pop"); void b.offsetWidth; b.classList.add("pop");
  }
  function total() { return cart.reduce(function (s, l) { return s + BYID[l.id].p * l.q; }, 0); }
  function count() { return cart.reduce(function (s, l) { return s + l.q; }, 0); }
  var form = { name: "", area: "", recv: "Delivery to me", pay: "Mobile Money" };

  function renderCart() {
    $("#cartCount").textContent = count();
    $("#cartCount").classList.toggle("zero", count() === 0);
    var body = $("#cartBody"), foot = $("#cartFoot");
    if (!cart.length) {
      body.innerHTML = '<div class="cart-empty"><p>Your cart is empty.</p><button class="btn btn-primary" data-close>Keep shopping</button></div>';
      foot.innerHTML = ""; return;
    }
    body.innerHTML = cart.map(function (l) {
      var x = BYID[l.id];
      return '<div class="line"><img src="' + img(x) + '" alt="" width="72" height="72"><div class="line-info"><b>' + esc(x.n) + "</b><span>" + fmt(x.p) + '</span>' +
        '<div class="qty sm"><button data-dec="' + x.id + '" aria-label="Less">−</button><span>' + l.q + '</span><button data-inc="' + x.id + '" aria-label="More">+</button></div></div>' +
        '<div class="line-end"><b>' + fmt(x.p * l.q) + '</b><button class="link" data-rm="' + x.id + '">Remove</button></div></div>';
    }).join("");
    foot.innerHTML =
      '<div class="total"><span>Total</span><b>' + fmt(total()) + '</b></div>' +
      '<p class="mini-note">Delivery fee depends on where you are. We confirm it on WhatsApp.</p>' +
      '<div class="fields">' +
      '<label>Your name<input id="fName" type="text" placeholder="e.g. Sarah" value="' + esc(form.name) + '" autocomplete="name"></label>' +
      '<label>Delivery area or landmark<input id="fArea" type="text" placeholder="e.g. Ntinda, near the market" value="' + esc(form.area) + '"></label>' +
      '<div class="two"><label>Get it by<select id="fRecv"><option' + (form.recv === "Delivery to me" ? " selected" : "") + '>Delivery to me</option><option' + (form.recv === "I will collect at the shop" ? " selected" : "") + '>I will collect at the shop</option></select></label>' +
      '<label>Pay with<select id="fPay"><option' + (form.pay === "Mobile Money" ? " selected" : "") + '>Mobile Money</option><option' + (form.pay === "Cash" ? " selected" : "") + '>Cash</option></select></label></div></div>' +
      '<a class="btn btn-wa wide" id="sendWa" target="_blank" rel="noopener" href="#">Send order on WhatsApp</a>' +
      '<p class="mini-note">Your order opens in WhatsApp for you to send. We then confirm and share our Mobile Money number.</p>';
    updateWaHref();
  }
  function orderText() {
    var lines = cart.map(function (l, i) { var x = BYID[l.id]; return (i + 1) + ". " + x.n + (x.s ? " (" + x.s + ")" : "") + " x" + l.q + " – " + fmt(x.p * l.q); });
    var t = "Hello Chase Beautyline 👋 I would like to order:\n" + lines.join("\n") + "\n\nTotal: " + fmt(total());
    if (form.name.trim()) t += "\nName: " + form.name.trim();
    if (form.area.trim()) t += "\nArea: " + form.area.trim();
    t += "\nGet it by: " + form.recv + "\nPayment: " + form.pay + "\n\nPlease confirm my order. Thank you.";
    return t;
  }
  function updateWaHref() { var a = $("#sendWa"); if (a) a.href = waLink(orderText()); }
  $("#cartFoot").addEventListener("input", function (e) {
    if (e.target.id === "fName") form.name = e.target.value;
    if (e.target.id === "fArea") form.area = e.target.value;
    updateWaHref();
  });
  $("#cartFoot").addEventListener("change", function (e) {
    if (e.target.id === "fRecv") form.recv = e.target.value;
    if (e.target.id === "fPay") form.pay = e.target.value;
    updateWaHref();
  });
  $("#cartBody").addEventListener("click", function (e) {
    var t = e.target.closest("[data-inc],[data-dec],[data-rm]"); if (!t) return;
    var id = +(t.getAttribute("data-inc") || t.getAttribute("data-dec") || t.getAttribute("data-rm"));
    var l = cart.filter(function (c) { return c.id === id; })[0]; if (!l) return;
    if (t.hasAttribute("data-inc")) l.q = Math.min(50, l.q + 1);
    else if (t.hasAttribute("data-dec")) l.q = l.q - 1;
    else l.q = 0;
    cart = cart.filter(function (c) { return c.q > 0; });
    saveCart(); var keepName = form; renderCart(); form = keepName;
  });
  function openCart() { lastFocus = $("#cartBtn"); showModal($("#cart")); }
  $("#cartBtn").addEventListener("click", openCart);

  /* ---------- wa links ---------- */
  var hello = waLink("Hello Chase Beautyline 👋 I saw your online shop and I would like to ask about your products.");
  ["#heroWa", "#visitWa", "#emptyWa"].forEach(function (s) { var a = $(s); if (a) a.href = hello; });
  $("#yr").textContent = new Date().getFullYear();

  renderCats(); renderNeeds(); renderGrid(); renderCart();
})();
