(function () {
  "use strict";

  var WA = "256755525306";
  var STORE_KEY = "carpet-corner-cart";
  var PRODUCTS = [
    {
      id: "turf",
      cat: "turf",
      name: "White Artificial Turf (White Grass)",
      price: 40000,
      image: "images/01_white-artificial-turf.webp",
      w: 620,
      h: 1102,
      note: "We have quality grass carpets at affordable prices in different colors: green, white, red, black, purple and blue.",
      meta: "Brand new · Artificial grass · Polyethylene · 100 × 100"
    },
    {
      id: "woolen",
      cat: "carpets",
      name: "Woolen Carpets (Pulpits & Halls)",
      price: 25000,
      image: "images/02_woolen-carpets.webp",
      w: 620,
      h: 827,
      note: "Quality wall to wall woollen carpets available in different colours. We do carpet fittings as well.",
      meta: "Brand new · Wall-to-wall wool carpets"
    },
    {
      id: "rugs",
      cat: "carpets",
      name: "Center Rugs (Center Table)",
      price: 150000,
      image: "images/03_center-rugs.webp",
      w: 620,
      h: 826,
      note: "Center rugs in center tables (small sizes), medium and large sizes available.",
      meta: "Brand new · Rugs · Rectangle · Modern"
    },
    {
      id: "checked",
      cat: "carpets",
      name: "Blue Checked Carpets",
      price: 35000,
      image: "images/04_blue-checked-carpets.webp",
      w: 620,
      h: 826,
      note: "Quality checked carpets in different colours available.",
      meta: "Brand new · Checked carpets"
    },
    {
      id: "wallpaper",
      cat: "wallpapers",
      name: "Wallpaper Rolls",
      price: 50000,
      image: "images/05_wallpapers-rolls.webp",
      w: 620,
      h: 827,
      note: "We have good wallpapers in different designs.",
      meta: "Brand new · Wallpaper rolls"
    }
  ];
  var CATS = [
    ["all", "All"],
    ["carpets", "Carpets & Rugs"],
    ["turf", "Artificial Turf"],
    ["wallpapers", "Wallpapers"]
  ];

  var $ = function (id) { return document.getElementById(id); };
  var state = { cat: "all", q: "" };
  var cart = loadCart();

  function esc(s) {
    return String(s).replace(/[&<>"']/g, function (c) {
      return { "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" }[c];
    });
  }
  function norm(s) {
    return String(s).normalize("NFD").replace(/[\u0300-\u036f]/g, "").toLowerCase();
  }
  function ugx(n) {
    return "UGX " + n.toString().replace(/\B(?=(\d{3})+(?!\d))/g, ",");
  }
  function waLink(text) {
    return "https://wa.me/" + WA + "?text=" + encodeURIComponent(text);
  }
  function productById(id) {
    for (var i = 0; i < PRODUCTS.length; i++) if (PRODUCTS[i].id === id) return PRODUCTS[i];
    return null;
  }
  function loadCart() {
    try {
      var raw = JSON.parse(localStorage.getItem(STORE_KEY) || "{}");
      return raw && typeof raw === "object" ? raw : {};
    } catch (e) {
      return {};
    }
  }
  function saveCart() {
    localStorage.setItem(STORE_KEY, JSON.stringify(cart));
  }
  function cartCount() {
    return Object.keys(cart).reduce(function (sum, id) { return sum + cart[id]; }, 0);
  }
  function cartTotal() {
    return Object.keys(cart).reduce(function (sum, id) {
      var p = productById(id);
      return p ? sum + p.price * cart[id] : sum;
    }, 0);
  }
  function cartMessage() {
    var lines = ["Hello The Carpet Corner, I would like to order:"];
    Object.keys(cart).forEach(function (id) {
      var p = productById(id);
      if (!p) return;
      lines.push("- " + cart[id] + " × " + p.name + " (" + ugx(p.price) + ")");
    });
    lines.push("Total: " + ugx(cartTotal()));
    return lines.join("\n");
  }

  PRODUCTS.forEach(function (p) {
    p.key = norm(p.name + " " + p.note + " " + p.meta);
  });

  function match(p) {
    if (state.cat !== "all" && p.cat !== state.cat) return false;
    if (!state.q) return true;
    var parts = norm(state.q).split(/\s+/).filter(Boolean);
    for (var i = 0; i < parts.length; i++) if (p.key.indexOf(parts[i]) < 0) return false;
    return true;
  }

  function renderPills() {
    $("pills").innerHTML = CATS.map(function (c) {
      return '<button type="button" class="pill" role="tab" data-c="' + c[0] + '" aria-selected="' + (c[0] === state.cat) + '">' + c[1] + "</button>";
    }).join("");
  }

  function renderGrid() {
    var list = PRODUCTS.filter(match);
    $("grid").innerHTML = list.map(function (p) {
      var order = waLink("Hello The Carpet Corner, I would like to order " + p.name + " (" + ugx(p.price) + ").");
      return (
        '<article class="card">' +
          '<div class="ph"><img src="' + p.image + '" width="' + p.w + '" height="' + p.h + '" alt="' + esc(p.name) + '"></div>' +
          '<div class="bd">' +
            "<h3>" + esc(p.name) + "</h3>" +
            '<p class="meta">' + esc(p.meta) + "</p>" +
            '<p class="note">' + esc(p.note) + "</p>" +
            '<p class="price">' + ugx(p.price) + "</p>" +
            '<div class="card-actions">' +
              '<button class="btn btn-primary" type="button" data-add="' + p.id + '">Add to cart</button>' +
              '<a class="btn btn-wa" target="_blank" rel="noopener" href="' + order + '">Order on WhatsApp</a>' +
            "</div>" +
          "</div>" +
        "</article>"
      );
    }).join("");
    $("empty").hidden = list.length > 0;
    $("resultCount").textContent = list.length + (list.length === 1 ? " product" : " products");
  }

  function renderCart() {
    $("cartCount").textContent = String(cartCount());
    var ids = Object.keys(cart).filter(function (id) { return cart[id] > 0 && productById(id); });
    if (!ids.length) {
      $("cartBody").innerHTML = '<p class="cart-empty">Your cart is empty. Add a listed product to order on WhatsApp.</p>';
      $("cartTotal").textContent = ugx(0);
      $("cartCheckout").setAttribute("aria-disabled", "true");
      $("cartCheckout").href = waLink("Hello The Carpet Corner, I would like to enquire about your carpets.");
      return;
    }
    $("cartBody").innerHTML = ids.map(function (id) {
      var p = productById(id);
      return (
        '<div class="cart-item">' +
          '<img src="' + p.image + '" alt="">' +
          "<div><strong>" + esc(p.name) + "</strong><div>" + ugx(p.price) + "</div>" +
          '<div class="qty"><button type="button" data-dec="' + id + '" aria-label="Decrease ' + esc(p.name) + '">−</button><span>' + cart[id] + '</span><button type="button" data-inc="' + id + '" aria-label="Increase ' + esc(p.name) + '">+</button></div></div>' +
          "<strong>" + ugx(p.price * cart[id]) + "</strong>" +
        "</div>"
      );
    }).join("");
    $("cartTotal").textContent = ugx(cartTotal());
    $("cartCheckout").removeAttribute("aria-disabled");
    $("cartCheckout").href = waLink(cartMessage());
  }

  function openCart() {
    $("cartDrawer").hidden = false;
    $("cartBackdrop").hidden = false;
    $("cartClose").focus();
  }
  function closeCart() {
    $("cartDrawer").hidden = true;
    $("cartBackdrop").hidden = true;
    $("cartOpen").focus();
  }

  $("pills").addEventListener("click", function (e) {
    var b = e.target.closest(".pill");
    if (!b) return;
    state.cat = b.dataset.c;
    renderPills();
    renderGrid();
  });
  $("search").addEventListener("input", function (e) {
    state.q = e.target.value.trim();
    renderGrid();
  });
  $("grid").addEventListener("click", function (e) {
    var b = e.target.closest("[data-add]");
    if (!b) return;
    var id = b.getAttribute("data-add");
    cart[id] = (cart[id] || 0) + 1;
    saveCart();
    renderCart();
    openCart();
  });
  $("cartBody").addEventListener("click", function (e) {
    var inc = e.target.closest("[data-inc]");
    var dec = e.target.closest("[data-dec]");
    if (inc) cart[inc.getAttribute("data-inc")] += 1;
    if (dec) {
      var id = dec.getAttribute("data-dec");
      cart[id] -= 1;
      if (cart[id] <= 0) delete cart[id];
    }
    if (inc || dec) {
      saveCart();
      renderCart();
    }
  });
  $("cartOpen").addEventListener("click", openCart);
  $("cartClose").addEventListener("click", closeCart);
  $("cartBackdrop").addEventListener("click", closeCart);
  document.addEventListener("keydown", function (e) {
    if (e.key === "Escape" && !$("cartDrawer").hidden) closeCart();
  });
  $("cartCheckout").addEventListener("click", function (e) {
    if (!cartCount()) e.preventDefault();
  });

  renderPills();
  renderGrid();
  renderCart();
})();
