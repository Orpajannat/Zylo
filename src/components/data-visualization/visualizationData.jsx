// Editorial adaptations of https://zylo-lab.com/power-bi-service/.
// Chart drawings are illustrative, not customer performance figures.
export const capabilities = [
  { key: "dashboards", title: "Interactive dashboards", label: "Make the signal visible", text: "Shape a clear view of the measures, patterns, and exceptions your team needs to understand.", technologies: ["Power BI", "Role-based views", "Visual storytelling"], icon: "bars" },
  { key: "implementation", title: "Power BI implementation", label: "Build the reporting foundation", text: "Align models, refresh plans, and access with your reporting needs and existing environment.", technologies: ["Data modeling", "Microsoft Fabric", "Access design"], icon: "layers" },
  { key: "pipelines", title: "Pipelines & governance", label: "Keep the view dependable", text: "Connect source information through automated preparation and shared reporting definitions.", technologies: ["Data integration", "Refresh workflows", "Governance"], icon: "route" },
  { key: "custom", title: "Custom Power BI visuals", label: "Fit the way your team works", text: "Explore tailored visuals where a standard chart does not express the business question clearly.", technologies: ["Custom visuals", "Power BI SDK", "JavaScript"], icon: "target" },
];

export const delivery = [
  { key: "discover", title: "Discover", text: "Explore the reporting pain points, business processes, and information available across your systems.", output: "Reporting needs & source assessment" },
  { key: "discuss", title: "Discuss", text: "Agree on the measures and reporting priorities for leadership and operational teams.", output: "Shared KPIs & visibility priorities" },
  { key: "design", title: "Design", text: "Shape the data model, dashboard experience, and access approach around everyday decisions.", output: "Dashboard, model & security blueprint" },
  { key: "deployment", title: "Deployment", text: "Configure the reporting environment, connect sources, and bring historical information into the model.", output: "Connected & validated reporting" },
  { key: "delivery", title: "Delivery", text: "Train users, document the solution, and support a confident handover to your team.", output: "Training, documentation & adoption" },
];

export const differentiators = [
  { title: "Security in the design", text: "Consider access, ownership, and governance alongside the dashboard.", icon: "shield" },
  { title: "BI engineering depth", text: "Connect the visual experience with the data model behind it.", icon: "layers" },
  { title: "A considered refresh plan", text: "Match the flow of information to the decisions it supports.", icon: "route" },
  { title: "Designed around your work", text: "Build reporting around your roles, measures, and business context.", icon: "target" },
  { title: "Budget-aware planning", text: "Bring scope, platform choices, and operational priorities into the discussion.", icon: "people" },
  { title: "A foundation that can evolve", text: "Plan for additional sources, users, and reporting needs.", icon: "trend" },
];

export const toolGroups = [
  { name: "Business visibility", icon: "bars", description: "Bring reporting and source information into a connected view.", tools: ["Microsoft Power BI", "Microsoft Fabric", "Odoo ERP integration"] },
  { name: "On-demand & predictive insight", icon: "search", description: "Extend the reporting experience with exploration and prepared information.", tools: ["Pulse", "Databricks", "OCR digitization"] },
  { name: "Experience & performance", icon: "route", description: "Connect operational signals with the experience behind the numbers.", tools: ["Mozark", "Streaming data integration"] },
];

export const technicalPartners = [
  { name: "Microsoft", image: "/image/partners/microsoft.webp" },
  { name: "Whiteklay", image: "/image/partners/whiteklay.webp" },
  { name: "Starburst", image: "/image/partners/starburst.webp" },
  { name: "Odoo", image: "/image/partners/odoo.webp" },
  { name: "Mozark", image: "/image/partners/mozark.webp" },
  { name: "Databricks", image: "/image/partners/databricks.webp" },
  { name: "Confluent", image: "/image/partners/confluent.webp" },
  { name: "Brain System", image: "/image/partners/brain-system.webp" },
  { name: "Axentec", image: "/image/partners/axentec.webp" },
];

export const industries = [
  { key: "manufacturing", label: "Manufacturing", title: "See the story behind production.", topics: ["Production yield and scrap", "Maintenance visibility", "Safety monitoring", "Supply chain performance", "Product-line margin analysis"] },
  { key: "retail", label: "Retail & e-commerce", title: "Bring sales, customers, and stock together.", topics: ["Demand and inventory planning", "Customer behavior", "Sales performance", "Marketing effectiveness", "Fulfillment visibility"] },
  { key: "telecom", label: "Telecom & fintech", title: "Find the signals in fast-moving operations.", topics: ["Transaction monitoring", "Customer experience and retention", "Unusual activity alerts", "Network performance", "Customer lifecycle analysis"] },
  { key: "property", label: "Real estate", title: "A connected view of your portfolio.", topics: ["Portfolio performance", "Occupancy and leasing", "Maintenance spending", "Utility use", "Consolidated financial reporting"] },
  { key: "hospitality", label: "Hospitality & tourism", title: "Connect the guest experience with performance.", topics: ["Occupancy and revenue forecasts", "Guest feedback patterns", "Booking-channel performance", "Staffing and cost alignment", "Booking visibility"] },
  { key: "logistics", label: "Logistics & fleet", title: "See the connections across every journey.", topics: ["Route and fuel efficiency", "Vehicle and shipment visibility", "Warehouse utilization", "Supplier service measures", "Disruption planning"] },
  { key: "healthcare", label: "Healthcare", title: "Make capacity and resources easier to see.", topics: ["Patient flow and capacity", "Equipment and resource use", "Role-based access", "Clinical trend exploration", "Historical record digitization"] },
  { key: "banking", label: "Banking & finance", title: "A clearer view across financial operations.", topics: ["Risk reporting", "Legacy information consolidation", "Segment profitability", "Insight exploration", "Data ownership and governance"] },
  { key: "people", label: "HR & corporate", title: "Bring people and business reporting together.", topics: ["Workforce measures", "Hiring and retention planning", "Attendance reporting", "Training effectiveness", "Executive reporting"] },
];

export const challenges = [
  { question: "Different systems tell different stories", answer: "Connect ERP, operational applications, and other sources around a consistent model. Agree on shared definitions so the same measure means the same thing across reports." },
  { question: "Reporting depends on manual and paper workflows", answer: "Assess where automated preparation and document digitization can help. Introduce validation and clear ownership alongside the data pipeline." },
  { question: "The report arrives after the decision", answer: "Match reporting refresh to the use case. Role-specific dashboards and appropriate source connections can give teams a more timely view." },
  { question: "Growing data makes dashboards slow", answer: "Review the model, refresh strategy, and platform capacity together. Plan improvements around the workload and the people using the reports." },
  { question: "Licensing and expansion are difficult to plan", answer: "Consider users, sharing requirements, capacity, and future scope before choosing the setup. Keep platform costs visible as reporting needs develop." },
];

export const faqs = [
  { question: "What is the approach to a Power BI project?", answer: "Start with the business decisions and the information behind them. Bring dashboard design, data preparation, governance, and adoption into one delivery approach." },
  { question: "How long will implementation take?", answer: "Source complexity, modeling, integration, and scope shape the timeline. Discovery establishes the delivery plan and identifies useful reporting capabilities that can be released in stages." },
  { question: "Can you connect Excel and legacy systems?", answer: "Assess the available spreadsheets, databases, ERP applications, and older platforms. Integration follows the access and connectivity each source supports, with an agreed preparation and refresh approach." },
  { question: "How is access to business information managed?", answer: "Define who should see each view and dataset. Include role-based access, governance responsibilities, and the organization’s security requirements in the design." },
  { question: "Do we need an ERP before starting?", answer: "An ERP can provide useful source information, but the reporting project can begin with other dependable sources. The assessment establishes which data is suitable and what preparation is needed." },
];
