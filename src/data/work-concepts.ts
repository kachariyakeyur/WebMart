export type ConceptCategory =
  | "All"
  | "E-commerce"
  | "Food & Hospitality"
  | "Healthcare"
  | "Education"
  | "Services"
  | "Web Apps";

export interface WorkConcept {
  id: string;
  title: string;
  subtitle: string;
  category: Exclude<ConceptCategory, "All">;
  buildLevel: string;
  summary: string;
  highlights: string[];
  visualKey:
    | "shop"
    | "restaurant"
    | "clinic"
    | "admin"
    | "coaching"
    | "realestate"
    | "salon"
    | "manufacturer";
  accentBg: string;
  featured: boolean;
}

export const workCategories: ConceptCategory[] = [
  "All",
  "E-commerce",
  "Food & Hospitality",
  "Healthcare",
  "Education",
  "Services",
  "Web Apps",
];

export const workConcepts: WorkConcept[] = [
  {
    id: "concept-boutique-shop",
    title: "Craft & Apparel Storefront",
    subtitle: "Online Shop Concept",
    category: "E-commerce",
    buildLevel: "Fullstack Website",
    summary:
      "A clean product catalog with size filters, bag drawer, WhatsApp order fallback, and a simple dashboard to update stock.",
    highlights: [
      "Category & filterable catalog",
      "WhatsApp or online checkout",
      "Admin product & order control",
    ],
    visualKey: "shop",
    accentBg: "#E8EAFD",
    featured: true,
  },
  {
    id: "concept-restaurant-menu",
    title: "Kitchen & Table Ordering",
    subtitle: "Restaurant & Café Concept",
    category: "Food & Hospitality",
    buildLevel: "Fullstack Website",
    summary:
      "Mobile-first digital menu with veg/non-veg filters, add-to-order tray, opening hours, and direct kitchen or WhatsApp ordering.",
    highlights: [
      "Fast QR & mobile menu",
      "Order tray with pickup notes",
      "Instant menu item toggles",
    ],
    visualKey: "restaurant",
    accentBg: "#F1F7DA",
    featured: true,
  },
  {
    id: "concept-clinic-booking",
    title: "Clinic Appointment Portal",
    subtitle: "Healthcare Booking Concept",
    category: "Healthcare",
    buildLevel: "Fullstack Website",
    summary:
      "A calm, readable clinic website highlighting doctor specialties, visiting hours, and a step-by-step appointment request flow.",
    highlights: [
      "Doctor & department pages",
      "Date & time slot picker",
      "Saved appointment requests",
    ],
    visualKey: "clinic",
    accentBg: "#E6F4F1",
    featured: true,
  },
  {
    id: "concept-admin-dashboard",
    title: "Business Operations Panel",
    subtitle: "Admin Dashboard Concept",
    category: "Web Apps",
    buildLevel: "Advanced Web Application",
    summary:
      "A clutter-free control room for owners to manage orders, respond to enquiries, update listings, and assign team permissions.",
    highlights: [
      "Clear daily summary cards",
      "Status updates in one click",
      "Staff roles & activity logs",
    ],
    visualKey: "admin",
    accentBg: "#18181F",
    featured: true,
  },
  {
    id: "concept-coaching-portal",
    title: "Academy Batch & Student Hub",
    subtitle: "Coaching & School Concept",
    category: "Education",
    buildLevel: "Advanced Web Application",
    summary:
      "Structured course showcase with admission enquiries, batch timetables, downloadable notes, and role-based student login.",
    highlights: [
      "Course & batch directory",
      "Student & teacher logins",
      "Notices & fee reminders",
    ],
    visualKey: "coaching",
    accentBg: "#ECEAF9",
    featured: false,
  },
  {
    id: "concept-real-estate",
    title: "Property Listings & Search",
    subtitle: "Real Estate Concept",
    category: "Services",
    buildLevel: "Fullstack Website",
    summary:
      "Modern property search with area, type, and bedroom filters, photo galleries, and one-tap site-visit requests.",
    highlights: [
      "Instant search & filters",
      "High-clarity listing cards",
      "Lead capture to WhatsApp/email",
    ],
    visualKey: "realestate",
    accentBg: "#EFECE4",
    featured: false,
  },
  {
    id: "concept-salon-booking",
    title: "Studio Grooming & Booking",
    subtitle: "Salon & Wellness Concept",
    category: "Services",
    buildLevel: "Fullstack Website",
    summary:
      "Clean service menu grouped by category with stylist selection and fast mobile booking for salons, spas, and gyms.",
    highlights: [
      "Service menu & durations",
      "Booking calendar & reminders",
      "Easy mobile navigation",
    ],
    visualKey: "salon",
    accentBg: "#F7EAE6",
    featured: false,
  },
  {
    id: "concept-manufacturer-catalog",
    title: "Industrial Spec Catalog",
    subtitle: "Manufacturer B2B Concept",
    category: "E-commerce",
    buildLevel: "Frontend + Backend",
    summary:
      "Built for textile, hardware, and factory suppliers to present product specifications cleanly and collect bulk quote requests.",
    highlights: [
      "Structured product spec sheets",
      "Bulk quote enquiry form",
      "Automated email routing",
    ],
    visualKey: "manufacturer",
    accentBg: "#E6EAF2",
    featured: false,
  },
];
