/* =========================================================
   DATA PORTFOLIO — edit di sini saja.
   PROJECTS: urutan = terbaru di atas. 3 pertama tampil sebagai
   "Latest work" di halaman depan, sisanya di daftar "More projects".
   CERTS: ganti url/gambar dengan sertifikat asli Anda.
   ========================================================= */

const PROJECTS = [
  {
    title: "Kasir Masih Nyala? — SaaS Retention Analytics",
    hook: "A 3,000-merchant experiment shows every retention offer costs more than it saves", // satu kalimat hasil — tampil di showreel
    desc: "An end-to-end retention case study for a fictional point-of-sale SaaS, built on simulated data. Raw subscription, payment and usage records are modeled in PostgreSQL and dbt, tested, analyzed in Python, and turned into a budget decision, a Metabase dashboard and an interactive 3D city.",
    cats: ["dashboard", "bi", "python", "ml"],
    badge: "Product & Revenue Analytics",
    live: true,
    chart: "bars",
    cover: "assets/projects/kasir/revenue.webp",
    gallery: [
      ["assets/projects/kasir/revenue.webp", "Revenue: MRR grows, but churn cancels 75% of new-merchant MRR"],
      ["assets/projects/kasir/retention.webp", "Retention: churn peaks in months 2 to 4"],
      ["assets/projects/kasir/risk.webp", "Risk: the model against a simple rule and random picks"],
      ["assets/projects/kasir/experiment.webp", "Experiment: cost against value for each action"],
      ["assets/projects/kasir/metabase.webp", "Metabase: MRR movements dashboard"],
      ["assets/projects/kasir/shop.webp", "3D city: one block of shops up close"],
      ["assets/projects/kasir/night.webp", "3D city at night: lit shops are still active"],
    ],
    tools: [
      "SQL",
      "PostgreSQL",
      "dbt",
      "Python",
      "Metabase",
      "A/B Testing",
      "Next.js",
      "3D Visualization",
    ],
    metrics: [
      ["12,000", "Simulated Merchants"],
      ["3,000", "Experiment Participants"],
      ["52", "dbt Tests"],
    ],
    insights: [
      "MRR grew 15% in six months, but merchants active at the start kept only 78% of their revenue. New merchants were covering the losses of the existing base.",
      "Monthly churn averages 7.9% in months 2 to 4, compared with 5.2% in months 5 to 12. Merchants who had not finished setup by day 14 churned at 1.58 times the rate (95% interval 1.45 to 1.71), which is an association and not proof of cause.",
      "Calls, training and discounts were tested on 3,000 randomly assigned merchants, and none showed a proven drop in churn. All four strategies that spent money lost between Rp1.1 million and Rp12.0 million of a Rp15 million budget, so the recommendation is not to run the campaign.",
      "Of the 600 merchants the risk model flags each month, 28.1% actually leave, compared with 21.3% for a simple usage rule and 14.7% at random. For a short list of about 60 merchants, the model is not proven better than the rule.",
      "The company is fictional and all data is simulated. Metric definitions and hypothesis criteria were written before the data was generated; of five hypotheses, three were supported, one was not and one was inconclusive.",
    ],
    links: [
      ["Live Demo", "https://kasirmasihnyala.vercel.app/"],
      ["Case Study", "https://kasirmasihnyala.vercel.app/studi/"],
      ["GitHub", "https://github.com/TazkiaIkhsanulMaarif/kasirmasihnyala"],
    ],
  },
  {
    title: "Paketku di Mana? — Courier Peak-Season Analytics",
    hook: "Holiday-aware forecasting cuts 2026 test error to 7.5%, against 27.0% for a seasonal naive baseline", // satu kalimat hasil — tampil di showreel
    desc: "A peak-season capacity and customer experience study of five Indonesian couriers (2022–2026), built from Google Trends, Google Play reviews, BPS air cargo statistics and official company reports, and presented as a 3D strategy-game-style web dashboard, a Power BI report and a one-page summary.",
    cats: ["dashboard", "bi", "python", "ml"],
    badge: "Demand & Logistics Analytics",
    live: true,
    chart: "line",
    cover: "assets/projects/paketku/world.webp",
    gallery: [
      ["assets/projects/paketku/world.webp", "3D courier network: sorting hub, truck depot, counters and customers"],
      ["assets/projects/paketku/radar.webp", "Demand planning: 2026 Eid peak forecast made 8 weeks ahead"],
      ["assets/projects/paketku/logistics.webp", "Operations: capacity buffer simulation"],
      ["assets/projects/paketku/cx.webp", "Customer experience: complaint share by delivery stage"],
      ["assets/projects/paketku/cost.webp", "Operations: cost curve by capacity buffer"],
      ["assets/projects/paketku/intel.webp", "Data: pre-registered hypotheses and source reliability"],
      ["assets/projects/paketku/powerbi.webp", "Power BI version: executive summary page"],
    ],
    tools: [
      "Python",
      "Power BI",
      "DAX",
      "Time Series Analysis",
      "Next.js",
      "3D Visualization",
    ],
    metrics: [
      ["7.5%", "Test WAPE, 2026"],
      ["32,909", "Reviews Collected"],
      ["5", "Couriers"],
    ],
    insights: [
      "A regression model with holiday variables reaches a WAPE of 7.5% on 2026 test data at a 5–8 week horizon, compared with 27.0% for the seasonal naive baseline (13.6% against 45.2% in the 2024–2025 backtest). In the backtest Eid weeks it does not yet outperform a level-only model (24.2% against 21.4%).",
      "A 5% capacity buffer selected from the backtest lowers simulated cost by 40% on 2026 data relative to the naive plan, assuming a shortage costs five times as much as idle capacity. Costs are expressed in search-index points, not in rupiah or parcels.",
      "Last mile holds the largest share of stage-specific complaints (35.0%), ahead of app and customer service (27.1%), but the confidence intervals overlap, so the difference is not significant. Labels come from LLM annotation of 300 reviews and have not been validated by human annotators.",
      "Four hypotheses and their criteria were set before the analysis; two were supported, and the two that failed are reported alongside them. The review data also revealed 11 months of rating anomalies for one courier.",
    ],
    links: [
      ["Live Dashboard", "https://paketku-delta.vercel.app/"],
      ["Power BI Version", "https://paketku-delta.vercel.app/powerbi"],
      ["One-Page Report", "https://paketku-delta.vercel.app/laporan_1_halaman.pdf"],
      ["GitHub", "https://github.com/TazkiaIkhsanulMaarif/Paketku"],
    ],
  },
  {
    title: "NusaOps — Banking Operations Simulation",
    hook: "4 ML models turn 54 national KPIs into live operational decisions", // satu kalimat hasil — tampil di showreel
    featured: 1, // tampil di etalase atas (urutan 1, 2, 3)
    desc: "A strategy-game-inspired banking operations simulation that integrates publicly available financial KPIs, regional analytics, machine learning models, and operational scenarios into an interactive visualization environment featuring an Indonesian choropleth map and a 3D subdistrict-level world.",
    cats: ["dashboard", "python", "ml"],
    badge: "Interactive Analytics",
    live: true,
    chart: "area",
    video: "videos/nusaops-demo.mp4",
    cover: "assets/projects/nusaops/dash.webp",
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
    hook: "3 markets drive 70%+ of net sales — and promos cut margin by 14.4 pts", // satu kalimat hasil — tampil di showreel
    desc: "An end-to-end retail analytics project involving 1.1 million transactions across multiple countries, through which sales drivers, seasonal patterns, promotional effectiveness, weighted margins, and inventory-related risks are examined using an interactive Power BI dashboard.",
    cats: ["bi"],
    badge: "Power BI",
    chart: "bars",
    cover: "assets/projects/fmcg/preview.webp",
    gallery: [
      ["assets/projects/fmcg/g-1.webp", "Power BI: Sales & Seasonal Performance"],
      ["assets/projects/fmcg/g-2.webp", "Power BI: Pricing & Category Deep Dive"],
      ["assets/projects/fmcg/g-3.webp", "Power BI: Supply Chain & Risk Analysis"],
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
    hook: "An end-to-end pipeline that forecasts daily store sales with R² 0.954", // satu kalimat hasil — tampil di showreel
    featured: 2, // tampil di etalase atas (urutan 1, 2, 3)
    desc: "An end-to-end retail data engineering and analytics pipeline in which a Snowflake-based data warehouse is developed, ETL workflows are orchestrated using Apache Airflow, store-level sales drivers are investigated, and a machine learning model is implemented to forecast demand over a 14-day horizon.",
    cats: ["bi", "python", "ml"],
    badge: "Data Engineering & Analytics",
    chart: "line",
    cover: "assets/projects/retail/preview.webp",
    gallery: [
      ["assets/projects/retail/g-1.webp", "Tableau KPI summary: MAE 535, RMSE 791, R² 95.4%"],
      ["assets/projects/retail/g-2.webp", "Monthly sales trend, promo vs non-promo"],
      ["assets/projects/retail/g-3.webp", "Sales peak on Mondays (weekday × month heatmap)"],
      ["assets/projects/retail/g-4.webp", "Which assortment drives sales"],
      ["assets/projects/retail/g-5.webp", "Sales variability by store type"],
      ["assets/projects/retail/g-6.webp", "Sales vs competitor distance"],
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
    hook: "Casual riders ride 2× longer than members across 5.6M trips", // satu kalimat hasil — tampil di showreel
    desc: "A behavioral analytics project analyzing millions of bicycle trips made by casual riders and annual members, with the objective of identifying differences in usage patterns, trip duration, temporal behavior, seasonality, and potential opportunities to improve membership conversion strategies.",
    cats: ["bi", "python"],
    badge: "Power BI",
    chart: "area",
    cover: "assets/projects/cyclistic/preview.webp",
    gallery: [
      ["assets/projects/cyclistic/g-1.webp", "Who rides longer: casual riders vs members"],
      ["assets/projects/cyclistic/g-2.webp", "When riders are most active through the day"],
      ["assets/projects/cyclistic/g-3.webp", "Seasonal ride trend by month"],
      ["assets/projects/cyclistic/g-4.webp", "Bike type preference by rider type"],
      ["assets/projects/cyclistic/g-5.webp", "Casual vs member behavior summary"],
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
    hook: "6+ years of CPI and banking data compared across 16 provinces", // satu kalimat hasil — tampil di showreel
    featured: 3, // tampil di etalase atas (urutan 1, 2, 3)
    desc: "A macroeconomic analytics project that integrates regional banking indicators, including third-party funds (DPK), total credit, and MSME lending, with Consumer Price Index (CPI) data to investigate economic trends, seasonal patterns, regional variations, and potential relationships between financial and macroeconomic indicators.",
    cats: ["python"],
    badge: "Economic Analytics",
    chart: "line",
    cover: "assets/projects/macro/preview.webp",
    gallery: [
      ["assets/projects/macro/g-1.webp", "Indexed DPK trend, Sumatra provinces (2020 = 100)"],
      ["assets/projects/macro/g-2.webp", "DPK year-over-year growth by province, Sumatra"],
      ["assets/projects/macro/g-3.webp", "Surabaya CPI decomposition: trend, seasonal, residual"],
      ["assets/projects/macro/g-4.webp", "Surabaya CPI, 12-month Holt-Winters forecast"],
      ["assets/projects/macro/g-5.webp", "CPI across Java cities (July 2026)"],
      ["assets/projects/macro/g-6.webp", "DPK vs average inflation by province and year"],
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
    hook: "Users average 7,638 steps — below the 8k target, turned into 3 product ideas", // satu kalimat hasil — tampil di showreel
    desc: "A consumer wellness analytics project using Fitbit activity data to support Bellabeat Leaf's marketing and product strategy, through which daily activity, sedentary behavior, sleep patterns, weekday variations, and correlations are examined and summarized in an interactive Excel dashboard.",
    cats: ["bi", "dashboard"],
    badge: "Excel Analytics",
    chart: "heat",
    cover: "assets/projects/bellabeat/preview.webp",
    gallery: [
      ["assets/projects/bellabeat/g-1.webp", "Excel dashboard: daily activity & sleep KPIs"],
      ["assets/projects/bellabeat/g-2.webp", "Bellabeat Leaf, the product behind the analysis"],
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

// Sertifikat (sumber: database "Certificate" di halaman Notion portfolio).
// url = link kredensial; kalau tidak ada, diarahkan ke halaman Notion sertifikatnya.
// year opsional, img opsional (mis. "assets/certs/google.webp").
const CERTS = [
  { title: "Google Data Analytics", issuer: "Google · Coursera", url: "https://www.coursera.org/account/accomplishments/specialization/JYSF2Z4FFYPE" },
  { title: "Google Business Intelligence", issuer: "Google · Coursera", url: "https://www.coursera.org/account/accomplishments/specialization/4I299LIIY4NK" },
  { title: "Meta Data Analyst", issuer: "Meta · Coursera", url: "https://www.coursera.org/account/accomplishments/specialization/PBAF1FVJ5EYD" },
  { title: "IBM Data Analyst", issuer: "IBM · Coursera", url: "https://www.coursera.org/account/accomplishments/professional-cert/certificate/U0GIWTV6FA0D" },
  { title: "Google IT Support", issuer: "Google", url: "https://app.notion.com/p/Google-IT-Support-3e775cfb5959807884efd6c770f6810d" },
  { title: "Entity and Sentiment Analysis with the Natural Language API", issuer: "Google Cloud · Coursera", url: "https://www.coursera.org/account/accomplishments/records/5FEN24TZ6QTY" },
  { title: "SQL (Advanced)", issuer: "HackerRank", url: "https://app.notion.com/p/SQL-Advanced-3c475cfb59598084849beeb0dafcf7ff" },
  { title: "Problem Solving (Intermediate)", issuer: "HackerRank", url: "https://app.notion.com/p/Problem-Solving-Intermediate-3c475cfb59598083935fd775540110f1" },
  { title: "Laboratory Assistant", issuer: "UIN Maulana Malik Ibrahim Malang", url: "https://app.notion.com/p/Laboratory-Assistant-3c475cfb5959808e8cfbd2b2f21372d1" },
  { title: "National Information Technology Competition #12", issuer: "Competition", url: "https://app.notion.com/p/National-Information-Technology-Competition-12-3c475cfb595980138607cddaeb14f036" },
  { title: "TOEFL Predict", issuer: "English proficiency", url: "https://app.notion.com/p/TOEFL-Predict-3e775cfb595980c58c1fc74313d54142" },
];
