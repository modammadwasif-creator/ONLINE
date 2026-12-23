var NUM = "923327958719";

DATA.forEach(function (p) {
  var bad = function (l) { return /crownix|return policy|^[A-Za-z &]+:$/i.test(l.trim()); };
  p.d = p.d.filter(function (l) { return !bad(l); }); p.f = p.f.filter(function (l) { return !bad(l); });
});
var ORDER = ["Airpods", "Watches", "Ladies Watches", "Couple Watches", "Mobile Cover", "Gadgets", "Men Clothing", "Ladies Clothing", "Ladies Bags"];
var byId = {}; DATA.forEach(function (p) { byId[p.id] = p; });
var cart = [], cat = "All", term = "", sortBy = "", price = "", favOnly = false, hotOnly = false, wish = [], viewed = [], orders = [], compare = [], shown = 12, curP = null, lbI = 0;
var PR = { u1: [1, 1000], r2: [1000, 2000], r3: [2000, 3000], o3: [3000, 1e9] };
var $ = function (id) { return document.getElementById(id); };
var rs = function (n) { return "Rs. " + Number(n).toLocaleString("en-US"); };
function esc(s) { return String(s).replace(/[&<>"']/g, function (c) { return { "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" }[c]; }); }
function waLink(t) { return "https://wa.me/" + NUM + (t ? "?text=" + encodeURIComponent(t) : ""); }
function save() { try { localStorage.setItem("hunain-cart", JSON.stringify(cart)); } catch (e) {} }
function load() {
  try { cart = JSON.parse(localStorage.getItem("hunain-cart") || "[]").filter(function (l) { return byId[l.id]; }); } catch (e) { cart = []; }
  try { wish = JSON.parse(localStorage.getItem("hunain-wish") || "[]").filter(function (id) { return byId[id]; }); } catch (e) { wish = []; }
  try { viewed = JSON.parse(localStorage.getItem("hunain-seen") || "[]").filter(function (id) { return byId[id]; }); } catch (e) { viewed = []; }
  try { orders = JSON.parse(localStorage.getItem("hunain-orders") || "[]").filter(function (o) { return o.items && o.items.every(function (l) { return byId[l.id]; }); }); } catch (e) { orders = []; }
  try { var c = JSON.parse(localStorage.getItem("hunain-cust") || "{}"); $("cName").value = c.n || ""; $("cAddr").value = c.a || ""; } catch (e) {}
}
function off(p) { return p.o > p.p && p.p ? Math.round((p.o - p.p) / p.o * 100) : 0; }
var cats = ORDER.filter(function (c) { return DATA.some(function (p) { return p.c === c; }); });

function buildStatic() {
  $("nProd").textContent = DATA.length;
  var words = ["Airpods", "Watches", "Couple Watches", "Power Banks", "Clothing", "Ladies Bags", "Dream Big Shop Smart", "WhatsApp 03327958719"];
  var one = words.map(function (w) { return "<span>" + w + " &bull;</span>"; }).join("");
  $("marq").innerHTML = one + one + one + one;
  $("fxCats").innerHTML = cats.map(function (c) {
    var l = DATA.filter(function (p) { return p.c === c; });
    return '<button class="fx-cat" type="button" data-pick="' + esc(c) + '"><img src="' + l[0].i[0] + '" alt="" loading="lazy"><span><b>' + esc(c) + "</b>" + l.length + (l.length === 1 ? " product" : " products") + "</span></button>";
  }).join("");
  $("heroWa").href = waLink("Hello, I would like to ask about your products.");
  $("footWa").href = waLink("");
}
function chips() {
  $("chips").innerHTML = ["All"].concat(cats).map(function (c) { return '<button type="button" class="' + (c === cat ? "on" : "") + '" data-cat="' + esc(c) + '">' + esc(c) + "</button>"; }).join("");
  var PRL = [["u1", "Under 1000"], ["r2", "1000 - 2000"], ["r3", "2000 - 3000"], ["o3", "3000+"]];
  $("priceChips").innerHTML = PRL.map(function (x) { return '<button type="button" class="' + (price === x[0] ? "on" : "") + '" data-price="' + x[0] + '">' + x[1] + "</button>"; }).join("") + '<button type="button" class="' + (hotOnly ? "on" : "") + '" data-hot="1">Hot Deals 30%+</button><button type="button" class="' + (favOnly ? "on" : "") + '" data-fav="1">\u2665 Favorites (' + wish.length + ")</button>";
}
function visible() {
  var r = DATA.filter(function (p) {
    var pr = price ? PR[price] : null;
    return (cat === "All" || p.c === cat) && (!term || (p.n + " " + p.c).toLowerCase().indexOf(term) > -1) && (!pr || (p.p >= pr[0] && p.p < pr[1])) && (!favOnly || wish.indexOf(p.id) > -1) && (!hotOnly || off(p) >= 30);
  });
  if (sortBy === "low") r.sort(function (a, b) { return (a.p || 1e9) - (b.p || 1e9); });
  else if (sortBy === "high") r.sort(function (a, b) { return b.p - a.p; });
  else if (sortBy === "off") r.sort(function (a, b) { return off(b) - off(a); });
  else if (sortBy === "az") r.sort(function (a, b) { return a.n.localeCompare(b.n); });
  else r.sort(function (a, b) { return (b.nw ? 1 : 0) - (a.nw ? 1 : 0); });
  return r;
}
function card(p) {
  var d = off(p), two = p.i.length > 1;
  var price = p.por ? '<span class="por">Price on WhatsApp</span>' : "<strong>" + rs(p.p) + "</strong>" + (d ? "<del>" + rs(p.o) + "</del>" : "");
  var btn = (p.por || p.v) ? '<button class="fx-btn" type="button" data-open="' + p.id + '">' + (p.por ? "Select Model" : "Select " + esc(p.vl)) + "</button>" : '<button class="fx-btn" type="button" data-add="' + p.id + '">Add to Cart</button>';
  var on = wish.indexOf(p.id) > -1;
  return '<article class="fx-card"><button class="fx-heart" type="button" data-heart="' + p.id + '" aria-pressed="' + on + '" aria-label="Favorite">' + (on ? "\u2665" : "\u2661") + '</button><button class="fx-photo' + (two ? " swap" : "") + '" type="button" data-open="' + p.id + '" aria-label="' + esc(p.n) + ' details"><img src="' + p.i[0] + '" alt="' + esc(p.n) + '" loading="lazy" decoding="async">' + (two ? '<img src="' + p.i[1] + '" alt="" loading="lazy" decoding="async">' : "") + (d ? '<em class="fx-off">-' + d + "%</em>" : "") + (p.b ? '<em class="fx-badge">' + esc(p.b) + "</em>" : "") + '</button><div class="fx-info"><small>' + esc(p.c) + "</small><h3>" + esc(p.n) + "</h3><p>" + price + "</p>" + btn + "</div></article>";
}
function grid() {
  var l = visible(); $("count").textContent = l.length;
  var key = [cat, term, sortBy, price, favOnly, hotOnly].join("|"); if (key !== grid.k) { grid.k = key; shown = 12; }
  $("grid").innerHTML = l.length ? l.slice(0, shown).map(card).join("") + (l.length > shown ? '<div class="fx-more"><button class="fx-btn" type="button" data-more="1">Show more (' + (l.length - shown) + " left)</button></div>" : "") : '<div class="fx-empty">No products found. Try a different name.</div>';
}

function saveKV(k, v) { try { localStorage.setItem(k, JSON.stringify(v)); } catch (e) {} }
function toast(m) { var t = $("toast"); t.textContent = m; t.classList.add("on"); clearTimeout(toast.h); toast.h = setTimeout(function () { t.classList.remove("on"); }, 1900); }
function toggleWish(id) {
  var i = wish.indexOf(id); if (i > -1) wish.splice(i, 1); else wish.push(id);
  saveKV("hunain-wish", wish);
  var on = wish.indexOf(id) > -1;
  Array.prototype.forEach.call(document.querySelectorAll('[data-heart="' + id + '"]'), function (b) {
    b.setAttribute("aria-pressed", on);
    b.textContent = (on ? "\u2665" : "\u2661") + (b.classList.contains("fx-btn") ? (on ? " Saved" : " Save") : "");
  });
  toast(on ? "Saved to favorites" : "Removed from favorites");
  chips(); if (favOnly) grid();
}
function mini(p) { return '<button type="button" class="mini" data-open="' + p.id + '"><img src="' + p.i[0] + '" alt="" loading="lazy"><span>' + esc(p.n) + "</span><b>" + (p.por ? "Ask price" : rs(p.p)) + "</b></button>"; }
function related(p) {
  var l = DATA.filter(function (x) { return x.c === p.c && x.id !== p.id; }).slice(0, 8);
  return l.length ? '<div class="m-rel"><h3>You may also like</h3><div class="rail">' + l.map(mini).join("") + "</div></div>" : "";
}
function renderSeen() { var l = viewed.map(function (id) { return byId[id]; }).filter(Boolean); $("recentSec").hidden = !l.length; $("recent").innerHTML = l.map(mini).join(""); }
function copyOrder() {
  if (!cart.length) { toast("Your cart is empty"); return; }
  var t = 0; cart.forEach(function (l) { t += l.q * byId[l.id].p; });
  var txt = cart.map(lineText).join("\n") + "\nTotal: " + rs(t);
  function done(ok) { toast(ok ? "Order text copied" : "Could not copy. Use the WhatsApp button instead."); }
  try { navigator.clipboard.writeText(txt).then(function () { done(true); }, function () { done(false); }); } catch (e) { done(false); }
}
function recordOrder(items) {
  var its = (items || cart).map(function (l) { return { id: l.id, v: l.v, q: l.q }; }); if (!its.length) return;
  var t = 0; its.forEach(function (l) { t += l.q * byId[l.id].p; });
  orders.unshift({ t: Date.now(), items: its, total: t }); orders = orders.slice(0, 20); saveKV("hunain-orders", orders);
}
function openOrders() {
  var h = '<button class="m-close" type="button" id="pClose" aria-label="Close">&times;</button><div class="cmp-wrap"><h2 class="wrap-h">My Orders</h2><p class="muted">When you tap Order on WhatsApp, the order is saved here. This list stays only in this browser.</p>';
  h += orders.length ? orders.map(function (o, i) {
    return '<div class="ord"><div><b>' + new Date(o.t).toLocaleDateString("en-GB", { day: "numeric", month: "short", year: "numeric" }) + "</b><span>" + rs(o.total) + "</span><ul>" + o.items.map(function (l) { var p = byId[l.id]; return "<li>" + esc(p.n) + (l.v ? " (" + esc(l.v) + ")" : "") + " x " + l.q + "</li>"; }).join("") + '</ul></div><button class="fx-btn alt" type="button" data-reorder="' + i + '">Order again</button></div>';
  }).join("") : '<p class="muted">No orders yet.</p>';
  $("pmBox").innerHTML = h + "</div>"; $("pm").hidden = false; lockSync(); $("pClose").onclick = closeModal; $("pmBox").scrollTop = 0;
}
function cmpBar() { $("cmpbar").hidden = !compare.length; $("cmpN").textContent = compare.length + " of 3 in compare"; }
function setCmpButtons() { Array.prototype.forEach.call(document.querySelectorAll("[data-cmp]"), function (b) { var on = compare.indexOf(b.dataset.cmp) > -1; b.setAttribute("aria-pressed", on); b.textContent = on ? "In compare" : "Compare"; }); }
function toggleCmp(id) {
  var i = compare.indexOf(id);
  if (i > -1) compare.splice(i, 1); else if (compare.length >= 3) { toast("You can compare up to 3 products"); return; } else compare.push(id);
  setCmpButtons(); cmpBar();
}
function openCompare() {
  if (compare.length < 2) { toast("Choose at least 2 products"); return; }
  var l = compare.map(function (id) { return byId[id]; });
  var row = function (label, fn) { return "<tr><th>" + label + "</th>" + l.map(function (p) { return "<td>" + fn(p) + "</td>"; }).join("") + "</tr>"; };
  $("pmBox").innerHTML = '<button class="m-close" type="button" id="pClose" aria-label="Close">&times;</button><div class="cmp-wrap"><h2 class="wrap-h">Compare</h2><div class="cmp-scroll"><table class="cmp">' +
    row("", function (p) { return '<img src="' + p.i[0] + '" alt="">'; }) + row("Product", function (p) { return esc(p.n); }) +
    row("Price", function (p) { return p.por ? "Ask on WhatsApp" : "<b>" + rs(p.p) + "</b>"; }) + row("Old price", function (p) { return p.o > p.p ? "<del>" + rs(p.o) + "</del>" : "-"; }) +
    row("Discount", function (p) { return off(p) ? "-" + off(p) + "%" : "-"; }) + row("Category", function (p) { return esc(p.c); }) +
    row("Details", function (p) { return "<ul>" + p.d.concat(p.f).slice(0, 4).map(function (x) { return "<li>" + esc(x) + "</li>"; }).join("") + "</ul>"; }) +
    row("", function (p) { return '<button class="fx-btn alt" type="button" data-open="' + p.id + '">View details</button>'; }) + "</table></div></div>";
  $("pm").hidden = false; lockSync(); $("pClose").onclick = closeModal; $("pmBox").scrollTop = 0;
}
function showLight() { $("lbImg").src = curP.i[lbI]; $("lbPos").textContent = (lbI + 1) + " / " + curP.i.length; $("lbPrev").hidden = $("lbNext").hidden = curP.i.length < 2; }
function openLight(src) { if (!curP) return; lbI = Math.max(0, curP.i.indexOf(src)); showLight(); $("lb").hidden = false; }
function stepLight(d) { lbI = (lbI + d + curP.i.length) % curP.i.length; showLight(); }
function closeLight() { $("lb").hidden = true; }
function lineText(l, i) { var p = byId[l.id]; return (i + 1) + ". " + p.n + (l.v ? " (" + l.v + ")" : "") + " x " + l.q + " = " + rs(l.q * p.p); }
function renderCart() {
  var n = 0, t = 0, h = "";
  cart.forEach(function (l, i) {
    var p = byId[l.id]; n += l.q; t += l.q * p.p;
    h += '<div class="line"><img src="' + p.i[0] + '" alt=""><b>' + esc(p.n) + (l.v ? "<em>" + esc(l.v) + "</em>" : "") + '</b><span class="lp">' + rs(l.q * p.p) + '</span><span class="qty"><button type="button" data-dec="' + i + '" aria-label="Decrease">-</button><span>' + l.q + '</span><button type="button" data-inc="' + i + '" aria-label="Increase">+</button></span><button class="rm" type="button" data-rm="' + i + '">Remove</button></div>';
  });
  $("lines").innerHTML = h || '<div class="empty">Your cart is empty. Add a product to get started.</div>';
  $("cartN").textContent = n; $("sheetTotal").textContent = rs(t);
  var sv = 0; cart.forEach(function (l) { var p = byId[l.id]; if (p.o > p.p) sv += l.q * (p.o - p.p); });
  $("saving").hidden = !sv; $("saving").textContent = "You saved Rs. " + sv.toLocaleString("en-US");
  var a = $("orderWa");
  if (n) {
    var nm = $("cName").value.trim(), ad = $("cAddr").value.trim();
    a.href = waLink("Hello, I would like to place this order:\n" + cart.map(lineText).join("\n") + "\nTotal: " + rs(t) + (nm ? "\nName: " + nm : "") + (ad ? "\nAddress: " + ad : ""));
    a.setAttribute("aria-disabled", "false");
  } else { a.href = "#"; a.setAttribute("aria-disabled", "true"); }
  save();
}
function add(id, v, q) {
  toast(byId[id].n + " added to cart");
  for (var i = 0; i < cart.length; i++) if (cart[i].id === id && cart[i].v === v) { cart[i].q += q; renderCart(); return; }
  cart.push({ id: id, v: v, q: q }); renderCart();
}
function lockSync() { var o = !$("sheet").hidden || !$("pm").hidden; $("back").hidden = !o; document.body.classList.toggle("lock", o); }
function sheet(o) { $("sheet").hidden = !o; lockSync(); }
function closeModal() { $("pm").hidden = true; lockSync(); }

function openModal(id) {
  var p = byId[id], d = off(p); curP = p;
  var lines = p.d.slice(), seen = lines.map(function (x) { return x.toLowerCase(); });
  p.f.forEach(function (f) { if (seen.indexOf(f.toLowerCase()) < 0) lines.push(f); });
  var opt = p.v ? '<div class="opt"><label for="pv">' + esc(p.vl) + '</label><select id="pv">' + p.v.map(function (o, i) { return '<option value="' + i + '">' + esc(o.n) + "</option>"; }).join("") + '</select><small id="pc"></small></div>' : "";
  var acts = p.por
    ? '<a class="wa-btn" id="pAsk" href="#" target="_blank" rel="noopener noreferrer">Ask price on WhatsApp</a>'
    : '<div class="m-row"><div class="qty"><button type="button" id="pMinus" aria-label="Decrease">-</button><span id="pQ">1</span><button type="button" id="pPlus" aria-label="Increase">+</button></div><button class="fx-btn" type="button" id="pAdd">Add to Cart</button></div><a class="wa-btn" id="pOrder" href="#" target="_blank" rel="noopener noreferrer">Order Now on WhatsApp</a>';
  $("pmBox").innerHTML = '<button class="m-close" type="button" id="pClose" aria-label="Close">&times;</button>' +
    '<div class="gal"><div class="slides" id="slides">' + p.i.map(function (s, k) { return '<img src="' + s + '" alt="' + esc(p.n) + " photo " + (k + 1) + '"' + (k ? ' loading="lazy"' : "") + ">"; }).join("") + "</div>" +
    (p.i.length > 1 ? '<div class="nav"><button type="button" id="gPrev">Prev</button><span id="gPos">1 / ' + p.i.length + '</span><button type="button" id="gNext">Next</button></div><div class="thumbs" id="thumbs">' + p.i.map(function (s, k) { return '<button type="button" data-th="' + k + '" aria-label="Photo ' + (k + 1) + '"' + (k ? "" : ' aria-current="true"') + '><img src="' + s + '" alt="" loading="lazy"></button>'; }).join("") + "</div>" : "") + "</div>" +
    '<div class="m-info"><small>' + esc(p.c) + "</small><h2>" + esc(p.n) + '</h2><div class="m-price">' + (p.por ? '<strong style="font-size:18px">Price depends on your model. Ask on WhatsApp.</strong>' : "<strong>" + rs(p.p) + "</strong>" + (d ? "<del>" + rs(p.o) + "</del><em>-" + d + "%</em>" : "")) + "</div>" +
    (lines.length ? "<ul>" + lines.map(function (l) { return "<li>" + esc(l) + "</li>"; }).join("") + "</ul>" : "") + opt + '<div class="m-act">' + acts + '<div class="m-extra"><button class="fx-btn alt" type="button" data-heart="' + p.id + '" aria-pressed="' + (wish.indexOf(p.id) > -1) + '">' + (wish.indexOf(p.id) > -1 ? "\u2665 Saved" : "\u2661 Save") + '</button><a class="fx-btn alt" id="pShare" href="#" target="_blank" rel="noopener noreferrer">Share</a><button class="fx-btn alt" type="button" data-cmp="' + p.id + '" aria-pressed="' + (compare.indexOf(p.id) > -1) + '">' + (compare.indexOf(p.id) > -1 ? "In compare" : "Compare") + '</button></div></div>' + related(p) + "</div>";
  $("pm").hidden = false; lockSync();
  viewed = [p.id].concat(viewed.filter(function (x) { return x !== p.id; })).slice(0, 8); saveKV("hunain-seen", viewed); renderSeen();
  var qty = 1;
  function sel() { return p.v ? p.v[+$("pv").value] : null; }
  function sync() {
    var o = sel();
    if ($("pShare")) $("pShare").href = "https://wa.me/?text=" + encodeURIComponent("Check out this product: " + p.n + (p.por ? "" : " - " + rs(p.p)) + " (Muhammad Hunain Online Work, WhatsApp 03327958719)");
    if ($("pc")) $("pc").textContent = o && o.c ? "Colours: " + o.c : "";
    if ($("pAsk")) $("pAsk").href = waLink("Hello, I would like the price of " + p.n + (o ? " (" + o.n + ")" : "") + ".");
    if ($("pOrder")) $("pOrder").href = waLink("Hello, I would like to place this order:\n1. " + p.n + (o ? " (" + o.n + ")" : "") + " x " + qty + " = " + rs(qty * p.p) + "\nTotal: " + rs(qty * p.p));
  }
  if ($("pv")) $("pv").onchange = sync;
  if ($("pMinus")) {
    $("pMinus").onclick = function () { if (qty > 1) { qty--; $("pQ").textContent = qty; sync(); } };
    $("pPlus").onclick = function () { qty++; $("pQ").textContent = qty; sync(); };
    $("pAdd").onclick = function () { var o = sel(); add(p.id, o ? o.n : "", qty); var b = $("pAdd"); b.textContent = "Added"; setTimeout(function () { b.textContent = "Add to Cart"; }, 900); };
  }
  $("pClose").onclick = closeModal;
  if ($("pOrder")) $("pOrder").onclick = function () { var o = sel(); recordOrder([{ id: p.id, v: o ? o.n : "", q: qty }]); };
  var sl = $("slides");
  function go(k) { sl.scrollTo({ left: k * sl.clientWidth }); }
  function cur() { return Math.round(sl.scrollLeft / Math.max(1, sl.clientWidth)); }
  if ($("gPrev")) {
    $("gPrev").onclick = function () { go(Math.max(0, cur() - 1)); };
    $("gNext").onclick = function () { go(Math.min(p.i.length - 1, cur() + 1)); };
    sl.onscroll = function () { var k = cur(); $("gPos").textContent = (k + 1) + " / " + p.i.length; Array.prototype.forEach.call($("thumbs").children, function (b, j) { if (j === k) b.setAttribute("aria-current", "true"); else b.removeAttribute("aria-current"); }); };
    $("thumbs").onclick = function (e) { var b = e.target.closest("button"); if (b) go(+b.dataset.th); };
  }
  sync(); $("pmBox").scrollTop = 0;
}

/* 3D ring: draggable, slow auto spin, tap opens product */
(function () {
  var view = $("ringView"), ring = $("ring");
  var pick = DATA.filter(function (p) { return !p.por; }).filter(function (p, i) { return i % 4 === 0; }).slice(0, 12);
  var n = pick.length, step = 360 / n, rot = 0, vel = 0, drag = false, moved = 0, lastX = 0;
  ring.innerHTML = pick.map(function (p) { return '<button type="button" data-open="' + p.id + '" aria-label="' + esc(p.n) + '"><img src="' + p.i[0] + '" alt="' + esc(p.n) + '" loading="lazy"></button>'; }).join("");
  function place() {
    var r = parseFloat(getComputedStyle(view).getPropertyValue("--r")) || 390;
    Array.prototype.forEach.call(ring.children, function (b, i) { b.style.transform = "rotateY(" + (i * step) + "deg) translateZ(" + r + "px)"; });
  }
  place(); window.addEventListener("resize", place);
  var reduce = window.matchMedia && matchMedia("(prefers-reduced-motion: reduce)").matches;
  function tick() { if (!drag && !reduce) { rot += vel; vel *= 0.95; if (Math.abs(vel) < 0.02) rot += 0.18; } ring.style.transform = "rotateY(" + rot + "deg)"; requestAnimationFrame(tick); }
  view.addEventListener("pointerdown", function (e) { drag = true; moved = 0; lastX = e.clientX; });
  window.addEventListener("pointermove", function (e) { if (!drag) return; var dx = e.clientX - lastX; lastX = e.clientX; moved += Math.abs(dx); rot += dx * 0.45; vel = dx * 0.45; });
  window.addEventListener("pointerup", function () { drag = false; });
  view.addEventListener("click", function (e) { if (moved > 6) { e.stopPropagation(); e.preventDefault(); moved = 0; } }, true);
  tick();
})();

document.addEventListener("click", function (e) {
  var im = e.target.closest(".slides img"); if (im) { openLight(im.getAttribute("src")); return; }
  if (e.target === $("lb")) { closeLight(); return; }
  var t = e.target.closest("button"); if (!t) return;
  if (t.dataset.heart) { toggleWish(t.dataset.heart); return; }
  if (t.dataset.price) { price = price === t.dataset.price ? "" : t.dataset.price; chips(); grid(); return; }
  if (t.dataset.fav) { favOnly = !favOnly; chips(); grid(); return; }
  if (t.dataset.hot) { hotOnly = !hotOnly; chips(); grid(); return; }
  if (t.dataset.more) { shown += 12; grid(); return; }
  if (t.dataset.cmp) { toggleCmp(t.dataset.cmp); return; }
  if (t.dataset.cmpgo) { openCompare(); return; }
  if (t.dataset.cmpclr) { compare = []; setCmpButtons(); cmpBar(); return; }
  if (t.dataset.reorder) { var od = orders[+t.dataset.reorder]; od.items.forEach(function (l) { if (byId[l.id]) add(l.id, l.v, l.q); }); closeModal(); sheet(true); return; }
  if (t.dataset.copy) { copyOrder(); return; }
  if (t.dataset.clear) { cart = []; renderCart(); toast("Cart cleared"); return; }
  if (t.dataset.view) { var big = $("grid").classList.toggle("big"); t.textContent = big ? "Compact view" : "Big view"; return; }
  if (t.dataset.pick) { cat = t.dataset.pick; chips(); grid(); $("allProducts").scrollIntoView({ behavior: "smooth" }); }
  else if (t.dataset.cat) { cat = t.dataset.cat; chips(); grid(); }
  else if (t.dataset.open) openModal(t.dataset.open);
  else if (t.dataset.add) { add(t.dataset.add, "", 1); t.textContent = "Added"; setTimeout(function () { t.textContent = "Add to Cart"; }, 900); }
  else if (t.dataset.inc) { cart[+t.dataset.inc].q++; renderCart(); }
  else if (t.dataset.dec) { var l = cart[+t.dataset.dec]; l.q--; if (l.q < 1) cart.splice(+t.dataset.dec, 1); renderCart(); }
  else if (t.dataset.rm) { cart.splice(+t.dataset.rm, 1); renderCart(); }
});
$("pm").addEventListener("click", function (e) { if (e.target === $("pm")) closeModal(); });
$("q").oninput = function () { term = this.value.trim().toLowerCase(); grid(); };
$("sort").onchange = function () { sortBy = this.value; grid(); };
$("openCart").onclick = function () { sheet(true); };
$("closeCart").onclick = function () { sheet(false); };
$("back").onclick = function () { $("pm").hidden = true; $("sheet").hidden = true; lockSync(); };
$("cName").oninput = $("cAddr").oninput = function () { saveKV("hunain-cust", { n: $("cName").value, a: $("cAddr").value }); renderCart(); };
$("orderWa").addEventListener("click", function () { if (this.getAttribute("aria-disabled") !== "true") recordOrder(); });
$("menuToggle").onclick = function () { var o = $("mainNav").classList.toggle("open"); this.setAttribute("aria-expanded", o); };
$("mainNav").onclick = function (e) { if (e.target.closest("a")) { this.classList.remove("open"); $("menuToggle").setAttribute("aria-expanded", "false"); } };
document.addEventListener("keydown", function (e) {
  var tag = document.activeElement && document.activeElement.tagName;
  if (e.key === "/" && tag !== "INPUT" && tag !== "SELECT") { e.preventDefault(); $("allProducts").scrollIntoView(); $("q").focus(); }
  if (e.key === "Escape") { if (!$("lb").hidden) closeLight(); else if (!$("pm").hidden) closeModal(); else sheet(false); }
  if (e.key === "ArrowLeft" || e.key === "ArrowRight") { if (!$("lb").hidden) stepLight(e.key === "ArrowLeft" ? -1 : 1); else if (!$("pm").hidden) { var ab = $(e.key === "ArrowLeft" ? "gPrev" : "gNext"); if (ab) ab.click(); } }
});
Array.prototype.forEach.call(document.querySelectorAll("[data-img]"), function (el) { el.src = IMAGES.logos[el.dataset.img]; });
buildStatic(); load(); chips(); grid(); renderCart(); renderSeen(); cmpBar();
$("ordersLink").onclick = function (e) { e.preventDefault(); $("mainNav").classList.remove("open"); openOrders(); };
$("annClose").onclick = function () { $("announce").hidden = true; };
$("lbX").onclick = closeLight; $("lbPrev").onclick = function () { stepLight(-1); }; $("lbNext").onclick = function () { stepLight(1); };
$("floatWa").href = waLink("Hello, I would like to ask about your products.");
(function () { var b = $("toTop"); function s() { b.hidden = window.scrollY < 700; } window.addEventListener("scroll", s, { passive: true }); s(); b.onclick = function () { window.scrollTo({ top: 0, behavior: "smooth" }); }; })();
