// Editorial adaptations of the supplied Microsoft Cloud Services page:
// https://zylo-lab.com/microsoft-cloud-service/
// Diagrams illustrate architecture, not live environments or customer metrics.
export const capabilities = [
  { key: "migration", title: "Migration & modernization", label: "Move with a clear plan", text: "Assess existing workloads and choose a staged Azure migration approach around your business priorities.", focus: ["Readiness assessment", "Workload planning", "Phased transition"], icon: "route" },
  { key: "infrastructure", title: "Azure infrastructure", label: "Build the operational foundation", text: "Bring compute, networking, storage, and recovery requirements into a considered cloud architecture.", focus: ["Compute & networks", "Storage & backup", "Capacity planning"], icon: "layers" },
  { key: "security", title: "Security & governance", label: "Make access part of the design", text: "Shape identity, access, monitoring, and policy around the information and systems you need to protect.", focus: ["Identity & permissions", "Threat monitoring", "Governance policies"], icon: "shield" },
  { key: "data", title: "Data & analytics", label: "Connect the information behind decisions", text: "Plan a data foundation that brings business sources together for reporting, analytics, and advanced workloads.", focus: ["Azure Data Lake", "Microsoft Fabric", "Analytics readiness"], icon: "bars" },
];

export const delivery = [
  { key: "discover", title: "Discover", text: "Review infrastructure, application dependencies, access requirements, and cloud readiness.", output: "Current environment & readiness review" },
  { key: "discuss", title: "Discuss", text: "Agree on the business priorities, performance needs, operating responsibilities, and cost expectations.", output: "Shared priorities & delivery scope" },
  { key: "design", title: "Design", text: "Shape the Azure architecture around connectivity, resilience, capacity, security, and cost control.", output: "Cloud architecture & migration plan" },
  { key: "deploy", title: "Deploy", text: "Configure the environment and move agreed workloads, information, and connections in manageable stages.", output: "Configured & validated environment" },
  { key: "deliver", title: "Deliver", text: "Stabilize operations, prepare the team, and make support and monitoring responsibilities clear.", output: "Handover, training & operational ownership" },
];

export const differentiators = [
  { title: "Security in the architecture", text: "Consider identity, access, and monitoring from the beginning.", icon: "shield" },
  { title: "Cost-aware planning", text: "Bring usage, sizing, and ongoing operations into the same discussion.", icon: "target" },
  { title: "A foundation for data", text: "Plan beyond hosting to support reporting and analytical workloads.", icon: "bars" },
  { title: "Connected hybrid systems", text: "Consider the applications and infrastructure that need to keep working together.", icon: "route" },
  { title: "Room for advanced workloads", text: "Assess AI and machine learning requirements where they serve a clear use case.", icon: "layers" },
  { title: "Operational continuity", text: "Include monitoring, maintenance, and support in the delivery plan.", icon: "support" },
];

export const pillars = [
  { key: "infrastructure", title: "Infrastructure & migration", icon: "layers", text: "Connect the platform with the operating environment around it.", items: ["Cloud readiness review", "Azure compute & networking", "Hybrid connectivity", "Backup & recovery"] },
  { key: "intelligence", title: "Data, analytics & AI", icon: "bars", text: "Build the information foundation for reporting and exploration.", items: ["Azure Data Lake & Fabric", "Business intelligence", "Predictive analytics", "Data governance"] },
  { key: "operations", title: "Security, identity & operations", icon: "shield", text: "Bring access, policy, and everyday management into the design.", items: ["Identity & access control", "Threat monitoring", "Policy & governance", "Managed cloud operations"] },
];

export const industries = [
  { key: "manufacturing", label: "Manufacturing", title: "A connected view across production and assets.", topics: ["Production data visibility", "Asset monitoring", "Maintenance insights", "Design information access", "Supply chain connections"] },
  { key: "retail", label: "Retail & e-commerce", title: "Connect demand with the capacity to respond.", topics: ["Peak-demand capacity planning", "Cross-channel inventory", "Customer experience data", "Content delivery", "Demand forecasting"] },
  { key: "telecom", label: "Telecom", title: "Bring network and service information together.", topics: ["High-volume data ingestion", "Network analytics", "Subscription platforms", "Service integration", "Experience monitoring"] },
  { key: "fintech", label: "Fintech", title: "A considered foundation for transaction workloads.", topics: ["Transaction access controls", "Unusual activity detection", "Data separation", "Audit information", "API connectivity"] },
  { key: "healthcare", label: "Healthcare", title: "Connect information with controlled access.", topics: ["Sensitive data storage planning", "Remote service infrastructure", "Imaging workloads", "Clinical reporting foundations", "Recovery readiness"] },
  { key: "logistics", label: "Logistics & fleet", title: "Connect the signals across your operations.", topics: ["Fleet information", "Route analytics", "Cold-chain monitoring", "Warehouse integration", "Delivery visibility"] },
  { key: "banking", label: "Banking & finance", title: "A cloud plan built around complex operations.", topics: ["Core workload modernization", "Risk analysis environments", "Transaction infrastructure", "Reporting readiness", "Continuity planning"] },
  { key: "hospitality", label: "Hospitality & tourism", title: "Bring locations and guest services closer together.", topics: ["Reservation systems", "Guest experience data", "Revenue planning", "Multi-location access", "Workforce coordination"] },
  { key: "agriculture", label: "Agriculture & smart farming", title: "Connect field information with the bigger picture.", topics: ["Field sensor data", "Crop health analysis", "Supply chain traceability", "Resource use visibility", "Weather-informed planning"] },
];

export const challenges = [
  { question: "On-premise infrastructure takes too much effort", answer: "Assess the workloads, dependencies, and operating costs first. A staged cloud plan can identify where migration or modernization makes sense without treating every application the same way." },
  { question: "Recovery depends on a fragile backup plan", answer: "Agree on recovery priorities and test the approach. Consider backup, location dependencies, and operational responsibilities as part of the architecture." },
  { question: "Hybrid systems are difficult to keep connected", answer: "Map the information flows and access needs across locations. Plan connectivity, synchronization, and ownership around the systems that need to work together." },
  { question: "Cloud spending is difficult to predict", answer: "Make usage and ownership visible. Include resource sizing, budgets, alerts, and workload review in the operating approach." },
  { question: "Security requirements keep changing", answer: "Bring identity, permissions, monitoring, and response responsibilities into a consistent security design. Review the controls as the environment and requirements evolve." },
];

export const faqs = [
  { question: "Can Azure support our enterprise workloads?", answer: "Begin with the applications, information, availability needs, and operating requirements. An assessment helps establish the Azure architecture and service choices appropriate for the workloads in scope." },
  { question: "Can we migrate in stages or keep a hybrid setup?", answer: "A phased approach can keep existing and cloud systems working together while selected workloads move. The migration plan should identify dependencies, connectivity, validation, and transition responsibilities." },
  { question: "How should cloud security be planned?", answer: "Define identity, access, network controls, data protection, monitoring, and ownership together. Match the design and operating responsibilities to the organization’s specific requirements." },
  { question: "Will every application need to be rewritten?", answer: "Not every workload needs the same treatment. Assess which applications can move with limited changes and where modernization would support the longer-term business and technical needs." },
  { question: "What happens after the environment is deployed?", answer: "Plan monitoring, maintenance, performance reviews, training, and support responsibilities before handover. Ongoing management should follow the agreed scope and operational priorities." },
];
