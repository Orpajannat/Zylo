// Editorial adaptations of https://zylo-lab.com/data-analytics/.
// Diagrams illustrate capabilities; they do not represent customer metrics.
export const capabilities = [
  { key: "descriptive", title: "Descriptive analytics", question: "What happened?", text: "Bring historical performance into focus through reporting, trends, and business dashboards.", icon: "bars" },
  { key: "diagnostic", title: "Diagnostic analytics", question: "Why did it happen?", text: "Explore relationships in your data to understand the drivers behind a change.", icon: "search" },
  { key: "predictive", title: "Predictive analytics", question: "What could happen next?", text: "Use statistical models and machine learning to explore likely future outcomes.", icon: "trend" },
  { key: "prescriptive", title: "Prescriptive analytics", question: "What should we do?", text: "Translate analysis into practical recommendations and better-informed choices.", icon: "route" },
];

export const delivery = [
  { key: "discover", title: "Discover", text: "Start with your business questions, existing information, and the gaps between them.", output: "Business goals & data assessment", diagram: "sources" },
  { key: "discuss", title: "Discuss", text: "Agree on priorities, scope, and how the team will recognize useful progress.", output: "Shared priorities & success measures", diagram: "goals" },
  { key: "design", title: "Design", text: "Shape the data models, reporting experience, and architecture around those priorities.", output: "Solution blueprint & analytics design", diagram: "model" },
  { key: "deployment", title: "Deployment", text: "Build the connections, validate the information, and put the solution to work.", output: "Integrated & validated analytics", diagram: "connect" },
  { key: "delivery", title: "Delivery", text: "Help your people use the solution, then keep refining it as their needs evolve.", output: "Training, handover & ongoing support", diagram: "insight" },
];

export const differentiators = [
  { title: "Business perspective", text: "Connect technical work to the decisions your team needs to make.", icon: "target" },
  { title: "A dedicated team", text: "Work together from the first question through adoption.", icon: "people" },
  { title: "Clear success measures", text: "Agree on the outcomes that will guide the work.", icon: "trend" },
  { title: "Security in the design", text: "Consider access, sensitive information, and governance from the start.", icon: "shield" },
  { title: "Support beyond launch", text: "Keep improving the experience after implementation.", icon: "support" },
  { title: "Room to grow", text: "Plan for changing workloads, sources, and business needs.", icon: "layers" },
];

export const toolGroups = [
  { name: "Reporting & business intelligence", tools: ["Microsoft Fabric", "Power BI", "Pulse", "Mozark"] },
  { name: "Data platforms & distributed analytics", tools: ["Databricks", "Cloudera", "Starburst"] },
  { name: "Machine learning & advanced analysis", tools: ["Azure Machine Learning", "Python", "TensorFlow", "PyTorch"] },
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
  { key: "healthcare", label: "Healthcare", title: "A clearer view of care and capacity.", topics: ["Patient outcome analysis", "Clinical decision support", "Resource and capacity planning", "Revenue cycle visibility", "Equipment maintenance planning"] },
  { key: "finance", label: "Financial services", title: "Understand risk. See opportunity.", topics: ["Fraud pattern detection", "Customer lifetime value", "Risk and portfolio analysis", "Reporting workflows", "Market trend exploration"] },
  { key: "retail", label: "Retail & e-commerce", title: "Connect customer insight with demand.", topics: ["Customer segmentation", "Demand and inventory forecasting", "Pricing and promotion analysis", "Supply chain visibility", "Shopping journey analysis"] },
  { key: "manufacturing", label: "Manufacturing", title: "Find the signals inside your operations.", topics: ["Predictive maintenance", "Production and yield analysis", "Quality monitoring", "Energy use analysis", "Supplier performance"] },
  { key: "telecom", label: "Telecommunications", title: "Bring network and customer insight together.", topics: ["Customer churn analysis", "Network performance", "Service quality visibility", "Customer behavior", "Unusual usage detection"] },
  { key: "logistics", label: "Logistics & supply chain", title: "Make every connection more informed.", topics: ["Route and fleet analysis", "Warehouse efficiency", "Inventory turnover", "Capacity forecasting", "Delivery time estimation"] },
];

export const challenges = [
  { question: "Information is scattered across systems", answer: "Bring ERP, CRM, databases, and cloud applications into a connected analytics foundation. Plan the pipelines and ownership needed to keep information consistent." },
  { question: "The data is difficult to trust", answer: "Introduce validation, cleansing, shared definitions, and quality monitoring so teams can work from a more dependable view." },
  { question: "Reporting arrives too late", answer: "Match the refresh approach to the decision. Streaming pipelines, timely dashboards, and alerts can help where a faster response matters." },
  { question: "The tools are too complex to use", answer: "Design reporting around the people using it. Guided dashboards, self-service exploration, and training help make analysis more accessible." },
  { question: "Planning relies on looking backwards", answer: "Explore forecasting and machine learning where the available history and business question support a useful predictive approach." },
  { question: "Growing volumes slow everything down", answer: "Review the architecture, processing approach, and query patterns to create a practical plan for expanding workloads." },
];

export const faqs = [
  { question: "How do data strategy, analytics, and BI fit together?", answer: "Strategy sets the direction: which decisions matter, what information is needed, and how to get there. BI brings reporting into focus; analytics adds deeper exploration and prediction." },
  { question: "How long does an implementation take?", answer: "It depends on the sources, integration work, complexity, and scope. Discovery establishes a realistic delivery plan, with opportunities to release useful capabilities in stages." },
  { question: "Will our team receive training?", answer: "Training and knowledge transfer are part of the delivery approach. The learning experience should reflect each role, from dashboard users to analysts and administrators." },
  { question: "Can you work with our existing systems?", answer: "The assessment considers your current databases, applications, files, APIs, and legacy platforms. Integration design follows the access and connectivity each source supports." },
  { question: "Which analytics platforms can we use?", answer: "The source page covers Microsoft Fabric, Power BI, Databricks, Cloudera, Starburst, and an advanced analytics ecosystem. Platform selection should follow your requirements and existing environment." },
  { question: "How is sensitive information handled?", answer: "Discuss access controls, encryption, auditability, and data governance during discovery. The security design and any compliance requirements need to match your organization and project scope." },
  { question: "How do we measure business value?", answer: "Start with a specific use case and a baseline. Agree on the measures that matter to your team, then track them through delivery and adoption." },
  { question: "What happens after launch?", answer: "Plan for support, health checks, performance reviews, additional training, and improvements as the way your team uses data develops." },
];
