/**
 * Single source of truth for site content.
 *
 * index.html and the project pages ship this content as STATIC markup so the
 * site works with JavaScript disabled and renders in link previews. When you
 * edit content here, mirror the change in the corresponding HTML. This file is
 * the record of intent; the HTML is what ships.
 *
 * `shot` and `shot2` on a project point at REAL captures of that project
 * running — the page shows them as a pair of half-height tiles. Nothing on this
 * site is a mockup.
 *
 * This list is deliberately short: one project per kind of work (data
 * engineering, BI, AI agents, full-stack software), chosen for the ones that can
 * be talked through end to end rather than for coverage.
 */

export const profile = {
  name: "Amir Abdullah Zakaria",
  role: "Software, Data & AI Engineering",
  title: "Computer Science @ ELTE Budapest",
  graduating: "January 2027",
  location: "Budapest, Hungary",
  availability:
    "Open to software, data, ML and AI engineering roles from January 2027",
  // Plain-English summary for the HR screener. No acronyms.
  summary:
    "I build systems people actually run on — the BI model behind a global company's reporting, Spark pipelines over tens of millions of rows, a REST API and SPA I own end to end, and AI agent tooling I benchmark rather than just describe.",
  // Deliberately not data-only: the same person does the software and the ML.
  vision: [
    "I want to build systems organisations decide on — not dashboards people admire once and then work around. That means owning a problem the whole way: framing it with the people who carry its cost, designing the model, writing the code, and then coming back with a number that says whether it actually worked.",
    "The engineers I want to be like can hold both halves at once — the executive conversation about what is worth building, and the operational detail that makes it survive production. Most people are good at one. I am deliberately practising both, which is why every project here has a stated decision as well as a stack.",
    "I am not trying to be only a data person. Data engineering, machine learning, AI systems, backend and full-stack software — I have shipped in all of them and I care much less about the label on the role than about whether the thing is real, measured and running. Next I want to go deeper on ML and AI systems in production: evaluation, cost, latency and the unglamorous work of making a model trustworthy enough to act on.",
  ],
  // The About block is clamped to five lines by Read more, so this paragraph is
  // the only part a skimmer is guaranteed to see. It has to be the whole pitch.
  aboutLead:
    "I build systems that have to be right when nobody is checking them: a 125M-row Power BI model whose totals match the source to the cent, a stock-out test that cut false alarms from 21.5% to 4.8%, and an AI agent that can propose but never act without a person's approval. I am a final-year Computer Science student at ELTE in Budapest (graduating January 2027, CGPA 4.58/5.0, Stipendium Hungaricum Scholar) and a Data Analyst Intern at The Estée Lauder Companies, where automation I built returns over 100 hours a month.",
  photo: "assets/img/amir-abdullah-zakaria.jpg",
  links: {
    github: "https://github.com/zakaria17amir",
    linkedin: "https://www.linkedin.com/in/amir-abdullah-zakaria",
    cv: "assets/Amir-Abdullah-Zakaria-CV.pdf",
  },
  // Assembled at runtime by main.js; never written out as a plain string.
  emailParts: { user: "mailtoamir17", domain: "gmail.com" },
};

/**
 * How I work. The executive/operational split is the point: the two are
 * different jobs, and doing the second one first is how the wrong thing gets
 * built carefully.
 */
export const approach = {
  intro:
    "Most of what goes wrong on a project goes wrong before any code is written — the wrong thing gets built, carefully. So I do these four in order, every time.",
  sequence: [
    {
      step: "Plan",
      body: "Write the brief first: the success metric, the risks, and what I am deliberately leaving out.",
    },
    {
      step: "Align with stakeholders",
      body: "Get the disagreement out on the plan, when changing it costs an afternoon rather than a quarter.",
    },
    {
      step: "Execute",
      body: "Build in slices that each ship on their own, validated as they go — no big-bang handover at the end.",
    },
    {
      step: "Measure",
      body: "Go back with the number agreed in step one, and publish it whichever way it comes out.",
    },
  ],
};

/**
 * The figures in the hero scan strip. Each one is also stated in prose further
 * down the page; a recruiter reads numbers before sentences.
 */
export const headlineMetrics = [
  { value: "100+", label: "hours a month returned by automation" },
  { value: "16+", label: "reporting & governance processes automated" },
  { value: "10M+", label: "records processed across Python and Spark pipelines" },
  { value: "600+", label: "IT tickets triaged for a global user base" },
  { value: "1st", label: "place, INEC 2026 engineering competition; 2nd at Cognition LaunchLoop" },
  { value: "4.58/5.0", label: "CGPA, Stipendium Hungaricum Scholar" },
];

export const experience = [
  {
    role: "Data Analyst Intern",
    org: "The Estée Lauder Companies Inc.",
    type: "Internship",
    start: "Jun 2025",
    end: "Present",
    location: "Budapest, Hungary",
    bullets: [
      "Built a vendor-closing and savings-tracking solution from scratch, turning scattered Excel files into a production Power BI star-schema model with vendor, payment-term and fiscal-calendar dimensions.",
      "Designed Power Query transformations with multi-level fallback matching, and DAX measures that stay stable under slicer filtering, powering a Vendor Group → Tower → Vendor drill-down.",
      "Automated 16+ reporting and governance processes with Power Automate, Office Scripts and Python, saving over 100 hours a month.",
      "Cleansed and restructured 100,000+ records in Python, resolving mismatches, duplicates and missing values that had been corrupting reporting.",
      "Administered Upland PSA for a global user base, triaging 600+ IT tickets and managing Azure AD access groups.",
      "Partnered with stakeholders across global offices to align data outputs and reporting cadence across time zones.",
    ],
  },
  {
    role: "Research Assistant — Numerical Analysis Modeling Lab",
    org: "Eötvös Loránd University",
    type: "Research",
    start: "Jun 2026",
    end: "Present",
    location: "Budapest, Hungary",
    bullets: [
      "Reproduced ECG baseline wander removal experiments from an EMBC 2025 paper on sparse dictionary learning neural networks, using the PhysioNet Challenge 2020 dataset.",
      "Benchmarked CNN, Quadratic Programming, FISTA and FISTA-Net under the paper's own evaluation protocol and metrics.",
      "Reviewed the literature on baseline wander removal across filtering, wavelet, optimisation-based and deep learning approaches.",
      "Evaluated test-set reconstructions to assess which methods best preserve clinically relevant ECG morphology.",
    ],
  },
  {
    // Two ELTE courses, taught across overlapping terms; kept as one entry to
    // match the CV rather than splitting the same job into three rows.
    role: "Teaching Assistant — Discrete Mathematics & Computer Systems",
    org: "Eötvös Loránd University",
    type: "Teaching",
    start: "Sep 2025",
    end: "Present",
    location: "Budapest, Hungary",
    bullets: [
      "Tutor undergraduates in logic, set theory, combinatorics, graph theory and proof techniques.",
      "Lead hands-on Linux, Bash and PowerShell labs covering shell environments, file systems, processes and automation.",
      "Prepare practice exercises, lab materials and assessments.",
    ],
  },
];

export const projects = [
  {
    slug: "learn-so",
    kind: "AI · Text-to-SQL",
    title: "LEARN-SO",
    tagline: "Natural-language database queries with business context, validated before they run",
    // These two are captures of the real web app running against the end-to-end
    // test harness (frontend/e2e/fake_api.py in that repo): a scripted workflow
    // and sample finance data. The captions say so; keep them saying so.
    shot: { src: "assets/img/projects/learnso-answer.jpg", caption: "Answer, SQL and rows in one view. The real web app on scripted test data." },
    shot2: { src: "assets/img/projects/learnso-guardrail.jpg", caption: "A blocked write, as the UI shows it. The real web app on scripted test data." },
    impact:
      "Ask a database a question in plain English and get an answer you can trust \u2014 or a refusal. LEARN-SO is my BSc thesis: SQL written by a model runs only after five layers of validation. In an A/B on a real model, the plain pipeline returned a false \u201cno data found\u201d on one question in each test database; its LangGraph workflow returned none, at five to eight times the latency. It retrieves your schema and business definitions first, so the model writes against your vocabulary. The layers are a regex pre-filter, a sqlglot AST guardrail (one SELECT, a function denylist), a schema check, EXPLAIN, and a critic that fails closed \u2014 then read-only execution with a statement timeout and a row cap. An empty or implausible result triggers a repair loop instead of a shrug. Retrieval is hybrid, dense vectors and keywords fused with RRF in pgvector, and the model is a config switch between Gemini, Anthropic and any OpenAI-compatible server. It ships as a FastAPI backend and a Next.js app with roles, per-dataset access, streamed steps, a SQL view, CSV export and an admin console. Measured on 55 questions across a finance and an AdventureWorks database with gemini-2.5-flash-lite \u2014 so few that every difference between the engines is a single question, and it is reported that way: on finance the workflow got 13 of 14 checkable numerical answers right against the pipeline\u2019s 12, but succeeded on 27 of 35 questions against 28. Guardrail accuracy was 100% on both. The workflow takes 25\u201335 s a question against about 4 s for the pipeline. 2,446 Python and 269 frontend tests.",
    tags: ["Python", "LangGraph", "FastAPI", "Next.js", "TypeScript", "PostgreSQL + pgvector", "sqlglot", "Gemini / Anthropic / Ollama", "Docker", "Playwright"],
    // Private repository: no `repo` link on purpose. The page says so and offers
    // a walkthrough instead of a link that would 404 for every visitor.
    repo: null,
    privateRepo: true,
    featured: true,
  },
  {
    slug: "retail-data-platform",
    kind: "Data platform · ML · Agents",
    title: "Retail Data Platform",
    tagline: "CDC to lakehouse to dbt to ML to agents, on one laptop",
    shot: { src: "assets/img/projects/retail-late-delivery-shap.jpg", caption: "Why the late-delivery model says what it says, over 3,000 test orders." },
    impact:
      "A retail platform where nothing is dropped silently: bad payloads land in a quarantine and rule violations in a rejects table, behind Great Expectations gates. Real Olist data flows from Debezium CDC through a Delta lakehouse and dbt gold marts to a late-delivery model that has to beat both baselines before it ships (test PR-AUC 0.134 against 0.055 and 0.104). Spark builds typed silver with SCD2 dimensions, MetricFlow defines every metric once, and Airflow runs it. On top sit a real-time recommender served from Feast and a LangGraph analytics agent that answers over those same metric definitions. The targets it misses are written down too: /recommend measures p95 140 ms against a 50 ms goal.",
    tags: ["Apache Spark", "Delta Lake", "Debezium CDC", "Redpanda / Kafka", "dbt + MetricFlow", "Airflow 3", "MLflow", "Feast", "LightGBM", "LangGraph", "Terraform", "Snowflake"],
    repo: "https://github.com/zakaria17amir/retail-data-platform",
    featured: true,
  },
  {
    slug: "store-performance-fabric",
    kind: "BI · Microsoft Fabric",
    title: "Store Performance Cockpit",
    tagline: "End-to-end Power BI on Microsoft Fabric",
    shot: { src: "assets/img/projects/fabric-network-overview.jpg", caption: "Head office: is the network on plan, and which region is behind?" },
    shot2: { src: "assets/img/projects/fabric-fresh-availability.jpg", caption: "Category manager: where fresh sales are being lost, and to what." },
    impact:
      "125M rows of real grocery sales through one governed star-schema model whose totals match the source to the cent, answering a different question for the store manager, the regional manager, the category manager and head office. Dynamic row-level security from an access table and object-level security on cost, tested in the Service for four personas. A Python and DuckDB pipeline builds bronze \u2192 silver \u2192 gold in about two minutes and its data tests block the upload. It pulls four sources together \u2014 Kaggle files, an Azure SQL ERP, a weather API and a Databricks SQL warehouse for the stock-out and promo deep dive. Import beat Direct Lake on benchmark: all six heaviest page queries run under 500 ms and the full model refreshes in 13 minutes on an F2. Checking against the full data caught two real bugs \u2014 a mid-month final day that turned August like-for-like growth from \u25b27.9% into \u25bc46.5%, and a measure that blew F2\u2019s 1 GB per-query limit. PBIP and TMDL in Git, Best Practice Analyzer in CI, and a Dev \u2192 Test \u2192 Prod deployment pipeline.",
    tags: ["Microsoft Fabric", "Power BI", "TMDL / PBIP", "DAX", "Power Query M", "Azure SQL", "Databricks SQL", "DuckDB", "Python", "GitHub Actions"],
    repo: "https://github.com/zakaria17amir/store-performance-fabric",
    featured: true,
  },
  {
    slug: "qgate-agent",
    kind: "AI agent · Human-in-the-loop",
    title: "qgate-agent",
    tagline: "Human-in-the-loop containment for end-of-line manufacturing tests",
    shot: { src: "assets/img/projects/qgate-case.jpg", caption: "The order the agent proposes, with its evidence." },
    shot2: { src: "assets/img/projects/qgate-decide.jpg", caption: "Nothing is held until a person approves or amends it." },
    impact:
      "When a vehicle fails its end-of-line test, someone has to decide in minutes how many to quarantine. qgate correlates the failure against build genealogy and station drift, writes a containment order with its evidence, and requires a person to approve, amend or reject it before anything is held \u2014 every tool read-only except the one that asks. Scored on fifty golden scenarios, including the ones where the right answer is to propose nothing. Now released at v1.0.0 and proved under chaos: every pending decision survived an agent restart, a 20-second MES outage mid-commit still left exactly one hold, and 138,624 simulated events arrived with none lost. Proposals are ready in 5.8 s p95 against a 30 s target.",
    tags: ["Python", "LangGraph", "C++20", "React / TypeScript", "FastAPI", "Kafka", "PostgreSQL", "Docker", "Kubernetes"],
    repo: "https://github.com/zakaria17amir/Qgate-Agent",
    featured: true,
  },
  {
    slug: "yieldlens",
    kind: "AI agent · Web3",
    title: "YieldLens",
    tagline: "An agent desk that argues a yield decision, then executes it on-chain",
    shot: { src: "assets/img/projects/yieldlens-desk.jpg", caption: "Two advocates argue; the risk officer has to answer both." },
    shot2: { src: "assets/img/projects/yieldlens-position.jpg", caption: "The caps the agent moves inside are the user\u2019s, and on-chain." },
    impact:
      "Two LLM advocates argue fixed against floating yield, a risk officer has to answer every argument, and deterministic code executes the verdict. The honesty rules live in code rather than prompts: an argument that does not cite a real field of the market snapshot is rejected, data older than twelve hours forces a veto, and an expired market forces the fixed allocation to zero. On-chain the agent key can only move between two allow-listed vaults, for users who opted in, inside each user\u2019s own cap and cooldown \u2014 there is no path to withdraw to any other address. Thirty golden cases plus Foundry fuzz and invariant tests, and the recorded replay is reported as it came out: over the ninety days measured the desk landed between always-fixed and always-floating, not above them.",
    tags: ["Python", "LangGraph", "Solidity", "Foundry", "ERC-4626", "OpenZeppelin", "FastAPI", "React", "wagmi / viem", "Arbitrum"],
    repo: "https://github.com/zakaria17amir/yieldlens",
    featured: true,
  },
  {
    slug: "favorita-stockout-promo",
    kind: "Data engineering · Databricks",
    title: "Favorita stock-out & promo analysis",
    tagline: "PySpark and Spark SQL on Databricks, bronze \u2192 silver \u2192 gold",
    shot: { src: "assets/img/projects/favorita-promo-payback.jpg", caption: "Net lift per family, with 95% confidence intervals." },
    shot2: { src: "assets/img/projects/favorita-poisson-check.jpg", caption: "Why the run test is negative binomial, not Poisson." },
    impact:
      "Twelve months of real grocery sales \u2014 54 stores, 42.8M rows \u2014 and two questions answered with statistics you can explain in one sentence. A negative binomial run test with Benjamini\u2013Hochberg control cuts the stock-out flag rate from Poisson's 21.5% to 4.8%, because 99% of store-items vary more than Poisson allows. Promotions pay back in 23 of 29 families \u2014 but not in fresh food, once the week after is counted. The full year runs as a Databricks Job deployed by GitHub Actions on every merge, and its gold tables are read live by the Power BI cockpit.",
    tags: ["PySpark", "Spark SQL", "Databricks", "Delta Lake", "Python", "pytest", "GitHub Actions"],
    repo: "https://github.com/zakaria17amir/favorita-stockout-promo-databricks",
    featured: true,
  },
  {
    slug: "telecom-expense-analytics",
    kind: "BI · Power BI",
    title: "Telecom Expense & Service Management Analytics",
    tagline: "An enterprise Power BI solution across five carriers",
    shot: { src: "assets/img/projects/telecom-executive-overview.jpg", caption: "Executive Overview \u2014 spend, savings and fleet in one page." },
    shot2: { src: "assets/img/projects/telecom-optimization.jpg", caption: "Where the waste is: zero-use lines, stale owners, carrier drift." },
    // Rendered from the mermaid source in the project README; shown full width
    // because at half a column its labels disappear.
    diagram: { src: "assets/img/projects/telecom-semantic-model.jpg", caption: "Five dimensions feeding 22 fact and snapshot tables, single-direction." },
    impact:
      "Mobile spend, device fleet health, cost-saving initiatives, data quality and service-desk performance for a large enterprise's mobility function, in one semantic model. Six report pages, 150+ visuals and 49 KPI cards, with fiscal-year time intelligence and month-over-month variance. Built against a real corporate team's requirements and published on a fully synthetic dataset.",
    tags: ["Power BI", "DAX", "Power Query (M)", "TMDL / PBIP", "Python", "Data modelling"],
    repo: "https://github.com/zakaria17amir/telecom-expense-analytics-powerbi",
    featured: true,
  },
  {
    slug: "preflight",
    kind: "AI tooling · Cost benchmark",
    shot: { src: "assets/img/projects/preflight-dashboard.jpg", caption: "preflight's own results dashboard, rendered from the benchmark data committed in the repository." },
    shot2: { src: "assets/img/projects/preflight-arm-cost.jpg", caption: "Total cost per arm across the five bugs." },
    title: "preflight",
    tagline: "A tech-lead pass that runs before a coding agent does",
    award: "2nd place · Cognition LaunchLoop hackathon",
    impact:
      "Scans a repository for zero tokens, has a cheap model write a short brief, lets the cheap model attempt the fix first, and escalates with a distilled post-mortem when it fails. Benchmarked on five seeded bugs: a $0.01 brief let Haiku match Sonnet at 32% less cost, and the same brief handed to a GPT agent held at 74% less.",
    tags: ["Python", "LLM orchestration", "Claude Code CLI", "Devin CLI", "pytest", "GitHub Actions"],
    repo: "https://github.com/zakaria17amir/preflight-agent",
    demo: "https://preflight-agent.vercel.app",
    page: "projects/preflight.html",
    featured: true,
  },
  {
    slug: "tracky",
    kind: "Full-stack · Laravel + React",
    shot: { src: "assets/img/projects/tracky-dashboard.jpg", caption: "A user-built dashboard in Tracky. Every widget here was configured in the UI, not coded." },
    shot2: { src: "assets/img/projects/tracky-widget-configurator.jpg", caption: "The widget builder: the metric's type decides which charts are offered." },
    title: "Tracky — Personal Analytics Dashboard",
    tagline: "A Laravel 13 REST API and a React 19 TypeScript SPA",
    impact:
      "You define the metrics and the app adapts around them: one type column drives the logging input, the chart types the widget builder offers and the summary maths. Dashboards compose line, bar, stat, streak and D3 calendar heatmap widgets, and load every widget's metric, points and summary in a single GraphQL query rather than one REST call each. Every record is owner-scoped at three independent server-side layers, covered by 95 tests across PHPUnit, Vitest and Cypress.",
    tags: ["Laravel 13", "PHP", "React 19", "TypeScript", "TanStack Query", "GraphQL", "D3", "Cypress"],
    repo: "https://github.com/zakaria17amir/Tracky",
    page: "projects/tracky.html",
    featured: true,
  },
  {
    slug: "fintrack",
    kind: "Full-stack · Laravel + React",
    title: "FinTrack — Self-hosted Finance Tracker",
    tagline: "A Laravel 13 app over a single SQLite file you own",
    shot: { src: "assets/img/projects/fintrack-reports.jpg", caption: "The reports page \u2014 React and Recharts inside the Blade app." },
    shot2: { src: "assets/img/projects/fintrack-transactions.jpg", caption: "Transactions, filtered by account, category, type and date." },
    impact:
      "Accounts, transactions, category budgets and reports, without handing a third party read access to a bank. The interesting constraint is shared household accounts: ownership and view-or-edit permission live on the pivot and are enforced server-side on every route. The reports page is React 19 and TypeScript inside the Blade app \u2014 filters that update the figures without a reload, backed by an endpoint that computes every one in three grouped SQL queries. 62 tests, and every green push publishes a Docker image to GHCR.",
    tags: ["Laravel 13", "PHP 8.4", "Blade", "React 19", "TypeScript", "Recharts", "SQLite", "Docker / GHCR", "PHPUnit", "Vitest"],
    repo: "https://github.com/zakaria17amir/Fintrack",
    page: "projects/fintrack.html",
    featured: true,
  },
];

export const skills = [
  {
    group: "Languages",
    items: [
      "Python",
      "TypeScript / JavaScript",
      "SQL",
      "Java",
      "PHP",
      "C#",
      "C++",
      "Bash / PowerShell",
      "DAX",
    ],
  },
  {
    group: "Python — data & numerics",
    items: [
      "pandas",
      "NumPy",
      "SciPy",
      "Matplotlib",
      "Seaborn",
      "Plotly",
      "Jupyter",
      "openpyxl",
    ],
  },
  {
    group: "Machine learning",
    items: [
      "scikit-learn",
      "PyTorch",
      "XGBoost / LightGBM",
      "MLflow (registry, champion/challenger)",
      "Feast feature store",
      "Evidently drift monitoring",
      "statsmodels",
      "Feature engineering",
      "Model evaluation & benchmarking",
      "CNNs",
      "Cross-validation & leakage control",
    ],
  },
  {
    group: "Signal processing & optimisation",
    note: "ELTE Modeling Lab",
    items: [
      "scipy.signal",
      "PyWavelets",
      "WFDB / PhysioNet",
      "Quadratic Programming",
      "FISTA / FISTA-Net",
      "Sparse dictionary learning",
      "ruptures (change-point)",
    ],
  },
  {
    group: "LLM & AI systems",
    items: [
      "LangGraph",
      "LangChain",
      "Anthropic & OpenAI SDKs",
      "Langfuse",
      "Claude Code CLI",
      "Devin CLI",
      "Prompt & context design",
      "Cost / token benchmarking",
      "Agent evaluation harnesses",
      "LiteLLM gateway",
      "Hybrid RAG (pgvector)",
      "Structured / schema-validated output",
    ],
  },
  {
    group: "Data engineering",
    items: [
      "PySpark",
      "Apache Spark",
      "Databricks",
      "ETL / ELT pipeline design",
      "Star-schema modelling",
      "Prefect",
      "Apache Kafka",
      "dbt + MetricFlow",
      "Apache Airflow 3",
      "Debezium CDC",
      "Great Expectations",
      "SCD2 dimensions",
      "Avro / fastavro",
      "Data quality & validation",
    ],
  },
  {
    group: "BI & automation",
    items: [
      "Power BI",
      "DAX",
      "Power Query (M)",
      "Power BI Service",
      "Power Automate",
      "Office Scripts",
      "Excel (advanced)",
      "Upland PSA administration",
    ],
  },
  {
    group: "Backend & APIs",
    items: [
      "Laravel 13",
      "FastAPI",
      "Pydantic",
      "REST API design",
      "Eloquent ORM",
      "aiosql / psycopg",
      "JWT / Sanctum auth",
      "Authorisation policies",
    ],
  },
  {
    group: "Frontend",
    items: [
      "React 19",
      "TypeScript",
      "TanStack Query",
      "Vite",
      "Tailwind CSS",
      "Recharts",
      "Blade",
      "Accessible, semantic HTML",
    ],
  },
  {
    group: "Smart contracts & web3",
    items: [
      "Solidity",
      "Foundry (unit, fuzz, invariant)",
      "ERC-4626 vaults",
      "OpenZeppelin AccessControl",
      "wagmi / viem",
      "Arbitrum",
    ],
  },
  {
    group: "Databases",
    items: [
      "PostgreSQL",
      "MySQL",
      "Oracle",
      "SQLite",
      "MS Access",
      "Query tuning & indexing",
    ],
  },
  {
    group: "Cloud, infra & observability",
    items: [
      "Docker & Compose",
      "Azure (fundamentals)",
      "Azure AD administration",
      "AWS (fundamentals)",
      "GitHub Actions",
      "Terraform",
      "Snowflake",
      "Grafana",
      "OpenTelemetry",
      "Prometheus",
      "structlog",
    ],
  },
  {
    group: "Testing & quality",
    items: [
      "pytest",
      "PHPUnit",
      "Cypress",
      "Ruff",
      "pre-commit",
      "Type hints / mypy-style typing",
      "Benchmark harnesses",
    ],
  },
  {
    group: "Ways of working",
    items: [
      "Stakeholder alignment",
      "Requirements & scoping",
      "Technical writing / documentation",
      "Trade-off records",
      "Teaching & explanation",
      "Git / trunk-based workflow",
    ],
  },
];

export const education = {
  degree: "BSc Computer Science",
  school: "Eötvös Loránd University (ELTE)",
  location: "Budapest, Hungary",
  start: "Sep 2023",
  end: "Expected Jan 2027",
  gpa: "CGPA 4.58 / 5.0",
  honours: "Stipendium Hungaricum Scholar",
  english: "IELTS 7.5",
  coursework: [
    "Algorithms & Data Structures",
    "Database Systems",
    "Machine Learning",
    "Numerical Analysis",
    "Discrete Mathematics",
    "Operating Systems",
    "Computer Networks",
  ],
};

export const awards = [
  {
    title: "Champions — INEC 2026",
    event: "Innovative Engineering Competition, BEST Budapest",
    year: "2026",
    location: "Budapest University of Technology and Economics",
    detail:
      "Team of three, three timed challenges: Ship or Block (Azta) — an LLM validation layer that ships or blocks AI-generated legal answers against the version of the law in force on the date asked; an EV challenge — a Simulink model predicting speed, torque, current and battery state of charge, calibrated on real drive logs; SmartShift — a Flask and SQLite scheduler built in 60 minutes.",
  },
  {
    title: "2nd place — Cognition LaunchLoop hackathon",
    event: "Cognition LaunchLoop hackathon",
    project: "preflight",
    page: "projects/preflight.html",
  },
];

/**
 * Empty for now. The certifications section in index.html is commented out;
 * uncomment it and add entries here in the same shape when you have some.
 * Shape: { name, issuer, year, url }
 */
export const certifications = [];
