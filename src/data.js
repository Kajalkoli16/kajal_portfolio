export const profile = {
  name: "Kajal Rani",
  role: "Business Analyst",
  location: "Bengaluru, India",
  email: "kajalkoli1611@gmail.com",
  phone: "+91 90459 35510",
  phoneHref: "tel:+919045935510",
  summary:
    "Detail-oriented Business Analyst with 2.5+ years of experience in collecting, cleaning and analysing company data. I find insights in raw data and turn the numbers into reports and dashboards that are easy to understand, using SQL, Power Query, Power BI and Advanced Excel.",
  looking:
    "I'm looking for a challenging Business Analyst role where I can apply my analytical skills, learn new tools and make my team more efficient.",
};

export const stats = [
  { value: 2.5, decimals: 1, suffix: "+", label: "Years in analytics" },
  { value: 500, suffix: "K+", label: "Rows of sales data analysed" },
  { value: 20, prefix: "+", suffix: "%", label: "Marketing ROI in one quarter" },
  { value: 35, prefix: "−", suffix: "%", label: "Manual reporting time" },
  { value: 25, suffix: "%", label: "Faster strategy decisions" },
  { value: 10, suffix: "+", label: "KPIs tracked every week" },
];

export const process = [
  { title: "Gather", text: "Requirement sessions with stakeholders, captured in a clear BRD.", icon: "chat" },
  { title: "Clean", text: "Power Query, SQL and Python turn messy exports into one source of truth.", icon: "filter" },
  { title: "Analyse", text: "Trends, segments and channel comparisons that explain the “why”.", icon: "search" },
  { title: "Visualise", text: "Automated Power BI and Tableau dashboards built around the KPIs that matter.", icon: "chart" },
  { title: "Decide", text: "Recommendations on budget, inventory and strategy that teams act on.", icon: "target" },
];

// Months are counted from Dec 2023 (= 0) so the timeline bars can be positioned.
export const TIMELINE_MONTHS = 35;
export const experience = [
  {
    id: "nizan",
    role: "Business Analyst",
    company: "Nizan Skies Media",
    period: "May 2025 – Oct 2026",
    start: 17,
    end: 35,
    color: "#d99a00",
    metrics: [
      { value: "+20%", label: "Marketing ROI" },
      { value: "−35%", label: "Manual reporting" },
      { value: "10+", label: "Stakeholders served" },
    ],
    points: [
      "Delivered campaign analysis that improved marketing ROI by 20% in a single quarter.",
      "Automated Power BI dashboards that cut manual reporting time by 35%, so the team could track KPIs in real time.",
      "Built channel-wise marketing performance reports (WhatsApp, RCS, SMS) for B2B and D2C brands.",
      "Created ROI reports comparing total spend with revenue generated for 10+ stakeholders.",
      "Tracked Total Spend, Campaign Count, Audience Size and Average Cost.",
      "Gathered requirements from sales and other cross-functional teams, and delivered BRDs on time.",
      "Managed API integrations for e-commerce and retail clients to keep data flowing reliably.",
    ],
    tags: ["Power BI", "Tableau", "SQL", "ROI analysis", "BRD", "APIs"],
  },
  {
    id: "eshway",
    role: "Business Analyst",
    company: "Eshway",
    period: "Nov 2024 – May 2025",
    start: 11,
    end: 17,
    color: "#b5472b",
    metrics: [
      { value: "25%", label: "Faster decisions" },
      { value: "10+", label: "KPIs tracked weekly" },
      { value: "5+", label: "Stakeholder teams" },
    ],
    points: [
      "Built a competitor analysis framework that the strategy team adopted, speeding up decisions by about 25%.",
      "Created weekly Power BI and Excel dashboards tracking 10+ key business KPIs.",
      "Worked with 5+ stakeholders across teams to document business requirements and keep everyone aligned on goals.",
      "Conducted market and competitor research to support product strategy and business planning.",
    ],
    tags: ["Competitor analysis", "Market research", "Power BI", "Excel"],
  },
  {
    id: "lasersec",
    role: "Project Coordinator",
    company: "Lasersec Technologies Pvt Ltd.",
    period: "Dec 2023 – Nov 2024",
    start: 0,
    end: 11,
    color: "#5f6b2e",
    metrics: [
      { value: "All", label: "Teams adopted her templates" },
      { value: "3-way", label: "Mgmt · clients · teams" },
      { value: "MOM", label: "Leadership reporting" },
    ],
    points: [
      "Analysed project data and prepared Excel performance reports for senior management.",
      "Acted as the main point of contact between management, clients and project teams to reduce delays.",
      "Developed standardised documentation templates that were adopted across all project teams.",
      "Managed vendor relationships and supported audits to ensure compliance.",
      "Prepared detailed reports and Minutes of Meeting (MOM) for leadership.",
    ],
    tags: ["Stakeholders", "Documentation", "Vendors", "Audit"],
  },
];

export const projects = [
  {
    id: "ecom",
    tag: "Retail · E-commerce",
    title: "E-commerce Sales Analysis",
    chart: "bars",
    problem: "Which product categories and regions actually drive revenue?",
    approach:
      "Analysed 500,000+ rows of sales data in SQL to find revenue trends and the strongest categories, then built interactive Power BI dashboards by region and category.",
    impact:
      "The insights informed inventory decisions, improving availability of top-selling SKUs and overall stock planning.",
    tools: ["SQL", "Power BI", "Inventory planning"],
  },
  {
    id: "campaign",
    tag: "Marketing",
    title: "Campaign Performance Analysis",
    chart: "prepost",
    problem: "Is the campaign spend working, and in which channels?",
    approach:
      "Built a pre- and post-campaign Power BI dashboard tracking revenue, footfall and conversion rate, plus comparative reports for ATL vs BTL marketing.",
    impact:
      "Found underperforming channels so the team could reallocate budget and improve overall campaign ROI.",
    tools: ["Power BI", "ATL vs BTL", "Budget reallocation"],
  },
];

export const skillGroups = [
  { name: "Tools", color: "#d99a00", items: ["Power BI", "Tableau", "SQL", "Python", "Advanced Excel", "Power Query"] },
  { name: "Analysis", color: "#b5472b", items: ["Data Cleaning", "ETL", "KPI Tracking", "Performance Analysis", "Dashboards", "Reporting"] },
  { name: "Business", color: "#5f6b2e", items: ["Requirement Gathering", "Stakeholder Communication", "BRDs", "Competitor Research", "Documentation", "API Integrations"] },
];

export const education = [
  // ponytail: exact term dates aren't on the resume, so July-to-June academic years are assumed for the progress bar.
  { degree: "MBA", school: "Manipal University Jaipur", period: "2025 – 2027", from: "2025-07-01", to: "2027-06-30" },
  { degree: "B.Sc.", school: "Dr. B. R. Ambedkar University, Agra", period: "2020 – 2023", from: "2020-07-01", to: "2023-06-30" },
];
