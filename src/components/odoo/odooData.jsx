// The supplied Zylo guide exposes its title and brief implementation introduction.
// This page adds original implementation-planning copy and a module overview
// grounded in https://www.odoo.com/page/all-apps and Odoo's implementation guide.
export const capabilities = [
  { key: "processes", title: "Process discovery", label: "Begin with the way you work", text: "Map the handovers, recurring tasks, and information your teams rely on before choosing the setup.", focus: ["Business workflows", "Process owners", "Scope priorities"], icon: "search" },
  { key: "configuration", title: "Configuration & connections", label: "Shape the shared system", text: "Explore the standard apps, define the required configuration, and identify the connections that need a closer look.", focus: ["App selection", "Access design", "Integration scope"], icon: "route" },
  { key: "migration", title: "Data preparation & migration", label: "Give the records a clear path", text: "Plan what to bring across, who owns each dataset, and how your team will validate the imported information.", focus: ["Record mapping", "Data preparation", "Validation"], icon: "layers" },
  { key: "adoption", title: "Training & adoption", label: "Bring people into the process", text: "Give key users time to test real scenarios, learn the workflows, and prepare their teams for the transition.", focus: ["User testing", "Role-based learning", "Handover planning"], icon: "people" },
];

export const delivery = [
  { key: "discover", title: "Discover", text: "Understand your goals, existing processes, and the people who will help shape the implementation.", output: "Process map & agreed priorities" },
  { key: "design", title: "Design", text: "Define the initial app scope, responsibilities, data requirements, and the workflows to validate.", output: "Scope, ownership & solution outline" },
  { key: "configure", title: "Configure", text: "Set up the selected apps, prepare the records, and work through the required connections in manageable cycles.", output: "Configured workflows & migration trials" },
  { key: "validate", title: "Validate", text: "Test everyday scenarios with key users, review the imported records, and prepare practical training.", output: "User validation & launch preparation" },
  { key: "launch", title: "Launch", text: "Agree on the transition, make support responsibilities clear, and collect feedback for the next improvement cycle.", output: "Go-live plan & ongoing ownership" },
];

export const modules = [
  { key: "sales", label: "Sales & CRM", title: "Connect the customer conversation with the next action.", text: "Use CRM and Sales as a starting point for mapping the customer-facing work your team wants to bring together.", apps: ["CRM", "Sales"], topics: ["Opportunity management", "Sales workflows", "Shared customer information"], icon: "target" },
  { key: "inventory", label: "Inventory & purchase", title: "Bring stock and purchasing into the same discussion.", text: "Map your replenishment, purchasing, and inventory processes before agreeing on the operational setup.", apps: ["Inventory", "Purchase"], topics: ["Product and stock records", "Purchasing workflows", "Operational handovers"], icon: "layers" },
  { key: "accounting", label: "Accounting", title: "Give financial workflows a connected foundation.", text: "Review the records, approvals, and local requirements with your finance team as part of the implementation scope.", apps: ["Accounting", "Invoicing"], topics: ["Finance process mapping", "Record preparation", "Roles and review responsibilities"], icon: "bars" },
  { key: "manufacturing", label: "Manufacturing", title: "Map the work between planning and production.", text: "Bring the production team into discovery so the proposed setup reflects how work moves through your business.", apps: ["Manufacturing", "Inventory"], topics: ["Production workflows", "Materials and product records", "User validation scenarios"], icon: "route" },
  { key: "projects", label: "Projects & services", title: "A clearer connection between teams and delivery.", text: "Explore how project work, time, and customer requests should fit into the shared business system.", apps: ["Project", "Timesheets", "Helpdesk"], topics: ["Team responsibilities", "Project handovers", "Service delivery workflows"], icon: "people" },
  { key: "commerce", label: "Website & commerce", title: "Bring the digital storefront into the bigger picture.", text: "Consider the website, online sales, and in-person selling workflows alongside the operational apps they depend on.", apps: ["Website", "eCommerce", "Point of Sale"], topics: ["Customer-facing workflows", "Product information", "Sales and operational connections"], icon: "trend" },
];

export const readiness = [
  { key: "owners", title: "Name the process owners", text: "Identify the people who can explain the work and validate the proposed setup." },
  { key: "scope", title: "Agree on the first scope", text: "Separate the initial launch needs from improvements that can follow." },
  { key: "records", title: "Review the existing records", text: "Identify sources, duplicates, missing information, and who will prepare each dataset." },
  { key: "connections", title: "List the systems that stay", text: "Note the applications and operational tools that still need to connect." },
  { key: "scenarios", title: "Choose real test scenarios", text: "Use everyday business examples to check the workflows with key users." },
  { key: "people", title: "Make time for the team", text: "Plan participation in workshops, testing, training, and the transition." },
];

export const faqs = [
  { question: "Where should an Odoo implementation begin?", answer: "Start with the business goals and the work behind them. Map the current processes, choose the first priorities, and involve the people who can validate the future setup." },
  { question: "Which Odoo apps should we choose?", answer: "Use your processes to guide the selection. Odoo offers apps across areas such as CRM, Sales, Inventory, Accounting, Manufacturing, and Projects. Agree on the fit and initial scope during discovery." },
  { question: "Can we bring information from existing systems?", answer: "Plan the migration around the records your team needs. Identify sources and owners, prepare the information, test the import approach, and agree on how users will validate the result." },
  { question: "Does every workflow need custom development?", answer: "Explore standard apps and configuration first. Document any remaining gaps and consider their business value, maintenance, and impact on the implementation before deciding on custom work." },
  { question: "How should we prepare users for the transition?", answer: "Involve key users throughout the project. Test realistic scenarios, provide role-specific learning, document the agreed workflows, and make support responsibilities clear before launch." },
  { question: "What determines the timeline and budget?", answer: "The selected apps, process complexity, data preparation, connections, and team availability all affect the plan. Establish the scope and responsibilities before agreeing on delivery expectations." },
];
