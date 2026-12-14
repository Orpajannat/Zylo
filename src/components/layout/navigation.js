export const serviceRoutes = {
  analytics: "/services/data-ai-strategy/data-strategy",
  intelligence: "/services/data-modernization/data-visualization",
  "big-data": "/services/data-ai-strategy/ai-strategy",
  cloud: "/services/cloud-services/microsoft",
  erp: "/services/erp-implementation/odoo",
  integration: "/services#service-integration",
};

export function contactHref(interest) {
  return interest
    ? `/contact?interest=${encodeURIComponent(interest)}#contact-form`
    : "/contact#contact-form";
}

// Topics with no dedicated page lead to the relevant existing content or enquiry.
export const serviceMenuRoutes = {
  "data-strategy": serviceRoutes.analytics,
  "ai-strategy": serviceRoutes["big-data"],
  "data-ai-roadmap": `${serviceRoutes.analytics}#delivery-discover`,
  "data-governance": `${serviceRoutes.analytics}#data-challenges`,
  "data-visualization": serviceRoutes.intelligence,
  "next-gen-data-architecture": `${serviceRoutes["big-data"]}#capability-lakes`,
  "cloud-data-transformation": `${serviceRoutes.cloud}#capability-migration`,
  "data-engineering-platform-integration": serviceRoutes.integration,
  "data-quality-reliability-management": `${serviceRoutes.analytics}#data-challenges`,
  "metadata-data-discovery-solutions": `${serviceRoutes.analytics}#data-challenges`,
  "data-ops-pipeline-automation": `${serviceRoutes["big-data"]}#capability-streaming`,
  "data-product-strategy-design": `${serviceRoutes.analytics}#delivery-design`,
  "conversational-ai-analytics": `${serviceRoutes.intelligence}#reporting-platforms`,
  "advanced-analytics-ai-solutions": `${serviceRoutes.analytics}#capability-predictive`,
  odoo: serviceRoutes.erp,
  oracle: contactHref("Oracle ERP"),
  microsoft: serviceRoutes.cloud,
  "data-integration": serviceRoutes.integration,
  "data-ops": `${serviceRoutes.cloud}#pillar-operations`,
  "data-platform-monetization": contactHref("Data Platform Monetization"),
};
