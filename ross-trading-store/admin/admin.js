/* Ross Trading Store admin dashboard */
(function () {
  "use strict";

  var C = window.ROSS_CONFIG || {};
  var ADMIN_ID = C.ADMIN_USER_ID || "db6a2c2b-4a7f-421f-ac51-b2412fdc50d5";
  var SHOP = C.SHOP || "ross-trading-store";
  var BUCKET = C.BUCKET || "ross-product-images";
  var MAX_BYTES = C.MAX_IMAGE_BYTES || 5 * 1024 * 1024;
  var ALLOWED = C.ALLOWED_IMAGE_TYPES || ["image/jpeg", "image/png", "image/webp", "image/gif"];
  var AUTH_MSG = "This account is not authorized for Ross Trading Store";

  var $ = function (id) { return document.getElementById(id); };
  var app = $("app");
  var sb = null;
  var tab = "products";
  var products = [];
  var settings = {};
  var pSearch = "";
  var pCat = "all";

  function esc(s) {
    return String(s == null ? "" : s).replace(/[&<>"']/g, function (c) {
      return { "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" }[c];
    });
  }
  function toast(t) {
    var e = $("toast");
    e.textContent = t;
    e.classList.add("show");
    clearTimeout(toast.t);
    toast.t = setTimeout(function () { e.classList.remove("show"); }, 2200);
  }
  function money(n) {
    if (n == null || n === "") return "No price";
    return "UGX " + Number(n).toLocaleString("en-US");
  }
  function intOrNull(v) {
    v = String(v == null ? "" : v).replace(/[^\d]/g, "");
    return v === "" ? null : parseInt(v, 10);
  }
  function previewSrc(u) {
    if (!u) return "";
    if (/^(https?:|data:|blob:)/i.test(u)) return u;
    return "../" + String(u).replace(/^\.?\//, "");
  }
  function isStorageUrl(u) {
    return typeof u === "string" && u.indexOf("/storage/v1/object/public/" + BUCKET + "/") !== -1;
  }
  function storagePathFromUrl(u) {
    var marker = "/storage/v1/object/public/" + BUCKET + "/";
    var i = String(u).indexOf(marker);
    return i === -1 ? "" : decodeURIComponent(String(u).slice(i + marker.length).split("?")[0]);
  }
  function isAuthorized(user) {
    if (!user) return false;
    if (user.id === ADMIN_ID) return true;
    return !!(user.app_metadata && user.app_metadata.shop === SHOP);
  }
  function cats() {
    var seen = {};
    var list = [];
    products.forEach(function (p) {
      var c = (p.category || "").trim();
      if (c && !seen[c]) { seen[c] = true; list.push(c); }
    });
    return list.sort(function (a, b) { return a.localeCompare(b); });
  }
  function nextId() {
    return "p-" + Date.now();
  }

  function client() {
    if (sb) return sb;
    if (!window.supabase || !C.SUPABASE_URL || !C.SUPABASE_KEY) {
      throw new Error("Could not connect to the shop database. Check your internet and refresh.");
    }
    sb = window.supabase.createClient(C.SUPABASE_URL, C.SUPABASE_KEY);
    return sb;
  }
  function chk(r) {
    if (r.error) throw new Error(r.error.message);
    return r.data;
  }

  async function rejectUnauthorized() {
    try { await client().auth.signOut(); } catch (e) {}
    loginView(AUTH_MSG);
  }

  async function boot() {
    try {
      if (!window.supabase) {
        app.innerHTML = '<div class="login"><div class="card"><p class="err">Could not load the login library. Check your internet and refresh.</p><button class="btn wide" onclick="location.reload()">Try again</button></div></div>';
        return;
      }
      var sessionRes = await client().auth.getSession();
      var session = sessionRes.data && sessionRes.data.session;
      if (!session) return loginView();
      if (!isAuthorized(session.user)) return rejectUnauthorized();
      await loadAll();
      render();
    } catch (e) {
      app.innerHTML = '<div class="login"><div class="card"><p class="err">' + esc(e.message) + '</p><button class="btn wide" onclick="location.reload()">Try again</button></div><p class="muted" style="text-align:center;margin-top:10px"><a href="../">View Store</a></p></div>';
    }
  }

  function lastEmail() {
    try { return localStorage.getItem("ross-admin-email") || ""; } catch (e) { return ""; }
  }

  function loginView(msg) {
    app.innerHTML =
      '<div class="login">' +
        '<div class="login-brand"><div class="logo">R</div><h1>Ross Trading Store</h1><p>Shop admin</p></div>' +
        '<div class="card">' +
          '<form id="lf">' +
            '<label for="le">Email</label>' +
            '<input id="le" type="email" inputmode="email" autocomplete="username" autocapitalize="off" spellcheck="false" value="' + esc(lastEmail()) + '" required>' +
            '<label for="lp">Password</label>' +
            '<div class="pw"><input id="lp" type="password" autocomplete="current-password" required><button type="button" class="eye" id="lshow" aria-label="Show password">Show</button></div>' +
            '<button class="btn accent wide" style="margin-top:16px" id="lb" type="submit">Log in</button>' +
            '<div class="err" id="lerr">' + esc(msg || "") + "</div>" +
          "</form>" +
        "</div>" +
        '<p class="muted" style="text-align:center;margin-top:12px"><a href="../">View Store</a></p>' +
      "</div>";
    $("lshow").onclick = function () {
      var i = $("lp");
      var on = i.type === "password";
      i.type = on ? "text" : "password";
      $("lshow").textContent = on ? "Hide" : "Show";
    };
    $("lf").onsubmit = async function (e) {
      e.preventDefault();
      $("lb").disabled = true;
      $("lerr").textContent = "";
      try {
        var em = $("le").value.trim();
        var r = await client().auth.signInWithPassword({ email: em, password: $("lp").value });
        if (r.error) throw new Error(r.error.message);
        var user = r.data && r.data.user;
        if (!isAuthorized(user)) {
          await client().auth.signOut();
          $("lerr").textContent = AUTH_MSG;
          $("lb").disabled = false;
          return;
        }
        try { localStorage.setItem("ross-admin-email", em); } catch (x) {}
        await boot();
      } catch (err) {
        $("lerr").textContent = /invalid login/i.test(err.message) ? "Wrong email or password." : err.message;
        $("lb").disabled = false;
      }
    };
  }

  async function loadAll() {
    var s = client();
    var prodRes = await s.from("ross_products").select("*").order("sort_order", { ascending: true }).order("created_at", { ascending: true });
    products = chk(prodRes) || [];
    var setRes = await s.from("ross_store_settings").select("*").eq("id", 1).maybeSingle();
    settings = chk(setRes) || {};
  }

  function shell(inner) {
    var t = function (k, l) { return '<button class="tab' + (tab === k ? " on" : "") + '" data-tab="' + k + '">' + l + "</button>"; };
    app.innerHTML =
      '<header><div class="wrap">' +
        '<a class="brand" href="../" aria-label="View store"><span class="logo">R</span><span class="brand-txt"><strong>Ross Trading Store</strong><small>Admin</small></span></a>' +
        '<div class="hdr-actions"><a class="btn sec sm" href="../">View Store</a><button class="btn sec sm" id="logout" type="button">Log out</button></div>' +
      "</div></header>" +
      '<div class="wrap">' +
        '<div class="tabs">' + t("products", "Products (" + products.length + ")") + t("settings", "Store settings") + "</div>" +
        '<div id="view">' + inner + "</div>" +
      "</div>";
    app.querySelectorAll("[data-tab]").forEach(function (b) {
      b.onclick = function () { tab = b.getAttribute("data-tab"); render(); window.scrollTo(0, 0); };
    });
    $("logout").onclick = async function () {
      await client().auth.signOut();
      loginView();
    };
  }

  function render() {
    if (tab === "settings") return settingsView();
    productsView();
  }

  function statsHtml() {
    var active = products.filter(function (p) { return p.is_active !== false; }).length;
    var hidden = products.filter(function (p) { return p.is_active === false; }).length;
    var oos = products.filter(function (p) { return p.in_stock === false; }).length;
    return '<div class="stats">' +
      '<div class="stat"><b>' + products.length + "</b><span>Total products</span></div>" +
      '<div class="stat"><b>' + active + "</b><span>Visible</span></div>" +
      '<div class="stat"><b>' + hidden + "</b><span>Hidden</span></div>" +
      '<div class="stat"><b>' + oos + "</b><span>Out of stock</span></div>" +
      "</div>";
  }

  function filtered() {
    var words = pSearch.toLowerCase().split(/\s+/).filter(Boolean);
    return products.filter(function (p) {
      if (pCat !== "all" && (p.category || "") !== pCat) return false;
      var hay = ((p.name || "") + " " + (p.description || "") + " " + (p.category || "") + " " + (p.badge || "")).toLowerCase();
      return words.every(function (w) { return hay.indexOf(w) !== -1; });
    });
  }

  function productsView() {
    var catOpts = cats().map(function (c) {
      return '<option value="' + esc(c) + '"' + (pCat === c ? " selected" : "") + ">" + esc(c) + "</option>";
    }).join("");
    shell(
      statsHtml() +
      '<button class="btn accent wide" id="addP" type="button" style="margin-bottom:12px">+ Add product</button>' +
      '<div class="toolbar">' +
        '<input id="ps" type="search" placeholder="Search products…" value="' + esc(pSearch) + '" aria-label="Search products">' +
        '<select id="pc" aria-label="Filter by category"><option value="all">All categories</option>' + catOpts + "</select>" +
      "</div>" +
      '<div id="plist"></div>'
    );
    drawList();
    $("addP").onclick = function () { productForm(null); };
    $("ps").oninput = function (e) { pSearch = e.target.value; drawList(); };
    $("pc").onchange = function (e) { pCat = e.target.value; drawList(); };
  }

  function drawList() {
    var list = filtered();
    $("plist").innerHTML = list.length ? list.map(function (p) {
      var img = (p.images || [])[0];
      var inStock = p.in_stock !== false;
      var visible = p.is_active !== false;
      return '<div class="card pcard' + (visible ? "" : " hidden-p") + '" data-id="' + esc(p.id) + '">' +
        '<div class="thumb">' + (img ? '<img src="' + esc(previewSrc(img)) + '" alt="" loading="lazy">' : "") + "</div>" +
        '<div class="pinfo"><div class="pname">' + esc(p.name) + "</div>" +
        '<div class="price">' + esc(money(p.price)) + "</div>" +
        '<div class="row" style="gap:5px;margin-top:4px"><span class="muted">' + esc(p.category || "No category") + "</span>" +
        (inStock ? '<span class="pill in">In stock</span>' : '<span class="pill out">Out of stock</span>') +
        (visible ? "" : '<span class="pill hid">Hidden</span>') +
        (p.featured ? '<span class="pill feat">Featured</span>' : "") +
        (p.badge ? '<span class="pill">' + esc(p.badge) + "</span>" : "") +
        "</div>" +
        '<div class="pactions">' +
          '<button class="toggle' + (inStock ? " on" : " off") + '" type="button" data-act="stock" aria-pressed="' + inStock + '"><span class="dot"></span>' + (inStock ? "In stock" : "Out of stock") + "</button>" +
          '<button class="toggle' + (visible ? " on" : " off") + '" type="button" data-act="visible" aria-pressed="' + visible + '"><span class="dot"></span>' + (visible ? "Visible" : "Hidden") + "</button>" +
          '<button class="btn sm" type="button" data-act="edit">Edit</button>' +
          '<button class="btn sec sm" type="button" data-act="delete">Delete</button>' +
        "</div></div></div>";
    }).join("") : '<p class="empty">No products match this search.</p>';

    $("plist").querySelectorAll("[data-act]").forEach(function (b) {
      b.onclick = async function () {
        var id = b.closest("[data-id]").getAttribute("data-id");
        var p = products.find(function (x) { return x.id === id; });
        if (!p) return;
        if (b.getAttribute("data-act") === "edit") return productForm(p);
        if (b.getAttribute("data-act") === "delete") {
          var ok = await confirmDialog("Delete product?", 'Delete "' + p.name + '"? This cannot be undone. To take it off the shop for now, hide it instead.');
          if (!ok) return;
          b.disabled = true;
          try {
            await deleteProduct(p);
            products = products.filter(function (x) { return x.id !== p.id; });
            toast("Product deleted");
            productsView();
          } catch (e) { toast(e.message); b.disabled = false; }
          return;
        }
        var patch = {};
        if (b.getAttribute("data-act") === "stock") patch.in_stock = p.in_stock === false;
        if (b.getAttribute("data-act") === "visible") patch.is_active = p.is_active === false;
        b.disabled = true;
        try {
          var saved = await saveProduct(Object.assign({}, p, patch));
          Object.assign(p, saved);
          toast(b.getAttribute("data-act") === "stock"
            ? (saved.in_stock === false ? "Marked out of stock" : "Marked in stock")
            : (saved.is_active === false ? "Hidden from the shop" : "Visible on the shop"));
          productsView();
        } catch (e) { toast(e.message); b.disabled = false; }
      };
    });
  }

  function confirmDialog(title, message) {
    return new Promise(function (resolve) {
      var box = $("confirmBox");
      box.innerHTML = "<h2>" + esc(title) + "</h2><p>" + esc(message) + '</p><div class="row" style="justify-content:flex-end">' +
        '<button class="btn sec" type="button" id="cNo">Cancel</button>' +
        '<button class="btn danger" type="button" id="cYes">Delete</button></div>';
      $("confirm").classList.add("open");
      function done(v) {
        $("confirm").classList.remove("open");
        resolve(v);
      }
      $("cNo").onclick = function () { done(false); };
      $("cYes").onclick = function () { done(true); };
      $("confirm").onclick = function (e) { if (e.target === $("confirm")) done(false); };
    });
  }

  function productForm(existing) {
    var isNew = !existing;
    var p = existing ? JSON.parse(JSON.stringify(existing)) : {
      id: "", name: "", category: pCat !== "all" ? pCat : "", price: null, description: "",
      images: [], badge: "", in_stock: true, is_active: true, featured: false,
      sort_order: products.reduce(function (m, x) { return Math.max(m, x.sort_order || 0); }, 0) + 1
    };
    var imgs = (p.images || []).slice();
    var box = $("modalBox");
    var catList = cats();
    var customCat = p.category && catList.indexOf(p.category) === -1;

    function draw() {
      var catSelect = '<select id="fCat"><option value="">No category</option>' +
        catList.map(function (c) { return '<option value="' + esc(c) + '"' + (!customCat && c === p.category ? " selected" : "") + ">" + esc(c) + "</option>"; }).join("") +
        '<option value="__custom__"' + (customCat ? " selected" : "") + ">Custom category…</option></select>" +
        '<input id="fCatCustom" placeholder="Type a new category" value="' + esc(customCat ? p.category : "") + '" style="margin-top:8px' + (customCat ? "" : ";display:none") + '">';
      box.innerHTML =
        '<div class="box-head"><h2>' + (isNew ? "Add product" : "Edit product") + '</h2><button class="x" id="fx" type="button" aria-label="Close">&times;</button></div>' +
        '<label for="fName">Product name</label><input id="fName" value="' + esc(p.name) + '" maxlength="200" placeholder="e.g. Steel Storage Rack">' +
        '<div class="g2"><div><label for="fPrice">Price (UGX)</label><input id="fPrice" inputmode="numeric" placeholder="e.g. 750000" value="' + (p.price == null ? "" : String(p.price)) + '"></div>' +
        '<div><label for="fSort">Sort order</label><input id="fSort" inputmode="numeric" value="' + esc(p.sort_order == null ? 0 : p.sort_order) + '"></div></div>' +
        '<label for="fCat">Category</label>' + catSelect +
        '<label for="fBadge">Badge (optional)</label><input id="fBadge" value="' + esc(p.badge || "") + '" placeholder="e.g. New, Sale">' +
        '<label for="fDesc">Description</label><textarea id="fDesc" rows="4">' + esc(p.description || "") + "</textarea>" +
        '<label class="check"><input type="checkbox" id="fStock"' + (p.in_stock !== false ? " checked" : "") + "> In stock</label>" +
        '<label class="check"><input type="checkbox" id="fActive"' + (p.is_active !== false ? " checked" : "") + "> Visible on the shop</label>" +
        '<label class="check"><input type="checkbox" id="fFeat"' + (p.featured ? " checked" : "") + "> Featured</label>" +
        "<label>Photos (the first photo is the cover)</label>" +
        '<div class="imgs" id="imgs">' + imgs.map(function (u, i) {
          return '<div class="imgbox"><img src="' + esc(previewSrc(u)) + '" alt="">' +
            (i ? '<button type="button" class="coverbtn" data-cover="' + i + '">Cover</button>' : '<span class="first">COVER</span>') +
            '<div class="ctl"><button type="button" data-il="' + i + '" aria-label="Move left">◀</button><button type="button" data-ix="' + i + '" aria-label="Remove">✕</button><button type="button" data-ir="' + i + '" aria-label="Move right">▶</button></div></div>';
        }).join("") +
        '<label class="upl" id="uplLbl">+ Add photos<input type="file" id="fFile" accept="image/jpeg,image/png,image/webp,image/gif" multiple hidden></label></div>' +
        '<p class="muted">JPEG, PNG, WebP or GIF. Max 5 MB each. Relative shop photos stay as images/… paths.</p>' +
        '<div class="err" id="fErr"></div>' +
        '<div class="sticky-actions"><button class="btn accent" id="fSave" type="button" style="flex:1">Save product</button>' +
        (isNew ? "" : '<button class="btn danger" id="fDel" type="button">Delete</button>') + "</div>";

      $("fx").onclick = close;
      $("fCat").onchange = function () {
        customCat = $("fCat").value === "__custom__";
        $("fCatCustom").style.display = customCat ? "" : "none";
        if (customCat) $("fCatCustom").focus();
      };
      box.querySelectorAll("[data-ix]").forEach(function (b) {
        b.onclick = function () { keep(); imgs.splice(+b.getAttribute("data-ix"), 1); draw(); };
      });
      box.querySelectorAll("[data-il]").forEach(function (b) {
        b.onclick = function () {
          keep();
          var i = +b.getAttribute("data-il");
          if (i > 0) { var t = imgs[i - 1]; imgs[i - 1] = imgs[i]; imgs[i] = t; draw(); }
        };
      });
      box.querySelectorAll("[data-ir]").forEach(function (b) {
        b.onclick = function () {
          keep();
          var i = +b.getAttribute("data-ir");
          if (i < imgs.length - 1) { var t = imgs[i + 1]; imgs[i + 1] = imgs[i]; imgs[i] = t; draw(); }
        };
      });
      box.querySelectorAll("[data-cover]").forEach(function (b) {
        b.onclick = function () {
          keep();
          var i = +b.getAttribute("data-cover");
          var item = imgs.splice(i, 1)[0];
          imgs.unshift(item);
          draw();
        };
      });
      $("fFile").onchange = async function (e) {
        keep();
        var files = Array.prototype.slice.call(e.target.files || []);
        if (!files.length) return;
        $("uplLbl").firstChild.textContent = "Uploading…";
        $("fErr").textContent = "";
        for (var i = 0; i < files.length; i++) {
          try { imgs.push(await uploadImage(files[i], p.id || "new")); }
          catch (err) { $("fErr").textContent = err.message; }
        }
        draw();
      };
      $("fSave").onclick = save;
      if ($("fDel")) $("fDel").onclick = del;
    }

    function keep() {
      p.name = $("fName").value;
      p.price = intOrNull($("fPrice").value);
      p.sort_order = intOrNull($("fSort").value);
      if (p.sort_order == null) p.sort_order = 0;
      customCat = $("fCat").value === "__custom__";
      p.category = customCat ? $("fCatCustom").value.trim() : $("fCat").value;
      p.badge = $("fBadge").value.trim();
      p.description = $("fDesc").value;
      p.in_stock = $("fStock").checked;
      p.is_active = $("fActive").checked;
      p.featured = $("fFeat").checked;
    }

    async function save() {
      keep();
      if (!p.name.trim()) { $("fErr").textContent = "Please enter the product name."; return; }
      if (p.name.trim().length > 200) { $("fErr").textContent = "Product name must be 200 characters or fewer."; return; }
      p.name = p.name.trim();
      p.images = imgs;
      if (isNew) p.id = nextId();
      $("fSave").disabled = true;
      $("fSave").textContent = "Saving…";
      try {
        var saved = await saveProduct(p);
        var i = products.findIndex(function (x) { return x.id === saved.id; });
        if (i >= 0) products[i] = saved; else products.push(saved);
        products.sort(function (a, b) { return (a.sort_order || 0) - (b.sort_order || 0) || String(a.created_at || "").localeCompare(String(b.created_at || "")); });
        close();
        toast(isNew ? "Product added" : "Product saved");
        render();
      } catch (e) {
        $("fErr").textContent = e.message;
        $("fSave").disabled = false;
        $("fSave").textContent = "Save product";
      }
    }

    async function del() {
      var ok = await confirmDialog("Delete product?", 'Delete "' + p.name + '"? This cannot be undone.');
      if (!ok) return;
      try {
        await deleteProduct(p);
        products = products.filter(function (x) { return x.id !== p.id; });
        close();
        toast("Product deleted");
        render();
      } catch (e) { $("fErr").textContent = e.message; }
    }

    function close() {
      $("modal").classList.remove("open");
      document.body.style.overflow = "";
    }
    draw();
    $("modal").classList.add("open");
    document.body.style.overflow = "hidden";
    $("modal").scrollTop = 0;
  }

  async function saveProduct(p) {
    var row = {
      id: p.id,
      name: String(p.name || "").trim(),
      category: p.category ? String(p.category).trim() : null,
      price: p.price == null || p.price === "" ? null : Number(p.price),
      description: p.description || "",
      images: Array.isArray(p.images) ? p.images : [],
      badge: p.badge || "",
      in_stock: p.in_stock !== false,
      is_active: p.is_active !== false,
      featured: !!p.featured,
      sort_order: p.sort_order == null ? 0 : Number(p.sort_order)
    };
    return chk(await client().from("ross_products").upsert(row).select().single());
  }

  async function deleteProduct(p) {
    chk(await client().from("ross_products").delete().eq("id", p.id));
    var paths = (p.images || []).filter(isStorageUrl).map(storagePathFromUrl).filter(Boolean);
    if (paths.length) {
      try { await client().storage.from(BUCKET).remove(paths); } catch (e) {}
    }
  }

  async function uploadImage(file, productId) {
    if (ALLOWED.indexOf(file.type) === -1) throw new Error(file.name + " is not a JPEG, PNG, WebP or GIF image.");
    if (file.size > MAX_BYTES) throw new Error(file.name + " is too big (over 5 MB). Pick a smaller photo.");
    var ext = (file.name.split(".").pop() || "jpg").toLowerCase().replace(/[^a-z0-9]/g, "") || "jpg";
    if (file.type === "image/jpeg") ext = "jpg";
    if (file.type === "image/png") ext = "png";
    if (file.type === "image/webp") ext = "webp";
    if (file.type === "image/gif") ext = "gif";
    var path = (productId || "new") + "/" + Date.now() + "-" + Math.random().toString(36).slice(2, 8) + "." + ext;
    var up = await client().storage.from(BUCKET).upload(path, file, { cacheControl: "3600", upsert: false, contentType: file.type });
    if (up.error) throw new Error(up.error.message);
    var pub = client().storage.from(BUCKET).getPublicUrl(path);
    return pub.data.publicUrl;
  }

  function settingsView() {
    shell(
      statsHtml() +
      '<div class="card"><h3>Store settings</h3><p class="muted">These details show on the public shop.</p>' +
      '<label for="sName">Store name</label><input id="sName" value="' + esc(settings.store_name || "") + '">' +
      '<label for="sWa">WhatsApp number (with 256, no +)</label><input id="sWa" inputmode="tel" value="' + esc(settings.whatsapp || "") + '">' +
      '<label for="sPhone">Phone as shown on the shop</label><input id="sPhone" value="' + esc(settings.phone_display || "") + '">' +
      '<label for="sLoc">Location</label><input id="sLoc" value="' + esc(settings.location || "") + '">' +
      '<label for="sHours">Business hours</label><input id="sHours" value="' + esc(settings.business_hours || "") + '">' +
      '<label for="sAnn">Announcement banner text</label><textarea id="sAnn" rows="2" placeholder="Leave empty for no announcement">' + esc(settings.announcement || "") + "</textarea>" +
      '<label class="check"><input type="checkbox" id="sAnnOn"' + (settings.announcement_active ? " checked" : "") + "> Show announcement on the shop</label>" +
      '<div class="err" id="sErr"></div>' +
      '<button class="btn accent wide" id="sSave" type="button" style="margin-top:8px">Save settings</button></div>'
    );
    $("sSave").onclick = async function () {
      var wa = $("sWa").value.replace(/\D/g, "");
      if (wa.charAt(0) === "0") wa = "256" + wa.slice(1);
      if (!/^\d{11,15}$/.test(wa)) { $("sErr").textContent = "WhatsApp number looks wrong. Use the format 256743182202."; return; }
      var row = {
        id: 1,
        store_name: $("sName").value.trim() || "Ross Trading Store",
        whatsapp: wa,
        phone_display: $("sPhone").value.trim(),
        location: $("sLoc").value.trim(),
        business_hours: $("sHours").value.trim(),
        announcement: $("sAnn").value.trim(),
        announcement_active: $("sAnnOn").checked
      };
      $("sSave").disabled = true;
      try {
        settings = chk(await client().from("ross_store_settings").update(row).eq("id", 1).select().single());
        toast("Store settings saved");
        settingsView();
      } catch (e) {
        $("sErr").textContent = e.message;
        $("sSave").disabled = false;
      }
    };
  }

  boot();
})();
