// Publication metadata and covers verified against the public Zylo blog API.
// Excerpts are concise editorial summaries. Categories retain the site's labels.
export const categories = [
  { key: "all", label: "All articles" },
  { key: "bi", label: "Business Intelligence" },
  { key: "cloud", label: "Cloud Solutions" },
  { key: "erp", label: "ERP" },
];

export const articles = [
  { key: "ai-and-automation", title: "What is the Difference Between AI And Automation?", date: "2026-12-10", categories: ["bi"], excerpt: "Explore how rule-based automation differs from AI that learns patterns from data.", href: "https://zylo-lab.com/difference-between-ai-and-automation/", image: "/image/insights/ai-and-automation.webp" },
  { key: "workflow-automation", title: "What Are The Top Benefits Of Workflow Automation", date: "2026-08-13", categories: ["bi"], excerpt: "See where repetitive workflows consume time and where automation can help.", href: "https://zylo-lab.com/benefits-of-workflow-automation/", image: "/image/insights/workflow-automation.webp" },
  { key: "ai-business-operations", title: "How to Use AI in Business Operations: A Practical Guide", date: "2026-07-30", categories: ["bi"], excerpt: "A practical introduction to applying AI across everyday business operations.", href: "https://zylo-lab.com/how-to-use-ai-in-business-operations/", image: "/image/insights/ai-business-operations.webp" },
  { key: "data-driven-decisions", title: "The Importance of Data-Driven Decision-Making in Business", date: "2026-07-20", categories: ["bi"], excerpt: "Bring evidence into decisions about hiring, inventory, pricing, and growth.", href: "https://zylo-lab.com/importance-of-data-driven-decision-making-in-business/", image: "/image/insights/data-driven-decisions.webp" },
  { key: "data-analytics-decisions", title: "How Does Data Analytics Help in Making Business Decisions", date: "2026-06-26", categories: ["bi"], excerpt: "Understand how business data can add clarity to day-to-day decisions.", href: "https://zylo-lab.com/how-does-data-analytics-help-in-making-business-decisions/", image: "/image/insights/data-analytics-decisions.webp" },
  { key: "ai-marketing-cost", title: "AI Marketing Automation Cost for Small Businesses in 2026", date: "2026-05-25", categories: ["bi", "cloud"], excerpt: "Look beyond headline prices when planning an AI marketing automation budget.", href: "https://zylo-lab.com/ai-marketing-automation-cost-for-small-businesses/", image: "/image/insights/ai-marketing-cost.webp" },
  { key: "automation-efficiency", title: "How Business Automation Improves Efficiency at Every Level", date: "2026-05-12", categories: ["bi"], excerpt: "Explore how repeatable processes can reduce missed steps and manual handoffs.", href: "https://zylo-lab.com/how-business-automation-improves-efficiency/", image: "/image/blog/automation-efficiency.webp" },
  { key: "bi-dashboard-guide", title: "What Is a Dashboard in Business Intelligence? Complete Guide 2026", date: "2026-04-30", categories: ["bi"], excerpt: "Understand how dashboards turn scattered information into a useful business view.", href: "https://zylo-lab.com/what-is-a-dashboard-in-business-intelligence/", image: "/image/blog/bi-dashboard-guide.webp" },
  { key: "analytics-vs-bi", title: "Data Analytics vs Business Intelligence: A Complete Guide (2026)", date: "2026-04-23", categories: ["bi"], excerpt: "Compare how analytics and BI approach business questions, timing, and insight.", href: "https://zylo-lab.com/data-analytics-vs-business-intelligence/", image: "/image/blog/analytics-vs-bi.webp" },
  { key: "odoo-implementation", title: "Odoo ERP: A Complete Implementation Guide", date: "2026-01-28", categories: ["erp"], excerpt: "Follow the key considerations for introducing Odoo ERP into your organization.", href: "https://zylo-lab.com/odoo-erp-a-complete-implementation-guide/", image: "/image/blog/odoo-implementation.webp" },
  { key: "microsoft-cloud-roi", title: "Maximizing ROI with Microsoft Cloud Solutions", date: "2026-01-28", categories: ["cloud"], excerpt: "Explore cloud opportunities for improving efficiency and managing enterprise costs.", href: "https://zylo-lab.com/maximizing-roi-with-microsoft-cloud-solutions/", image: "/image/blog/microsoft-cloud-roi.webp" },
  { key: "future-of-bi", title: "The Future of Business Intelligence in 2026", date: "2026-01-28", categories: ["bi"], excerpt: "Explore the ideas and technologies shaping the next chapter of business intelligence.", href: "https://zylo-lab.com/the-future-of-business-intelligence-in-2026/", image: "/image/blog/future-of-bi.webp" },
];

export function formatDate(date) {
  return new Intl.DateTimeFormat("en", { month: "long", day: "numeric", year: "numeric", timeZone: "UTC" }).format(new Date(`${date}T12:00:00Z`));
}

export function categoryLabel(key) {
  return categories.find((category) => category.key === key)?.label || key;
}
