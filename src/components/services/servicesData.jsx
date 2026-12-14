// Capabilities follow the supplied Services page. Descriptions are concise
// adaptations, and the diagrams are illustrative rather than client data.
export const sectionBackgrounds = {
  hero: "/image/services-page/connected-operations.webp",
  insight: "/image/services-page/data-foundation.webp",
  platforms: "/image/services-page/cloud-infrastructure.webp",
  connected: "/image/services-page/erp-workflows.webp",
  contact: "/image/services-page/integration-detail.webp",
};

export const services = [
  { key: "analytics", title: "Data Analytics", label: "Find the signal", description: "Turn raw business data into clearer insights through analysis and visualization.", focus: ["Data exploration", "Predictive insight", "Clear visualization"], art: "analytics" },
  { key: "intelligence", title: "Business Intelligence", label: "See the bigger picture", description: "Bring performance into focus with dashboards and business reporting.", focus: ["Dashboards", "Business reporting", "Decision support"], art: "intelligence" },
  { key: "big-data", title: "Big Data Solutions", label: "Build for scale", description: "Process growing datasets with scalable infrastructure and distributed data platforms.", focus: ["Scalable architecture", "Distributed processing", "Data platforms"], art: "data" },
  { key: "cloud", title: "Microsoft Cloud", label: "Make room for what’s next", description: "Connect Azure, Microsoft 365, and Power Platform to your cloud transformation.", focus: ["Microsoft Azure", "Microsoft 365", "Power Platform"], art: "cloud" },
  { key: "erp", title: "Odoo ERP", label: "Bring the business together", description: "Align finance, sales, and operations with integrated Odoo implementation and customization.", focus: ["ERP implementation", "Process alignment", "Customization"], art: "erp" },
  { key: "integration", title: "Integration Services", label: "Close the gaps", description: "Connect applications and data sources for more consistent information flow.", focus: ["System connectivity", "Unified data", "Connected workflows"], art: "integration" },
];

export const chapters = [
  { key: "insight", label: "Data & decisions", title: "Make information useful.", description: "A clearer view of the information behind your next decision.", background: sectionBackgrounds.insight, services: services.slice(0, 2) },
  { key: "platforms", label: "Platforms & scale", title: "Build on a stronger foundation.", description: "Infrastructure and platforms that connect today with what comes next.", background: sectionBackgrounds.platforms, services: services.slice(2, 4) },
  { key: "connected", label: "Systems & operations", title: "Let your business work as one.", description: "Bring your processes, applications, and information closer together.", background: sectionBackgrounds.connected, services: services.slice(4, 6) },
];
