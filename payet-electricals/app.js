(function () {
  "use strict";
  var WA = "256752038882";
  var PRODUCTS = [
    { id: "01", cat: "down", name: "3watts LED Down Light for Warm White", price: 15000, note: "LED down light for 3watts. We have them in warm white and white colour." },
    { id: "02", cat: "ceiling", name: "Pendant LED Center Ceiling Light", price: 250000, note: "It changes colours. It has white, warm white and day light." },
    { id: "03", cat: "table", name: "Rechargeable Folding Led Table Lamp", price: 100000, note: "LED rechargeable table lamp. It is foldable with a sensor switch." },
    { id: "04", cat: "outdoor", name: "Outdoor 100watts Flood Light", price: 65000, note: "Outdoor water resistant flood lights for 100 watts." },
    { id: "05", cat: "outdoor", name: "200watts Bright Flood Light", price: 185000, note: "Water resistant outdoor flood light. It is for 200 watts." },
    { id: "06", cat: "outdoor", name: "Straight Outdoor Top Fance Security Light", price: 95000, note: "Top fance security light. It is water resistant." },
    { id: "07", cat: "ceiling", name: "Unique Chandelier Light With Crystals", price: 450000, note: "Perfect light for your house. It is good for the bedroom, living room and more." },
    { id: "08", cat: "ceiling", name: "Star Light Pendant Lamp Holder", price: 135000, note: "Perfect pendant light for your bedroom." },
    { id: "09", cat: "wall", name: "Security Wall Lamp for Plastic", price: 29000, note: "Wall security light for your house. It is plastic." },
    { id: "10", cat: "down", name: "Panel Light for 24watts White for Vallight", price: 55000, note: "LED Vallight panel light for 24watts. It is bright and original." },
    { id: "11", cat: "outdoor", name: "3meters Compound Garden Light With 2arm", price: 700000, note: "Compound garden lights for 2 arms. It is 3 meters long and metallic." },
    { id: "12", cat: "wall", name: "Black and Gold Wall Lamp", price: 85000, note: "Wall lamp holder for your house. We also have them in different colours." },
    { id: "13", cat: "ceiling", name: "Modern Goldish Pendant Lamp Holder", price: 170000, note: "Bedroom lampshade for your house." },
    { id: "14", cat: "strip", name: "Led Purple Strip Light 50 MTRS", price: 140000, note: "LED purple strip light, 50 metres." },
    { id: "15", cat: "ceiling", name: "Restaurants Unique Glass Lamp Holder", price: 135000, note: "Glass pendant lamp holder." },
    { id: "16", cat: "outdoor", name: "Grey Outdoor Wall Lamp Holder", price: 40000, note: "Wall lamp holder for your fence. We have them in grey and black." },
    { id: "17", cat: "outdoor", name: "VIp Outdoor Security Wall Light", price: 140000, note: "Outdoor security wall lights, in different designs." },
    { id: "18", cat: "down", name: "18watts Surface Panel Light", price: 25000, note: "LED surface panel light for 18watts. It gives out bright light." },
    { id: "19", cat: "wall", name: "Soft LED Wall Light", price: 75000, note: "It has white, warm white and cool day." },
    { id: "20", cat: "down", name: "3colour Down Light/ Gypsum Ceiling Spot Light", price: 18000, note: "It changes colours. It has white, warm white and warm." },
    { id: "21", cat: "ceiling", name: "Luxury Classy Chandelier Light", price: 6000000, note: "Chandelier light with a unique design. Nice for a living room with a high ceiling." },
    { id: "22", cat: "ceiling", name: "Hanging /Pendant Light", price: 350000, note: "Pendant LED light that changes colours." },
    { id: "23", cat: "wall", name: "Vintage Wall Lamp", price: 90000, note: "Classy wall lamp holder." },
    { id: "24", cat: "ceiling", name: "Mega Pendant Lamp Holder", price: 250000, note: "Pendant lamp holder for your house." },
    { id: "25", cat: "ceiling", name: "Luxury Ceiling Fitting Centre Light", price: 55000, note: "Ceiling fitting centre light in different designs with a glass and metallic base." },
    { id: "26", cat: "strip", name: "Yellowish Strip Light for 50 MTRS", price: 180000, note: "Yellowish LED strip light. It is 50 meters long." },
    { id: "27", cat: "outdoor", name: "Air Star Waterproof Outdoor Lamp", price: 55000, note: "A grey outdoor wall light for security." },
    { id: "28", cat: "down", name: "Vellomax 6watts Surface Light White Colour", price: 22000, note: "LED surface panel light for 6watts." },
    { id: "29", cat: "wall", name: "Wall Lamp for Led That Changes Colours", price: 85000, note: "Wall light for LED that changes colours." },
    { id: "30", cat: "ceiling", name: "Black Pendant Lamp Shade", price: 95000, note: "Black pendant lampshade for your unique places." }
  ];
  var CATS = [
    ["all", "All"],
    ["ceiling", "Ceiling & pendants"],
    ["down", "Downlights & panels"],
    ["wall", "Wall lights"],
    ["outdoor", "Outdoor & flood"],
    ["strip", "Strip lights"],
    ["table", "Table lamps"]
  ];
  var WAICON = '<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M20.5 3.5A11.8 11.8 0 0 0 12 0 12 12 0 0 0 1.6 17.9L0 24l6.3-1.6A12 12 0 1 0 20.5 3.5zM12 21.9a9.9 9.9 0 0 1-5-1.4l-.4-.2-3.7 1 1-3.6-.2-.4A9.9 9.9 0 1 1 12 21.9zm5.4-7.4c-.3-.1-1.8-.9-2-1s-.5-.1-.7.1-.8 1-1 1.2-.4.2-.7.1a8 8 0 0 1-2.4-1.5 9 9 0 0 1-1.6-2c-.2-.3 0-.5.1-.6l.5-.5.3-.5a.6.6 0 0 0 0-.5c-.1-.1-.7-1.7-1-2.3-.2-.6-.5-.5-.7-.5h-.6a1.2 1.2 0 0 0-.9.4 3.8 3.8 0 0 0-1.2 2.8 6.5 6.5 0 0 0 1.4 3.5 14.8 14.8 0 0 0 5.7 5c2.1.9 2.9.8 3.4.7a2.9 2.9 0 0 0 1.9-1.4 2.4 2.4 0 0 0 .2-1.4c-.1-.1-.3-.2-.6-.3z"/></svg>';
  var $ = function (id) { return document.getElementById(id); };
  var state = { cat: "all", q: "", sort: "def" };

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
  function link(name, price) {
    var t = "Hello Payet Electricals, I would like to order: " + name + " (" + ugx(price) + ").";
    return "https://wa.me/" + WA + "?text=" + encodeURIComponent(t);
  }
  PRODUCTS.forEach(function (it, i) {
    it.idx = i;
    it.key = norm(it.name + " " + (it.note || ""));
  });
  function match(it) {
    if (state.cat !== "all" && it.cat !== state.cat) return false;
    if (state.q) {
      var parts = norm(state.q).split(/\s+/).filter(Boolean);
      for (var i = 0; i < parts.length; i++) if (it.key.indexOf(parts[i]) < 0) return false;
    }
    return true;
  }
  function card(it) {
    return '<article class="card"><div class="ph"><img src="images/' + it.id + '.webp" width="300" height="400" loading="lazy" decoding="async" alt="' + esc(it.name) + '"></div><div class="bd"><h3>' + esc(it.name) + '</h3>' + (it.note ? '<p class="note">' + esc(it.note) + '</p>' : "") + '<p class="price">' + esc(ugx(it.price)) + '</p><a class="order" target="_blank" rel="noopener" href="' + link(it.name, it.price) + '">' + WAICON + 'Order on WhatsApp</a></div></article>';
  }
  function render() {
    var list = PRODUCTS.filter(match);
    if (state.sort !== "def") {
      list = list.slice().sort(function (a, b) {
        return state.sort === "lo" ? a.price - b.price : b.price - a.price;
      });
    }
    $("grid").innerHTML = list.map(card).join("");
    $("empty").hidden = list.length > 0;
    $("emptyWa").href = "https://wa.me/" + WA + "?text=" + encodeURIComponent("Hello Payet Electricals, do you have " + (state.q || "this light") + "?");
    $("count").textContent = list.length + (list.length === 1 ? " light" : " lights");
  }
  function chips() {
    $("chips").innerHTML = CATS.map(function (c) {
      var n = c[0] === "all" ? PRODUCTS.length : PRODUCTS.filter(function (i) { return i.cat === c[0]; }).length;
      return '<button type="button" role="tab" class="chip" data-c="' + c[0] + '" aria-selected="' + (c[0] === state.cat) + '">' + c[1] + '<small>' + n + '</small></button>';
    }).join("");
  }
  $("chips").addEventListener("click", function (e) {
    var b = e.target.closest(".chip");
    if (!b) return;
    state.cat = b.dataset.c;
    chips();
    render();
  });
  $("q").addEventListener("input", function (e) {
    state.q = e.target.value.trim();
    render();
  });
  $("sort").addEventListener("change", function (e) {
    state.sort = e.target.value;
    render();
  });
  chips();
  render();
})();
