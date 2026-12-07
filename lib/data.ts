export const profile = {
  name: 'Benjamin Lab',
  headline: 'Supply Chain Data Analyst — Aerospace Manufacturing',
  subhead:
    'I keep an aerospace assembly line supplied and on schedule at LMI Aerospace — and I write the Python and SQL that pulls supplier, PO, and lead-time data straight out of the ERP so shortages surface before they hit the line.',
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
  /** Where the work was done — employer name, or 'Personal project'. */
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
    context: 'LMI Aerospace — production work',
    problem:
      'Supplier deliverables, lead times, and PO commitments for a complex aerospace assembly line were tracked by hand — about 12 hours of administrative work every week, always a step behind the live system.',
    solution:
      'Built Python and SQL pipelines that query the IBM i (AS400 DB2) database directly through pyodbc, replacing the manual tracking with automated, current views of supplier and schedule status.',
    stack: ['Python', 'pyodbc', 'SQL', 'AS400 (IBM i DB2)', 'Excel'],
    roi: '12 hours/week of manual tracking eliminated; shortage and schedule risks are visible the same day',
    githubHref: null,
    demoHref: null,
  },
  {
    code: 'WO-02',
    name: 'Event-Driven Demand Forecasting & Dynamic Reorder Points',
    context: 'Personal project — synthetic demand data',
    problem:
      'Static reorder points ignore predictable demand spikes, causing stockouts during surges and excess carrying cost in quiet weeks.',
    solution:
      'Prophet forecast with event regressors (benchmarked against XGBoost) feeding a safety-stock formula at a 95% service level and a dynamic reorder point, with a Streamlit dashboard built for an ops manager.',
    stack: ['Python', 'Prophet', 'XGBoost', 'Pandas', 'Streamlit'],
    roi: '8.3% average forecast MAPE; 33% fewer simulated stockouts than a static reorder point at equal safety-stock investment',
    githubHref: 'https://github.com/mossfunki/demand-inventory-forecast',
    demoHref: null,
  },
  {
    code: 'WO-03',
    name: 'Pacific Northwest Freight Flow Dashboard',
    context: 'Personal project — public BTS & Census data',
    problem:
      'Understanding how freight moves through Washington, Oregon, and Idaho — by mode, commodity, and value — means stitching together large federal datasets.',
    solution:
      'Pipeline that downloads and reshapes BTS FAF5 origin-destination freight data (2018–2022) and Census ACS county data, feeding an interactive Streamlit dashboard with mode, commodity, and year-over-year views.',
    stack: ['Python', 'Pandas', 'Plotly', 'Streamlit', 'Census API'],
    roi: 'KPI view of PNW freight value, volume, dominant mode, and top commodities, filterable by mode and year',
    githubHref: 'https://github.com/mossfunki/pnw-supply-chain-dashboard',
    demoHref: null,
  },
  {
    code: 'WO-04',
    name: 'Seattle Last-Mile Delivery Network Analysis',
    context: 'Personal project — OpenStreetMap road network',
    problem:
      'How much of Seattle can the major distribution hubs reach quickly, and where does the road network bottleneck deliveries?',
    solution:
      'Modeled the drivable street network, computed 10/20/30-minute drive-time isochrones from major carrier hubs, scored zip-code coverage, and ran betweenness centrality to find routing bottlenecks.',
    stack: ['Python', 'OSMnx', 'NetworkX', 'GeoPandas', 'Folium'],
    roi: 'Zip-level coverage gaps and the top 20 routing bottlenecks, mapped interactively',
    githubHref: 'https://github.com/mossfunki/seattle-last-mile-logistics',
    demoHref: null,
  },
];

export type ExperienceEntry = {
  company: string;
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
    company: 'LMI Aerospace — Sonaca Group',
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
    company: 'Ix (Early-Stage Startup)',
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
    company: 'IRAR — Cal Poly Humboldt',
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
