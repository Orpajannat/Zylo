// Existing service capabilities and destinations are retained throughout the redesign.
export const services = [
  { key: "analytics", title: "Data Analytics", label: "Find the signal", category: "Data & decisions", description: "Turn raw business data into clearer insights through analysis and visualization.", focus: ["Data exploration", "Predictive insight", "Clear visualization"], image: "/image/services/data-analytics.webp", alt: "Illustrative analytics workspace with charts on a laptop", outcome: "Make your next decision with a clearer view of the information behind it." },
  { key: "intelligence", title: "Business Intelligence", label: "See the bigger picture", category: "Data & decisions", description: "Bring performance into focus with dashboards and business reporting.", focus: ["Dashboards", "Business reporting", "Decision support"], image: "/image/services/bi-visualization.webp", alt: "Illustrative business intelligence and reporting environment", outcome: "Give your teams a shared view of business performance." },
  { key: "big-data", title: "Big Data Solutions", label: "Build for scale", category: "Platforms & scale", description: "Process growing datasets with scalable infrastructure and distributed data platforms.", focus: ["Scalable architecture", "Distributed processing", "Data platforms"], image: "/image/services/big-data-engineering.webp", alt: "Illustrative enterprise data engineering infrastructure", outcome: "Create a foundation that can grow with your data and your ambition." },
  { key: "cloud", title: "Microsoft Cloud", label: "Make room for what's next", category: "Platforms & scale", description: "Connect Azure, Microsoft 365, and Power Platform to your cloud transformation.", focus: ["Microsoft Azure", "Microsoft 365", "Power Platform"], image: "/image/services-page/cloud-infrastructure.webp", alt: "Illustrative white and silver enterprise server cabinets", outcome: "Bring the Microsoft ecosystem together around the way you work." },
  { key: "erp", title: "Odoo ERP", label: "Bring the business together", category: "Systems & operations", description: "Align finance, sales, and operations with integrated Odoo implementation and customization.", focus: ["ERP implementation", "Process alignment", "Customization"], image: "/image/services/erp-implementation.webp", alt: "Illustrative enterprise resource planning workspace", outcome: "Help your departments move together on one connected business platform." },
  { key: "integration", title: "Integration Services", label: "Close the gaps", category: "Systems & operations", description: "Connect applications and data sources for more consistent information flow.", focus: ["System connectivity", "Unified data", "Connected workflows"], image: "/image/services-page/integration-detail.webp", alt: "Illustrative close-up of connected circuit board components", outcome: "Let information flow between the tools your business depends on." },
];

export const outcomes = [
  { key: "insight", title: "Make better decisions.", short: "Think clearer", description: "Bring your information into focus and turn reporting into a shared understanding of your business.", result: "A clearer view of what matters.", services: ["analytics", "intelligence"], icon: "insight" },
  { key: "platforms", title: "Build for what's next.", short: "Build stronger", description: "Create the data and cloud foundations to support growing workloads, new ideas, and your next chapter.", result: "A stronger foundation for growth.", services: ["big-data", "cloud"], icon: "platform" },
  { key: "connected", title: "Work as one business.", short: "Work together", description: "Connect teams, applications, and operations so your business can move forward together.", result: "Fewer gaps between teams and systems.", services: ["erp", "integration"], icon: "connected" },
];

export const delivery = [
  { title: "Discover", text: "Understand your data maturity and define the business targets." },
  { title: "Discuss", text: "Find the bottlenecks and agree on a practical roadmap." },
  { title: "Design", text: "Shape the architecture around your needs and budget." },
  { title: "Deployment", text: "Bring the solution into your working environment." },
  { title: "Delivery", text: "Equip your team with training and a clear handover." },
];
