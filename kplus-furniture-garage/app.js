(function () {
  "use strict";

  var WA = "256761114828";
  var SHOP = "Kplus Furniture Garage";
  var CART_KEY = "kplus-furniture-garage-cart";
  var CATS = window.KPLUS.cats;
  var P = window.KPLUS.products;
  var BYID = {};
  P.forEach(function (x) { BYID[x.id] = x; });

  var state = { cat: "all", q: "", sort: "def" };
  var cart = loadCart();
  var detailQty = 1;
  var activeId = null;
  var galleryIndex = 0;

  var $ = function (id) { return document.getElementById(id); };
  function fmt(n) { return "UGX " + Number(n).toLocaleString("en-US"); }
  function esc(s) {
    return String(s).replace(/[&<>"']/g, function (c) {
      return { "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" }[c];
    });
  }
  function catName(id) {
    var c = CATS.filter(function (x) { return x.id === id; })[0];
    return c ? c.name : "";
  }
  function catCount(id) {
    if (id === "all") return P.length;
    return P.filter(function (x) { return x.cat === id; }).length;
  }
  function waLink(text) {
    return "https://wa.me/" + WA + (text ? "?text=" + encodeURIComponent(text) : "");
  }
  function loadCart() {
    try {
      var raw = JSON.parse(localStorage.getItem(CART_KEY) || "{}");
      var clean = {};
      Object.keys(raw).forEach(function (id) {
        if (BYID[id] && raw[id] > 0) clean[id] = Math.min(20, Number(raw[id]) || 0);
      });
      return clean;
    } catch (e) { return {}; }
  }
  function saveCart() {
    try { localStorage.setItem(CART_KEY, JSON.stringify(cart)); } catch (e) {}
  }
  var toastT;
  function toast(msg) {
    var t = $("toast");
    t.textContent = msg;
    t.classList.add("show");
    clearTimeout(toastT);
    toastT = setTimeout(function () { t.classList.remove("show"); }, 2000);
  }
  function lock(on) { document.body.classList.toggle("lock", !!on); }

  function renderPills() {
    $("pills").innerHTML = CATS.map(function (c) {
      var on = state.cat === c.id ? " on" : "";
      return '<button type="button" role="tab" class="' + on.trim() + '" data-cat="' + c.id + '" aria-selected="' + (state.cat === c.id) + '">' +
        esc(c.name) + ' <span class="pill-n">' + catCount(c.id) + "</span></button>";
    }).join("");
  }

  function filtered() {
    var q = state.q.trim().toLowerCase();
    var list = P.filter(function (x) {
      if (state.cat !== "all" && x.cat !== state.cat) return false;
      if (!q) return true;
      var hay = (x.name + " " + x.desc + " " + catName(x.cat) + " " + x.wood + " " + x.size + " " + x.specs.join(" ")).toLowerCase();
      return q.split(/\s+/).every(function (w) { return hay.indexOf(w) >= 0; });
    });
    if (state.sort === "lo") list = list.slice().sort(function (a, b) { return a.price - b.price || a.id - b.id; });
    if (state.sort === "hi") list = list.slice().sort(function (a, b) { return b.price - a.price || a.id - b.id; });
    return list;
  }

  function renderGrid() {
    var list = filtered();
    var title = state.cat === "all" ? "All products" : catName(state.cat);
    if (state.q.trim()) title = "Results for “" + state.q.trim() + "”";
    $("shopTitle").textContent = title;
    $("count").textContent = list.length + (list.length === 1 ? " listing" : " listings");
    $("empty").hidden = list.length > 0;
    $("grid").innerHTML = list.map(function (x) {
      return '<article class="card" data-id="' + x.id + '">' +
        '<button class="card-media" type="button" data-open="' + x.id + '" aria-label="View ' + esc(x.name) + '">' +
        '<img src="' + x.images[0] + '" alt="' + esc(x.name) + '" loading="lazy" width="480" height="600">' +
        '<span class="badge">' + esc(catName(x.cat)) + "</span></button>" +
        '<div class="card-body"><h3>' + esc(x.name) + '</h3><p class="price">' + fmt(x.price) + "</p>" +
        '<div class="card-actions"><button class="add" type="button" data-add="' + x.id + '" aria-label="Add ' + esc(x.name) + ' to cart">+</button>' +
        '<button class="btn ghost" type="button" data-open="' + x.id + '">Details</button></div></div></article>';
    }).join("");
  }

  function cartLines() {
    return Object.keys(cart).filter(function (id) { return cart[id] > 0; }).map(function (id) {
      return { p: BYID[id], q: cart[id] };
    });
  }
  function cartCount() {
    return cartLines().reduce(function (n, line) { return n + line.q; }, 0);
  }
  function cartTotal() {
    return cartLines().reduce(function (n, line) { return n + line.p.price * line.q; }, 0);
  }
  function orderText() {
    var lines = cartLines().map(function (line, i) {
      return (i + 1) + ". " + line.p.name + " x" + line.q + " — " + fmt(line.p.price * line.q);
    });
    var t = "Hello " + SHOP + ", I would like to place an order:\n\n" + lines.join("\n") + "\n\nTotal: " + fmt(cartTotal());
    var name = $("custName").value.trim();
    var area = $("custArea").value.trim();
    if (name) t += "\nName: " + name;
    if (area) t += "\nArea: " + area;
    t += "\n\nPlease confirm my order. Thank you.";
    return t;
  }
  function renderCart() {
    var n = cartCount();
    var countEl = $("cartCount");
    countEl.textContent = n;
    countEl.hidden = n === 0;
    $("cartTotal").textContent = fmt(cartTotal());
    var send = $("cartSend");
    var lines = cartLines();
    if (!lines.length) {
      $("cartBody").innerHTML = '<p class="cart-empty">Your cart is empty. Add a door, bed, stool or repair listing from the catalog.</p>';
      send.setAttribute("aria-disabled", "true");
      send.href = waLink("Hello " + SHOP + ", I would like to ask about your furniture.");
      return;
    }
    send.removeAttribute("aria-disabled");
    send.href = waLink(orderText());
    $("cartBody").innerHTML = lines.map(function (line) {
      return '<div class="line" data-id="' + line.p.id + '">' +
        '<img src="' + line.p.images[0] + '" alt="">' +
        "<div><b>" + esc(line.p.name) + "</b><small>" + fmt(line.p.price) + "</small>" +
        '<div class="qty"><button type="button" data-dec="' + line.p.id + '" aria-label="Less">−</button><span>' + line.q + '</span><button type="button" data-inc="' + line.p.id + '" aria-label="More">+</button></div></div>' +
        '<div class="line-end"><b>' + fmt(line.p.price * line.q) + '</b><div><button class="linkish" type="button" data-rm="' + line.p.id + '">Remove</button></div></div></div>';
    }).join("");
  }
  function addToCart(id, q) {
    cart[id] = Math.min(20, (cart[id] || 0) + (q || 1));
    saveCart();
    renderCart();
    toast("Added to your cart");
  }

  function openCart() {
    $("toast").classList.remove("show");
    $("cartDrawer").hidden = false;
    $("cartBackdrop").hidden = false;
    lock(true);
  }
  function closeCart() {
    $("cartDrawer").hidden = true;
    $("cartBackdrop").hidden = true;
    if ($("productModal").hidden) lock(false);
  }

  function renderGallery(p) {
    var src = p.images[galleryIndex] || p.images[0];
    var thumbs = p.images.length > 1
      ? '<div class="thumbs" id="thumbs">' + p.images.map(function (img, i) {
          return '<button type="button" class="' + (i === galleryIndex ? "on" : "") + '" data-thumb="' + i + '" aria-label="Photo ' + (i + 1) + '"><img src="' + img + '" alt=""></button>';
        }).join("") + "</div>"
      : "";
    var nav = p.images.length > 1
      ? '<button class="gal-nav prev" type="button" id="galPrev" aria-label="Previous photo">‹</button><button class="gal-nav next" type="button" id="galNext" aria-label="Next photo">›</button>'
      : "";
    return '<div class="gallery-col"><div class="gallery">' + nav + '<img id="detailImg" src="' + src + '" alt="' + esc(p.name) + '"></div>' + thumbs + "</div>";
  }
  function showGallery(p) {
    $("detailImg").src = p.images[galleryIndex];
    $("detailImg").alt = p.name + " photo " + (galleryIndex + 1);
    var thumbs = $("thumbs");
    if (!thumbs) return;
    Array.prototype.forEach.call(thumbs.children, function (btn, i) {
      btn.classList.toggle("on", i === galleryIndex);
    });
  }
  function openDetail(id) {
    var p = BYID[id];
    if (!p) return;
    activeId = id;
    detailQty = 1;
    galleryIndex = 0;
    $("modalBody").innerHTML = renderGallery(p) +
      '<div class="detail-copy"><p class="eyebrow">' + esc(catName(p.cat)) + "</p>" +
      '<h3 id="modalTitle">' + esc(p.name) + "</h3>" +
      '<p class="price">' + fmt(p.price) + "</p>" +
      "<p>" + esc(p.wood) + " · " + esc(p.size) + "</p>" +
      '<div class="specs">' + p.specs.map(function (s) { return "<span>" + esc(s) + "</span>"; }).join("") + "</div>" +
      '<p class="desc">' + esc(p.desc) + "</p>" +
      '<div class="row"><div class="qty"><button type="button" id="dMinus" aria-label="Less">−</button><span id="dQty">1</span><button type="button" id="dPlus" aria-label="More">+</button></div>' +
      '<button class="btn primary" type="button" id="dAdd">Add to cart</button></div>' +
      '<div class="modal-actions"><a class="btn wa" id="dWa" target="_blank" rel="noopener" href="' +
      waLink("Hello " + SHOP + ", I would like to order: " + p.name + " (" + fmt(p.price) + "). Please confirm availability.") +
      '">Order this on WhatsApp</a></div></div>';
    $("productModal").hidden = false;
    $("modalBackdrop").hidden = false;
    lock(true);
  }
  function closeDetail() {
    $("productModal").hidden = true;
    $("modalBackdrop").hidden = true;
    activeId = null;
    if ($("cartDrawer").hidden) lock(false);
  }

  function applySearch(value) {
    state.q = value;
    if ($("q").value !== value) $("q").value = value;
    renderGrid();
  }

  $("pills").addEventListener("click", function (e) {
    var b = e.target.closest("[data-cat]");
    if (!b) return;
    state.cat = b.getAttribute("data-cat");
    renderPills();
    renderGrid();
  });
  $("q").addEventListener("input", function () { applySearch($("q").value); });
  $("q").addEventListener("focus", function () {
    var shop = $("shop");
    if (shop) shop.scrollIntoView({ behavior: "smooth", block: "start" });
  });
  $("sort").addEventListener("change", function () {
    state.sort = $("sort").value;
    renderGrid();
  });
  $("clearFilters").addEventListener("click", function () {
    state.cat = "all";
    state.q = "";
    state.sort = "def";
    $("q").value = "";
    $("sort").value = "def";
    renderPills();
    renderGrid();
  });
  $("grid").addEventListener("click", function (e) {
    var open = e.target.closest("[data-open]");
    var add = e.target.closest("[data-add]");
    if (open) openDetail(+open.getAttribute("data-open"));
    if (add) addToCart(+add.getAttribute("data-add"), 1);
  });
  $("modalBody").addEventListener("click", function (e) {
    var thumb = e.target.closest("[data-thumb]");
    if (thumb && activeId) {
      galleryIndex = +thumb.getAttribute("data-thumb");
      showGallery(BYID[activeId]);
    }
    if ((e.target.id === "galPrev" || e.target.id === "galNext") && activeId) {
      var p = BYID[activeId];
      var dir = e.target.id === "galNext" ? 1 : -1;
      galleryIndex = (galleryIndex + dir + p.images.length) % p.images.length;
      showGallery(p);
    }
    if (e.target.id === "dMinus") {
      detailQty = Math.max(1, detailQty - 1);
      $("dQty").textContent = detailQty;
    }
    if (e.target.id === "dPlus") {
      detailQty = Math.min(20, detailQty + 1);
      $("dQty").textContent = detailQty;
    }
    if (e.target.id === "dAdd" && activeId) {
      addToCart(activeId, detailQty);
    }
  });
  $("cartBody").addEventListener("click", function (e) {
    var t = e.target.closest("[data-inc],[data-dec],[data-rm]");
    if (!t) return;
    var id = t.getAttribute("data-inc") || t.getAttribute("data-dec") || t.getAttribute("data-rm");
    if (t.hasAttribute("data-inc")) cart[id] = Math.min(20, (cart[id] || 0) + 1);
    else if (t.hasAttribute("data-dec")) cart[id] = Math.max(0, (cart[id] || 0) - 1);
    else cart[id] = 0;
    if (!cart[id]) delete cart[id];
    saveCart();
    renderCart();
  });
  $("custName").addEventListener("input", renderCart);
  $("custArea").addEventListener("input", renderCart);
  $("cartOpen").addEventListener("click", openCart);
  $("cartClose").addEventListener("click", closeCart);
  $("cartBackdrop").addEventListener("click", closeCart);
  $("modalClose").addEventListener("click", closeDetail);
  $("modalBackdrop").addEventListener("click", closeDetail);
  document.addEventListener("keydown", function (e) {
    if (e.key === "Escape") { closeDetail(); closeCart(); }
    if (!$("productModal").hidden && (e.key === "ArrowRight" || e.key === "ArrowLeft") && activeId) {
      var p = BYID[activeId];
      galleryIndex = (galleryIndex + (e.key === "ArrowRight" ? 1 : -1) + p.images.length) % p.images.length;
      showGallery(p);
    }
  });

  var hello = waLink("Hello " + SHOP + ", I found your workshop and would like to ask about doors, furniture or repairs.");
  var custom = waLink("Hello " + SHOP + ", I would like a custom door or furniture order, or a repair quote.");
  $("heroWa").href = hello;
  $("visitWa").href = hello;
  $("floatWa").href = hello;
  $("customWa").href = custom;

  renderPills();
  renderGrid();
  renderCart();
})();
