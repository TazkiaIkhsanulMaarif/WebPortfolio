/* Portfolio — fullscreen scene engine (vanilla JS). Data lives in data.js. */
const $ = (s, el = document) => el.querySelector(s);
const $$ = (s, el = document) => [...el.querySelectorAll(s)];
const esc = (s = "") => String(s).replace(/[&<>"]/g, (c) => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;" })[c]);
const ext = (u) => (/^https?:/.test(u) ? ' target="_blank" rel="noopener"' : "");
const pad = (n) => String(n).padStart(2, "0");
const tagOf = (p) => p.badge || (p.tools || [])[0] || "Project";
const reduce = matchMedia("(prefers-reduced-motion: reduce)").matches;
const N = PROJECTS.length;
// showreel frames: the tidy preview board, then the first gallery charts (tools/tidy_images.py)
const picsOf = (p) => [[p.cover, p.title], ...(p.gallery || []).filter(([src]) => src !== p.cover)].slice(0, 4);

/* ---------- derived numbers (all real, from data.js) ---------- */
const toolCount = {};
PROJECTS.forEach((p) => (p.tools || []).forEach((t) => (toolCount[t] = (toolCount[t] || 0) + 1)));
const tools = Object.entries(toolCount).sort((a, b) => b[1] - a[1]);

function countUp(el, delay = 0) {
  const raw = el.dataset.v, m = raw.match(/^([\d.]+)(.*)$/);
  if (!m || reduce) return (el.textContent = raw);
  const end = parseFloat(m[1]), dec = (m[1].split(".")[1] || "").length, t0 = performance.now() + delay;
  el.textContent = (0).toFixed(dec) + m[2];
  (function step(t) {
    const k = Math.max(0, Math.min(1, (t - t0) / 1300));
    el.textContent = (end * (1 - Math.pow(1 - k, 3))).toFixed(dec) + m[2];
    if (k < 1) requestAnimationFrame(step);
  })(performance.now());
}

/* ---------- render static content ---------- */
$("#stats").innerHTML = [
  [N, "", "projects shipped"],
  [CERTS.length, "", "certifications"],
  [tools.length, "+", "tools in use"],
  [PROJECTS.reduce((s, p) => s + (p.insights || []).length, 0), "", "key insights"],
].map(([v, suf, l]) => `<div><dt><span data-v="${v}">0</span><small>${suf}</small></dt><dd>${l}</dd></div>`).join("");

$("#stack").innerHTML = PROJECTS.slice(0, 3).map((p, i) => `
  <article class="s-card" data-reel="${i}" style="--p:${i}">
    <img src="${p.cover}" alt="${esc(p.title)} — ${esc(p.hook || "")}" />
  </article>`).join("");

const max = tools[0][1];
$("#bars").innerHTML = tools.slice(0, 10).map(([t, n], k) => `
  <div class="bar" style="--w:${n / max};--d:${k * 0.07}s"><span>${esc(t)}</span><span class="bar-t"><span class="bar-f"></span></span><span class="mono">${n}</span></div>`).join("");

$("#certGrid").innerHTML = CERTS.map((c, k) => `
  <a class="cert" href="${c.url}"${ext(c.url)} style="--i:${k}">
    ${c.img ? `<div class="cert-img"><img src="${c.img}" alt="${esc(c.title)}" loading="lazy" /></div>` : `<div class="cert-badge">${esc(c.issuer[0])}</div>`}
    <span class="tag">${esc(c.issuer)}${c.year ? " · " + esc(c.year) : ""}</span><h3>${esc(c.title)}</h3><span class="arrow">↗</span>
  </a>`).join("");

$("#year").textContent = new Date().getFullYear();

/* ---------- warp field: 3D data points + statistic glyphs flying at the camera ---------- */
const warp = (function () {
  const cv = $("#warp"), ctx = cv.getContext("2d");
  const G = ["σ", "μ", "Σ", "r²", "β", "ŷ", "Δ", "p<.05", "0.89", "+18%", "n=1.2k", "AVG()", "SUM()", "1.96", "x̄", "R²=.94", "42", "∂", "SQL", "%"];
  let W, H, f, boost = 0;
  const spawn = (z) => ({ x: (Math.random() - 0.5) * 2.6, y: (Math.random() - 0.5) * 2.6, z, g: Math.random() < 0.09 ? G[(Math.random() * G.length) | 0] : null, c: Math.random() < 0.14 });
  const P = Array.from({ length: 360 }, () => spawn(Math.random()));
  function size() {
    const d = Math.min(devicePixelRatio || 1, 2);
    W = innerWidth; H = innerHeight; cv.width = W * d; cv.height = H * d; ctx.setTransform(d, 0, 0, d, 0, 0);
    f = Math.max(W, H) * 0.32;
  }
  size(); addEventListener("resize", size);
  (function frame() {
    requestAnimationFrame(frame);
    boost *= 0.95;
    const v = reduce ? 0 : 0.0016 + boost, fast = Math.abs(v) > 0.006;
    ctx.fillStyle = fast ? "rgba(7,10,14,0.28)" : "rgba(7,10,14,0.6)";
    ctx.fillRect(0, 0, W, H);
    for (const p of P) {
      const pz = p.z;
      p.z -= v;
      if (p.z <= 0.02) { Object.assign(p, spawn(1)); continue; }
      if (p.z > 1) { Object.assign(p, spawn(0.05)); continue; }
      const sx = W / 2 + (p.x / p.z) * f, sy = H / 2 + (p.y / p.z) * f;
      if (sx < -60 || sx > W + 60 || sy < -60 || sy > H + 60) { if (v > 0) Object.assign(p, spawn(1)); continue; }
      const a = Math.min(1, (1 - p.z) * 1.25);
      const col = p.c ? `rgba(245,184,75,${a})` : `rgba(61,220,151,${a * 0.8})`;
      if (p.g) {
        ctx.font = `${(1 - p.z) * 22 + 8}px "JetBrains Mono", monospace`;
        ctx.fillStyle = p.c ? `rgba(245,184,75,${a * 0.6})` : `rgba(148,190,175,${a * 0.5})`;
        ctx.fillText(p.g, sx, sy);
      } else if (fast) {
        ctx.strokeStyle = col; ctx.lineWidth = (1 - p.z) * 2.4 + 0.3;
        ctx.beginPath(); ctx.moveTo(W / 2 + (p.x / pz) * f, H / 2 + (p.y / pz) * f); ctx.lineTo(sx, sy); ctx.stroke();
      } else {
        ctx.fillStyle = col; ctx.beginPath(); ctx.arc(sx, sy, (1 - p.z) * 2.2 + 0.25, 0, 7); ctx.fill();
      }
    }
  })();
  return { kick: (dir) => (boost = dir * 0.05) };
})();

/* ---------- headline: decoding rotating word ---------- */
(function () {
  const em = $("#headline em"), words = ["decisions", "insights", "forecasts", "strategy", "impact"], glyph = "01#%<>/_=+$σΣ";
  let wi = 0;
  if (reduce) return;
  setInterval(() => {
    const to = words[(wi = (wi + 1) % words.length)];
    let f = 0;
    const t = setInterval(() => {
      f++;
      em.textContent = to.split("").map((c, k) => (k < (f / 16) * to.length ? c : glyph[(Math.random() * glyph.length) | 0])).join("");
      if (f >= 16) { clearInterval(t); em.textContent = to; }
    }, 45);
  }, 2800);
})();

/* ---------- overview: auto-shuffling card stack ---------- */
const stack = { order: [0, 1, 2], t: null };
function stackStart() {
  clearInterval(stack.t);
  if (reduce) return;
  stack.t = setInterval(() => {
    const cards = $$(".s-card"), top = cards[stack.order[0]];
    top.classList.add("out");
    setTimeout(() => {
      top.classList.remove("out");
      stack.order.push(stack.order.shift());
      stack.order.forEach((ci, pos) => cards[ci].style.setProperty("--p", pos));
    }, 420);
  }, 3200);
}

/* ---------- projects: auto-playing showreel ---------- */
const SLIDE = 4500; // ms each insight slide stays up — long enough to read
const durOf = (p) => SLIDE * picsOf(p).length;
const reel = { i: 0, t: null, pic: null };
$("#wBar").innerHTML = PROJECTS.map((p, i) => `<button class="seg" data-seg="${i}" style="--dur:${durOf(p)}ms"><i></i><span>${pad(i + 1)} ${esc(p.title)}</span></button>`).join("");

function reelShow(i) {
  reel.i = (i + N) % N;
  const p = PROJECTS[reel.i], media = $("#wMedia");
  const pics = picsOf(p);
  let k = 0;
  const put = () => {
    $$("img", media).forEach((im) => { im.classList.remove("on"); setTimeout(() => im.remove(), 1200); });
    const [src, cap] = pics[k % pics.length], im = new Image();
    im.src = src; im.alt = "";
    media.prepend(im);
    requestAnimationFrame(() => requestAnimationFrame(() => im.classList.add("on")));
    $("#wCap").textContent = `fig ${pad(reel.i + 1)}.${k + 1} — ${cap}`;
    k++;
  };
  clearInterval(reel.pic); put();
  if (pics.length > 1) reel.pic = setInterval(put, SLIDE);

  // info panel re-renders so every line animates in again
  const metrics = (p.metrics || []).slice(0, 3);
  $("#wInfo").innerHTML = `
    <div class="w-idx"><b>${pad(reel.i + 1)}</b><span>/ ${pad(N)} · project_highlights</span></div>
    <span class="tag">${esc(tagOf(p))}</span>
    <h2>${esc(p.title)}</h2>
    ${p.hook ? `<p class="hook">${esc(p.hook)}</p>` : ""}
    <p class="desc">${esc(p.desc)}</p>
    ${metrics.length ? `<div class="kpis">${metrics.map(([v, l]) => `<div><strong data-v="${esc(v)}">${esc(v)}</strong><span>${esc(l)}</span></div>`).join("")}</div>` : ""}
    <div class="chips">${(p.tools || []).slice(0, 5).map((t) => `<span>${esc(t)}</span>`).join("")}</div>
    <button class="open" data-i="${reel.i}">open case study ↗</button>`;
  [...$("#wInfo").children].forEach((c, n) => c.style.setProperty("--k", n));
  $$("#wInfo [data-v]").forEach((el) => countUp(el, 500));

  // progress segments, story-style
  $$(".seg").forEach((s, n) => {
    s.classList.remove("cur");
    s.classList.toggle("done", n < reel.i);
  });
  const seg = $$(".seg")[reel.i];
  void seg.offsetWidth;
  seg.classList.add("cur");

  clearTimeout(reel.t);
  if (!reduce) reel.t = setTimeout(() => reelShow(reel.i + 1), durOf(p));
}
function reelStop() { clearTimeout(reel.t); clearInterval(reel.pic); }

/* ---------- method: steps light up in sequence ---------- */
const method = { t: null, k: 0 };
function methodStart() {
  const steps = $$(".step");
  method.k = 0;
  const tick = () => { steps.forEach((s, n) => s.classList.toggle("on", n === method.k)); method.k = (method.k + 1) % steps.length; };
  clearInterval(method.t);
  setTimeout(tick, 700);
  method.t = setInterval(tick, 2200);
}
function methodStop() { clearInterval(method.t); $$(".step").forEach((s) => s.classList.remove("on")); }

/* ---------- scene engine ---------- */
const scenes = $$(".scene"), modal = $("#modal");
let cur = -1, lock = false;
scenes.forEach((s) => $$(".a", s).forEach((el, i) => el.style.setProperty("--i", i)));
$("#sceneNav").innerHTML = scenes.map((s, i) => `<button data-go="${i}">${s.dataset.name}</button>`).join("");

function go(n) {
  n = Math.max(0, Math.min(scenes.length - 1, n));
  if (n === cur) return;
  const dir = n > cur ? 1 : -1;
  if (cur >= 0) warp.kick(dir);
  scenes.forEach((s, k) => { s.classList.toggle("active", k === n); s.classList.toggle("past", k < n); });
  cur = n;
  scenes[n].scrollTop = 0;
  $$("#sceneNav button").forEach((b, k) => b.classList.toggle("on", k === n));
  $("#depthNum").textContent = "−" + pad(n);
  $("#depthName").textContent = scenes[n].dataset.name;
  $("#depthFill").style.transform = `scaleY(${n / (scenes.length - 1)})`;
  if (n > 0) $("#hint").classList.add("gone");

  n === 0 ? (stackStart(), $$("#stats [data-v]").forEach((el) => countUp(el, 800))) : clearInterval(stack.t);
  n === 1 ? setTimeout(() => cur === 1 && reelShow(reel.i), 500) : reelStop();
  n === 2 ? methodStart() : methodStop();

  lock = true;
  setTimeout(() => (lock = false), 1300);
}

const canScroll = (s, dir) => s.scrollHeight > s.clientHeight + 2 && (dir > 0 ? s.scrollTop + s.clientHeight < s.scrollHeight - 2 : s.scrollTop > 2);
let acc = 0;
addEventListener("wheel", (e) => {
  if (modal.classList.contains("open")) return;
  if (canScroll(scenes[cur], Math.sign(e.deltaY))) return;
  e.preventDefault();
  if (lock) return (acc = 0);
  acc += e.deltaY;
  if (Math.abs(acc) > 40) { go(cur + Math.sign(acc)); acc = 0; }
}, { passive: false });

let ty = null;
addEventListener("touchstart", (e) => (ty = e.touches[0].clientY), { passive: true });
addEventListener("touchend", (e) => {
  if (ty === null || lock || modal.classList.contains("open")) return;
  const dy = ty - e.changedTouches[0].clientY, dir = Math.sign(dy);
  ty = null;
  if (Math.abs(dy) > 60 && !canScroll(scenes[cur], dir)) go(cur + dir);
});

addEventListener("keydown", (e) => {
  if (e.key === "Escape") return closeModal();
  if (modal.classList.contains("open") || lock) return;
  if (["ArrowDown", "PageDown", " "].includes(e.key)) { e.preventDefault(); go(cur + 1); }
  if (["ArrowUp", "PageUp"].includes(e.key)) { e.preventDefault(); go(cur - 1); }
  if (e.key === "Home") go(0);
  if (e.key === "End") go(scenes.length - 1);
});

/* ---------- modal ---------- */
function openProject(i) {
  const p = PROJECTS[i];
  reelStop();
  $("#mHero").innerHTML = p.video
    ? `<video src="${p.video}" poster="${p.cover}" controls playsinline></video>`
    : `<img src="${p.cover}" alt="${esc(p.title)}" />`;
  const gal = p.gallery || [];
  $("#mGallery").innerHTML = gal.map(([src, cap]) => `<button data-src="${src}" title="${esc(cap)}"><img src="${src}" alt="${esc(cap)}" loading="lazy" /></button>`).join("");
  $("#mGallery").hidden = !gal.length;
  $("#mTags").textContent = (p.tools || []).join(" · ");
  $("#mTitle").textContent = p.title;
  $("#mDesc").textContent = p.desc;
  $("#mMetrics").innerHTML = (p.metrics || []).map(([v, l]) => `<div><strong>${esc(v)}</strong><span>${esc(l)}</span></div>`).join("");
  $("#mMetrics").hidden = !(p.metrics || []).length;
  $("#mInsights").innerHTML = (p.insights || []).map((t) => `<li>${esc(t)}</li>`).join("");
  $("#mActions").innerHTML = (p.links || []).map(([l, u], k) => `<a class="btn ${k ? "" : "btn-primary"}" href="${u}"${ext(u)}>${esc(l)}</a>`).join("");
  modal.classList.add("open");
  modal.setAttribute("aria-hidden", "false");
  $(".modal-body").scrollTop = 0;
}
function closeModal() {
  if (!modal.classList.contains("open")) return;
  modal.classList.remove("open");
  modal.setAttribute("aria-hidden", "true");
  const v = $("#mHero video"); if (v) v.pause();
  if (cur === 1) reelShow(reel.i);
}

document.addEventListener("click", (e) => {
  const t = e.target;
  if (t.closest("[data-close]")) return closeModal();
  const g = t.closest("#mGallery button");
  if (g) return ($("#mHero").innerHTML = `<img src="${g.dataset.src}" alt="" />`);
  const nav = t.closest("[data-go]");
  if (nav) return go(+nav.dataset.go);
  const card = t.closest("[data-reel]");
  if (card) { reel.i = +card.dataset.reel; return go(1); }
  const seg = t.closest("[data-seg]");
  if (seg) return reelShow(+seg.dataset.seg);
  const open = t.closest("[data-i]");
  if (open) return openProject(+open.dataset.i);
  if (t.closest("#wMedia")) return openProject(reel.i);
});

go(0);
