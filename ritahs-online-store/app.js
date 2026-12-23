(function () {
  "use strict";

  var WA = "256763363162";
  var CART_KEY = "ritahs-online-store-cart";
  var FILTERS = [
    ["all", "All"],
    ["women", "Women's"],
    ["men", "Men's"],
    ["unisex", "Unisex"],
    ["digital", "Digital"],
    ["analog", "Analog"]
  ];

  var PRODUCTS = [
    {
      id: "mema",
      title: "MEMA Watch",
      price: 85000,
      gender: "women",
      genderLabel: "Women's",
      display: "analog",
      displayLabel: "Analog",
      brand: "MEMA",
      image: "images/01_mema_watch.jpg",
      w: 750,
      h: 1000,
      highlight: "Women's analog quartz with a ribbed metal band. Silver-tone and black finishes are shown.",
      description: "Brand & Movement. MEMA is a budget-friendly fashion watch brand widely sold across Africa, the Middle East, and South Asia, typically powered by standard Japanese quartz movements.\n\nDesign & Finishes. Both watches feature minimalist dials without numbers, paired with flexible ribbed metal bands (often referred to as \"bamboo\" or ribbed mesh straps) and sliding clasps:\n• Left. Polished silver-tone case and strap with a grey sunburst dial and silver-tone hands/markers.\n• Right. Glossy black-plated case and strap with a matte black dial and contrasting gold-tone hands/markers.",
      specs: [
        ["Gender", "Women's"],
        ["Brand", "Other"],
        ["Condition", "Brand New"],
        ["Movement", "Quartz"],
        ["Band Color", "Other"],
        ["Band Material", "Other"],
        ["Case Material", "Other"],
        ["Case Color", "Other"],
        ["Display", "Analog"],
        ["Style", "Casual, Business"],
        ["Features", "Other"],
        ["Exchange Possible", "No"]
      ]
    },
    {
      id: "casio-a158w",
      title: "Casio A158W Vintage Digital Watch",
      price: 110000,
      gender: "women",
      genderLabel: "Women's",
      display: "digital",
      displayLabel: "Digital",
      brand: "Casio",
      image: "images/02_casio_a158w.jpg",
      w: 1071,
      h: 1280,
      highlight: "Compact vintage digital with a stainless-steel bracelet, alarm and chronograph.",
      description: "Dimensions & Weight: Compact case measuring 36.8 × 33.2 × 8.2 mm and weighing roughly 46 g, giving it a slim, lightweight profile that fits comfortably under shirt or jacket cuffs.\n\nCase & Bracelet: Chrome-plated resin case paired with a stainless-steel link bracelet featuring a self-adjustable clasp.\n\nDisplay & Timekeeping: Displays hour, minute, second, AM/PM (or 24-hour format), day of the week (FR in the photo), and date (7 in the photo), with accuracy rated around ±30 seconds per month.",
      specs: [
        ["Gender", "Women's"],
        ["Brand", "Other Brand"],
        ["Condition", "Brand New"],
        ["Band Color", "Other"],
        ["Band Material", "Other"],
        ["Case Material", "Other"],
        ["Case Color", "Other"],
        ["Display", "Digital"],
        ["Style", "Casual, Business"],
        ["Features", "Other"],
        ["Exchange Possible", "No"]
      ]
    },
    {
      id: "wwoor",
      title: "WWOOR Rectangular Gold-Tone Analog Quartz Watch",
      price: 100000,
      gender: "unisex",
      genderLabel: "Unisex",
      display: "both",
      displayLabel: "Analog and Digital",
      brand: "WWOOR",
      image: "images/03_wwoor_gold.jpg",
      w: 554,
      h: 554,
      highlight: "Gold-tone rectangular quartz with a textured dial and day-date window.",
      description: "Case & Finish: Gold-tone rectangular/tonneau-shaped case paired with a matching gold-tone metal link bracelet.\n\nDial Design: Gold-toned dial featuring a textured inner square/grid pattern, crystal-style hour markers, and a day-date window at the 3 o'clock position (showing SUN 8 in the image).\n\nMovement: Battery-powered quartz movement.",
      specs: [
        ["Gender", "Unisex"],
        ["Brand", "Other"],
        ["Condition", "Brand New"],
        ["Movement", "Quartz"],
        ["Band Color", "Other"],
        ["Band Material", "Other"],
        ["Case Material", "Other"],
        ["Case Color", "Other"],
        ["Display", "Analog and Digital"],
        ["Style", "Casual, Business"],
        ["Features", "Other"],
        ["Exchange Possible", "No"]
      ]
    },
    {
      id: "casio-ae1200",
      title: "Casio AE-1200 World Time Digital Watch",
      price: 85000,
      gender: "unisex",
      genderLabel: "Unisex",
      display: "digital",
      displayLabel: "Digital",
      brand: "Casio",
      image: "images/04_casio_ae1200.jpg",
      w: 740,
      h: 1080,
      highlight: "World-time digital with LED illuminator, alarms, stopwatch and 100 m water resistance.",
      description: "Design & Display: Features a retro multi-section digital dial with an analog-style sub-dial, a world map time-zone indicator, and an LED \"Illuminator\" backlight.\n\nWorld Time & Travel Features: Displays time across multiple cities/time zones (31 time zones / 48 cities) with quick city-swapping and daylight saving support.\n\nEveryday Functions: Includes multiple daily/one-time alarms, a stopwatch, a countdown timer, an hourly chime, and a full auto-calendar.\n\nDurability & Battery: Rated for 100-meter (10 bar) water resistance and typically runs on a long-life lithium battery rated for around 10 years (such as a CR2025).",
      specs: [
        ["Gender", "Unisex"],
        ["Brand", "Casio"],
        ["Condition", "Brand New"],
        ["Band Color", "Other"],
        ["Band Material", "Other"],
        ["Case Material", "Other"],
        ["Case Color", "Other"],
        ["Display", "Digital"],
        ["Style", "Casual, Business"],
        ["Features", "Calendar, LED Display, Water Resistant"],
        ["Exchange Possible", "No"]
      ]
    },
    {
      id: "naviforce",
      title: "Naviforce NF9185 Watch",
      price: 150000,
      gender: "men",
      genderLabel: "Men's",
      display: "both",
      displayLabel: "Analog and Digital",
      brand: "Naviforce",
      image: "images/05_naviforce_nf9185.jpg",
      w: 1024,
      h: 1024,
      highlight: "Men's sport quartz with a large case, tachymeter-style bezel and metal bracelet.",
      description: "Design & Case: Bold, sporty large-case design (around 45 mm diameter and 13 mm thickness) featuring a tachymeter-style bezel markings, prominent crown/pusher accents, and a metal link bracelet.\n\nDial & Sub-Dials: Multi-layered textured dial with skeletal/open-heart styling elements, day-of-the-week (MON–SUN) and 24-hour/date sub-dials, and luminous/contrasting hands.\n\nMovement & Battery: Powered by a Japanese quartz movement (such as Epson VX9J) running on an SR927SW watch battery.",
      specs: [
        ["Gender", "Men's"],
        ["Brand", "Naviforce"],
        ["Condition", "Brand New"],
        ["Movement", "Quartz"],
        ["Band Color", "Other"],
        ["Band Material", "Other"],
        ["Case Material", "Other"],
        ["Case Color", "Other"],
        ["Display", "Analog and Digital"],
        ["Style", "Casual, Business"],
        ["Features", "Other"],
        ["Exchange Possible", "No"]
      ]
    }
  ];

  var byId = {};
  PRODUCTS.forEach(function (p) {
    p.key = [
      p.title,
      p.brand,
      p.genderLabel,
      p.displayLabel,
      p.highlight,
      p.description,
      p.specs.map(function (row) { return row.join(" "); }).join(" ")
    ].join(" ").toLowerCase();
    byId[p.id] = p;
  });

  var state = { filter: "all", q: "" };
  var cart = loadCart();
  var lastFocus = null;

  function $(id) { return document.getElementById(id); }
  function ugx(n) { return "UGX " + n.toString().replace(/\B(?=(\d{3})+(?!\d))/g, ","); }
  function esc(s) {
    return String(s).replace(/[&<>"']/g, function (c) {
      return { "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" }[c];
    });
  }
  function nl2p(text) {
    return String(text).split(/\n\n+/).map(function (block) {
      return "<p>" + esc(block).replace(/\n/g, "<br>") + "</p>";
    }).join("");
  }

  function loadCart() {
    try {
      var raw = JSON.parse(localStorage.getItem(CART_KEY) || "{}");
      var next = {};
      Object.keys(raw).forEach(function (id) {
        if (byId[id] && raw[id] > 0) next[id] = Math.min(20, parseInt(raw[id], 10) || 0);
      });
      return next;
    } catch (e) {
      return {};
    }
  }

  function saveCart() {
    try { localStorage.setItem(CART_KEY, JSON.stringify(cart)); } catch (e) {}
  }

  function cartLines() {
    return Object.keys(cart).filter(function (id) { return cart[id] > 0; }).map(function (id) {
      return { p: byId[id], q: cart[id] };
    });
  }

  function cartCount() {
    return cartLines().reduce(function (n, line) { return n + line.q; }, 0);
  }

  function cartTotal() {
    return cartLines().reduce(function (n, line) { return n + line.p.price * line.q; }, 0);
  }

  function waLink(text) {
    return "https://wa.me/" + WA + "?text=" + encodeURIComponent(text);
  }

  function customerBits() {
    var name = ($("custName").value || "").trim();
    var area = ($("custArea").value || "").trim();
    var extra = [];
    if (name) extra.push("Name: " + name);
    if (area) extra.push("Delivery area: " + area);
    return extra;
  }

  function orderText(lines) {
    var rows = lines.map(function (line, i) {
      return (i + 1) + ". " + line.p.title + " × " + line.q + " — " + ugx(line.p.price * line.q);
    });
    var msg = "Hello Ritah's Online Store Ug, I would like to order:\n\n" +
      rows.join("\n") +
      "\n\nSubtotal: " + ugx(cartTotal());
    var extra = customerBits();
    if (extra.length) msg += "\n\n" + extra.join("\n");
    msg += "\n\nPlease confirm availability. Thank you.";
    return msg;
  }

  function singleOrder(p) {
    return waLink("Hello Ritah's Online Store Ug, I would like to order " + p.title + " (" + ugx(p.price) + "). Please confirm availability.");
  }

  function matchesFilter(p) {
    if (state.filter === "all") return true;
    if (state.filter === "women" || state.filter === "men" || state.filter === "unisex") {
      return p.gender === state.filter;
    }
    if (state.filter === "digital") return p.display === "digital" || p.display === "both";
    if (state.filter === "analog") return p.display === "analog" || p.display === "both";
    return true;
  }

  function match(p) {
    if (!matchesFilter(p)) return false;
    if (!state.q) return true;
    var parts = state.q.toLowerCase().split(/\s+/).filter(Boolean);
    for (var i = 0; i < parts.length; i++) {
      if (p.key.indexOf(parts[i]) < 0) return false;
    }
    return true;
  }

  function filterCount(key) {
    if (key === "all") return PRODUCTS.length;
    return PRODUCTS.filter(function (p) {
      var prev = state.filter;
      state.filter = key;
      var ok = matchesFilter(p);
      state.filter = prev;
      return ok;
    }).length;
  }

  function renderPills() {
    $("pills").innerHTML = FILTERS.map(function (c) {
      return '<button type="button" class="pill" role="tab" data-f="' + c[0] + '" aria-selected="' + (c[0] === state.filter) + '">' +
        c[1] + "<small>" + filterCount(c[0]) + "</small></button>";
    }).join("");
  }

  function card(p) {
    return (
      '<article class="card" data-id="' + p.id + '">' +
        '<button class="ph" type="button" data-view="' + p.id + '" aria-label="View details for ' + esc(p.title) + '">' +
          '<img src="' + p.image + '" width="' + p.w + '" height="' + p.h + '" alt="' + esc(p.title) + '" loading="lazy" decoding="async">' +
        "</button>" +
        '<div class="bd">' +
          '<div class="tags"><span>' + esc(p.genderLabel) + "</span><span>" + esc(p.displayLabel) + "</span></div>" +
          "<h3>" + esc(p.title) + "</h3>" +
          '<p class="note">' + esc(p.highlight) + "</p>" +
          '<p class="price">' + ugx(p.price) + "</p>" +
          '<div class="card-actions">' +
            '<button class="btn ghost" type="button" data-view="' + p.id + '">Quick View</button>' +
            '<button class="btn dark add" type="button" data-id="' + p.id + '">Add to Cart</button>' +
            '<a class="btn wa" href="' + singleOrder(p) + '" target="_blank" rel="noopener">Order on WhatsApp</a>' +
          "</div>" +
        "</div>" +
      "</article>"
    );
  }

  function renderGrid() {
    var list = PRODUCTS.filter(match);
    $("grid").innerHTML = list.map(card).join("");
    $("empty").hidden = list.length > 0;
    $("count").textContent = list.length + (list.length === 1 ? " watch" : " watches");
  }

  function renderCart() {
    var lines = cartLines();
    var n = cartCount();
    var countEl = $("cartCount");
    countEl.hidden = n === 0;
    countEl.textContent = String(n);
    $("cartTotal").textContent = ugx(cartTotal());
    var send = $("cartSend");
    if (!lines.length) {
      $("cartBody").innerHTML = '<p class="cart-empty">Your cart is empty. Add a watch from the collection.</p>';
      send.href = waLink("Hello Ritah's Online Store Ug, I found your shop and would like to order a watch.");
      send.setAttribute("aria-disabled", "true");
    } else {
      $("cartBody").innerHTML = lines.map(function (line) {
        return (
          '<div class="cart-item" data-id="' + line.p.id + '">' +
            '<img src="' + line.p.image + '" alt="">' +
            "<div>" +
              "<h3>" + esc(line.p.title) + "</h3>" +
              '<p class="price">' + ugx(line.p.price) + "</p>" +
              '<div class="qty">' +
                '<button type="button" data-act="minus" aria-label="Decrease quantity">−</button>' +
                "<span>" + line.q + "</span>" +
                '<button type="button" data-act="plus" aria-label="Increase quantity">+</button>' +
                '<button type="button" class="remove" data-act="remove" aria-label="Remove ' + esc(line.p.title) + '">Remove</button>' +
              "</div>" +
            "</div>" +
          "</div>"
        );
      }).join("");
      send.href = waLink(orderText(lines));
      send.removeAttribute("aria-disabled");
    }
    saveCart();
  }

  function addToCart(id) {
    cart[id] = Math.min(20, (cart[id] || 0) + 1);
    renderCart();
  }

  function openCart() {
    lastFocus = document.activeElement;
    $("cartDrawer").hidden = false;
    $("cartBackdrop").hidden = false;
    document.body.classList.add("cart-open");
    $("cartClose").focus();
  }

  function closeCart() {
    $("cartDrawer").hidden = true;
    $("cartBackdrop").hidden = true;
    document.body.classList.remove("cart-open");
    if (lastFocus && lastFocus.focus) lastFocus.focus();
    else $("cartOpen").focus();
  }

  function openModal(id) {
    var p = byId[id];
    if (!p) return;
    lastFocus = document.activeElement;
    $("modalBody").innerHTML =
      '<div class="modal-grid">' +
        '<div class="modal-photo"><img src="' + p.image + '" width="' + p.w + '" height="' + p.h + '" alt="' + esc(p.title) + '"></div>' +
        "<div>" +
          '<p class="eyebrow">' + esc(p.genderLabel) + " · " + esc(p.displayLabel) + "</p>" +
          '<h2 id="modalTitle">' + esc(p.title) + "</h2>" +
          '<p class="price">' + ugx(p.price) + "</p>" +
          '<div class="modal-copy">' + nl2p(p.description) + "</div>" +
          '<dl class="specs">' + p.specs.map(function (row) {
            return "<div><dt>" + esc(row[0]) + "</dt><dd>" + esc(row[1]) + "</dd></div>";
          }).join("") + "</dl>" +
        "</div>" +
      "</div>";
    $("modalActions").innerHTML =
      '<button class="btn dark add" type="button" data-id="' + p.id + '">Add to Cart</button>' +
      '<a class="btn wa" href="' + singleOrder(p) + '" target="_blank" rel="noopener">Order on WhatsApp</a>';
    $("productModal").hidden = false;
    $("modalBackdrop").hidden = false;
    document.body.classList.add("modal-open");
    $("modalClose").focus();
  }

  function closeModal() {
    $("productModal").hidden = true;
    $("modalBackdrop").hidden = true;
    document.body.classList.remove("modal-open");
    if (lastFocus && lastFocus.focus) lastFocus.focus();
  }

  $("pills").addEventListener("click", function (e) {
    var b = e.target.closest(".pill");
    if (!b) return;
    state.filter = b.dataset.f;
    renderPills();
    renderGrid();
  });

  $("q").addEventListener("input", function (e) {
    state.q = e.target.value.trim();
    renderGrid();
  });

  $("clearFilters").addEventListener("click", function () {
    state.filter = "all";
    state.q = "";
    $("q").value = "";
    renderPills();
    renderGrid();
  });

  $("grid").addEventListener("click", function (e) {
    var view = e.target.closest("[data-view]");
    if (view) {
      openModal(view.getAttribute("data-view"));
      return;
    }
    var add = e.target.closest(".add");
    if (!add) return;
    addToCart(add.dataset.id);
    add.textContent = "Added";
    setTimeout(function () { add.textContent = "Add to Cart"; }, 900);
  });

  $("modalActions").addEventListener("click", function (e) {
    var add = e.target.closest(".add");
    if (!add) return;
    addToCart(add.dataset.id);
    add.textContent = "Added";
    setTimeout(function () { add.textContent = "Add to Cart"; }, 900);
  });

  $("cartBody").addEventListener("click", function (e) {
    var btn = e.target.closest("button[data-act]");
    if (!btn) return;
    var item = btn.closest(".cart-item");
    var id = item.dataset.id;
    if (btn.dataset.act === "plus") cart[id] = Math.min(20, (cart[id] || 0) + 1);
    if (btn.dataset.act === "minus") cart[id] = Math.max(0, (cart[id] || 0) - 1);
    if (btn.dataset.act === "remove") cart[id] = 0;
    if (!cart[id]) delete cart[id];
    renderCart();
  });

  $("custName").addEventListener("input", renderCart);
  $("custArea").addEventListener("input", renderCart);
  $("cartOpen").addEventListener("click", openCart);
  $("cartClose").addEventListener("click", closeCart);
  $("cartBackdrop").addEventListener("click", closeCart);
  $("modalClose").addEventListener("click", closeModal);
  $("modalBackdrop").addEventListener("click", closeModal);
  $("cartSend").addEventListener("click", function (e) {
    if (!cartCount()) e.preventDefault();
  });

  document.addEventListener("keydown", function (e) {
    if (e.key !== "Escape") return;
    if (document.body.classList.contains("modal-open")) closeModal();
    else if (document.body.classList.contains("cart-open")) closeCart();
  });

  renderPills();
  renderGrid();
  renderCart();
})();
