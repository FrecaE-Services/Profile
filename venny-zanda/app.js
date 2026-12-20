(function () {
  "use strict";

  var WA = "256756697222";
  var CART_KEY = "venny-zanda-cart";
  var CATS = [
    ["all", "All"],
    ["dresses", "Dresses"],
    ["jumpsuits", "Jumpsuits"],
    ["suits", "2-Piece & Suits"]
  ];

  var PRODUCTS = [
    {
      id: "01",
      title: "Brave Soul Women Jumpsuit/Dungaree",
      price: 75000,
      cat: "jumpsuits",
      catLabel: "Jumpsuits",
      image: "images/01-brave-soul-women-jumpsuit-dungaree.webp",
      note: "Classic, elegant and neat jumpsuit with a unique colour and design.",
      meta: ["Size L", "Mauve", "Cotton", "Brand new"]
    },
    {
      id: "02",
      title: "Elegant, Fancy and Luxurious Dress",
      price: 80000,
      cat: "dresses",
      catLabel: "Dresses",
      image: "images/02-elegant-fancy-and-luxurious-dress.webp",
      note: "Poly cotton maxi dress with a smooth, heavy material for leisure or functions.",
      meta: ["Size L", "Pink", "Halterneck", "Brand new"]
    },
    {
      id: "03",
      title: "Stylish Cape Jumpsuit",
      price: 80000,
      cat: "jumpsuits",
      catLabel: "Jumpsuits",
      image: "images/03-stylish-cape-jumpsuit.webp",
      note: "Classy, modest and trendy. Perfect for church, office, functions and events.",
      meta: ["Size XL", "Brown", "Polycotton", "Brand new"]
    },
    {
      id: "04",
      title: "Beach Wear Free Sized Modern Dress",
      price: 75000,
      cat: "dresses",
      catLabel: "Dresses",
      image: "images/04-beach-ware-free-sized-modern-dress.webp",
      note: "Beautiful floral maxi dress, best for photo shoots, beach, outings and parties.",
      meta: ["One size", "Multi", "Sundress", "Brand new"]
    },
    {
      id: "05",
      title: "Classic and Bossy Jumpsuit for All Seasons",
      price: 75000,
      cat: "jumpsuits",
      catLabel: "Jumpsuits",
      image: "images/05-classic-and-bossy-jumpsuit-for-all-seasons.webp",
      note: "Plain, bossy and elegant jumpsuit with a comfortable material.",
      meta: ["Size XL", "White", "Cotton", "Brand new"]
    },
    {
      id: "06",
      title: "A Shirt Dress for Leisure Times, New Arrival",
      price: 50000,
      cat: "dresses",
      catLabel: "Dresses",
      image: "images/06-a-shirt-dress-for-leisure-times-new-arrival.webp",
      note: "A shirt dress for leisure times. New arrival.",
      meta: ["Size M", "Pink", "Cotton", "Brand new"]
    },
    {
      id: "07",
      title: "Sleeveless Button Front Vest Blazer and Wide Leg 2pc",
      price: 75000,
      cat: "suits",
      catLabel: "2-Piece & Suits",
      image: "images/07-sleeveless-button-front-vest-blazer-and-wide-leg-2pc.webp",
      note: "Elegant 2pc maroon suit. Smart, classy and very bossy. Perfect for office, meetings and events.",
      meta: ["Size XL", "Maroon", "2-piece", "Brand new"]
    },
    {
      id: "08",
      title: "Elegant and Classy 2pc for Bossy Women",
      price: 75000,
      cat: "suits",
      catLabel: "2-Piece & Suits",
      image: "images/08-elegant-and-classy-2pc-for-bossy-women.webp",
      note: "Brand new 2pc for classic women, best for functions, photo shoots and events.",
      meta: ["Gray", "2-piece", "Casual", "Brand new"]
    },
    {
      id: "09",
      title: "Bossy and Elegant Suit for Women",
      price: 75000,
      cat: "suits",
      catLabel: "2-Piece & Suits",
      image: "images/09-bossy-and-elegant-suit-for-women.webp",
      note: "Elegant suit for elegant women, good for office, functions and events.",
      meta: ["Size L", "Black", "Suit", "Brand new"]
    },
    {
      id: "10",
      title: "Laura Design Semi Turkey Classy Shift Dress",
      price: 75000,
      cat: "dresses",
      catLabel: "Dresses",
      image: "images/10-laura-design-semi-turkey-classy-shift-dress.webp",
      note: "Elegant yellow and white dress. Smart, classy and comfortable for office, church, lunch and outings.",
      meta: ["Size L", "Multi", "Shift", "Brand new"]
    }
  ];

  var byId = {};
  PRODUCTS.forEach(function (p) {
    p.key = (p.title + " " + p.note + " " + p.meta.join(" ") + " " + p.catLabel).toLowerCase();
    byId[p.id] = p;
  });

  var state = { cat: "all", q: "" };
  var cart = loadCart();

  function $(id) { return document.getElementById(id); }
  function ugx(n) { return "UGX " + n.toString().replace(/\B(?=(\d{3})+(?!\d))/g, ","); }
  function esc(s) {
    return String(s).replace(/[&<>"']/g, function (c) {
      return { "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" }[c];
    });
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

  function orderText(lines) {
    var rows = lines.map(function (line, i) {
      return (i + 1) + ". " + line.p.title + " — " + ugx(line.p.price) + (line.q > 1 ? " × " + line.q : "");
    });
    var total = lines.reduce(function (n, line) { return n + line.p.price * line.q; }, 0);
    return "Hello Venny Zanda, I would like to order:\n\n" + rows.join("\n") + "\n\nTotal: " + ugx(total) + "\n\nPlease confirm availability, size and colour.";
  }

  function match(p) {
    if (state.cat !== "all" && p.cat !== state.cat) return false;
    if (!state.q) return true;
    var parts = state.q.toLowerCase().split(/\s+/).filter(Boolean);
    for (var i = 0; i < parts.length; i++) {
      if (p.key.indexOf(parts[i]) < 0) return false;
    }
    return true;
  }

  function renderPills() {
    $("pills").innerHTML = CATS.map(function (c) {
      var n = c[0] === "all" ? PRODUCTS.length : PRODUCTS.filter(function (p) { return p.cat === c[0]; }).length;
      return '<button type="button" class="pill" role="tab" data-c="' + c[0] + '" aria-selected="' + (c[0] === state.cat) + '">' + c[1] + "<small>" + n + "</small></button>";
    }).join("");
  }

  function card(p) {
    var single = waLink("Hello Venny Zanda, I would like to order " + p.title + " (" + ugx(p.price) + "). Please confirm availability, size and colour.");
    return (
      '<article class="card" data-id="' + p.id + '">' +
        '<div class="ph"><img src="' + p.image + '" width="620" height="827" alt="' + esc(p.title) + '" loading="lazy" decoding="async"></div>' +
        '<div class="bd">' +
          '<span class="tag">' + esc(p.catLabel) + "</span>" +
          "<h3>" + esc(p.title) + "</h3>" +
          '<p class="note">' + esc(p.note) + "</p>" +
          '<div class="meta">' + p.meta.map(function (m) { return "<span>" + esc(m) + "</span>"; }).join(" · ") + "</div>" +
          '<p class="price">' + ugx(p.price) + "</p>" +
          '<div class="card-actions">' +
            '<button class="btn ghost add" type="button" data-id="' + p.id + '">Add to cart</button>' +
            '<a class="btn primary" href="' + single + '" target="_blank" rel="noopener">Order on WhatsApp</a>' +
          "</div>" +
        "</div>" +
      "</article>"
    );
  }

  function renderGrid() {
    var list = PRODUCTS.filter(match);
    $("grid").innerHTML = list.map(card).join("");
    $("empty").hidden = list.length > 0;
    $("count").textContent = list.length + (list.length === 1 ? " piece" : " pieces");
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
      $("cartBody").innerHTML = '<p class="cart-empty">Your cart is empty. Add a dress, jumpsuit or suit from the collection.</p>';
      send.href = waLink("Hello Venny Zanda, I found your shop and would like to order.");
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

  function openCart() {
    $("cartDrawer").hidden = false;
    $("cartBackdrop").hidden = false;
    document.body.classList.add("cart-open");
    $("cartClose").focus();
  }

  function closeCart() {
    $("cartDrawer").hidden = true;
    $("cartBackdrop").hidden = true;
    document.body.classList.remove("cart-open");
    $("cartOpen").focus();
  }

  $("pills").addEventListener("click", function (e) {
    var b = e.target.closest(".pill");
    if (!b) return;
    state.cat = b.dataset.c;
    renderPills();
    renderGrid();
  });

  $("q").addEventListener("input", function (e) {
    state.q = e.target.value.trim();
    renderGrid();
  });

  $("clearFilters").addEventListener("click", function () {
    state.cat = "all";
    state.q = "";
    $("q").value = "";
    renderPills();
    renderGrid();
  });

  $("grid").addEventListener("click", function (e) {
    var b = e.target.closest(".add");
    if (!b) return;
    var id = b.dataset.id;
    cart[id] = (cart[id] || 0) + 1;
    renderCart();
    b.textContent = "Added";
    setTimeout(function () { b.textContent = "Add to cart"; }, 900);
  });

  $("cartBody").addEventListener("click", function (e) {
    var btn = e.target.closest("button[data-act]");
    if (!btn) return;
    var item = btn.closest(".cart-item");
    var id = item.dataset.id;
    if (btn.dataset.act === "plus") cart[id] = (cart[id] || 0) + 1;
    if (btn.dataset.act === "minus") cart[id] = Math.max(0, (cart[id] || 0) - 1);
    if (!cart[id]) delete cart[id];
    renderCart();
  });

  $("cartOpen").addEventListener("click", openCart);
  $("cartClose").addEventListener("click", closeCart);
  $("cartBackdrop").addEventListener("click", closeCart);
  document.addEventListener("keydown", function (e) {
    if (e.key === "Escape" && document.body.classList.contains("cart-open")) closeCart();
  });

  renderPills();
  renderGrid();
  renderCart();
})();
