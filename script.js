const $ = (id) => document.getElementById(id);
const esc = (s) =>
  String(s).replace(/[&<>"']/g, (c) => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" }[c]));

const IMG = (id, w = 800) => `https://images.unsplash.com/photo-${id}?auto=format&fit=crop&w=${w}&q=75`;
const FB = (n) => `https://loremflickr.com/800/600/house,interior?lock=${n}`;
const AV = (p) => `https://randomuser.me/api/portraits/${p}.jpg`;

document.addEventListener(
  "error",
  (e) => {
    const t = e.target;
    if (!t || t.tagName !== "IMG") return;
    if (t.dataset.fb && !t.dataset.tried) {
      t.dataset.tried = 1;
      t.src = t.dataset.fb;
    } else {
      t.style.visibility = "hidden";
    }
  },
  true
);

const toast = (m) => {
  const t = $("toast");
  t.textContent = m;
  t.classList.add("on");
  clearTimeout(toast.k);
  toast.k = setTimeout(() => t.classList.remove("on"), 2600);
};

const load = (k, f) => {
  try {
    return JSON.parse(localStorage.getItem(k)) ?? f;
  } catch {
    return f;
  }
};
const put = (k, v) => {
  try {
    localStorage.setItem(k, JSON.stringify(v));
  } catch {}
};

// Exact 8 existing listings (no extra houses added)
const K = "1556909114-f6e7ad7d3136",
  LV = "1502672260266-1c1ef2d93688",
  BR = "1522708323590-d24dbb6b0267",
  IN = "1600607687939-ce8a6c25118c";
const A1 = { n: "Priya Menon", av: "women/47" },
  A2 = { n: "Karthik Rao", av: "men/36" },
  A3 = { n: "Fatima Sheikh", av: "women/21" },
  A4 = { n: "Arvind Kumar", av: "men/58" };

const L = [
  { id: 1, t: "Skyline 3BHK Apartment", m: "Buy", ty: "Apartment", loc: "Gachibowli", bd: 3, ba: 3, sq: 1780, p: 14500000, img: "1545324418-cc1a3fa10c00", g: [LV, K], a: A1, f: ["Clubhouse", "Gym", "Covered parking", "24x7 security"], d: "Bright corner apartment on a high floor with open views, a modular kitchen and two balconies. Ten minutes from the financial district.", age: 2 },
  { id: 2, t: "Modern Villa with Private Garden", m: "Buy", ty: "Villa", loc: "Kokapet", bd: 4, ba: 5, sq: 4200, p: 48000000, img: "1512917774080-9991f1c4c750", g: [K, IN], a: A2, f: ["Private garden", "Home theatre", "Solar power", "Two-car garage"], d: "Four-bedroom villa on a quiet street with a landscaped garden, double-height living room and a terrace for evenings.", age: 5 },
  { id: 3, t: "Cozy 2BHK near Metro", m: "Rent", ty: "Apartment", loc: "Miyapur", bd: 2, ba: 2, sq: 1150, p: 28000, img: "1493809842364-78817add7ffb", g: [BR, LV], a: A3, f: ["Semi-furnished", "Lift", "Power backup", "Pets allowed"], d: "Well-ventilated apartment a five-minute walk from the metro station, with wardrobes in both bedrooms and a covered parking spot.", age: 1 },
  { id: 4, t: "Family Home with Terrace", m: "Buy", ty: "House", loc: "Jubilee Hills", bd: 4, ba: 4, sq: 3100, p: 32000000, img: "1568605114967-8130f3a36994", g: [LV, BR], a: A4, f: ["Terrace", "Modular kitchen", "Study room", "Borewell"], d: "Independent house in a leafy neighbourhood with a large terrace, a study and bedrooms that each open to a balcony or garden.", age: 9 },
  { id: 5, t: "Furnished 1BHK Studio", m: "Rent", ty: "Apartment", loc: "Hitech City", bd: 1, ba: 1, sq: 640, p: 22000, img: LV, g: [K, IN], a: A1, f: ["Fully furnished", "Wi-Fi ready", "Gym", "Co-working lounge"], d: "Move-in ready studio with a designer living area and a compact kitchen, close to the main IT corridor.", age: 3 },
  { id: 6, t: "Contemporary Duplex", m: "Buy", ty: "House", loc: "Kondapur", bd: 3, ba: 3, sq: 2350, p: 21000000, img: "1600596542815-ffad4c1539a9", g: [IN, K], a: A2, f: ["Duplex layout", "Garden patio", "Two parking spots", "Gated community"], d: "Duplex with high ceilings and large windows, an open kitchen and a private patio in a gated community.", age: 6 },
  { id: 7, t: "Spacious 3BHK in Gated Community", m: "Rent", ty: "Apartment", loc: "Madhapur", bd: 3, ba: 3, sq: 1900, p: 55000, img: "1600585154340-be6161a56a0c", g: [LV, BR], a: A3, f: ["Swimming pool", "Kids play area", "Gym", "Power backup"], d: "Large apartment in a well-kept community with a pool and play area. Available for families and working professionals.", age: 4 },
  { id: 8, t: "Lakeview Independent House", m: "Buy", ty: "House", loc: "Banjara Hills", bd: 5, ba: 5, sq: 5000, p: 55000000, img: "1564013799919-ab600027ffc6", g: [K, LV], a: A4, f: ["Lake view", "Home lift", "Servant quarters", "Terrace garden"], d: "A rare five-bedroom home with views over the lake, wide verandas and a terrace garden on a prime road.", age: 12 },
];

const state = {
  mode: "All",
  q: "",
  ty: "All types",
  bhk: 0,
  minPct: 0,
  maxPct: 100,
  sort: "new",
};

let fav = load("nv_fav", []);
let vis = load("nv_vis", []);

const BUDGET_CFG = {
  Buy: {
    title: "Buy budget (₹)",
    min: 0,
    max: 60000000,
    presets: [
      { label: "Any", min: 0, max: 100 },
      { label: "Up to ₹1.5 Cr", min: 0, max: 25 },
      { label: "₹1.5 – 3.5 Cr", min: 25, max: 58 },
      { label: "₹3.5 Cr+", min: 58, max: 100 },
    ],
  },
  Rent: {
    title: "Monthly rent budget (₹)",
    min: 0,
    max: 70000,
    presets: [
      { label: "Any", min: 0, max: 100 },
      { label: "Under ₹25k", min: 0, max: 36 },
      { label: "₹25k – ₹45k", min: 36, max: 64 },
      { label: "₹45k+", min: 64, max: 100 },
    ],
  },
  All: {
    title: "Budget range (All homes)",
    min: 0,
    max: 60000000,
    presets: [
      { label: "Any", min: 0, max: 100 },
      { label: "Rentals (≤ ₹1L)", min: 0, max: 1 },
      { label: "Up to ₹2.5 Cr", min: 0, max: 42 },
      { label: "₹2.5 Cr+", min: 42, max: 100 },
    ],
  },
};

const fmtShort = (val, isRent) => {
  if (val === 0) return "₹0";
  if (isRent || val < 200000) return `₹${Math.round(val).toLocaleString("en-IN")}`;
  if (val >= 1e7) return `₹${+(val / 1e7).toFixed(2)} Cr`;
  return `₹${Math.round(val / 1e5)} L`;
};

const priceHTML = (l) => {
  if (l.m === "Rent") return `₹${l.p.toLocaleString("en-IN")} <small>/ month</small>`;
  return l.p >= 1e7 ? `₹${+(l.p / 1e7).toFixed(2)} Cr` : `₹${Math.round(l.p / 1e5)} L`;
};

const imgTag = (id, fb, alt, w) => `<img src="${IMG(id, w)}" data-fb="${FB(fb)}" alt="${esc(alt)}" loading="lazy">`;

function getBudgetBounds() {
  const cfg = BUDGET_CFG[state.mode];
  const minVal = state.minPct === 0 ? 0 : Math.round((state.minPct / 100) * cfg.max);
  const maxVal = state.maxPct === 100 ? Infinity : Math.round((state.maxPct / 100) * cfg.max);
  return { cfg, minVal, maxVal };
}

function syncBudgetUI() {
  const { cfg, minVal, maxVal } = getBudgetBounds();
  const isRent = state.mode === "Rent";
  $("budgetPopTitle").textContent = cfg.title;
  $("minRange").value = state.minPct;
  $("maxRange").value = state.maxPct;
  $("minLabel").textContent = fmtShort(minVal, isRent);
  $("maxLabel").textContent = maxVal === Infinity ? "Any" : fmtShort(maxVal, isRent);

  const bVal = $("budgetVal");
  if (state.minPct === 0 && state.maxPct === 100) {
    bVal.textContent = "Any budget";
    bVal.classList.remove("set");
  } else {
    bVal.textContent = `${fmtShort(minVal, isRent)} – ${maxVal === Infinity ? "Any" : fmtShort(maxVal, isRent)}`;
    bVal.classList.add("set");
  }

  $("budgetPresets").innerHTML = cfg.presets
    .map(
      (p) =>
        `<button type="button" class="budget-preset${state.minPct === p.min && state.maxPct === p.max ? " active" : ""}" data-min="${p.min}" data-max="${p.max}">${p.label}</button>`
    )
    .join("");

  $("budgetPresets")
    .querySelectorAll("button")
    .forEach((btn) => {
      btn.onclick = (e) => {
        e.stopPropagation();
        state.minPct = +btn.dataset.min;
        state.maxPct = +btn.dataset.max;
        syncBudgetUI();
        draw();
      };
    });
}

function initLocalities() {
  const locs = [...new Set(L.map((x) => x.loc))];
  $("locChips").innerHTML = locs
    .map((loc) => `<button type="button" class="loc-chip" data-loc="${esc(loc)}">${esc(loc)}</button>`)
    .join("");

  $("locChips")
    .querySelectorAll(".loc-chip")
    .forEach((btn) => {
      btn.onclick = (e) => {
        e.stopPropagation();
        $("q").value = btn.dataset.loc;
        state.q = btn.dataset.loc;
        closePopovers();
        draw();
      };
    });
}

function closePopovers() {
  document.querySelectorAll(".sp-seg.open").forEach((el) => el.classList.remove("open"));
  $("searchPill").classList.remove("has-open");
}

function createCard(x, index) {
  const on = fav.includes(x.id);
  const el = document.createElement("article");
  el.className = "card";
  el.tabIndex = 0;
  el.style.setProperty("--i", index);

  const badge = x.age <= 2 ? `<span class="card-badge new">New · For ${x.m}</span>` : `<span class="card-badge">For ${x.m}</span>`;
  el.innerHTML = `
    <div class="card-media">
      ${imgTag(x.img, x.id, `${x.t} in ${x.loc}`, 800)}
      ${badge}
      <button class="heart-btn${on ? " on" : ""}" type="button" aria-label="${on ? "Remove from" : "Save to"} saved homes">${on ? "♥" : "♡"}</button>
    </div>
    <div class="card-info">
      <div class="card-top">
        <h3 class="card-title">${esc(x.loc)} · ${esc(x.t)}</h3>
        <span class="card-bhk">${x.bd} BHK</span>
      </div>
      <div class="card-meta">${esc(x.ty)} · ${x.ba} bath · ${x.sq.toLocaleString("en-IN")} sq ft</div>
      <div class="card-price">${priceHTML(x)}</div>
    </div>
  `;
  el.onclick = () => detail(x);
  el.onkeydown = (e) => {
    if (e.key === "Enter") detail(x);
  };
  el.querySelector(".heart-btn").onclick = (e) => {
    e.stopPropagation();
    star(x.id);
  };
  return el;
}

function renderActiveChips() {
  const chips = [];
  if (state.mode !== "All") chips.push({ k: "mode", label: state.mode });
  if (state.q.trim()) chips.push({ k: "q", label: `"${state.q.trim()}"` });
  if (state.ty !== "All types") chips.push({ k: "ty", label: state.ty });
  if (state.bhk > 0) chips.push({ k: "bhk", label: state.bhk === 4 ? "4+ BHK" : `${state.bhk} BHK` });
  if (state.minPct > 0 || state.maxPct < 100) chips.push({ k: "budget", label: $("budgetVal").textContent });

  const box = $("activeChips");
  box.innerHTML =
    chips.map((c) => `<span class="filter-chip">${esc(c.label)} <button type="button" data-clear="${c.k}" aria-label="Clear ${esc(c.label)}">✕</button></span>`).join("") +
    (chips.length ? `<button type="button" class="clear-all" id="clearAllBtn">Clear all</button>` : "");

  box.querySelectorAll("[data-clear]").forEach((btn) => {
    btn.onclick = () => {
      const k = btn.dataset.clear;
      if (k === "mode") setMode("All");
      if (k === "q") {
        state.q = "";
        $("q").value = "";
      }
      if (k === "ty") setType("All types");
      if (k === "bhk") setBhk(0);
      if (k === "budget") {
        state.minPct = 0;
        state.maxPct = 100;
        syncBudgetUI();
      }
      draw();
    };
  });

  if ($("clearAllBtn")) {
    $("clearAllBtn").onclick = resetAllFilters;
  }
}

function resetAllFilters() {
  state.q = "";
  $("q").value = "";
  setType("All types");
  setBhk(0);
  state.minPct = 0;
  state.maxPct = 100;
  setMode("All");
  syncBudgetUI();
  draw();
}

function draw() {
  const { minVal, maxVal } = getBudgetBounds();
  const qLower = state.q.trim().toLowerCase();

  let list = L.filter((x) => {
    if (state.mode !== "All" && x.m !== state.mode) return false;
    if (state.ty !== "All types" && x.ty !== state.ty) return false;
    if (state.bhk === 4 && x.bd < 4) return false;
    if (state.bhk > 0 && state.bhk < 4 && x.bd !== state.bhk) return false;
    if (x.p < minVal || x.p > maxVal) return false;
    if (qLower && !(x.t + " " + x.loc + " " + x.ty).toLowerCase().includes(qLower)) return false;
    return true;
  });

  if (state.sort === "new") list.sort((a, b) => a.age - b.age);
  if (state.sort === "lo") list.sort((a, b) => a.p - b.p);
  if (state.sort === "hi") list.sort((a, b) => b.p - a.p);
  if (state.sort === "sz") list.sort((a, b) => b.sq - a.sq);

  const modeLabel = state.mode === "All" ? "in Hyderabad" : state.mode === "Buy" ? "for sale in Hyderabad" : "for rent in Hyderabad";
  $("rs").textContent = `${list.length} ${list.length === 1 ? "home" : "homes"} ${modeLabel}`;

  renderActiveChips();

  const cat = $("catalog");
  cat.innerHTML = "";

  if (!list.length) {
    cat.innerHTML = `
      <div class="empty-state">
        <h3>No matching homes found</h3>
        <p>Try adjusting your BHK, house type, or budget range.</p>
        <button type="button" id="emptyReset">Reset all filters</button>
      </div>`;
    $("emptyReset").onclick = resetAllFilters;
    return;
  }

  const isDefaultAll =
    state.mode === "All" && !qLower && state.ty === "All types" && state.bhk === 0 && state.minPct === 0 && state.maxPct === 100;

  if (isDefaultAll) {
    const buyHomes = list.filter((x) => x.m === "Buy");
    const rentHomes = list.filter((x) => x.m === "Rent");
    renderRowSection(cat, "Homes for Sale in Hyderabad", buyHomes, "buyRow");
    renderRowSection(cat, "Homes for Rent in Hyderabad", rentHomes, "rentRow");
  } else {
    const grid = document.createElement("div");
    grid.className = "card-grid";
    list.forEach((x, idx) => grid.appendChild(createCard(x, idx)));
    cat.appendChild(grid);
  }
}

function renderRowSection(parent, title, items, rowId) {
  if (!items.length) return;
  const sec = document.createElement("section");
  sec.className = "cat-section";
  sec.innerHTML = `
    <div class="cat-head">
      <h2 class="cat-title">${esc(title)} <span aria-hidden="true">›</span></h2>
      <div class="cat-arrows">
        <button type="button" class="arrow-btn" data-dir="-1" aria-label="Scroll left">‹</button>
        <button type="button" class="arrow-btn" data-dir="1" aria-label="Scroll right">›</button>
      </div>
    </div>
    <div class="card-row" id="${rowId}"></div>
  `;
  const row = sec.querySelector(`#${rowId}`);
  items.forEach((x, idx) => row.appendChild(createCard(x, idx)));
  sec.querySelectorAll(".arrow-btn").forEach((btn) => {
    btn.onclick = () => row.scrollBy({ left: +btn.dataset.dir * 320, behavior: "smooth" });
  });
  parent.appendChild(sec);
}

function star(id) {
  fav = fav.includes(id) ? fav.filter((i) => i !== id) : [...fav, id];
  put("nv_fav", fav);
  toast(fav.includes(id) ? "Saved to your shortlist" : "Removed from saved homes");
  upd();
  const b = $("cnt");
  b.classList.remove("pop");
  void b.offsetWidth;
  b.classList.add("pop");
  draw();
}

const lock = (v) => $("ov").classList.toggle("on", v);
function closeAll() {
  ["drawer", "modal"].forEach((i) => $(i).classList.remove("on"));
  lock(false);
}

function getMinVisitDate() {
  const d = new Date();
  const targetMonth = d.getMonth() + 1;
  d.setMonth(targetMonth);
  if (d.getMonth() !== targetMonth % 12) {
    d.setDate(0);
  }
  const pad = (n) => String(n).padStart(2, "0");
  return `${d.getFullYear()}-${pad(d.getMonth() + 1)}-${pad(d.getDate())}`;
}

function detail(x) {
  const im = [x.img, ...x.g];
  const min = getMinVisitDate();
  const minFormatted = new Date(min + "T00:00:00").toLocaleDateString("en-IN", { day: "numeric", month: "short", year: "numeric" });
  $("modal").innerHTML = `
    <div class="md">
      <div class="gal">
        <div class="big" id="big">${imgTag(im[0], x.id, x.t, 1200)}</div>
        <div class="th">${im.map((m, i) => `<button type="button" class="${i ? "" : "on"}" data-i="${i}" aria-label="Photo ${i + 1}">${imgTag(m, x.id + i, "", 400)}</button>`).join("")}</div>
      </div>
      <div class="di2">
        <h3>${esc(x.t)}</h3>
        <div class="p">${priceHTML(x)}</div>
        <div class="l">${esc(x.loc)}, Hyderabad · ${esc(x.ty)} · For ${x.m}</div>
        <div class="specs">
          <div><b>${x.bd} BHK</b>Bedrooms</div>
          <div><b>${x.ba}</b>Bathrooms</div>
          <div><b>${x.sq.toLocaleString("en-IN")}</b>sq ft</div>
        </div>
        <p>${esc(x.d)}</p>
        <div class="ch">${x.f.map((f) => `<span>${esc(f)}</span>`).join("")}</div>
        <div class="ag"><img src="${AV(x.a.av)}" alt="Photo of ${esc(x.a.n)}" width="46" height="46"><div><b>${esc(x.a.n)}</b><small>Listing agent</small></div></div>
      </div>
      <div class="vf">
        <h4>Schedule a visit <small style="font-weight:400;color:var(--mu);font-size:12.5px">(Earliest: ${minFormatted} · 1 month gap)</small></h4>
        <div class="vr">
          <input class="fi" id="vn" placeholder="Your name" autocomplete="name">
          <input class="fi" id="vp" placeholder="Mobile number" inputmode="numeric" maxlength="10">
          <input class="fi" id="vd" type="date" min="${min}" value="${min}" aria-label="Visit date">
          <select class="fi" id="vt" aria-label="Time"><option>10:00 AM</option><option>12:00 PM</option><option>4:00 PM</option><option>6:00 PM</option></select>
        </div>
        <div class="err" id="ve"></div>
        <button class="pri" id="vb" type="button">Request visit</button>
      </div>
    </div>
    <button class="cl" id="cl" type="button" aria-label="Close">✕</button>`;

  $("cl").onclick = closeAll;
  $("modal")
    .querySelectorAll(".th button")
    .forEach((b) => {
      b.onclick = () => {
        const i = +b.dataset.i;
        $("big").innerHTML = imgTag(im[i], x.id + i, x.t, 1200);
        $("modal")
          .querySelectorAll(".th button")
          .forEach((o) => o.classList.toggle("on", o === b));
      };
    });

  $("vb").onclick = () => {
    const n = $("vn").value.trim(),
      p = $("vp").value.trim(),
      d = $("vd").value;
    if (n.length < 2 || !/^[6-9]\d{9}$/.test(p) || !d) {
      $("ve").textContent = "Enter your name, a valid 10-digit mobile number, and a visit date.";
      return;
    }
    if (d < min) {
      $("ve").textContent = `Visit date must be at least 1 month after today (earliest: ${minFormatted}).`;
      return;
    }
    const slotTime = $("vt").value;
    const loader = $("visitLoader");
    $("visitLoaderSub").textContent = `Confirming ${x.loc} slot with ${x.a.n}`;
    loader.classList.add("on");
    loader.setAttribute("aria-hidden", "false");
    $("vb").disabled = true;

    setTimeout(() => {
      vis.push({ id: Date.now(), h: x.id, n, d, t: slotTime });
      put("nv_vis", vis);
      loader.classList.remove("on");
      loader.setAttribute("aria-hidden", "true");
      closeAll();
      upd();
      toast(`Visit requested: ${x.loc}, ${new Date(d + "T00:00:00").toLocaleDateString("en-IN", { day: "numeric", month: "short" })}, ${slotTime}`);
    }, 2600);
  };
  $("modal").classList.add("on");
  lock(true);
}

function upd() {
  $("cnt").textContent = fav.length;
  const w = $("items");
  const row = (x, sub) =>
    `<div class="mi" data-h="${x.id}"><img src="${IMG(x.img, 300)}" data-fb="${FB(x.id)}" alt=""><div><b>${esc(x.t)}</b><small>${sub}</small></div></div>`;

  w.innerHTML =
    `<h4>Saved homes</h4>` +
    (fav.length
      ? fav
          .map((i) => {
            const x = L.find((y) => y.id === i);
            return x ? row(x, `${x.loc} · ${x.m === "Rent" ? "₹" + x.p.toLocaleString("en-IN") + "/mo" : priceHTML(x)}`) : "";
          })
          .join("")
      : '<p class="card-meta">Tap the heart on a home to save it here.</p>') +
    `<h4>Visit requests</h4>` +
    (vis.length
      ? vis
          .map((v) => {
            const x = L.find((y) => y.id === v.h);
            return x ? row(x, `${new Date(v.d + "T00:00:00").toLocaleDateString("en-IN", { day: "numeric", month: "short" })}, ${v.t} · for ${esc(v.n)}`) : "";
          })
          .join("")
      : '<p class="card-meta">No visits requested yet.</p>');

  w.querySelectorAll(".mi").forEach((e) => {
    e.onclick = () => {
      $("drawer").classList.remove("on");
      detail(L.find((y) => y.id === +e.dataset.h));
    };
  });
}

function setMode(m) {
  state.mode = m;
  state.minPct = 0;
  state.maxPct = 100;
  $("modeTabs")
    .querySelectorAll(".mode-tab")
    .forEach((b) => b.classList.toggle("active", b.dataset.mode === m));
  syncBudgetUI();
}

function setType(ty) {
  state.ty = ty;
  const el = $("typeVal");
  el.textContent = ty === "House" ? "Independent House" : ty;
  el.classList.toggle("set", ty !== "All types");
  $("typeOpts")
    .querySelectorAll(".opt-btn")
    .forEach((b) => b.classList.toggle("active", b.dataset.val === ty));
}

function setBhk(bhk) {
  state.bhk = bhk;
  const el = $("bhkVal");
  el.textContent = bhk === 0 ? "Any BHK" : bhk === 4 ? "4+ BHK" : `${bhk} BHK`;
  el.classList.toggle("set", bhk > 0);
  $("bhkOpts")
    .querySelectorAll(".bhk-pill")
    .forEach((b) => b.classList.toggle("active", +b.dataset.val === bhk));
}

// Event bindings
$("modeTabs")
  .querySelectorAll(".mode-tab")
  .forEach((btn) => {
    btn.onclick = () => {
      setMode(btn.dataset.mode);
      draw();
    };
  });

document.querySelectorAll(".sp-seg").forEach((seg) => {
  seg.onclick = (e) => {
    e.stopPropagation();
    const wasOpen = seg.classList.contains("open");
    closePopovers();
    if (!wasOpen || seg.classList.contains("sp-where")) {
      seg.classList.add("open");
      $("searchPill").classList.add("has-open");
      if (seg.classList.contains("sp-where")) $("q").focus();
    }
  };
});

document.querySelectorAll(".popover").forEach((pop) => {
  pop.onclick = (e) => e.stopPropagation();
});

document.addEventListener("click", closePopovers);

$("q").oninput = () => {
  state.q = $("q").value;
  draw();
};

$("typeOpts")
  .querySelectorAll(".opt-btn")
  .forEach((btn) => {
    btn.onclick = () => {
      setType(btn.dataset.val);
      closePopovers();
      draw();
    };
  });

$("bhkOpts")
  .querySelectorAll(".bhk-pill")
  .forEach((btn) => {
    btn.onclick = () => {
      setBhk(+btn.dataset.val);
      closePopovers();
      draw();
    };
  });

$("minRange").oninput = () => {
  state.minPct = Math.min(+$("minRange").value, state.maxPct);
  syncBudgetUI();
  draw();
};

$("maxRange").oninput = () => {
  state.maxPct = Math.max(+$("maxRange").value, state.minPct);
  syncBudgetUI();
  draw();
};

$("resetBudgetBtn").onclick = () => {
  state.minPct = 0;
  state.maxPct = 100;
  syncBudgetUI();
  draw();
};

$("searchGo").onclick = () => {
  closePopovers();
  draw();
  $("catalog").scrollIntoView({ behavior: "smooth", block: "start" });
};

$("sort").onchange = () => {
  state.sort = $("sort").value;
  draw();
};

$("brandReset").onclick = (e) => {
  e.preventDefault();
  resetAllFilters();
};

document.querySelectorAll("[data-filter-mode]").forEach((a) => {
  a.onclick = (e) => {
    e.preventDefault();
    setMode(a.dataset.filterMode);
    draw();
    window.scrollTo({ top: 0, behavior: "smooth" });
  };
});

document.querySelectorAll("[data-filter-type]").forEach((a) => {
  a.onclick = (e) => {
    e.preventDefault();
    setType(a.dataset.filterType);
    draw();
    window.scrollTo({ top: 0, behavior: "smooth" });
  };
});

document.querySelectorAll("[data-filter-loc]").forEach((a) => {
  a.onclick = (e) => {
    e.preventDefault();
    state.q = a.dataset.filterLoc;
    $("q").value = a.dataset.filterLoc;
    draw();
    window.scrollTo({ top: 0, behavior: "smooth" });
  };
});

$("myBtn").onclick = () => {
  $("drawer").classList.add("on");
  lock(true);
};
$("visitsBtn").onclick = () => {
  $("drawer").classList.add("on");
  lock(true);
};
$("close").onclick = closeAll;
$("ov").onclick = closeAll;
document.addEventListener("keydown", (e) => {
  if (e.key === "Escape") {
    closePopovers();
    closeAll();
  }
});

window.addEventListener("scroll", () => {
  $("siteHeader").classList.toggle("scrolled", window.scrollY > 10);
});

const io = new IntersectionObserver(
  (entries) => {
    entries.forEach((en) => {
      if (en.isIntersecting) {
        en.target.classList.add("in");
        io.unobserve(en.target);
      }
    });
  },
  { threshold: 0.08 }
);

document.querySelectorAll(".site-footer, section[aria-label='Trusted real estate partners']").forEach((el) => {
  el.classList.add("reveal");
  io.observe(el);
});

initLocalities();
syncBudgetUI();
draw();
upd();
