export type CapabilityValue = boolean | "optional";

export interface BuildLevel {
  id: string;
  step: number;
  name: string;
  shortName: string;
  tagline: string;
  description: string;
  bestFor: string;
  example: string;
  includes: string[];
  accent: "cream" | "lime" | "electric" | "ink" | "hybrid";
  capabilities: {
    responsivePages: CapabilityValue;
    workingFormsAndApi: CapabilityValue;
    databaseStorage: CapabilityValue;
    adminDashboard: CapabilityValue;
    loginsAndRoles: CapabilityValue;
    paymentsAndCustomLogic: CapabilityValue;
  };
}

export const buildLevels: BuildLevel[] = [
  {
    id: "frontend",
    step: 1,
    name: "Frontend Website",
    shortName: "Frontend",
    tagline: "Design and pages only",
    description:
      "Design and pages only. Best for showing your business, portfolio or landing page clearly on phones and desktops.",
    bestFor: "Business profiles, portfolios, and single-page launches",
    example:
      "A fast studio showcase or café menu site with WhatsApp and call buttons",
    includes: [
      "Custom mobile-first design",
      "Clean, fast-loading pages",
      "WhatsApp, call & email links",
      "Basic SEO & search-ready setup",
    ],
    accent: "cream",
    capabilities: {
      responsivePages: true,
      workingFormsAndApi: false,
      databaseStorage: false,
      adminDashboard: false,
      loginsAndRoles: false,
      paymentsAndCustomLogic: false,
    },
  },
  {
    id: "frontend-backend",
    step: 2,
    name: "Frontend + Backend",
    shortName: "Backend",
    tagline: "Working forms, logic, emails, API connections",
    description:
      "Everything in Frontend, plus server-side logic so your forms submit cleanly, emails arrive automatically, and external tools connect smoothly.",
    bestFor: "Service businesses, enquiries, and automated email workflows",
    example:
      "A real estate or agency site that sends instant quote emails and connects to a CRM",
    includes: [
      "Everything in Frontend Website",
      "Working contact & quote forms",
      "Automated email notifications",
      "Third-party API connections",
    ],
    accent: "lime",
    capabilities: {
      responsivePages: true,
      workingFormsAndApi: true,
      databaseStorage: false,
      adminDashboard: false,
      loginsAndRoles: false,
      paymentsAndCustomLogic: false,
    },
  },
  {
    id: "fullstack",
    step: 3,
    name: "Fullstack Website",
    shortName: "Fullstack",
    tagline: "Database-backed website with optional admin panel",
    description:
      "Combines frontend, backend, and a reliable database to save products, customers, orders, or bookings. An admin panel can be added according to your requirements.",
    bestFor: "Stores, restaurants, clinics, listings, and booking sites",
    example:
      "A clinic site saving appointment slots or a store with catalog, orders & optional admin panel",
    includes: [
      "Everything in Frontend + Backend",
      "Database for products, orders & bookings",
      "Search, filtering & dynamic pages",
      "Optional admin panel tailored to your needs",
    ],
    accent: "electric",
    capabilities: {
      responsivePages: true,
      workingFormsAndApi: true,
      databaseStorage: true,
      adminDashboard: "optional",
      loginsAndRoles: false,
      paymentsAndCustomLogic: false,
    },
  },
  {
    id: "web-app",
    step: 4,
    name: "Advanced Web Application",
    shortName: "Web App",
    tagline: "User logins, roles, dashboards, payments & custom features",
    description:
      "A complete custom software product in the browser — multiple user roles, personal dashboards, online payments, admin controls, workflows, and bespoke features.",
    bestFor: "Coaching portals, SaaS startups, marketplaces, and internal tools",
    example:
      "A coaching platform with student/teacher logins, fee payments, and attendance views",
    includes: [
      "Everything in Fullstack Website",
      "User logins & role permissions",
      "Online payments & custom workflows",
      "Dedicated dashboards & admin panel as needed",
    ],
    accent: "hybrid",
    capabilities: {
      responsivePages: true,
      workingFormsAndApi: true,
      databaseStorage: true,
      adminDashboard: true,
      loginsAndRoles: true,
      paymentsAndCustomLogic: true,
    },
  },
];

export interface ComparisonRow {
  key: keyof BuildLevel["capabilities"];
  label: string;
  helper: string;
}

export const comparisonRows: ComparisonRow[] = [
  {
    key: "responsivePages",
    label: "Mobile-first pages & design",
    helper: "Custom layout, clean speed, and basic SEO",
  },
  {
    key: "workingFormsAndApi",
    label: "Working forms, emails & APIs",
    helper: "Enquiry logic, email alerts, external tools",
  },
  {
    key: "databaseStorage",
    label: "Database storage",
    helper: "Products, customers, orders, or bookings saved",
  },
  {
    key: "adminDashboard",
    label: "Admin panel",
    helper: "Added according to your requirements to edit content & orders",
  },
  {
    key: "loginsAndRoles",
    label: "User logins & roles",
    helper: "Staff, customer, student, or member accounts",
  },
  {
    key: "paymentsAndCustomLogic",
    label: "Payments & custom workflows",
    helper: "Online checkout, portals, dashboards, automation",
  },
];
