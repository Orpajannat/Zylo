// Content adapted from the supplied Big Data Solutions page.
// https://zylo-lab.com/big-data-solutions/
// Architecture drawings are illustrative; they contain no customer metrics.
export const capabilities = [
  { key: "streaming", title: "Stream processing", label: "Keep information moving", text: "Design event pipelines that bring new information into your platform as it arrives.", technologies: ["Kafka", "Flink", "Spark Streaming"], icon: "route" },
  { key: "lakes", title: "Data lake architecture", label: "Give diverse data a home", text: "Plan a shared foundation for structured records, files, and unstructured information.", technologies: ["Data lakes", "Object storage", "Governance"], icon: "layers" },
  { key: "compute", title: "Distributed computing", label: "Think beyond one machine", text: "Divide demanding workloads across a platform designed around your processing needs.", technologies: ["Apache Spark", "Hadoop", "Parallel processing"], icon: "bars" },
  { key: "cloud", title: "Cloud migration", label: "Move with a clear plan", text: "Assess existing workloads and shape a staged move toward adaptable cloud infrastructure.", technologies: ["Cloud architecture", "Migration planning", "Workload optimization"], icon: "target" },
];

export const delivery = [
  { key: "discover", title: "Discover", text: "Understand the information you have, how quickly it arrives, and where the current platform reaches its limits.", output: "Source, volume & infrastructure assessment" },
  { key: "discuss", title: "Discuss", text: "Agree on the business priorities, architecture choices, and measures that will guide the work.", output: "Scope, platform choices & success measures" },
  { key: "design", title: "Design", text: "Map the storage, processing, and integration layers into a coherent data foundation.", output: "Data lake & pipeline blueprint" },
  { key: "deployment", title: "Deployment", text: "Implement and test the infrastructure, migrate in stages, and validate the workloads.", output: "Tested infrastructure & migration" },
  { key: "delivery", title: "Delivery", text: "Tune performance, establish monitoring, and help your team take the platform forward.", output: "Operational readiness & knowledge transfer" },
];

export const differentiators = [
  { title: "Engineering depth", text: "Bring architecture and implementation into the same discussion.", icon: "layers" },
  { title: "A connected team", text: "Work with engineers and architects through the delivery journey.", icon: "people" },
  { title: "A practical outcome", text: "Define what the platform needs to enable before choosing the stack.", icon: "target" },
  { title: "Governance from the start", text: "Consider access, ownership, and sensitive information in the design.", icon: "shield" },
  { title: "Operational thinking", text: "Plan monitoring, support, and the handover alongside the build.", icon: "support" },
  { title: "Capacity to evolve", text: "Consider how storage and processing needs will change over time.", icon: "trend" },
];

export const toolGroups = [
  { name: "Analytics & decision platforms", icon: "bars", tools: ["Microsoft Fabric", "Power BI", "Pulse", "Tableau", "Looker", "Mozark"] },
  { name: "Distributed processing & queries", icon: "layers", tools: ["Databricks", "Apache Spark", "Cloudera", "Starburst", "Firebolt"] },
  { name: "Streaming & orchestration", icon: "route", tools: ["Kafka", "Flink", "Confluent", "Apache Airflow"] },
  { name: "Storage & data lakes", icon: "shield", tools: ["Azure Data Lake", "AWS S3", "MinIO"] },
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
  { key: "telecom", label: "Telecommunications", title: "Connect signals across the network.", topics: ["Network event analysis", "Unusual activity detection", "Connected-device data", "Customer behavior patterns", "Infrastructure maintenance planning"] },
  { key: "finance", label: "Financial services", title: "Bring a wider view to every signal.", topics: ["Transaction pattern analysis", "Customer information integration", "Risk modeling", "Market sentiment exploration", "Reporting data pipelines"] },
  { key: "retail", label: "E-commerce & retail", title: "Understand the journey behind demand.", topics: ["Behavior-based recommendations", "Cross-channel inventory visibility", "Customer journey analysis", "Personalization data", "Supply chain signals"] },
  { key: "healthcare", label: "Healthcare & life sciences", title: "Build a connected research foundation.", topics: ["Research dataset processing", "Clinical trial data integration", "Population-level analysis", "Medical-device data pipelines", "Imaging storage foundations"] },
  { key: "manufacturing", label: "Manufacturing & IoT", title: "Make machine data useful at scale.", topics: ["Industrial sensor processing", "Production quality analysis", "Maintenance planning", "Energy use patterns", "Supply chain visibility"] },
  { key: "media", label: "Media & entertainment", title: "Connect content with audience insight.", topics: ["Recommendation data foundations", "Audience engagement analysis", "Streaming experience monitoring", "Sentiment exploration", "Advertising data processing"] },
];

export const challenges = [
  { question: "The volume has outgrown the platform", answer: "Assess storage and processing separately. Distributed frameworks, appropriate storage tiers, and lifecycle policies can create a more workable foundation for growing datasets." },
  { question: "Processing and queries take too long", answer: "Review partitioning, file formats, query design, and compute configuration. Optimize the workload before simply adding more infrastructure." },
  { question: "Fresh data still waits for a batch run", answer: "Identify which decisions need current information. Consider event streaming and processing pipelines where that timeliness has a clear business purpose." },
  { question: "Different data types are difficult to combine", answer: "Design ingestion around records, logs, files, and other source formats. Add quality checks, traceability, and the transformations needed by downstream users." },
  { question: "Infrastructure cannot adapt quickly enough", answer: "Evaluate cloud and hybrid options against the workloads, existing investments, and operating requirements. Plan how capacity should change as demand changes." },
  { question: "Infrastructure costs keep increasing", answer: "Review utilization, storage lifecycle, and compute sizing. Combine workload optimization with monitoring so the team can understand where resources are being used." },
];

export const faqs = [
  { question: "How does big data support an AI strategy?", answer: "A sound data foundation brings storage, integration, streaming, and processing together. Those capabilities help make information available for analytics and AI use cases. Begin with the business need, then assess the platform it requires." },
  { question: "When does a business need a big-data platform?", answer: "Volume is one consideration. Fast-moving events, varied formats, complex integration, and demanding processing can also justify a different architecture. An assessment helps establish which constraints matter in your environment." },
  { question: "Should the platform be in the cloud or on-premise?", answer: "Compare the workloads, existing investments, access requirements, and operating model. Cloud, on-premise, and hybrid designs each involve tradeoffs that should be considered in the project context." },
  { question: "How long does implementation take?", answer: "The scope, source systems, migration work, and governance requirements shape the timeline. Establish a delivery plan during discovery and identify which useful capabilities can be introduced in stages." },
  { question: "How are a data lake and a warehouse different?", answer: "A lake can hold information in varied formats for further processing and exploration. A warehouse organizes prepared information around reporting needs. A broader architecture may use both." },
  { question: "How do security and governance fit in?", answer: "Plan access controls, encryption, auditability, metadata, and data ownership alongside the architecture. Agree on the specific requirements and responsibilities before implementation." },
  { question: "Can an existing warehouse be migrated?", answer: "Start by assessing workloads and dependencies. A staged migration, validation against the existing environment, and a clear cutover plan help structure the transition." },
  { question: "What support will our team need?", answer: "Identify the engineering, platform, and analytical skills needed to operate the solution. Include practical training, documentation, monitoring, and knowledge transfer in the handover plan." },
  { question: "How can platform costs be managed?", answer: "Consider compute sizing, workload scheduling, storage tiers, and retention policies together. Use budgets and usage monitoring to make the ongoing cost of the platform visible." },
];
