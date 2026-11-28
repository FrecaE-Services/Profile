(function () {
  "use strict";
  var WA = "256791418850";
  var SHOP = "Diamondz Empire";

  var PRODUCTS = [
    { id: "azure", name: "Mousuf Azure 100ml Original Perfume", title: "Mousuf Azure Perfume", short: "Eau de parfum · Floral & sweet · Unisex", cat: "Fragrance", price: 50000, fit: "contain",
      imgs: ["p1a", "p1b", "p1c", "p1d"], labels: ["Pink bottle", "Brown bottle", "Green bottle", "Black bottle"],
      desc: "An eau de parfum by Ard Al Zaafaran in a 100ml bottle, floral and sweet, made for women and men alike. It comes sealed, with its own pouch.",
      bullets: ["100ml eau de parfum, sealed", "Lasts 8 to 12 hours", "Notes of citrus, floral and amber", "Unisex"],
      note: "Shown in four bottle colours. Ask us on WhatsApp which one you'd like." },
    { id: "sunglasses", name: "Unisex Sunglasses", short: "Travel, parties, work, beach & dates", cat: "Accessories", price: 20000, fit: "contain",
      imgs: ["p2a", "p2b", "p2c", "p2d", "p2e"], labels: ["Gold frame", "Green frame", "Black shield", "Pink frame on display", "Brown frame on display"],
      desc: "Sunglasses for every kind of day: travelling, parties, work, the beach and dates. Wear them whether you're a man or a woman.",
      bullets: ["Unisex", "Made for travel, parties, work, beach and dates", "Several styles shown in the photos"],
      note: "Photos show different styles. Tell us which one you want when you message us." },
    { id: "heels", name: "Women's High Heels", short: "Size 41 · Pointed toe", cat: "Shoes", price: 70000, fit: "cover", pos: "50% 40%",
      imgs: ["p3a", "p3b"], labels: ["Green heels", "Maroon heels"],
      desc: "Pointed high heels for dressing up, with a bow detail at the toe. Available in size 41.",
      bullets: ["Women's high heels", "Size 41", "Two styles shown in the photos"],
      note: "Ask us on WhatsApp which colour is available in your size." },
    { id: "handbags", name: "Leather Handbags: Chrisbella & Bagco", title: "Leather Handbags", short: "Chrisbella & Bagco · Women's", cat: "Bags", price: 130000, fit: "cover", pos: "50% 55%",
      imgs: ["p4a", "p4b", "p4c"], labels: ["Tan handbag and purse", "Black bag and wallet", "Striped brown handbag"],
      desc: "Women's leather handbags from Chrisbella and Bagco, in classic shapes that go with work outfits and evenings out.",
      bullets: ["Leather handbags for women", "Brands: Chrisbella and Bagco", "Matching purse or wallet shown in some photos"],
      note: "Photos show different bags. Tell us which one you like." },
    { id: "clutches", name: "Party Clutch Bags", short: "Women's mini clutches", cat: "Bags", price: 85000, fit: "cover", pos: "50% 55%",
      imgs: ["p5a", "p5b", "p5c"], labels: ["Red chain clutch", "Pearl clutch", "Crystal clutch"],
      desc: "Mini clutches for parties, weddings and nights out. Small, sparkling and easy to carry.",
      bullets: ["Women's mini clutches", "For parties and special occasions", "Three styles shown in the photos"],
      note: "Ask us which clutch styles are available today." },
    { id: "twopiece", name: "Women's Two-Piece with Free Shirt & Mini Short", title: "Women's Two-Piece Set", short: "Free shirt & mini short · L / XL", cat: "Clothing", price: 40000, fit: "cover", pos: "50% 30%",
      imgs: ["p6a", "p6b", "p6c", "p6d", "p6e"], labels: ["White set", "Grey set", "Black set", "Green set", "Brown set"],
      desc: "A relaxed two-piece for women: a printed shirt with a mini short, and a free shirt thrown in. Comfortable for weekends and easy days.",
      bullets: ["Women's casual two-piece", "Comes with a free shirt", "Sizes L and XL", "Several colours shown in the photos"],
      note: "Tell us your size (L or XL) and the colour you like." }
  ];
  var CATS = [
    { name: "Fragrance", img: "p1b", pos: "50% 50%" },
    { name: "Bags", img: "p4b", pos: "40% 50%" },
    { name: "Shoes", img: "p3a", pos: "50% 45%" },
    { name: "Accessories", img: "p2b", pos: "50% 40%" },
    { name: "Clothing", img: "p6d", pos: "50% 30%" }
  ];

  var $ = function (s, r) { return (r || document).querySelector(s); };
  var $$ = function (s, r) { return Array.prototype.slice.call((r || document).querySelectorAll(s)); };
  function fmt(n) { return Number(n).toLocaleString("en-US"); }
  function esc(s) { return String(s).replace(/[&<>"']/g, function (c) { return { "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" }[c]; }); }
  function waLink(text) { return "https://wa.me/" + WA + "?text=" + encodeURIComponent(text); }
  function byId(id) { for (var i = 0; i < PRODUCTS.length; i++) if (PRODUCTS[i].id === id) return PRODUCTS[i]; return null; }
  function store(k, v) { try { if (v === undefined) return JSON.parse(localStorage.getItem(k)); localStorage.setItem(k, JSON.stringify(v)); } catch (e) { return null; } }

  var bag = store("diamondz_bag") || {};
  var saved = store("diamondz_saved") || [];
  var state = { cat: "All", q: "", sort: "featured" };
  var ICON_HEART = '<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M12 20.5s-7.5-4.6-7.5-10.2A4.3 4.3 0 0 1 12 7.6a4.3 4.3 0 0 1 7.5 2.7c0 5.6-7.5 10.2-7.5 10.2z"/></svg>';
  var ICON_WA = '<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M4 5.5h16v11H9.5L4 20.5v-15z"/><path d="M8.5 9.5h7M8.5 12.5h4.5"/></svg>';
  var ICON_BAG = '<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M5 8h14l-1 12H6L5 8z"/><path d="M9 8V6.5a3 3 0 0 1 6 0V8"/></svg>';

  /* generic links */
  var hello = "Hello Diamondz Empire! I'm looking at your online shop and have a question.";
  ["waFloat", "footWa", "emptyWa"].forEach(function (id) { var a = document.getElementById(id); if (a) a.href = waLink(hello); });
  var dw = document.getElementById("deliveryWa");
  if (dw) dw.href = waLink("Hello Diamondz Empire! I'd like to know about delivery to my area. My location is: ");
  var yr = document.getElementById("yr"); if (yr) yr.textContent = new Date().getFullYear();

  /* categories */
  function renderCats() {
    $("#catGrid").innerHTML = CATS.map(function (c) {
      var n = PRODUCTS.filter(function (p) { return p.cat === c.name; }).length;
      return '<button class="cat rv" data-cat="' + c.name + '"><img src="images/t/' + c.img + '.webp" alt="" loading="lazy" style="object-position:' + c.pos + '">' +
        '<span class="cat-label"><b>' + c.name + '</b><span>' + n + (n === 1 ? " piece" : " pieces") + '</span></span></button>';
    }).join("");
  }
  function renderChips() {
    var names = ["All"].concat(CATS.map(function (c) { return c.name; }));
    $("#chips").innerHTML = names.map(function (n) {
      return '<button class="chip" role="tab" data-chip="' + n + '" aria-selected="' + (state.cat === n) + '">' + n + '</button>';
    }).join("");
  }

  /* grid */
  function filtered() {
    var q = state.q.trim().toLowerCase();
    var list = PRODUCTS.filter(function (p) {
      if (state.cat !== "All" && p.cat !== state.cat) return false;
      if (!q) return true;
      return (p.name + " " + p.cat + " " + p.short + " " + p.desc).toLowerCase().indexOf(q) !== -1;
    });
    if (state.sort === "low") list.sort(function (a, b) { return a.price - b.price; });
    if (state.sort === "high") list.sort(function (a, b) { return b.price - a.price; });
    return list;
  }
  function card(p) {
    var isSaved = saved.indexOf(p.id) !== -1;
    var alt = p.imgs.length > 1 ? '<img class="alt" src="images/t/' + p.imgs[1] + '.webp" alt="" loading="lazy">' : "";
    return '<article class="card rv" data-id="' + p.id + '">' +
      '<div class="card-img ' + (p.fit === "contain" ? "contain" : "") + '" data-open="' + p.id + '" role="button" tabindex="0" aria-label="View ' + esc(p.name) + '">' +
      '<span class="badge">' + p.cat + '</span>' +
      '<img src="images/t/' + p.imgs[0] + '.webp" alt="' + esc(p.name) + '" loading="lazy" style="' + (p.pos ? "object-position:" + p.pos : "") + '">' + alt + '</div>' +
      '<button class="heart" data-save="' + p.id + '" aria-pressed="' + isSaved + '" aria-label="Save ' + esc(p.name) + '">' + ICON_HEART + '</button>' +
      '<div class="card-body"><button class="card-name" data-open="' + p.id + '">' + esc(p.title || p.name) + '</button>' +
      '<p class="card-sub">' + esc(p.short) + '</p>' +
      '<div class="card-foot"><div class="price-row"><span class="price"><small>UGX</small>' + fmt(p.price) + '</span><span class="tag">Negotiable</span></div>' +
      '<div class="card-actions"><a class="btn btn-wa" target="_blank" rel="noopener" href="' + waLink(orderText(p)) + '">' + ICON_WA + 'Order</a>' +
      '<button class="btn btn-line btn-add" data-add="' + p.id + '" aria-label="Add ' + esc(p.name) + ' to bag">' + ICON_BAG + '</button></div></div></div></article>';
  }
  function renderGrid() {
    var list = filtered();
    $("#grid").innerHTML = list.map(card).join("");
    $("#empty").hidden = list.length > 0;
    var t = state.q.trim();
    $("#resultLine").textContent = list.length + (list.length === 1 ? " piece" : " pieces") + (state.cat !== "All" ? " in " + state.cat : "") + (t ? ' for "' + t + '"' : "");
    if (!list.length) $("#emptyWa").href = waLink("Hello Diamondz Empire! I was looking for " + (t || "something") + " in your shop. Do you have it?");
    observe();
  }
  function orderText(p) {
    return "Hello Diamondz Empire! I'd like to order:\n*" + p.name + "*, UGX " + fmt(p.price) + "\nIs it available? Please confirm the price and delivery.";
  }
  function negotiateText(p) {
    return "Hello Diamondz Empire! I like the *" + p.name + "* (listed at UGX " + fmt(p.price) + "). Can we talk about the price? My offer is UGX ";
  }

  /* counts + persistence */
  function bagCount() { var n = 0; for (var k in bag) n += bag[k]; return n; }
  function syncCounts() {
    var b = bagCount(), s = saved.length;
    var bc = $("#bagCount"), sc = $("#savedCount");
    bc.textContent = b; bc.hidden = !b;
    sc.textContent = s; sc.hidden = !s;
    store("diamondz_bag", bag); store("diamondz_saved", saved);
  }
  var toastT;
  function toast(msg) {
    var t = $("#toast"); t.textContent = msg; t.classList.add("show");
    clearTimeout(toastT); toastT = setTimeout(function () { t.classList.remove("show"); }, 2000);
  }
  function addBag(id) { bag[id] = (bag[id] || 0) + 1; syncCounts(); toast("Added to your bag"); if (drawerOpen()) renderDrawer(); }
  function toggleSave(id) {
    var i = saved.indexOf(id);
    if (i === -1) { saved.push(id); toast("Saved"); } else { saved.splice(i, 1); toast("Removed from saved"); }
    syncCounts();
    $$('[data-save="' + id + '"]').forEach(function (b) { b.setAttribute("aria-pressed", String(saved.indexOf(id) !== -1)); });
    $$('[data-psave="' + id + '"]').forEach(function (b) { b.setAttribute("aria-pressed", String(saved.indexOf(id) !== -1)); });
    if (drawerOpen()) renderDrawer();
  }

  /* overlays */
  var lastFocus = null;
  function lock(on) { document.body.classList.toggle("lock", on); }
  function showOverlay(el, focusEl) { lastFocus = document.activeElement; el.hidden = false; lock(true); setTimeout(function () { focusEl.focus({ preventScroll: true }); }, 30); }
  function hideOverlay(el) { el.hidden = true; if ($("#productOverlay").hidden && $("#drawerOverlay").hidden) lock(false); if (lastFocus && lastFocus.focus) { try { lastFocus.focus({ preventScroll: true }); } catch (e) {} } }
  function drawerOpen() { return !$("#drawerOverlay").hidden; }

  /* product modal */
  var current = null;
  function openProduct(id) {
    var p = byId(id); if (!p) return; current = p;
    var isSaved = saved.indexOf(id) !== -1;
    var slides = p.imgs.map(function (n, i) {
      return '<div class="p-slide" style="--bg:url(images/t/' + n + '.webp)"><img src="images/p/' + n + '.webp" alt="' + esc(p.name + ": " + p.labels[i]) + '" ' + (i ? 'loading="lazy"' : "") + '></div>';
    }).join("");
    var thumbs = p.imgs.length > 1 ? '<div class="p-thumbs">' + p.imgs.map(function (n, i) {
      return '<button data-slide="' + i + '" aria-label="Photo ' + (i + 1) + ': ' + esc(p.labels[i]) + '" aria-current="' + (i === 0) + '"><img src="images/t/' + n + '.webp" alt=""></button>';
    }).join("") + '</div>' : "";
    var nav = p.imgs.length > 1 ? '<button class="p-nav prev" data-nav="-1" aria-label="Previous photo"><svg viewBox="0 0 24 24"><path d="M15 5l-7 7 7 7"/></svg></button><button class="p-nav next" data-nav="1" aria-label="Next photo"><svg viewBox="0 0 24 24"><path d="M9 5l7 7-7 7"/></svg></button>' : "";
    var more = PRODUCTS.filter(function (x) { return x.id !== id; }).slice(0, 5).map(function (x) {
      return '<button data-open="' + x.id + '"><img src="images/t/' + x.imgs[0] + '.webp" alt="" loading="lazy" style="' + (x.fit === "contain" ? "object-fit:contain;background:#fff" : "") + '"><span>' + esc(x.name) + '</span></button>';
    }).join("");
    $("#productBody").innerHTML =
      '<div class="p-gallery"><div class="p-slides" id="pSlides" tabindex="0" aria-label="Product photos">' + slides + '</div>' + nav + thumbs + '</div>' +
      '<div class="p-info"><span class="card-cat">' + p.cat + '</span><h2 id="pTitle">' + esc(p.name) + '</h2>' +
      '<div class="p-price"><strong><small>UGX</small>' + fmt(p.price) + '</strong><span class="tag">Negotiable</span></div>' +
      '<p class="p-desc">' + esc(p.desc) + '</p><ul class="p-list">' + p.bullets.map(function (b) { return "<li>" + esc(b) + "</li>"; }).join("") + '</ul>' +
      '<p class="p-note">' + esc(p.note) + '</p>' +
      '<div class="p-actions"><a class="btn btn-wa" target="_blank" rel="noopener" href="' + waLink(orderText(p)) + '">' + ICON_WA + 'Order on WhatsApp</a>' +
      '<div class="p-row"><a class="btn btn-line" target="_blank" rel="noopener" href="' + waLink(negotiateText(p)) + '">Make an offer</a>' +
      '<button class="btn btn-line" data-add="' + p.id + '">' + ICON_BAG + 'Add to bag</button>' +
      '<button class="btn btn-line p-heart" data-psave="' + p.id + '" data-save-modal="' + p.id + '" aria-pressed="' + isSaved + '" aria-label="Save ' + esc(p.name) + '">' + ICON_HEART + '</button></div></div>' +
      '<div class="p-more"><h3>You may also like</h3><div class="p-more-row">' + more + '</div></div></div>';
    var ov = $("#productOverlay");
    if (ov.hidden) showOverlay(ov, $("#productSheet")); else { $("#productSheet").scrollTop = 0; }
    var sl = $("#pSlides");
    sl.addEventListener("scroll", function () {
      var i = Math.round(sl.scrollLeft / sl.clientWidth);
      $$(".p-thumbs button").forEach(function (b, k) { b.setAttribute("aria-current", String(k === i)); });
    }, { passive: true });
  }
  function goSlide(i) { var sl = $("#pSlides"); if (!sl) return; var n = current.imgs.length; i = (i + n) % n; sl.scrollTo({ left: i * sl.clientWidth, behavior: "smooth" }); }
  function curSlide() { var sl = $("#pSlides"); return Math.round(sl.scrollLeft / sl.clientWidth); }

  /* drawer */
  var tab = "bag";
  function openDrawer(t) { tab = t || "bag"; renderDrawer(); var ov = $("#drawerOverlay"); if (ov.hidden) showOverlay(ov, $("#drawer")); }
  function line(p, qty, mode) {
    return '<div class="line"><img src="images/t/' + p.imgs[0] + '.webp" alt=""><div><h4>' + esc(p.name) + '</h4>' +
      '<span class="price"><small>UGX</small>' + fmt(p.price) + '</span> <span class="tag">Negotiable</span>' +
      '<div class="line-ctl">' + (mode === "bag" ?
        '<div class="qty"><button data-dec="' + p.id + '" aria-label="Less">−</button><span>' + qty + '</span><button data-inc="' + p.id + '" aria-label="More">+</button></div><button class="link-btn" data-rm="' + p.id + '">Remove</button>' :
        '<button class="btn btn-dark" style="padding:8px 16px;min-height:40px;font-size:.84rem" data-add="' + p.id + '">Add to bag</button><button class="link-btn" data-unsave="' + p.id + '">Remove</button>') +
      '</div></div></div>';
  }
  function renderDrawer() {
    $("#tabBag").setAttribute("aria-selected", String(tab === "bag"));
    $("#tabSaved").setAttribute("aria-selected", String(tab === "saved"));
    $("#tabBag").textContent = "Bag" + (bagCount() ? " (" + bagCount() + ")" : "");
    $("#tabSaved").textContent = "Saved" + (saved.length ? " (" + saved.length + ")" : "");
    var body = $("#drawerBody"), foot = $("#drawerFoot");
    if (tab === "bag") {
      var ids = Object.keys(bag).filter(function (k) { return byId(k) && bag[k] > 0; });
      if (!ids.length) {
        body.innerHTML = '<div class="d-empty"><b>Your bag is empty</b>Add a few pieces and send them to us in one WhatsApp message.</div>';
        foot.innerHTML = '<button class="btn btn-dark" data-close>Keep shopping</button>';
        return;
      }
      var total = 0, lines = [];
      body.innerHTML = ids.map(function (k) { var p = byId(k); total += p.price * bag[k]; lines.push("• " + bag[k] + " × " + p.name + ", UGX " + fmt(p.price * bag[k])); return line(p, bag[k], "bag"); }).join("");
      var msg = "Hello Diamondz Empire! I'd like to order:\n" + lines.join("\n") + "\n\nTotal at listed prices: UGX " + fmt(total) + "\nPlease confirm availability, the final price and delivery. My location is: ";
      foot.innerHTML = '<div class="total"><span>Total at listed prices</span><strong>UGX ' + fmt(total) + '</strong></div>' +
        '<p class="fine">All prices are negotiable. We confirm the final price and delivery with you on WhatsApp.</p>' +
        '<a class="btn btn-wa" target="_blank" rel="noopener" href="' + waLink(msg) + '">' + ICON_WA + 'Send order on WhatsApp</a>' +
        '<button class="link-btn" data-clear>Empty bag</button>';
    } else {
      var sv = saved.filter(byId);
      if (!sv.length) { body.innerHTML = '<div class="d-empty"><b>Nothing saved yet</b>Tap the heart on any piece to keep it here.</div>'; foot.innerHTML = '<button class="btn btn-dark" data-close>Browse the shop</button>'; return; }
      body.innerHTML = sv.map(function (k) { return line(byId(k), 1, "saved"); }).join("");
      foot.innerHTML = '<button class="btn btn-dark" data-close>Keep shopping</button>';
    }
  }

  /* events */
  document.addEventListener("click", function (e) {
    var t = e.target;
    var el;
    if ((el = t.closest("[data-close]"))) { var ov = el.closest(".overlay"); if (ov) hideOverlay(ov); return; }
    if (t.classList && t.classList.contains("overlay")) { hideOverlay(t); return; }
    if ((el = t.closest("[data-open]"))) { if (t.closest("[data-save]")) return; openProduct(el.getAttribute("data-open")); return; }
    if ((el = t.closest("[data-save]"))) { e.stopPropagation(); toggleSave(el.getAttribute("data-save")); return; }
    if ((el = t.closest("[data-psave]"))) { toggleSave(el.getAttribute("data-psave")); return; }
    if ((el = t.closest("[data-add]"))) { addBag(el.getAttribute("data-add")); return; }
    if ((el = t.closest("[data-inc]"))) { bag[el.getAttribute("data-inc")]++; syncCounts(); renderDrawer(); return; }
    if ((el = t.closest("[data-dec]"))) { var k = el.getAttribute("data-dec"); bag[k]--; if (bag[k] <= 0) delete bag[k]; syncCounts(); renderDrawer(); return; }
    if ((el = t.closest("[data-rm]"))) { delete bag[el.getAttribute("data-rm")]; syncCounts(); renderDrawer(); return; }
    if ((el = t.closest("[data-unsave]"))) { toggleSave(el.getAttribute("data-unsave")); return; }
    if (t.closest("[data-clear]")) { bag = {}; syncCounts(); renderDrawer(); return; }
    if ((el = t.closest("[data-tab]"))) { tab = el.getAttribute("data-tab"); renderDrawer(); return; }
    if ((el = t.closest("[data-slide]"))) { goSlide(Number(el.getAttribute("data-slide"))); return; }
    if ((el = t.closest("[data-nav]"))) { goSlide(curSlide() + Number(el.getAttribute("data-nav"))); return; }
    if ((el = t.closest("[data-cat]"))) { state.cat = el.getAttribute("data-cat"); renderChips(); renderGrid(); document.getElementById("shop").scrollIntoView({ behavior: "smooth" }); return; }
    if ((el = t.closest("[data-chip]"))) { state.cat = el.getAttribute("data-chip"); renderChips(); renderGrid(); return; }
  });
  document.addEventListener("keydown", function (e) {
    if (e.key === "Escape") { if (!$("#productOverlay").hidden) hideOverlay($("#productOverlay")); else if (drawerOpen()) hideOverlay($("#drawerOverlay")); }
    if ((e.key === "Enter" || e.key === " ") && e.target.matches && e.target.matches(".card-img[data-open]")) { e.preventDefault(); openProduct(e.target.getAttribute("data-open")); }
    if (!$("#productOverlay").hidden) { if (e.key === "ArrowRight") goSlide(curSlide() + 1); if (e.key === "ArrowLeft") goSlide(curSlide() - 1); }
  });
  $("#bagBtn").addEventListener("click", function () { openDrawer("bag"); });
  $("#savedBtn").addEventListener("click", function () { openDrawer("saved"); });
  $("#searchBtn").addEventListener("click", function () { document.getElementById("shop").scrollIntoView({ behavior: "smooth" }); setTimeout(function () { $("#q").focus({ preventScroll: true }); }, 450); });
  $("#q").addEventListener("input", function (e) { state.q = e.target.value; renderGrid(); });
  $("#sort").addEventListener("change", function (e) { state.sort = e.target.value; renderGrid(); });

  /* scroll reveal */
  var io = ("IntersectionObserver" in window) ? new IntersectionObserver(function (es) {
    es.forEach(function (en) { if (en.isIntersecting) { en.target.classList.add("in"); io.unobserve(en.target); } });
  }, { rootMargin: "0px 0px -6% 0px" }) : null;
  function observe() { $$(".rv:not(.in)").forEach(function (n) { if (io) io.observe(n); else n.classList.add("in"); }); }

  renderCats(); renderChips(); renderGrid(); syncCounts();
})();
