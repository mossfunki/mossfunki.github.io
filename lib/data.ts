export const profile = {
  name: 'Benjamin Lab',
  headline: 'Supply chain data analyst',
  subhead:
    'I coordinate supply and delivery for an aerospace assembly line at LMI Aerospace in Auburn, Washington. I also write the Python and SQL that pulls supplier, purchase order, and lead-time data out of our ERP, so shortages show up before they reach the line.',
  seeking: 'Looking for supply chain data analyst roles in aerospace and manufacturing, in the Seattle area or remote.',
  githubUrl: 'https://github.com/mossfunki',
  statement: 'I keep an aerospace assembly line supplied, and write the code that spots shortages before they reach it.',
  story: [
    'I studied economics at Cal Poly Humboldt with a concentration in data science. In my last semester I worked as a research analyst, using SQL and Python on years of student records to predict which courses students would struggle in.',
    'From there I moved into supply chain: purchasing support, supplier follow-up, and inventory dashboards at mLab Supply, plus a contract building ETL pipelines and market analyses for an early-stage startup. In August 2026 I joined LMI Aerospace in Auburn, Washington.',
  ],
  stance: [
    'I sit between the shop floor and the data. Day to day I track supplier deliverables, lead times, and purchase order commitments, and escalate risks before they reach the line.',
    'When a task repeats, I automate it. My Python and SQL pipelines against our AS400 system removed about 12 hours of manual tracking a week. Next, I want a role where that is the whole job: supply chain analytics for an aerospace or manufacturing team.',
  ],
  facts: [
    { label: 'Currently at', value: 'LMI Aerospace' },
    { label: 'Daily tools', value: 'Python, SQL, AS400' },
    { label: 'ASCM certification', value: 'CSCP, in progress' },
  ],
  email: 'benjaminmonroelab@gmail.com',
  linkedin: 'linkedin.com/in/benjamin-lab-monroe',
  linkedinUrl: 'https://linkedin.com/in/benjamin-lab-monroe',
  site: 'benjaminmonroelab.com',
  resumeHref: '/resume.pdf',
  location: 'Auburn, WA (Seattle area)',
};

export const credentials = {
  degree: "Bachelor's Degree in Economics, Concentration in Data Science",
  school: 'Cal Poly Humboldt',
  cert: 'ASCM Certified Supply Chain Professional (CSCP)',
  certNote: 'In progress',
};

export const metrics = [
  { value: '12', suffix: 'HR', label: 'Weekly Manual Tracking Eliminated with Python & SQL' },
  { value: '63', suffix: '%', label: 'Stockout Reduction from Inventory Dashboards' },
  { value: '58', suffix: '%', label: 'Data Processing Time Cut with ETL Pipelines' },
];

export const techGroups = [
  {
    tag: 'Procurement & Supply Chain',
    items: [
      'Purchase Order Management',
      'Supplier Deliverable Tracking',
      'Expediting & Escalation',
      'Cost & Variance Analysis',
      'RFQ / Proposal Analysis Support',
      'Inventory Control',
    ],
  },
  {
    tag: 'ERP, SQL & Automation',
    items: ['SQL (Intermediate/Advanced)', 'AS400 (IBM i DB2)', 'SAP', 'Python (Pandas, pyodbc)', 'ETL Automation', 'ERP Data Integrity'],
  },
  {
    tag: 'Forecasting & Analytics',
    items: ['Demand Forecasting (Prophet, XGBoost)', 'Safety Stock & Reorder Points', 'Scikit-learn', 'Network Analysis (NetworkX)', 'Cost Modeling'],
  },
  {
    tag: 'Reporting & BI',
    items: ['Advanced Excel (Pivot Tables, VLOOKUP)', 'Tableau', 'Streamlit', 'Plotly'],
  },
];

export type Project = {
  code: string;
  name: string;
  /** One sentence on where the work was done and what data it used. */
  context: string;
  problem: string;
  solution: string;
  stack: string[];
  roi: string;
  /** null hides the link — e.g. work built on proprietary employer systems. */
  githubHref: string | null;
  demoHref: string | null;
};

export const projects: Project[] = [
  {
    code: 'WO-01',
    name: 'AS400 Delivery & Supplier Tracking Automation',
    context: 'Production work at LMI Aerospace. Code is internal, so there is no public repository.',
    problem:
      'Supplier deliverables, lead times, and purchase order commitments for a complex aerospace assembly line were tracked by hand. That took about 12 hours a week and always lagged the live system.',
    solution:
      'Built Python and SQL pipelines that query the IBM i (AS400 DB2) database directly through pyodbc, replacing the manual tracking with automated, current views of supplier and schedule status.',
    stack: ['Python', 'pyodbc', 'SQL', 'AS400 (IBM i DB2)', 'Excel'],
    roi: 'Removed about 12 hours a week of manual tracking. Shortage and schedule risks now show up the same day.',
    githubHref: null,
    demoHref: null,
  },
  {
    code: 'WO-02',
    name: 'Event-Driven Demand Forecasting & Dynamic Reorder Points',
    context: 'Personal project using synthetic demand data.',
    problem:
      'Static reorder points ignore predictable demand spikes, causing stockouts during surges and excess carrying cost in quiet weeks.',
    solution:
      'Prophet forecast with event regressors (benchmarked against XGBoost) feeding a safety-stock formula at a 95% service level and a dynamic reorder point, with a Streamlit dashboard built for an ops manager.',
    stack: ['Python', 'Prophet', 'XGBoost', 'Pandas', 'Streamlit'],
    roi: '8.3% average forecast error (MAPE) and 33% fewer simulated stockouts than a static reorder point, at the same safety-stock investment.',
    githubHref: 'https://github.com/mossfunki/demand-inventory-forecast',
    demoHref: null,
  },
  {
    code: 'WO-03',
    name: 'Pacific Northwest Freight Flow Dashboard',
    context: 'Personal project using public Bureau of Transportation Statistics and Census data.',
    problem:
      'Seeing how freight moves through Washington, Oregon, and Idaho by mode, commodity, and value means stitching together large federal datasets.',
    solution:
      'Pipeline that downloads and reshapes BTS FAF5 origin-destination freight data (2018–2022) and Census ACS county data, feeding an interactive Streamlit dashboard with mode, commodity, and year-over-year views.',
    stack: ['Python', 'Pandas', 'Plotly', 'Streamlit', 'Census API'],
    roi: 'One view of regional freight value, volume, leading modes, and top commodities, filterable by mode and year.',
    githubHref: 'https://github.com/mossfunki/pnw-supply-chain-dashboard',
    demoHref: null,
  },
  {
    code: 'WO-04',
    name: 'Seattle Last-Mile Delivery Network Analysis',
    context: 'Personal project using the OpenStreetMap road network.',
    problem:
      'How much of Seattle can the major distribution hubs reach quickly, and where does the road network bottleneck deliveries?',
    solution:
      'Modeled the drivable street network, computed 10/20/30-minute drive-time isochrones from major carrier hubs, scored zip-code coverage, and ran betweenness centrality to find routing bottlenecks.',
    stack: ['Python', 'OSMnx', 'NetworkX', 'GeoPandas', 'Folium'],
    roi: 'An interactive map of zip-level coverage gaps and the 20 worst routing bottlenecks.',
    githubHref: 'https://github.com/mossfunki/seattle-last-mile-logistics',
    demoHref: null,
  },
];

export type ExperienceEntry = {
  company: string;
  /** Short name for the schedule chart. */
  short: string;
  title: string;
  /** Set only for non-traditional arrangements — rendered as a visible qualifier under the title. */
  engagementType?: string;
  location?: string;
  start: string;
  end: string;
  bullets: string[];
};

/** Bullets use **double-asterisk** markers around the phrase to bold — parsed by <BulletText>. */
export const experience: ExperienceEntry[] = [
  {
    company: 'LMI Aerospace (Sonaca Group)',
    short: 'LMI Aerospace',
    title: 'Supply Chain & Delivery Coordinator (Customer Support Representative)',
    location: 'Auburn, WA',
    start: 'Aug 2026',
    end: 'Present',
    bullets: [
      'Engineered custom **Python and SQL pipelines** interfacing with the IBM database to automate routine tracking, eliminating **12 hours** of weekly administrative overhead and improving real-time data visibility.',
      'Track supplier deliverables, component lead times, and vendor performance metrics to proactively identify and escalate schedule or shortage risks before they impact assembly lines.',
      'Manage **end-to-end production schedules**, customer purchase order commitments, and material availability for a complex aerospace assembly line.',
      'Collaborate cross-functionally with manufacturing, engineering, and customer program teams to align material requirements, resolve bottlenecks, and communicate accurate delivery timelines.',
    ],
  },
  {
    company: 'mLab Supply',
    short: 'mLab Supply',
    title: 'Supply Chain Analyst',
    engagementType: 'Contract',
    location: 'San Diego / Remote',
    start: 'May 2025',
    end: 'Aug 2026',
    bullets: [
      'Supported day-to-day purchasing and sourcing by evaluating supplier pricing trends, comparing vendor quotes, and maintaining accurate SKU, cost, and inventory records in ERP systems.',
      'Communicated directly with equipment suppliers to track open orders, reconcile invoice and shipment discrepancies, and expedite critical stock fulfillments.',
      'Built automated reporting workflows and cost/inventory dashboards in Excel, SQL, and Python, cutting weekly processing time by **10 hours** and **reducing stockouts by 63%**.',
    ],
  },
  {
    company: 'Ix, an early-stage startup',
    short: 'Ix',
    title: 'Data Analyst',
    engagementType: 'Contract',
    location: 'San Diego, CA',
    start: 'Jan 2026',
    end: 'Apr 2026',
    bullets: [
      'Conducted quantitative market and cost-driver analyses in SQL, Python, and Excel, synthesizing vendor and competitor benchmarks into decision-support briefs for leadership.',
      'Built automated ETL pipelines and operational dashboards that improved cross-functional data visibility and **reduced data processing time by 58%**.',
    ],
  },
  {
    company: 'IRAR, Cal Poly Humboldt',
    short: 'IRAR',
    title: 'Research Analyst Intern',
    location: 'Arcata, CA',
    start: 'Jan 2025',
    end: 'May 2025',
    bullets: [
      'Cleaned, structured, and queried **hundreds of thousands of rows** of multi-year institutional data in SQL and Python to map tutoring engagement against academic outcomes.',
      'Built predictive models in Python (Pandas, Scikit-learn, NumPy) that identified prerequisite course failure chains and predicted which classes students would struggle in.',
    ],
  },
];
