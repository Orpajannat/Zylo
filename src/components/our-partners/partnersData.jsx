// Concise adaptations of the supplied Our Partners page; original logos are
// reused from the site. Categories organize capabilities, not partner tiers.
export const categories = [
  { key: "all", label: "All partners" },
  { key: "data", label: "Data & AI" },
  { key: "cloud", label: "Cloud & storage" },
  { key: "business", label: "Business systems" },
  { key: "experience", label: "Digital experience" },
];

export const partners = [
  { key: "cloudera", name: "Cloudera", category: "data", focus: "Hybrid data platforms", image: "/image/our-partners/cloudera.png", description: "Governed, reliable data across hybrid enterprise environments." },
  { key: "databricks", name: "Databricks", category: "data", focus: "Data, analytics & AI", image: "/image/partners/databricks.webp", description: "A shared foundation for data, analytics, and AI." },
  { key: "starburst", name: "Starburst", category: "data", focus: "Distributed analytics", image: "/image/partners/starburst.webp", description: "Query distributed data without unnecessary copying or movement." },
  { key: "confluent", name: "Confluent", category: "data", focus: "Data streaming", image: "/image/partners/confluent.webp", description: "Streaming connections that help teams act as events happen." },
  { key: "firebolt", name: "Firebolt", category: "data", focus: "High-performance analytics", image: "/image/our-partners/firebolt.webp", description: "Fast analytics with an emphasis on cost and performance." },
  { key: "minio", name: "MinIO", category: "cloud", focus: "Object storage", image: "/image/partners/minio.webp", description: "Scalable object storage for modern data and AI workloads." },
  { key: "mozark", name: "Mozark", category: "experience", focus: "Digital experience", image: "/image/partners/mozark.webp", description: "Understand digital experience across applications, networks, and locations." },
  { key: "microsoft", name: "Microsoft", category: "cloud", focus: "Connected productivity", image: "/image/partners/microsoft.webp", description: "Connect productivity, enterprise applications, and cloud capabilities." },
  { key: "azure", name: "Azure", category: "cloud", focus: "Cloud infrastructure", image: "/image/our-partners/azure.webp", description: "Secure, adaptable infrastructure for growing digital and AI workloads." },
  { key: "odoo", name: "Odoo", category: "business", focus: "Enterprise applications", image: "/image/partners/odoo.webp", description: "Bring finance, sales, and operational processes into one platform." },
  { key: "datadog", name: "Datadog", category: "experience", focus: "Observability", image: "/image/our-partners/datadog.webp", description: "Observe applications and infrastructure to identify issues sooner." },
];

export const benefits = [
  { key: "expertise", title: "Proven Expertise", text: "Technical depth with business perspective." },
  { key: "collaboration", title: "Collaborative Approach", text: "Shared delivery and practical knowledge transfer." },
  { key: "global", title: "Global Perspective", text: "Local understanding across international markets." },
  { key: "future", title: "Future-Ready Solutions", text: "Architectures that can grow with your needs." },
  { key: "quality", title: "Quality Assurance", text: "Thorough validation before systems go live." },
  { key: "impact", title: "Measurable Impact", text: "Business results guided by clear measures." },
];
