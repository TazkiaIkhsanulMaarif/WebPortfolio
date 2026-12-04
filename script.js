/* =========================================================
   Data Analyst Portfolio — interaksi & animasi (vanilla JS)
   Ganti isi array PROJECTS di bawah dengan project Anda.
   ========================================================= */

const PROJECTS = [
  {
    title: "NusaOps — Banking Operations Simulation",
    featured: 1, // tampil di etalase atas (urutan 1, 2, 3)
    desc: "A strategy-game-inspired banking operations simulation that integrates publicly available financial KPIs, regional analytics, machine learning models, and operational scenarios into an interactive visualization environment featuring an Indonesian choropleth map and a 3D subdistrict-level world.",
    cats: ["dashboard", "python", "ml"],
    badge: "Interactive Analytics",
    live: true,
    chart: "area",
    video: "videos/nusaops-demo.mp4",
    cover: "assets/projects/nusaops/poster.webp",
    gallery: [
      ["assets/projects/nusaops/dash.webp", "Executive summary — national KPI choropleth of Indonesia"],
      ["assets/projects/nusaops/world.webp", "3D subdistrict world — BRI Unit & queue simulation"],
      ["assets/projects/nusaops/market.webp", "Pasar Kepanjen — agent & merchant transactions"],
      ["assets/projects/nusaops/street.webp", "Mantri credit process — guided 60-second tour"],
      ["assets/projects/nusaops/intro.webp", "Cinematic intro — from national map to Kec. Kepanjen"],
    ],
    tools: [
      "React",
      "TypeScript",
      "Python",
      "Scikit-learn",
      "Web Worker",
      "3D Visualization",
    ],
    metrics: [
      ["54", "National KPIs"],
      ["4", "ML Models"],
      ["38", "Provinces"],
    ],
    insights: [
      "The national KPI framework encompasses eight analytical domains, covering Financial Performance, Profitability, Credit & Risk, Digital Banking, Customers, Network, Market, and Fraud.",
      "The predictive modeling framework comprises four models, including fraud detection (ROC-AUC: 0.888), credit risk assessment (ROC-AUC: 0.894; KS: 0.62), customer churn prediction (ROC-AUC: 0.854), and cross-selling propensity analysis (ROC-AUC: 0.710).",
      "The analytical framework progresses from descriptive and diagnostic analytics to predictive and prescriptive analytics, through which model-generated insights are translated into operational simulations involving customer queues, agent transactions, Mantri credit processes, agricultural harvests, and fraud scenarios.",
      "Developed as an independent portfolio project with no affiliation with BRI, the simulation incorporates publicly available financial indicators from BRI and BPS, while customer and transaction records are synthetically generated and predictive models are trained using publicly available datasets.",
    ],
    links: [
      ["Live Demo", "https://nusaops.vercel.app/"],
      ["Case Study", "https://nusaops.vercel.app/studi-kasus"],
      ["Video Demo", "videos/nusaops-demo.mp4"],
    ],
  },
  {
    title: "FMCG Multi-Country Retail Analytics",
    desc: "An end-to-end retail analytics project involving 1.1 million transactions across multiple countries, through which sales drivers, seasonal patterns, promotional effectiveness, weighted margins, and inventory-related risks are examined using an interactive Power BI dashboard.",
    cats: ["bi"],
    badge: "Power BI",
    chart: "bars",
    cover: "assets/projects/fmcg/dash1.webp",
    gallery: [
      ["assets/projects/fmcg/dash1.webp", "Power BI — Sales & Seasonal Performance"],
      ["assets/projects/fmcg/dash2.webp", "Power BI — Pricing & Category Snapshot"],
      ["assets/projects/fmcg/dash3.webp", "Power BI — Supply Chain & Risk Analysis"],
    ],
    tools: [
      "Power BI",
      "Power Query",
      "Power Pivot",
      "DAX",
      "Excel",
      "Star Schema",
    ],
    metrics: [
      ["1.1 Million", "Transactions"],
      ["8", "Countries"],
      ["65.1 Million", "Units Sold"],
    ],
    insights: [
      "Italy, Spain, and Germany collectively account for more than 70% of total net sales, making them the three largest markets within the analyzed retail dataset.",
      "Weekend sales are, on average, 19.7% higher than weekday sales, while sales during public holidays increase by approximately 6.8%, suggesting that purchasing behavior varies according to calendar-related factors.",
      "Promotional activities generate a weighted margin of 25.64%, compared with 40.03% for non-promotional sales, resulting in a 14.39-percentage-point gap that highlights the importance of implementing more targeted discount strategies.",
      "Inventory analysis identifies several fast-moving SKUs with elevated stockout risks, while supplier risk assessment and lead-time analysis provide additional insights into potential supply chain bottlenecks.",
    ],
    links: [
      [
        "Dashboard",
        "https://drive.google.com/file/d/1p0-W1ES3D9s_WGnV0RH0b6GscnJNzzK6/view?usp=sharing",
      ],
      [
        "Case Study",
        "https://drive.google.com/file/d/1JdOzYIAnLRXpNYDSd2nO24nf3RByvLzh/view?usp=sharing",
      ],
      [
        "Excel Workbook",
        "https://docs.google.com/spreadsheets/d/1QSlZr4LgK8pi9prHXI1oLI2Vf8y8-bmE/edit?usp=sharing",
      ],
      [
        "Dataset",
        "https://www.kaggle.com/datasets/robertocarlost/fmcg-multi-country-sales-dataset",
      ],
    ],
  },
  {
    title: "Retail Data Warehouse & Sales Forecasting",
    featured: 2, // tampil di etalase atas (urutan 1, 2, 3)
    desc: "An end-to-end retail data engineering and analytics pipeline in which a Snowflake-based data warehouse is developed, ETL workflows are orchestrated using Apache Airflow, store-level sales drivers are investigated, and a machine learning model is implemented to forecast demand over a 14-day horizon.",
    cats: ["bi", "python", "ml"],
    badge: "Data Engineering & Analytics",
    chart: "line",
    cover: "assets/projects/retail/collage.webp",
    gallery: [
      ["assets/projects/retail/v7.webp", "Tableau — store KPI summary"],
      ["assets/projects/retail/v4.webp", "Monthly sales trend"],
      ["assets/projects/retail/v5.webp", "Sales peak on Mondays — weekday × month heatmap"],
      ["assets/projects/retail/v1.webp", "What assortment drives sales?"],
      ["assets/projects/retail/v6.webp", "Sales vs competitor distance"],
      ["assets/projects/retail/v2.webp", "Sales variability by store type"],
    ],
    tools: [
      "Python",
      "SQL",
      "Snowflake",
      "Apache Airflow",
      "Tableau",
      "Random Forest",
    ],
    metrics: [
      ["R² 0.954", "Model Performance"],
      ["535", "MAE per Store"],
      ["14 Days", "Forecast Horizon"],
    ],
    insights: [
      "Store Type A contributes approximately 54% of total sales, equivalent to €3.17 billion, whereas Store Type B exhibits greater variation in sales performance across individual stores.",
      "Promotional activities do not consistently generate higher sales, indicating that the timing and context of promotions may be more influential than their frequency alone.",
      "Weekly sales fluctuations and seasonal demand patterns are incorporated into the analytical framework to provide additional context for retail demand planning and inventory management.",
      "The advanced Random Forest model achieves an R² of 0.954, an MAE of 535 per store, and an RMSE of 791 when evaluated against daily sales forecasting data.",
    ],
    links: [
      [
        "GitHub",
        "https://github.com/TazkiaIkhsanulMaarif/Retail-Sales-Forecasting-Rossman-Store/tree/main",
      ],
      [
        "Airflow DAGs",
        "https://github.com/TazkiaIkhsanulMaarif/Retail-Sales-Forecasting-Rossman-Store/tree/main/dags",
      ],
      [
        "Notebooks",
        "https://github.com/TazkiaIkhsanulMaarif/Retail-Sales-Forecasting-Rossman-Store/tree/main/notebooks",
      ],
      [
        "Case Study",
        "https://drive.google.com/file/d/1OWzrj9y55P5Iih_-2_oz5ktzTWJ73Gzf/view?usp=drive_link",
      ],
      ["Dataset", "https://www.kaggle.com/c/rossmann-store-sales"],
    ],
  },
  {
    title: "Cyclistic Membership Conversion Analysis",
    desc: "A behavioral analytics project analyzing millions of bicycle trips made by casual riders and annual members, with the objective of identifying differences in usage patterns, trip duration, temporal behavior, seasonality, and potential opportunities to improve membership conversion strategies.",
    cats: ["bi", "python"],
    badge: "Power BI",
    chart: "area",
    cover: "assets/projects/cyclistic/collage.webp",
    gallery: [
      ["assets/projects/cyclistic/v1.webp", "When are riders most active throughout the day?"],
      ["assets/projects/cyclistic/v2.webp", "Who rides longer — casual riders vs members"],
      ["assets/projects/cyclistic/v3.webp", "Bike type preference by rider type"],
      ["assets/projects/cyclistic/v4.webp", "Seasonal ride trend by month"],
      ["assets/projects/cyclistic/v5.webp", "Casual vs member behavior summary"],
      ["assets/projects/cyclistic/dash.webp", "Power BI report cover"],
    ],
    tools: ["Python", "SQL", "BigQuery", "Power BI", "DAX"],
    metrics: [
      ["5.6 Million", "Trips Analyzed"],
      ["54.83%", "Member Rides"],
      ["26.4 Minutes", "Casual Avg. Ride"],
    ],
    insights: [
      "Annual members account for approximately 54.83% of total recorded trips, while casual riders contribute the remaining share, representing approximately 2.5 million rides within the analyzed dataset.",
      "Casual riders demonstrate an average trip duration of 26.4 minutes, which is more than twice the average duration recorded for annual members, at 12.9 minutes.",
      "Casual riding activity exhibits stronger seasonal variation, generally increasing during warmer months and reaching its highest observed level around July.",
      "Although the analysis identifies behavioral patterns that may inform membership conversion initiatives, actual conversion rates cannot be measured because the dataset does not contain customer-level conversion outcomes.",
    ],
    links: [
      [
        "Power BI Dashboard",
        "https://app.powerbi.com/groups/77a98feb-8108-4b8c-b58c-7f92964ddd37/reports/e4c18ac0-042c-463c-ac3a-6336a0e5ca00/f43c76e2f23b21d976f0?experience=power-bi",
      ],
      [
        "Case Study",
        "https://drive.google.com/file/d/1NGzT_m9FjE2Mxp7oCho6dWnC_3flI47b/view?usp=drive_link",
      ],
      [
        "Kaggle Notebook",
        "https://www.kaggle.com/code/tazkiaikshanul/cyclistic-bike-share-analysis-2021",
      ],
      ["Dataset", "https://divvy-tripdata.s3.amazonaws.com/index.html"],
    ],
  },
  {
    title: "Macroeconomic & Inflation Analysis",
    featured: 3, // tampil di etalase atas (urutan 1, 2, 3)
    desc: "A macroeconomic analytics project that integrates regional banking indicators, including third-party funds (DPK), total credit, and MSME lending, with Consumer Price Index (CPI) data to investigate economic trends, seasonal patterns, regional variations, and potential relationships between financial and macroeconomic indicators.",
    cats: ["python"],
    badge: "Economic Analytics",
    chart: "line",
    cover: "assets/projects/macro/c138.webp",
    gallery: [
      ["assets/projects/macro/c138.webp", "Indexed DPK trend — Sumatra provinces (2020 = 100)"],
      ["assets/projects/macro/c112.webp", "DPK year-over-year growth by province — Sumatra"],
      ["assets/projects/macro/c145.webp", "Surabaya CPI decomposition — trend, seasonal, residual"],
      ["assets/projects/macro/forecast.webp", "Surabaya CPI — 12-month Holt-Winters forecast"],
      ["assets/projects/macro/c188.webp", "CPI across Java cities (July 2026)"],
      ["assets/projects/macro/c183.webp", "DPK vs average inflation by province and year"],
    ],
    tools: ["Python", "Excel", "Spreadsheet", "Time Series Analysis"],
    metrics: [
      ["16", "Provinces"],
      ["2020–2024", "Banking Data"],
      ["Jan 2020–Jul 2026", "Monthly CPI"],
    ],
    insights: [
      "The banking dataset covers third-party funds, total outstanding credit, and MSME lending balances recorded in December of each year from 2020 to 2024 across 16 provinces in Java and Sumatra.",
      "Monthly CPI observations spanning January 2020 to July 2026 are consolidated to facilitate the examination of long-term inflation trends, monthly fluctuations, and recurring seasonal patterns.",
      "The data preparation pipeline incorporates data cleaning, transformation, pivoting, time-series decomposition, and forecasting techniques to improve analytical consistency and support subsequent investigations.",
      "The analysis explores the potential relationship between third-party fund growth and inflation while comparing macroeconomic trends across provinces and cities to identify regional differences in economic behavior.",
    ],
    links: [
      [
        "Notebook",
        "https://colab.research.google.com/drive/1RpHCBPiDoMyxNyd1axRqE_jrWgN9kPJe?usp=sharing",
      ],
      [
        "Bank Indonesia Data",
        "https://www.bi.go.id/id/statistik/ekonomi-keuangan/sekda/Default.aspx",
      ],
    ],
  },
  {
    title: "Bellabeat Leaf Wellness Analysis",
    desc: "A consumer wellness analytics project using Fitbit activity data to support Bellabeat Leaf's marketing and product strategy, through which daily activity, sedentary behavior, sleep patterns, weekday variations, and correlations are examined and summarized in an interactive Excel dashboard.",
    cats: ["bi", "dashboard"],
    badge: "Excel Analytics",
    chart: "heat",
    cover: "assets/projects/bellabeat/cover.webp",
    gallery: [
      ["assets/projects/bellabeat/dash.webp", "Excel dashboard — daily activity & sleep summary"],
      ["assets/projects/bellabeat/x.webp", "Bellabeat Leaf — the product behind the analysis"],
    ],
    tools: ["Excel", "Spreadsheet", "Data Cleaning", "Descriptive Statistics"],
    metrics: [
      ["33", "Users Analyzed"],
      ["18", "CSV Files"],
      ["7,638", "Avg. Daily Steps"],
    ],
    insights: [
      "Users record an average of 7,638 steps per day, which falls below the commonly referenced daily activity target of 8,000–10,000 steps, indicating an opportunity to encourage more consistent physical activity.",
      "Average sleep duration reaches approximately seven hours, with a sleep efficiency of 91.5%, suggesting that sleep quality is relatively favorable despite the initial assumption that users might experience poor sleep patterns.",
      "Physical activity peaks on Saturdays, averaging 8,153 steps, whereas Sundays record the lowest average activity level at 6,933 steps, highlighting potential differences in users' weekday and weekend routines.",
      "Based on the observed behavioral patterns, the recommendations include personalized step-goal reminders, inactivity notifications triggered after 60 minutes, and movement challenges designed to encourage engagement during days when activity levels are relatively low.",
    ],
    links: [
      [
        "Excel Dashboard",
        "https://docs.google.com/spreadsheets/d/1levI-4P-6wO4BQdfA7uZCGNAotb3Sysj/edit?usp=sharing",
      ],
      [
        "Case Study",
        "https://drive.google.com/file/d/1V3SDVTG4xwUdtZvpch2ky7sP4_qprNxZ/view?usp=sharing",
      ],
      [
        "Excel Files",
        "https://drive.google.com/drive/folders/1YZViib7KXtX9twbR_i_GMAr-b6stCdEd?usp=sharing",
      ],
      ["Dataset", "https://www.kaggle.com/datasets/arashnic/fitbit"],
    ],
  },
];

const INITIAL_SHOWN = 6; // Number of project cards displayed before the "Show More" button

/* ---------- Warna tema ---------- */
const C = {
  ink: "#1F2937",
  muted: "#6B7280",
  green: "#4ADE80",
  line: "#22C55E",
  soft: "#DCFCE7",
  dark: "#15803D",
  gray: "#D1D5DB",
};
const PALETTE = [C.line, C.dark, "#86EFAC", C.ink, C.gray];

/* ---------- Utilities ---------- */
const $ = (s, el = document) => el.querySelector(s);
const $$ = (s, el = document) => [...el.querySelectorAll(s)];
function rng(seed) {
  return function () {
    seed |= 0;
    seed = (seed + 0x6d2b79f5) | 0;
    let t = Math.imul(seed ^ (seed >>> 15), 1 | seed);
    t = (t + Math.imul(t ^ (t >>> 7), 61 | t)) ^ t;
    return ((t ^ (t >>> 14)) >>> 0) / 4294967296;
  };
}
const fmtID = (n, d = 0) =>
  n.toLocaleString("id-ID", {
    minimumFractionDigits: d,
    maximumFractionDigits: d,
  });
const reduceMotion = matchMedia("(prefers-reduced-motion: reduce)").matches;

function animateNumber(
  el,
  to,
  { duration = 1400, format = (v) => fmtID(Math.round(v)), from = 0 } = {},
) {
  if (reduceMotion) {
    el.textContent = format(to);
    return;
  }
  const start = performance.now();
  const step = (now) => {
    const p = Math.min((now - start) / duration, 1);
    el.textContent = format(from + (to - from) * (1 - Math.pow(1 - p, 3)));
    if (p < 1) requestAnimationFrame(step);
  };
  requestAnimationFrame(step);
}

/* ---------- Loader, year, nav ---------- */
addEventListener("load", () =>
  setTimeout(() => $("#loader").classList.add("done"), 400),
);
setTimeout(() => $("#loader").classList.add("done"), 2500);
$("#year").textContent = new Date().getFullYear();

const nav = $("#nav");
const progress = $("#scrollProgress");
const sections = $$("section[id]");
const navAnchors = $$(".nav-links a[href^='#']");
function onScroll() {
  const y = scrollY;
  nav.classList.toggle("scrolled", y > 30);
  progress.style.width =
    (y / (document.documentElement.scrollHeight - innerHeight)) * 100 + "%";
  let current = "";
  sections.forEach((s) => {
    if (y >= s.offsetTop - innerHeight / 3) current = s.id;
  });
  navAnchors.forEach((a) =>
    a.classList.toggle("active", a.getAttribute("href") === "#" + current),
  );
}
addEventListener("scroll", onScroll, { passive: true });
onScroll();

const menuToggle = $("#menuToggle");
const navLinks = $("#navLinks");
menuToggle.addEventListener("click", () => {
  menuToggle.classList.toggle("open");
  navLinks.classList.toggle("open");
});
navAnchors.forEach((a) =>
  a.addEventListener("click", () => {
    menuToggle.classList.remove("open");
    navLinks.classList.remove("open");
  }),
);

/* ---------- Typed text ---------- */
(function typed() {
  const words = ["Data Analyst", "BI & Data Engineer", "Business Analytics"];
  const el = $("#typed");
  let wi = 0,
    ci = 0,
    del = false;
  function tick() {
    const word = words[wi];
    el.textContent = word.slice(0, ci);
    if (!del && ci < word.length) ci++;
    else if (del && ci > 0) ci--;
    else if (!del) {
      del = true;
      return setTimeout(tick, 1600);
    } else {
      del = false;
      wi = (wi + 1) % words.length;
    }
    setTimeout(tick, del ? 45 : 90);
  }
  tick();
})();

/* ---------- Thumbnail project (SVG minimalis) ---------- */
function smoothPath(pts) {
  let d = `M${pts[0][0]},${pts[0][1]}`;
  for (let i = 0; i < pts.length - 1; i++) {
    const [x0, y0] = pts[i],
      [x1, y1] = pts[i + 1],
      mx = (x0 + x1) / 2;
    d += ` C${mx},${y0} ${mx},${y1} ${x1},${y1}`;
  }
  return d;
}
function thumbSVG(type, seed) {
  const r = rng(seed);
  const W = 400,
    H = 180;
  let body = `<circle cx="${330 + r() * 40}" cy="${20 + r() * 20}" r="60" fill="${C.soft}" opacity=".7"/>`;
  for (let y = 45; y < H; y += 35)
    body += `<line x1="20" x2="${W - 20}" y1="${y}" y2="${y}" stroke="${C.ink}" stroke-opacity=".07"/>`;

  if (type === "area" || type === "line") {
    const n = 12;
    let v = 0.4;
    const pts = [];
    for (let i = 0; i < n; i++) {
      v = Math.min(0.85, Math.max(0.15, v + (r() - 0.4) * 0.22));
      pts.push([20 + (i / (n - 1)) * (W - 40), H - v * (H - 40) - 15]);
    }
    const d = smoothPath(pts);
    if (type === "area")
      body += `<path d="${d} L${W - 20},${H - 10} L20,${H - 10} Z" fill="${C.soft}"/>`;
    if (type === "line") {
      let v2 = 0.3;
      const p2 = [];
      for (let i = 0; i < n; i++) {
        v2 = Math.min(0.7, Math.max(0.1, v2 + (r() - 0.48) * 0.18));
        p2.push([20 + (i / (n - 1)) * (W - 40), H - v2 * (H - 40) - 15]);
      }
      body += `<path class="line" d="${smoothPath(p2)}" fill="none" stroke="${C.ink}" stroke-opacity=".3" stroke-width="2"/>`;
    }
    body += `<path class="line" d="${d}" fill="none" stroke="${C.line}" stroke-width="2.5" stroke-linecap="round"/>`;
    const last = pts[pts.length - 1];
    body += `<circle cx="${last[0]}" cy="${last[1]}" r="4.5" fill="${C.line}"/>`;
  } else if (type === "bars" || type === "bars2") {
    const n = type === "bars" ? 8 : 14,
      gap = 10,
      bw = (W - 40 - gap * (n - 1)) / n;
    const hi = Math.floor(r() * n);
    for (let i = 0; i < n; i++) {
      const hh = 25 + r() * (H - 70);
      const col = i === hi ? C.green : C.ink;
      body += `<rect class="b" x="${20 + i * (bw + gap)}" y="${H - 12 - hh}" width="${bw}" height="${hh}" rx="3" fill="${col}" fill-opacity="${i === hi ? 1 : 0.16}" style="animation-delay:${i * 0.05}s"/>`;
    }
  } else if (type === "scatter") {
    const centers = [
      [90, 70],
      [220, 120],
      [320, 70],
      [150, 140],
    ];
    const cols = [C.line, C.ink, C.dark, C.gray];
    centers.forEach(([cx, cy], k) => {
      for (let i = 0; i < 18; i++) {
        body += `<circle cx="${cx + (r() - 0.5) * 80}" cy="${cy + (r() - 0.5) * 50}" r="${2.5 + r() * 3}" fill="${cols[k]}" fill-opacity="${k === 1 ? 0.35 : 0.8}"/>`;
      }
    });
  } else if (type === "heat") {
    const cols = 16,
      rows = 6,
      cw = (W - 40) / cols,
      ch = (H - 40) / rows;
    for (let y = 0; y < rows; y++)
      for (let x = 0; x < cols; x++) {
        const v = ((Math.sin(x / 3 + y) + 1) / 2) * 0.6 + r() * 0.4;
        body += `<rect x="${20 + x * cw + 2}" y="${20 + y * ch + 2}" width="${cw - 4}" height="${ch - 4}" rx="3" fill="${v > 0.75 ? C.dark : C.line}" fill-opacity="${0.1 + v * 0.8}"/>`;
      }
  } else if (type === "donut") {
    const vals = [46, 30, 24],
      R = 50,
      Cc = 2 * Math.PI * R,
      cols = [C.line, C.dark, C.soft];
    let off = 0;
    vals.forEach((v, i) => {
      const len = (v / 100) * Cc;
      body += `<circle cx="120" cy="92" r="${R}" fill="none" stroke="${cols[i]}" stroke-width="18" stroke-dasharray="${len - 2} ${Cc}" stroke-dashoffset="${-off}" transform="rotate(-90 120 92)"/>`;
      off += len;
    });
    body += `<text x="120" y="98" text-anchor="middle" fill="${C.ink}" font-size="18" font-weight="800" font-family="Plus Jakarta Sans">82%</text>`;
    for (let i = 0; i < 3; i++)
      body += `<rect x="215" y="${60 + i * 26}" width="${70 + r() * 90}" height="9" rx="4.5" fill="${i ? C.ink : C.line}" fill-opacity="${i ? 0.15 : 1}"/>`;
  }
  return `<svg class="draw" viewBox="0 0 ${W} ${H}" preserveAspectRatio="xMidYMid slice">${body}</svg>`;
}

/* ---------- Render project ---------- */
// Gambar cover project (dari folder assets/). Kalau belum ada, pakai grafik SVG.
const coverHTML = (p, i) =>
  p.cover
    ? `<img class="p-img" src="${p.cover}" alt="${p.title}" loading="lazy" decoding="async">`
    : thumbSVG(p.chart, i * 97 + 13);

const grid = $("#projectsGrid");
grid.innerHTML = PROJECTS.map(
  (p, i) => `
  <article class="project reveal" data-cats="${p.cats.join(" ")}" data-i="${i}" tabindex="0" style="transition-delay:${(i % 3) * 0.08}s">
    <div class="p-thumb">${coverHTML(p, i)}${p.video ? `<video class="p-video" muted loop playsinline preload="none" data-src="${p.video}"></video><span class="p-play">▶ Video</span>` : ""}${p.gallery?.length ? `<span class="p-count">${p.gallery.length} visuals</span>` : ""}<span class="p-badge">${p.featured ? "★ " : ""}${p.badge}</span>${p.live ? '<span class="p-live">LIVE</span>' : ""}</div>
    <div class="p-body">
      <h3>${p.title}</h3>
      <p>${p.desc}</p>
      <div class="p-tools">${p.tools.map((t) => `<span>${t}</span>`).join("")}</div>
      <span class="p-more">Lihat detail <i>→</i></span>
    </div>
  </article>`,
).join("");

$$(".project").forEach((card) => {
  const open = () => openModal(+card.dataset.i);
  card.addEventListener("click", open);
  card.addEventListener("keydown", (e) => {
    if (e.key === "Enter") open();
  });
});

/* Video saat hover (desktop) / saat terlihat di layar (HP) */
function playVideo(card, on) {
  const v = card.querySelector(".p-video");
  if (!v) return;
  if (on) {
    if (!v.src) v.src = v.dataset.src;
    v.play()
      .then(() => card.classList.add("playing"))
      .catch(() => {});
  } else {
    v.pause();
    card.classList.remove("playing");
  }
}
const canHover = matchMedia("(hover: hover)").matches;
$$(".project").forEach((card) => {
  if (!card.querySelector(".p-video")) return;
  if (canHover) {
    card.addEventListener("pointerenter", () => playVideo(card, true));
    card.addEventListener("pointerleave", () => playVideo(card, false));
  } else {
    new IntersectionObserver(([en]) => playVideo(card, en.isIntersecting), {
      threshold: 0.7,
    }).observe(card);
  }
});

/* Filter + tombol "lihat lainnya" */
let filter = "all",
  expanded = false;
const moreBtn = $("#moreBtn");
function applyView(animate) {
  let shown = 0,
    total = 0;
  $$(".project").forEach((card, i) => {
    const match =
      filter === "all" || card.dataset.cats.split(" ").includes(filter);
    if (match) total++;
    const show = match && (expanded || total <= INITIAL_SHOWN);
    const wasHidden = card.classList.contains("hide");
    card.classList.toggle("hide", !show);
    if (show) shown++;
    if (show && (animate || wasHidden)) {
      card.classList.remove("pop");
      void card.offsetWidth;
      card.style.animationDelay = (shown % INITIAL_SHOWN) * 0.05 + "s";
      card.classList.add("pop", "in");
    }
  });
  const rest = total - Math.min(total, INITIAL_SHOWN);
  moreBtn.parentElement.style.display = rest > 0 ? "" : "none";
  moreBtn.textContent = expanded
    ? "Tampilkan lebih sedikit"
    : `Lihat project lainnya (${rest})`;
}
$("#filters").addEventListener("click", (e) => {
  const btn = e.target.closest(".chip");
  if (!btn) return;
  $$(".chip").forEach((c) => c.classList.toggle("active", c === btn));
  filter = btn.dataset.filter;
  expanded = false;
  applyView(true);
});
moreBtn.addEventListener("click", () => {
  expanded = !expanded;
  applyView(false);
  if (!expanded) $("#projects").scrollIntoView({ behavior: "smooth" });
});
applyView(false);

/* ---------- Etalase project di hero (work-first) ---------- */
const FEATURED = PROJECTS.map((p, i) => ({ p, i }))
  .filter((x) => x.p.featured)
  .sort((a, b) => a.p.featured - b.p.featured);
const OTHERS = PROJECTS.map((p, i) => ({ p, i })).filter((x) => !x.p.featured).slice(0, 3);
const bentoMain = $("#bentoMain");
const bentoDots = $("#bentoDots");
let feat = 0;

// Video ditumpuk di atas gambar grafik; baru terlihat setelah benar-benar diputar,
// jadi kalau file video belum ada, gambar grafik tetap tampil.
const mediaHTML = (p, i, auto) =>
  coverHTML(p, i) +
  (p.video
    ? `<video class="p-video" muted loop playsinline ${auto ? `autoplay src="${p.video}"` : `preload="none" data-src="${p.video}"`} onplaying="this.closest('.bento-main,.tile,.project')?.classList.add('playing')"></video>`
    : "");

function renderFeatured(k) {
  if (!FEATURED.length) return;
  feat = (k + FEATURED.length) % FEATURED.length;
  const { p, i } = FEATURED[feat];
  bentoMain.dataset.i = i;
  bentoMain.classList.remove("playing");
  const link = p.links.find(([, h]) => h && h !== "#");
  bentoMain.innerHTML = `
    <div class="bm-progress"><i></i></div>
    <div class="bm-media bm-swap">${mediaHTML(p, i, true)}</div>
    <div class="bm-info bm-swap">
      <span class="bm-tag">★ Featured · ${p.badge}</span>
      <h2>${p.title}</h2>
      <p>${p.desc}</p>
      <div class="bm-metrics">${p.metrics.map(([v, l]) => `<div><strong>${v}</strong><span>${l}</span></div>`).join("")}</div>
      <div class="bm-actions">
        <span class="btn btn-sm">View details</span>
        ${link ? `<a class="btn btn-sm btn-ghost" href="${link[1]}" target="_blank" rel="noopener" data-stop>${link[0]}</a>` : ""}
      </div>
    </div>`;
  $$("button", bentoDots).forEach((b, j) => b.classList.toggle("active", j === feat));
  if (!reduceMotion && FEATURED.length > 1) {
    bentoMain.querySelector(".bm-progress i").addEventListener("animationend", () => renderFeatured(feat + 1));
  }
}

bentoDots.innerHTML = FEATURED.map((_, j) => `<button aria-label="Featured project ${j + 1}"></button>`).join("");
$$("button", bentoDots).forEach((b, j) => b.addEventListener("click", () => renderFeatured(j)));
bentoMain.addEventListener("click", (e) => {
  if (!e.target.closest("[data-stop]")) openModal(+bentoMain.dataset.i);
});
bentoMain.addEventListener("keydown", (e) => {
  if (e.key === "Enter") openModal(+bentoMain.dataset.i);
});
renderFeatured(0);

$("#bentoSide").innerHTML =
  OTHERS.map(({ p, i }) => `
    <article class="tile" data-i="${i}" tabindex="0">
      <div class="p-thumb">${mediaHTML(p, i, false)}<span class="p-badge">${p.badge}</span></div>
      <div class="tile-body"><small>${p.metrics[0][0]} · ${p.metrics[0][1]}</small><h3>${p.title}</h3></div>
    </article>`).join("") +
  `<a class="tile tile-all" href="#projects"><strong>${PROJECTS.length}</strong><span>View all projects</span><em>→</em></a>`;

$$("#bentoSide .tile[data-i]").forEach((t) => {
  t.addEventListener("click", () => openModal(+t.dataset.i));
  t.addEventListener("keydown", (e) => {
    if (e.key === "Enter") openModal(+t.dataset.i);
  });
  if (t.querySelector(".p-video")) {
    if (canHover) {
      t.addEventListener("pointerenter", () => playVideo(t, true));
      t.addEventListener("pointerleave", () => playVideo(t, false));
    } else {
      new IntersectionObserver(([en]) => playVideo(t, en.isIntersecting), { threshold: 0.7 }).observe(t);
    }
  }
});

/* ---------- Modal ---------- */
const modal = $("#modal");
function openModal(i) {
  const p = PROJECTS[i];
  // Media: video (kalau ada) lalu semua gambar visualisasi dari Notion
  const media = [
    ...(p.video ? [{ type: "video", src: p.video, cap: "Video demo", thumb: p.cover }] : []),
    ...(p.gallery || []).map(([src, cap]) => ({ type: "img", src, cap, thumb: src })),
  ];
  const showMedia = (k) => {
    const m = media[k];
    const old = $("#mHero video");
    if (old) old.pause();
    $("#mHero").innerHTML = !m
      ? thumbSVG(p.chart, i * 97 + 13)
      : m.type === "video"
        ? `<video src="${m.src}" poster="${p.cover || ""}" controls autoplay muted loop playsinline></video>`
        : `<img src="${m.src}" alt="${m.cap}">`;
    $("#mCaption").textContent = m ? m.cap : "";
    $$("#mGallery button").forEach((b, j) => b.classList.toggle("active", j === k));
  };
  $("#mGallery").innerHTML =
    media.length > 1
      ? media
          .map(
            (m, k) =>
              `<button type="button" aria-label="${m.cap}">${m.thumb ? `<img src="${m.thumb}" alt="" loading="lazy">` : ""}${m.type === "video" ? "<i>▶</i>" : ""}</button>`,
          )
          .join("")
      : "";
  $$("#mGallery button").forEach((b, k) => b.addEventListener("click", () => showMedia(k)));
  showMedia(0);
  $("#mTags").innerHTML = p.tools.map((t) => `<span>${t}</span>`).join("");
  $("#mTitle").textContent = p.title;
  $("#mDesc").textContent = p.desc;
  $("#mMetrics").innerHTML = p.metrics
    .map(([v, l]) => `<div><strong>${v}</strong><span>${l}</span></div>`)
    .join("");
  $("#mInsights").innerHTML = p.insights.map((t) => `<li>${t}</li>`).join("");
  $("#mActions").innerHTML = p.links
    .map(
      ([l, h], k) =>
        `<a href="${h}" class="btn ${k ? "btn-ghost" : ""}" ${h.startsWith("#") ? "data-close" : 'target="_blank" rel="noopener"'}>${l}</a>`,
    )
    .join("");
  modal.classList.remove("open");
  void modal.offsetWidth;
  modal.classList.add("open");
  modal.setAttribute("aria-hidden", "false");
  document.body.style.overflow = "hidden";
}
function closeModal() {
  const v = $("#mHero video");
  if (v) v.pause();
  modal.classList.remove("open");
  modal.setAttribute("aria-hidden", "true");
  document.body.style.overflow = "";
}
modal.addEventListener("click", (e) => {
  if (e.target.closest("[data-close]")) closeModal();
});
addEventListener("keydown", (e) => {
  if (e.key === "Escape") closeModal();
});

/* ---------- Kartu profil miring mengikuti kursor ---------- */
$$(".tilt").forEach((el) => {
  el.addEventListener("pointermove", (e) => {
    const r = el.getBoundingClientRect();
    const x = (e.clientX - r.left) / r.width - 0.5,
      y = (e.clientY - r.top) / r.height - 0.5;
    el.style.transform = `perspective(800px) rotateY(${x * 8}deg) rotateX(${-y * 8}deg)`;
  });
  el.addEventListener("pointerleave", () => (el.style.transform = ""));
});

/* ---------- Animasi saat di-scroll ---------- */
let dashStarted = false;
const io = new IntersectionObserver(
  (entries) => {
    entries.forEach((en) => {
      if (!en.isIntersecting) return;
      const el = en.target;
      el.classList.add("in");
      $$("[data-count]", el).forEach((n) =>
        animateNumber(n, +n.dataset.count, {
          format: (v) => Math.round(v) + n.dataset.suffix,
        }),
      );
      $$(".bar i", el).forEach((b) => (b.style.width = b.dataset.w + "%"));
      if (el.classList.contains("dash") && !dashStarted) {
        dashStarted = true;
        renderDash();
      }
      io.unobserve(el);
    });
  },
  { threshold: 0.15, rootMargin: "0px 0px -40px 0px" },
);
$$(".reveal").forEach((el) => io.observe(el));

/* =========================================================
   LIVE DASHBOARD (data dummy)
   ========================================================= */
const MONTHS = [
  "Des",
  "Jan",
  "Feb",
  "Mar",
  "Apr",
  "Mei",
  "Jun",
  "Jul",
  "Agu",
  "Sep",
  "Okt",
  "Nov",
];
const REGIONS = { jawa: 1, sumatra: 0.42, kalimantan: 0.26, sulawesi: 0.22 };
const CATS = [
  "Elektronik",
  "Fashion",
  "Rumah Tangga",
  "Kecantikan",
  "Olahraga",
];
const PRODUCTS = [
  "Earbuds Pro",
  "Sneakers X",
  "Air Fryer",
  "Serum C",
  "Yoga Mat",
  "Smartwatch",
];
const state = { region: "all", period: 12 };

function regionData(key) {
  const r = rng(key.length * 1013 + key.charCodeAt(0));
  const m = REGIONS[key];
  const rev = [],
    ord = [];
  for (let i = 0; i < 24; i++) {
    // 12 bln lalu + 12 bln sekarang
    const season =
      1 +
      0.18 * Math.sin((i / 12) * Math.PI * 2 - 1) +
      (i % 12 === 0 ? 0.25 : 0);
    const v = 520 * m * season * (1 + i * 0.012) * (0.9 + r() * 0.2);
    rev.push(v);
    ord.push((v * 1e6) / (285000 + r() * 40000));
  }
  return {
    rev,
    ord,
    cats: CATS.map((_, k) => (k === 0 ? 34 : 26 - k * 3) * (0.7 + r() * 0.6)),
    prods: PRODUCTS.map(() => Math.round(800 * m + r() * 2400 * m)),
    cvr: 2.1 + r() * 1.6,
    cvrPrev: 2 + r() * 1.4,
    heat: Array.from({ length: 7 }, (_, d) =>
      Array.from(
        { length: 12 },
        (_, h) =>
          (Math.exp(-Math.pow(h - 9.5, 2) / 4) +
            0.6 * Math.exp(-Math.pow(h - 6, 2) / 3) +
            (d >= 4 ? 0.35 : 0) +
            r() * 0.25) *
          m,
      ),
    ),
  };
}
const RD = Object.fromEntries(
  Object.keys(REGIONS).map((k) => [k, regionData(k)]),
);
function aggregate(region) {
  if (region !== "all") return RD[region];
  const keys = Object.keys(RD);
  const sumArr = (f) =>
    RD[keys[0]][f].map((_, i) => keys.reduce((s, k) => s + RD[k][f][i], 0));
  return {
    rev: sumArr("rev"),
    ord: sumArr("ord"),
    cats: sumArr("cats"),
    prods: sumArr("prods"),
    cvr: keys.reduce((s, k) => s + RD[k].cvr, 0) / keys.length,
    cvrPrev: keys.reduce((s, k) => s + RD[k].cvrPrev, 0) / keys.length,
    heat: RD.jawa.heat.map((row, d) =>
      row.map((_, h) => keys.reduce((s, k) => s + RD[k].heat[d][h], 0)),
    ),
  };
}

const kpiPrev = {};
function setKPI(id, value, prev, fmt) {
  animateNumber($("#" + id), value, {
    from: kpiPrev[id] ?? 0,
    duration: 900,
    format: fmt,
  });
  kpiPrev[id] = value;
  const d = ((value - prev) / prev) * 100;
  const de = $("#" + id + "D");
  de.className = "delta " + (d >= 0 ? "up" : "down");
  de.textContent = `${d >= 0 ? "▲" : "▼"} ${fmtID(Math.abs(d), 1)}% vs periode lalu`;
}

function renderDash() {
  const D = aggregate(state.region);
  const n = state.period;
  const cur = (a) => a.slice(24 - n);
  const prev = (a) => a.slice(24 - 2 * n, 24 - n);
  const sum = (a) => a.reduce((s, v) => s + v, 0);
  const rev = sum(cur(D.rev)),
    revP = sum(prev(D.rev));
  const ord = sum(cur(D.ord)),
    ordP = sum(prev(D.ord));
  setKPI("kRev", rev, revP, (v) => "Rp " + fmtID(v / 1000, 2) + " M");
  setKPI("kOrd", ord, ordP, (v) => fmtID(Math.round(v)));
  setKPI(
    "kAov",
    (rev * 1e6) / ord,
    (revP * 1e6) / ordP,
    (v) => "Rp " + fmtID(Math.round(v / 1000)) + "rb",
  );
  setKPI("kCvr", D.cvr, D.cvrPrev, (v) => fmtID(v, 2) + "%");
  const f = n === 6 ? 0.5 : 1;
  lineChart(cur(D.rev), MONTHS.slice(12 - n));
  donutChart(D.cats.map((v) => v * f));
  barChart(D.prods.map((v) => Math.round(v * f)));
  heatmap(D.heat);
}

function lineChart(data, labels) {
  const el = $("#lineChart");
  const W = 700,
    H = 260,
    P = { l: 44, r: 14, t: 14, b: 28 };
  const max = Math.ceil((Math.max(...data) * 1.15) / 100) * 100;
  const x = (i) => P.l + (i / (data.length - 1)) * (W - P.l - P.r);
  const y = (v) => H - P.b - (v / max) * (H - P.t - P.b);
  const pts = data.map((v, i) => [x(i), y(v)]);
  const line = smoothPath(pts);
  const area = `${line} L${x(data.length - 1)},${H - P.b} L${x(0)},${H - P.b} Z`;
  let svg = el.querySelector("svg");

  if (!svg || +svg.dataset.n !== data.length) {
    let g = "";
    for (let k = 0; k <= 4; k++) {
      const v = (max / 4) * k;
      g += `<line x1="${P.l}" x2="${W - P.r}" y1="${y(v)}" y2="${y(v)}"/><text class="yt" x="${P.l - 8}" y="${y(v) + 4}" text-anchor="end">${fmtID(Math.round(v))}</text>`;
    }
    el.innerHTML = `<svg viewBox="0 0 ${W} ${H}" data-n="${data.length}">
      <g class="grid">${g}</g>
      <path class="area" fill="${C.soft}" d="${area}" style="opacity:0;transition:opacity 1s, d .8s"/>
      <path class="ln" fill="none" stroke="${C.line}" stroke-width="2.5" stroke-linecap="round" d="${line}"/>
      <g>${pts.map((p) => `<circle class="dot" cx="${p[0]}" cy="${p[1]}" r="4" fill="#fff" stroke="${C.line}" stroke-width="2"/>`).join("")}</g>
      <g>${labels.map((l, i) => `<text x="${x(i)}" y="${H - 8}" text-anchor="middle">${l}</text>`).join("")}</g>
    </svg>`;
    svg = el.querySelector("svg");
    const ln = svg.querySelector(".ln");
    const len = ln.getTotalLength();
    ln.style.strokeDasharray = len;
    ln.style.strokeDashoffset = len;
    requestAnimationFrame(() => {
      ln.style.transition = "stroke-dashoffset 1.6s cubic-bezier(.2,.8,.2,1)";
      ln.style.strokeDashoffset = 0;
      svg.querySelector(".area").style.opacity = 1;
      setTimeout(() => {
        ln.style.strokeDasharray = "none";
        ln.style.transition = "";
      }, 1700);
    });
  } else {
    svg.querySelector(".ln").setAttribute("d", line);
    svg.querySelector(".area").setAttribute("d", area);
    $$(".yt", svg).forEach(
      (t, k) => (t.textContent = fmtID(Math.round((max / 4) * k))),
    );
    $$(".dot", svg).forEach((c, i) => {
      c.setAttribute("cx", pts[i][0]);
      c.setAttribute("cy", pts[i][1]);
    });
  }
  $$(".dot", svg).forEach(
    (c, i) =>
      (c.dataset.tip = `<b>${labels[i]}</b> · Rp ${fmtID(Math.round(data[i]))} jt`),
  );
}

function donutChart(vals) {
  const el = $("#donutChart");
  const total = vals.reduce((s, v) => s + v, 0);
  const R = 58,
    Cc = 2 * Math.PI * R;
  if (!el.querySelector("svg")) {
    el.innerHTML = `<div class="donut-wrap"><svg viewBox="0 0 160 160">
      <circle cx="80" cy="80" r="${R}" fill="none" stroke="#F1F0EB" stroke-width="18"/>
      ${vals.map((_, i) => `<circle class="seg-arc" cx="80" cy="80" r="${R}" fill="none" stroke="${PALETTE[i]}" stroke-width="18" stroke-dasharray="0 ${Cc}" transform="rotate(-90 80 80)"/>`).join("")}
      <text x="80" y="80" text-anchor="middle" fill="${C.ink}" font-size="20" font-weight="800" style="font-family:'Plus Jakarta Sans'" id="donutTotal"></text>
      <text x="80" y="97" text-anchor="middle" font-size="10">miliar Rp</text>
    </svg><ul class="legend"></ul></div>`;
  }
  let off = 0;
  $$(".seg-arc", el).forEach((c, i) => {
    const len = (vals[i] / total) * Cc,
      o = off;
    requestAnimationFrame(() => {
      c.setAttribute("stroke-dasharray", `${Math.max(len - 2, 0)} ${Cc}`);
      c.setAttribute("stroke-dashoffset", -o);
    });
    off += len;
    c.dataset.tip = `<b>${CATS[i]}</b> · ${fmtID((vals[i] / total) * 100, 1)}%`;
  });
  $("#donutTotal").textContent = fmtID(total / 10, 1);
  $(".legend", el).innerHTML = vals
    .map(
      (v, i) =>
        `<li><i style="background:${PALETTE[i]}"></i>${CATS[i]}<b>${fmtID((v / total) * 100, 0)}%</b></li>`,
    )
    .join("");
}

function barChart(vals) {
  const el = $("#barChart");
  const items = PRODUCTS.map((p, i) => ({ p, v: vals[i] }))
    .sort((a, b) => b.v - a.v)
    .slice(0, 5);
  const max = items[0].v;
  if (!el.children.length)
    el.innerHTML = items
      .map(
        () =>
          `<div class="hbar-row"><span></span><div class="hbar-track"><i></i></div><b></b></div>`,
      )
      .join("");
  $$(".hbar-row", el).forEach((row, i) => {
    const it = items[i];
    row.querySelector("span").textContent = it.p;
    row.querySelector("b").textContent = fmtID(it.v);
    row.dataset.tip = `<b>${it.p}</b> · ${fmtID(it.v)} unit`;
    const bar = row.querySelector("i");
    requestAnimationFrame(() => (bar.style.width = (it.v / max) * 100 + "%"));
  });
}

function heatmap(m) {
  const el = $("#heatmap");
  const days = ["Sen", "Sel", "Rab", "Kam", "Jum", "Sab", "Min"];
  const max = Math.max(...m.flat());
  if (!el.children.length) {
    let html =
      `<span></span>` +
      Array.from(
        { length: 12 },
        (_, h) => `<span class="hl">${String(h * 2).padStart(2, "0")}</span>`,
      ).join("");
    days.forEach((d) => {
      html +=
        `<span class="lbl">${d}</span>` + `<div class="cell"></div>`.repeat(12);
    });
    el.innerHTML = html;
  }
  $$(".cell", el).forEach((c, k) => {
    const d = Math.floor(k / 12),
      h = k % 12;
    const v = m[d][h] / max;
    setTimeout(() => {
      c.style.backgroundColor =
        v > 0.8
          ? `rgba(21,128,61,${0.55 + v * 0.45})`
          : `rgba(34,197,94,${0.06 + v * 0.8})`;
    }, k * 6);
    c.dataset.tip = `<b>${days[d]} ${String(h * 2).padStart(2, "0")}:00</b> · indeks ${fmtID(Math.round(v * 100))}`;
  });
}

function bindSeg(id, key, parse = (v) => v) {
  $("#" + id).addEventListener("click", (e) => {
    const b = e.target.closest("button");
    if (!b) return;
    $$("button", e.currentTarget).forEach((x) =>
      x.classList.toggle("active", x === b),
    );
    state[key] = parse(b.dataset[key]);
    renderDash();
  });
}
bindSeg("regionSeg", "region");
bindSeg("periodSeg", "period", Number);

const tip = $("#tooltip");
$(".dash").addEventListener("pointermove", (e) => {
  const t = e.target.closest("[data-tip]");
  if (!t) return tip.classList.remove("show");
  tip.innerHTML = t.dataset.tip;
  tip.style.left = e.clientX + 14 + "px";
  tip.style.top = e.clientY - 38 + "px";
  tip.classList.add("show");
});
$(".dash").addEventListener("pointerleave", () => tip.classList.remove("show"));

/* =========================================================
   CREATIVE LAYER — parallax, judul per kata, tombol magnetik
   ========================================================= */
const finePointer = matchMedia("(pointer: fine)").matches;

/* Judul section muncul kata demi kata */
$$(".section-head h2, .contact-box h2").forEach((h) => {
  h.innerHTML = h.textContent
    .trim()
    .split(/\s+/)
    .map(
      (w, i) =>
        `<span class="w"><span style="transition-delay:${i * 0.06}s">${w}</span></span>`,
    )
    .join(" ");
});

/* Parallax: hero berlapis (scroll + kursor), teks besar, dekorasi */
(function parallax() {
  if (reduceMotion) return;
  const layers = $$(".hero-illu .layer");
  const illu = $(".hero-illu");
  const speedEls = $$("[data-speed]");
  let mx = 0,
    my = 0,
    tx = 0,
    ty = 0;
  const wideHero = matchMedia("(min-width: 1025px)"); // di HP/tablet hero bertumpuk, parallax hero dimatikan
  if (finePointer)
    addEventListener("pointermove", (e) => {
      mx = e.clientX / innerWidth - 0.5;
      my = e.clientY / innerHeight - 0.5;
    });
  function frame() {
    tx += (mx - tx) * 0.07;
    ty += (my - ty) * 0.07;
    const y = scrollY,
      vh = innerHeight;
    if (illu && wideHero.matches) {
      const r = illu.getBoundingClientRect();
      if (r.bottom > 0 && r.top < vh) {
        const sOff = r.top + r.height / 2 - vh / 2;
        layers.forEach((l) => {
          const d = +l.dataset.depth;
          l.style.transform = `translate(${(-tx * d).toFixed(2)}px, ${(-ty * d + sOff * d * 0.004).toFixed(2)}px)`;
        });
      }
    }
    speedEls.forEach((el) => {
      const r = el.parentElement.getBoundingClientRect();
      if (r.bottom < -200 || r.top > vh + 200) return;
      const off = (r.top + r.height / 2 - vh / 2) * +el.dataset.speed;
      el.style.transform =
        el.dataset.axis === "x"
          ? `translateX(${off.toFixed(1)}px)`
          : `translateY(${off.toFixed(1)}px)`;
    });
    requestAnimationFrame(frame);
  }
  frame();
})();

/* Tombol magnetik (desktop saja) */
if (finePointer && !reduceMotion) {
  $$(".hero-cta .btn, .contact-links .btn").forEach((b) => {
    b.classList.add("magnetic");
    b.addEventListener("pointermove", (e) => {
      const r = b.getBoundingClientRect();
      b.style.transform = `translate(${(e.clientX - r.left - r.width / 2) * 0.25}px, ${(e.clientY - r.top - r.height / 2) * 0.35}px)`;
    });
    b.addEventListener("pointerleave", () => (b.style.transform = ""));
  });
}
