(function(){
"use strict";
var WA = "256743182202";
var STORE = "Ross Trading Store";
var PRODUCTS = [
 {
  "id": "p007",
  "cat": "Shelves & Racks",
  "title": "Heavy-Duty Warehouse Steel Storage Rack",
  "price": 900000,
  "desc": "Strong, practical storage for shops, stores and warehouses.",
  "images": [
   "images/p007-1.webp",
   "images/p007-2.webp",
   "images/p007-3.webp",
   "images/p007-4.webp"
  ]
 },
 {
  "id": "p026",
  "cat": "Shelves & Racks",
  "title": "Modern Freestanding Display Rack",
  "price": 600000,
  "desc": "Strong, practical storage for shops, stores and warehouses.",
  "images": [
   "images/p026-1.webp",
   "images/p026-2.webp",
   "images/p026-3.webp",
   "images/p026-4.webp"
  ]
 },
 {
  "id": "p044",
  "cat": "Shelves & Racks",
  "title": "Freestanding Wooden Display Rack",
  "price": 800000,
  "desc": "Strong, practical storage for shops, stores and warehouses.",
  "images": [
   "images/p044-1.webp",
   "images/p044-2.webp",
   "images/p044-3.webp",
   "images/p044-4.webp"
  ]
 },
 {
  "id": "p063",
  "cat": "Shelves & Racks",
  "title": "Heavy-Duty Steel Storage Rack",
  "price": 980000,
  "desc": "Strong, practical storage for shops, stores and warehouses.",
  "images": [
   "images/p063-1.webp",
   "images/p063-2.webp",
   "images/p063-3.webp",
   "images/p063-4.webp"
  ]
 },
 {
  "id": "p100",
  "cat": "Shelves & Racks",
  "title": "Steel Storage Rack",
  "price": 750000,
  "desc": "Strong, practical storage for shops, stores and warehouses.",
  "images": [
   "images/p100-1.webp",
   "images/p100-2.webp",
   "images/p100-3.webp",
   "images/p100-4.webp"
  ]
 },
 {
  "id": "p101",
  "cat": "Shelves & Racks",
  "title": "Heavy-Duty Steel Storage Rack (Black)",
  "price": 750000,
  "desc": "Strong, practical storage for shops, stores and warehouses.",
  "images": [
   "images/p101-1.webp",
   "images/p101-2.webp",
   "images/p101-3.webp"
  ]
 },
 {
  "id": "p060",
  "cat": "Supermarket Equipment",
  "title": "Single-Sided Supermarket Shelving Unit",
  "price": 950000,
  "desc": "Equipment for supermarkets, minimarkets and retail shops.",
  "images": [
   "images/p060-1.webp",
   "images/p060-2.webp",
   "images/p060-3.webp",
   "images/p060-4.webp"
  ]
 },
 {
  "id": "p107",
  "cat": "Supermarket Equipment",
  "title": "Double-Sided Supermarket Shelf Unit",
  "price": 1350000,
  "desc": "Equipment for supermarkets, minimarkets and retail shops.",
  "images": [
   "images/p107-1.webp",
   "images/p107-2.webp",
   "images/p107-3.webp"
  ]
 },
 {
  "id": "p064",
  "cat": "Supermarket Equipment",
  "title": "Supermarket Cashier Table",
  "price": 3000000,
  "desc": "Equipment for supermarkets, minimarkets and retail shops.",
  "images": [
   "images/p064-1.webp",
   "images/p064-2.webp",
   "images/p064-3.webp"
  ]
 },
 {
  "id": "p031",
  "cat": "Supermarket Equipment",
  "title": "Wire Shopping Trolley",
  "price": 650000,
  "desc": "Equipment for supermarkets, minimarkets and retail shops.",
  "images": [
   "images/p031-1.webp",
   "images/p031-2.webp",
   "images/p031-3.webp",
   "images/p031-4.webp"
  ]
 },
 {
  "id": "p078",
  "cat": "Supermarket Equipment",
  "title": "Plastic Shopping Basket",
  "price": 250000,
  "desc": "Equipment for supermarkets, minimarkets and retail shops.",
  "images": [
   "images/p078-1.webp",
   "images/p078-2.webp"
  ]
 },
 {
  "id": "p008",
  "cat": "Office Furniture",
  "title": "Executive Modern Conference Table",
  "price": 2800000,
  "desc": "Office furniture for a neat, professional workspace.",
  "images": [
   "images/p008-1.webp",
   "images/p008-2.webp",
   "images/p008-3.webp",
   "images/p008-4.webp"
  ]
 },
 {
  "id": "p035",
  "cat": "Office Furniture",
  "title": "Executive Office Desk",
  "price": 2350000,
  "desc": "Office furniture for a neat, professional workspace.",
  "images": [
   "images/p035-1.webp",
   "images/p035-2.webp",
   "images/p035-3.webp",
   "images/p035-4.webp"
  ]
 },
 {
  "id": "p108",
  "cat": "Office Furniture",
  "title": "Large L-Shaped Wooden Executive Desk",
  "price": 2150000,
  "desc": "Office furniture for a neat, professional workspace.",
  "images": [
   "images/p108-1.webp",
   "images/p108-2.webp",
   "images/p108-3.webp",
   "images/p108-4.webp"
  ]
 },
 {
  "id": "p113",
  "cat": "Office Furniture",
  "title": "Modern Office Desk",
  "price": 400000,
  "desc": "Office furniture for a neat, professional workspace.",
  "images": [
   "images/p113-1.webp",
   "images/p113-2.webp",
   "images/p113-3.webp",
   "images/p113-4.webp"
  ]
 },
 {
  "id": "p049",
  "cat": "Office Furniture",
  "title": "Portable Wooden Reception Desk",
  "price": 850000,
  "desc": "Office furniture for a neat, professional workspace.",
  "images": [
   "images/p049-1.webp",
   "images/p049-2.webp",
   "images/p049-3.webp",
   "images/p049-4.webp"
  ]
 },
 {
  "id": "p096",
  "cat": "Office Furniture",
  "title": "Office Work Stations",
  "price": 1800000,
  "desc": "Office furniture for a neat, professional workspace.",
  "images": [
   "images/p096-1.webp",
   "images/p096-2.webp",
   "images/p096-3.webp",
   "images/p096-4.webp"
  ]
 },
 {
  "id": "p036",
  "cat": "Cupboards, Lockers & Safes",
  "title": "15-Door Steel Locker Cabinet",
  "price": 1250000,
  "desc": "Secure, organised storage for offices, schools and homes.",
  "images": [
   "images/p036-1.webp",
   "images/p036-2.webp",
   "images/p036-3.webp",
   "images/p036-4.webp"
  ]
 },
 {
  "id": "p062",
  "cat": "Cupboards, Lockers & Safes",
  "title": "12-Door Steel Locker Cabinet",
  "price": 1200000,
  "desc": "Secure, organised storage for offices, schools and homes.",
  "images": [
   "images/p062-1.webp",
   "images/p062-2.webp",
   "images/p062-3.webp"
  ]
 },
 {
  "id": "p033",
  "cat": "Cupboards, Lockers & Safes",
  "title": "Steel-Metal Storage Cabinet",
  "price": 750000,
  "desc": "Secure, organised storage for offices, schools and homes.",
  "images": [
   "images/p033-1.webp",
   "images/p033-2.webp",
   "images/p033-3.webp",
   "images/p033-4.webp"
  ]
 },
 {
  "id": "p084",
  "cat": "Cupboards, Lockers & Safes",
  "title": "Single Steel Storage Cabinet",
  "price": 830000,
  "desc": "Secure, organised storage for offices, schools and homes.",
  "images": [
   "images/p084-1.webp",
   "images/p084-2.webp",
   "images/p084-3.webp"
  ]
 },
 {
  "id": "p015",
  "cat": "Cupboards, Lockers & Safes",
  "title": "Modern Security Digital Safe (Fireproof)",
  "price": 750000,
  "desc": "Secure, organised storage for offices, schools and homes.",
  "images": [
   "images/p015-1.webp",
   "images/p015-2.webp",
   "images/p015-3.webp"
  ]
 },
 {
  "id": "p028",
  "cat": "Cupboards, Lockers & Safes",
  "title": "Fireproof Home-Office Safe Box",
  "price": 1350000,
  "desc": "Secure, organised storage for offices, schools and homes.",
  "images": [
   "images/p028-1.webp",
   "images/p028-2.webp",
   "images/p028-3.webp",
   "images/p028-4.webp"
  ]
 },
 {
  "id": "p029",
  "cat": "Seating",
  "title": "3-Seater Waiting Bench",
  "price": 930000,
  "desc": "Comfortable seating for offices, waiting areas and reception.",
  "images": [
   "images/p029-1.webp",
   "images/p029-2.webp"
  ]
 },
 {
  "id": "p083",
  "cat": "Seating",
  "title": "Modern Cushioned Waiting Bench",
  "price": 750000,
  "desc": "Comfortable seating for offices, waiting areas and reception.",
  "images": [
   "images/p083-1.webp",
   "images/p083-2.webp",
   "images/p083-3.webp"
  ]
 },
 {
  "id": "p090",
  "cat": "Seating",
  "title": "Sleek Modern Waiting Bench",
  "price": 930000,
  "desc": "Comfortable seating for offices, waiting areas and reception.",
  "images": [
   "images/p090-1.webp",
   "images/p090-2.webp",
   "images/p090-3.webp",
   "images/p090-4.webp"
  ]
 },
 {
  "id": "p052",
  "cat": "Seating",
  "title": "Modern 3-Seater Waiting Chair",
  "price": 500000,
  "desc": "Comfortable seating for offices, waiting areas and reception.",
  "images": [
   "images/p052-1.webp",
   "images/p052-2.webp",
   "images/p052-3.webp",
   "images/p052-4.webp"
  ]
 },
 {
  "id": "p057",
  "cat": "Seating",
  "title": "High-Back Executive Office Chair",
  "price": 2150000,
  "desc": "Comfortable seating for offices, waiting areas and reception.",
  "images": [
   "images/p057-1.webp",
   "images/p057-2.webp"
  ]
 },
 {
  "id": "p014",
  "cat": "Seating",
  "title": "Executive Mesh Office Chair",
  "price": 750000,
  "desc": "Comfortable seating for offices, waiting areas and reception.",
  "images": [
   "images/p014-1.webp",
   "images/p014-2.webp",
   "images/p014-3.webp",
   "images/p014-4.webp"
  ]
 },
 {
  "id": "p102",
  "cat": "Seating",
  "title": "Executive Black Ergonomic Mesh Chair",
  "price": 2800000,
  "desc": "Comfortable seating for offices, waiting areas and reception.",
  "images": [
   "images/p102-1.webp",
   "images/p102-2.webp",
   "images/p102-3.webp",
   "images/p102-4.webp"
  ]
 }
];
var STATIC_PRODUCTS = PRODUCTS.map(normalizeStatic);
PRODUCTS = STATIC_PRODUCTS.slice();
var CATS = [];
var SETTINGS = {
  store_name: STORE,
  whatsapp: WA,
  phone_display: "+256 743 182202",
  location: "Kampala, Central Division, Uganda",
  business_hours: "Open 24 hours",
  announcement: "",
  announcement_active: false
};

var $ = function(id){return document.getElementById(id)};
var state = {cat:"All", q:"", cart:{}, cur:null, qty:1};
try { state.cart = JSON.parse(localStorage.getItem("ross_cart_v1")||"{}") || {}; } catch(e){ state.cart = {}; }
var byId = {};

function money(n){ return "UGX " + Number(n||0).toLocaleString("en-US"); }
function wa(text){ return "https://wa.me/" + WA + (text ? "?text=" + encodeURIComponent(text) : ""); }
function esc(s){ return String(s==null?"":s).replace(/[&<>"]/g,function(c){return {"&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;"}[c]}); }
function saveCart(){ try{ localStorage.setItem("ross_cart_v1", JSON.stringify(state.cart)); }catch(e){} }
function toast(msg){ var t=$("toast"); t.textContent=msg; t.classList.add("show"); clearTimeout(toast.t); toast.t=setTimeout(function(){t.classList.remove("show")},1800); }
function inStock(p){ return !p || p.in_stock !== false; }
function imgSrc(u){ if(!u) return ""; return /^(https?:|data:|blob:)/i.test(u) ? u : u; }
function orderMsg(p, qty){
  qty = qty || 1;
  if(!inStock(p)) return "Hello " + STORE + ", is this available yet: " + p.title + "?";
  return "Hello " + STORE + ", I would like to order: " + p.title + (qty>1 ? " x" + qty : "") + " (" + money(p.price) + (qty>1 ? " each" : "") + "). Please confirm it is available.";
}
function normalizeStatic(p){
  return {
    id: p.id,
    cat: p.cat || "",
    title: p.title || p.name || "",
    price: p.price,
    desc: p.desc || p.description || "",
    images: Array.isArray(p.images) ? p.images : [],
    badge: p.badge || "",
    in_stock: p.in_stock !== false,
    featured: !!p.featured
  };
}
function fromRow(r){
  return {
    id: r.id,
    cat: r.category || "",
    title: r.name || "",
    price: r.price,
    desc: r.description || "",
    images: Array.isArray(r.images) ? r.images : [],
    badge: r.badge || "",
    in_stock: r.in_stock !== false,
    featured: !!r.featured
  };
}
function rebuildIndex(){
  byId = {};
  PRODUCTS.forEach(function(p){ byId[p.id]=p; });
  CATS = ["All"].concat(PRODUCTS.map(function(p){return p.cat}).filter(function(c,i,a){return c && a.indexOf(c)===i}));
  if(CATS.indexOf(state.cat)===-1) state.cat = "All";
  Object.keys(state.cart).forEach(function(k){
    if(!byId[k] || !inStock(byId[k])) delete state.cart[k];
  });
  saveCart();
}
function setText(id, value){ var e=$(id); if(e && value!=null) e.textContent = value; }
function applySettings(){
  STORE = SETTINGS.store_name || STORE;
  WA = String(SETTINGS.whatsapp || WA).replace(/\D/g,"") || WA;
  setText("brandName", STORE);
  setText("heroName", STORE);
  setText("aboutTitle", "About " + STORE);
  setText("footName", STORE);
  setText("heroLoc", SETTINGS.location || "");
  setText("contactLoc", SETTINGS.location || "");
  setText("contactHours", SETTINGS.business_hours || "");
  setText("contactPhone", SETTINGS.phone_display || "");
  setText("footHours", SETTINGS.business_hours || "");
  var loc = SETTINGS.location || "";
  setText("footLoc", loc.split(",")[0] ? loc.split(",")[0].trim() + (loc.indexOf("Uganda")>-1 ? ", Uganda" : "") : loc);
  var city = (loc.split(",")[0] || "Kampala").trim();
  setText("brandLoc", city);
  setText("factCity", city);
  var hours = SETTINGS.business_hours || "";
  setText("factHours", /24/.test(hours) ? "24 hours" : hours);
  var hello = "Hello " + STORE + ", I saw your online shop and I would like to ask about your products.";
  ["heroWa","fab","emptyWa","contactWa"].forEach(function(id){ var e=$(id); if(e) e.href = wa(hello); });
  var an = $("announce");
  if(an){
    var show = SETTINGS.announcement_active && String(SETTINGS.announcement||"").trim();
    an.hidden = !show;
    an.textContent = show ? String(SETTINGS.announcement).trim() : "";
  }
}
function closestEl(el, sel){
  if(!el) return null;
  if(el.closest) return el.closest(sel);
  var node = el;
  while(node && node.nodeType === 1){
    if(sel.charAt(0) === "." ){
      if((" " + (node.className || "") + " ").indexOf(" " + sel.slice(1) + " ") > -1) return node;
    } else if(sel.charAt(0) === "["){
      var attr = sel.slice(1, -1);
      if(node.getAttribute && node.getAttribute(attr) != null) return node;
    } else if(String(node.tagName || "").toLowerCase() === sel.toLowerCase()){
      return node;
    }
    node = node.parentNode;
  }
  return null;
}
function restUrl(path){
  var cfg = window.ROSS_CONFIG || {};
  return String(cfg.SUPABASE_URL || "").replace(/\/$/, "") + "/rest/v1/" + path;
}
function applyLiveSettings(row){
  if(!row) return;
  SETTINGS = {
    store_name: row.store_name || SETTINGS.store_name,
    whatsapp: row.whatsapp || SETTINGS.whatsapp,
    phone_display: row.phone_display || SETTINGS.phone_display,
    location: row.location || SETTINGS.location,
    business_hours: row.business_hours || SETTINGS.business_hours,
    announcement: row.announcement || "",
    announcement_active: !!row.announcement_active
  };
}
function getJSON(url, timeoutMs, done){
  var cfg = window.ROSS_CONFIG || {};
  var key = cfg.SUPABASE_KEY || "";
  var finished = false;
  var timer = null;
  var xhr = null;
  function finish(err, data){
    if(finished) return;
    finished = true;
    if(timer) clearTimeout(timer);
    if(err && xhr){ try { xhr.abort(); } catch(e){} }
    done(err, data);
  }
  function parseBody(status, text){
    if(status < 200 || status >= 300){
      finish(new Error("http " + status));
      return;
    }
    try { finish(null, JSON.parse(text || "null")); }
    catch(e){ finish(e); }
  }
  timer = setTimeout(function(){ finish(new Error("timeout")); }, timeoutMs || 20000);
  if(window.XMLHttpRequest){
    try {
      xhr = new XMLHttpRequest();
      xhr.open("GET", url, true);
      xhr.setRequestHeader("apikey", key);
      xhr.setRequestHeader("Authorization", "Bearer " + key);
      xhr.setRequestHeader("Accept", "application/json");
      xhr.onreadystatechange = function(){
        if(xhr.readyState !== 4 || finished) return;
        if(!xhr.status){ finish(new Error("network")); return; }
        parseBody(xhr.status, xhr.responseText);
      };
      xhr.onerror = function(){ finish(new Error("network")); };
      xhr.ontimeout = function(){ finish(new Error("timeout")); };
      xhr.timeout = timeoutMs || 20000;
      xhr.send(null);
    } catch(e){ finish(e); }
    return;
  }
  if(window.fetch){
    var opts = {
      method: "GET",
      headers: {
        apikey: key,
        Authorization: "Bearer " + key,
        Accept: "application/json"
      }
    };
    fetch(url, opts).then(function(res){
      return res.text().then(function(text){ parseBody(res.status, text); });
    }).catch(function(err){ finish(err || new Error("network")); });
    return;
  }
  finish(new Error("offline"));
}
function getJSONRetry(url, timeoutMs, attempts, done){
  getJSON(url, timeoutMs, function(err, data){
    if(!err){ done(null, data); return; }
    if(attempts <= 1){ done(err); return; }
    setTimeout(function(){ getJSONRetry(url, timeoutMs, attempts - 1, done); }, 700);
  });
}
function loadLive(done){
  var cfg = window.ROSS_CONFIG || {};
  if(!cfg.SUPABASE_URL || !cfg.SUPABASE_KEY){ done(new Error("offline")); return; }
  var left = 2;
  var prodErr = null;
  var prodData = null;
  var setRows = null;
  function step(){
    left -= 1;
    if(left > 0) return;
    if(prodErr){ done(prodErr); return; }
    if(!Array.isArray(prodData)){ done(new Error("bad products")); return; }
    PRODUCTS = prodData.map(fromRow);
    if(Array.isArray(setRows) && setRows.length) applyLiveSettings(setRows[0]);
    else if(setRows && typeof setRows === "object" && !Array.isArray(setRows)) applyLiveSettings(setRows);
    done(null);
  }
  getJSONRetry(
    restUrl("ross_products?select=*&is_active=eq.true&order=sort_order.asc,created_at.asc"),
    20000,
    3,
    function(err, data){ prodErr = err; prodData = data; step(); }
  );
  getJSONRetry(
    restUrl("ross_store_settings?select=*&id=eq.1"),
    20000,
    3,
    function(err, data){ if(!err) setRows = data; step(); }
  );
}

/* chips */
function renderChips(){
  $("chips").innerHTML = CATS.map(function(c){
    return '<button class="chip'+(c===state.cat?' on':'')+'" role="tab" aria-selected="'+(c===state.cat)+'" data-cat="'+esc(c)+'">'+esc(c)+'</button>';
  }).join("");
}
$("chips").addEventListener("click",function(e){
  var b=closestEl(e.target, ".chip"); if(!b) return;
  state.cat=b.getAttribute("data-cat"); renderChips(); renderGrid();
});
$("q").addEventListener("input",function(e){ state.q=e.target.value.trim().toLowerCase(); renderGrid(); });

/* grid */
function matches(p){
  if(state.cat!=="All" && p.cat!==state.cat) return false;
  if(!state.q) return true;
  var hay=(p.title+" "+p.cat+" "+p.desc+" "+(p.badge||"")).toLowerCase();
  return state.q.split(/\s+/).every(function(w){ return hay.indexOf(w)>-1; });
}
function renderGrid(){
  var list=PRODUCTS.filter(matches);
  $("count").textContent = list.length + (list.length===1?" product":" products") + (state.cat!=="All"?" in "+state.cat:"");
  $("empty").hidden = list.length>0;
  $("grid").innerHTML = list.map(function(p,i){
    var cover = imgSrc((p.images||[])[0] || "");
    var oos = !inStock(p);
    return '<article class="card'+(oos?' oos':'')+'">'+
      '<a class="c-img" href="#" data-open="'+esc(p.id)+'" aria-label="View '+esc(p.title)+'">'+
        (cover ? '<img src="'+esc(cover)+'" alt="'+esc(p.title)+'" '+(i<4?'':'loading="lazy" ')+'decoding="async">' : '')+
        (p.badge ? '<span class="c-badge">'+esc(p.badge)+'</span>' : '')+
        (oos ? '<span class="c-oos">Out of Stock</span>' : '')+
      '</a>'+
      '<div class="c-body">'+
        '<span class="c-cat">'+esc(p.cat)+'</span>'+
        '<button class="c-title" data-open="'+esc(p.id)+'">'+esc(p.title)+'</button>'+
        '<div class="c-price">'+money(p.price)+'</div>'+
        '<div class="c-act">'+
          '<a class="btn btn-wa" href="'+wa(orderMsg(p))+'" target="_blank" rel="noopener">'+(oos?'Ask on WhatsApp':'Order on WhatsApp')+'</a>'+
          (oos
            ? '<button class="btn btn-outline" disabled>Out of Stock</button>'
            : '<button class="btn btn-outline" data-add="'+esc(p.id)+'">Add to cart</button>')+
        '</div>'+
      '</div></article>';
  }).join("");
}
$("grid").addEventListener("click",function(e){
  var o=closestEl(e.target, "[data-open]");
  if(o){ e.preventDefault(); openProduct(o.getAttribute("data-open")); return; }
  var a=closestEl(e.target, "[data-add]");
  if(a){ addToCart(a.getAttribute("data-add"),1); }
});

function renderCatList(){
  var counts={}; PRODUCTS.forEach(function(p){counts[p.cat]=(counts[p.cat]||0)+1});
  $("catList").innerHTML = CATS.slice(1).map(function(c){ return '<li>'+esc(c)+'<span>'+counts[c]+' items</span></li>'; }).join("");
}

/* modal helpers */
function lock(on){ document.body.classList.toggle("lock",on); }
function openOv(id){ $(id).hidden=false; lock(true); }
function closeOv(id){ $(id).hidden=true; if($("pOverlay").hidden && $("cOverlay").hidden) lock(false); }

/* product detail */
function openProduct(id){
  var p=byId[id]; if(!p) return;
  state.cur=p; state.qty=1;
  $("pTitle").textContent=p.title; $("pCat").textContent=p.cat; $("pPrice").textContent=money(p.price);
  $("pDesc").textContent=(p.desc||"")+" Message us on WhatsApp to confirm stock and the final price.";
  var badge=$("pBadge");
  if(p.badge){ badge.hidden=false; badge.textContent=p.badge; } else { badge.hidden=true; badge.textContent=""; }
  var stock=$("pStock"); stock.hidden = inStock(p);
  var imgs = (p.images||[]).map(imgSrc);
  $("gMain").src=imgs[0] || ""; $("gMain").alt=p.title;
  $("gThumbs").innerHTML = imgs.length>1 ? imgs.map(function(src,i){ return '<button class="'+(i===0?'on':'')+'" data-img="'+i+'" aria-label="Photo '+(i+1)+'"><img src="'+esc(src)+'" alt=""></button>'; }).join("") : "";
  syncDetail();
  openOv("pOverlay"); $("pOverlay").querySelector(".sheet").scrollTop=0;
}
function syncDetail(){
  var p=state.cur; if(!p) return;
  $("pQty").textContent=state.qty; $("pWa").href=wa(orderMsg(p,state.qty));
  $("pWa").textContent = inStock(p) ? "Order on WhatsApp" : "Ask on WhatsApp";
  $("pAdd").disabled = !inStock(p);
  $("pAdd").textContent = inStock(p) ? "Add to cart" : "Out of Stock";
  $("pMinus").disabled = !inStock(p);
  $("pPlus").disabled = !inStock(p);
}
$("gThumbs").addEventListener("click",function(e){
  var b=closestEl(e.target, "button"); if(!b) return;
  var i=+b.getAttribute("data-img"); $("gMain").src=imgSrc(state.cur.images[i]);
  [].forEach.call($("gThumbs").children,function(c,j){ c.classList.toggle("on",j===i); });
});
$("pMinus").addEventListener("click",function(){ if(state.qty>1){state.qty--; syncDetail();} });
$("pPlus").addEventListener("click",function(){ if(state.qty<99){state.qty++; syncDetail();} });
$("pAdd").addEventListener("click",function(){ if(!state.cur || !inStock(state.cur)) return; addToCart(state.cur.id,state.qty); closeOv("pOverlay"); });
$("pClose").addEventListener("click",function(){ closeOv("pOverlay"); });
$("pOverlay").addEventListener("click",function(e){ if(e.target===this) closeOv("pOverlay"); });

/* cart */
function cartItems(){ return Object.keys(state.cart).map(function(id){ return {p:byId[id],q:state.cart[id]}; }).filter(function(i){ return i.p; }); }
function addToCart(id,q){
  var p=byId[id];
  if(!p || !inStock(p)){ toast("This item is out of stock"); return; }
  state.cart[id]=Math.min(99,(state.cart[id]||0)+q); saveCart(); renderCart(); toast("Added to cart");
}
function renderCart(){
  var items=cartItems(), n=0, total=0;
  items.forEach(function(i){ n+=i.q; total+=i.q*(i.p.price||0); });
  var cc=$("cartCount"); cc.textContent=n; cc.classList.toggle("zero",n===0);
  $("cTotal").textContent=money(total);
  $("cFoot").style.display=items.length?"grid":"none";
  if(!items.length){
    $("cBody").innerHTML='<div class="d-empty"><p><b>Your cart is empty.</b></p><p>Add products from the shop and send them all to us in one WhatsApp message.</p></div>';
    return;
  }
  $("cBody").innerHTML=items.map(function(i){
    return '<div class="line"><img src="'+esc(imgSrc((i.p.images||[])[0]||""))+'" alt="">'+
      '<div><div class="l-t">'+esc(i.p.title)+'</div><div class="l-p">'+money(i.p.price)+' each</div>'+
      (inStock(i.p)?'':'<div class="l-oos">Out of Stock</div>')+
      '<div class="l-row"><div class="qty"><button data-dec="'+esc(i.p.id)+'" aria-label="Less">&minus;</button><b>'+i.q+'</b><button data-inc="'+esc(i.p.id)+'" aria-label="More">+</button></div><span class="l-sub">'+money(i.q*(i.p.price||0))+'</span></div>'+
      '<button class="l-rm" data-rm="'+esc(i.p.id)+'">Remove</button></div></div>';
  }).join("");
  var lines=items.map(function(i,k){ return (k+1)+". "+i.p.title+" x"+i.q+" - "+money(i.p.price)+" each = "+money(i.q*(i.p.price||0)); });
  var msg="Hello "+STORE+", I would like to order:\n\n"+lines.join("\n")+"\n\nTotal: "+money(total)+"\n\nPlease confirm availability and how to get my order.";
  $("cSend").href=wa(msg);
}
$("cBody").addEventListener("click",function(e){
  var t=closestEl(e.target, "button"); if(!t) return;
  var id;
  if((id=t.getAttribute("data-inc"))){ state.cart[id]=Math.min(99,state.cart[id]+1); }
  else if((id=t.getAttribute("data-dec"))){ state.cart[id]=state.cart[id]-1; if(state.cart[id]<1) delete state.cart[id]; }
  else if((id=t.getAttribute("data-rm"))){ delete state.cart[id]; }
  else return;
  saveCart(); renderCart();
});
$("cClear").addEventListener("click",function(){ state.cart={}; saveCart(); renderCart(); });
$("cartBtn").addEventListener("click",function(){ renderCart(); openOv("cOverlay"); });
$("cClose").addEventListener("click",function(){ closeOv("cOverlay"); });
$("cOverlay").addEventListener("click",function(e){ if(e.target===this) closeOv("cOverlay"); });
document.addEventListener("keydown",function(e){ if(e.key==="Escape"){ closeOv("pOverlay"); closeOv("cOverlay"); } });

function trimVal(id){
  var e = $(id);
  return e ? String(e.value || "").replace(/^\s+|\s+$/g, "") : "";
}
function openExternal(url){
  var w = null;
  try { w = window.open(url, "_blank", "noopener"); } catch(err){ w = null; }
  if(!w) window.location.href = url;
}
function inquiryMessage(){
  var name = trimVal("inqName");
  var biz = trimVal("inqBiz");
  var loc = trimVal("inqLoc");
  var req = trimVal("inqReq");
  return "Hello " + STORE + ", I would like to send a project inquiry.\n\n" +
    "Name: " + name + "\n" +
    "Business Type: " + (biz || "-") + "\n" +
    "Location: " + (loc || "-") + "\n" +
    "Requirement: " + req;
}
function showInquiryMsg(text){
  var msg = $("inqMsg");
  if(!msg) return;
  if(text){ msg.hidden = false; msg.textContent = text; }
  else { msg.hidden = true; msg.textContent = ""; }
}
function bindInquiry(){
  var form = $("inquiryForm");
  if(!form) return;
  form.addEventListener("submit", function(e){
    e.preventDefault();
    var name = trimVal("inqName");
    var req = trimVal("inqReq");
    if(!name || !req){
      var miss = !name && !req
        ? "Please enter your name and requirement."
        : (!name ? "Please enter your name." : "Please describe your requirement.");
      showInquiryMsg(miss);
      return;
    }
    showInquiryMsg("");
    openExternal(wa(inquiryMessage()));
  });
}
function svcStep(){
  var track = $("svcTrack");
  var card = track && track.querySelector ? track.querySelector(".svc-card") : null;
  if(!track || !card) return 280;
  var style = window.getComputedStyle ? window.getComputedStyle(track) : null;
  var gap = 14;
  if(style){
    var raw = style.columnGap || style.gap || "14";
    gap = parseFloat(raw) || 14;
  }
  return card.offsetWidth + gap;
}
function syncSvcNav(){
  var track = $("svcTrack");
  var prev = $("svcPrev");
  var next = $("svcNext");
  if(!track || !prev || !next) return;
  var max = track.scrollWidth - track.clientWidth - 2;
  prev.disabled = track.scrollLeft <= 2;
  next.disabled = track.scrollLeft >= max;
}
function bindServicesSlider(){
  var track = $("svcTrack");
  var prev = $("svcPrev");
  var next = $("svcNext");
  if(!track || !prev || !next) return;
  prev.addEventListener("click", function(){
    track.scrollLeft = Math.max(0, track.scrollLeft - svcStep());
    syncSvcNav();
  });
  next.addEventListener("click", function(){
    track.scrollLeft = track.scrollLeft + svcStep();
    syncSvcNav();
  });
  track.addEventListener("scroll", syncSvcNav);
  if(window.addEventListener) window.addEventListener("resize", syncSvcNav);
  syncSvcNav();
}

function renderAll(){
  applySettings();
  rebuildIndex();
  renderChips();
  renderGrid();
  renderCatList();
  renderCart();
}

applySettings();
bindInquiry();
bindServicesSlider();
$("count").textContent = "Loading products…";
loadLive(function(err){
  if(err) PRODUCTS = STATIC_PRODUCTS.slice();
  renderAll();
});
})();
