export interface ExtraFeature {
  id: string;
  name: string;
  description: string;
  group: "Accounts & Control" | "Sales & Growth" | "Setup & Care";
  iconName:
    | "LayoutDashboard"
    | "UserCheck"
    | "ShieldCheck"
    | "CreditCard"
    | "MessageCircle"
    | "CalendarDays"
    | "Search"
    | "Bot"
    | "BarChart3"
    | "Globe"
    | "Server"
    | "Wrench";
}

export const extraFeatures: ExtraFeature[] = [
  {
    id: "admin-panel",
    name: "Admin Panel",
    description: "Add, edit, or remove products, pages, and enquiries without touching code.",
    group: "Accounts & Control",
    iconName: "LayoutDashboard",
  },
  {
    id: "user-login",
    name: "User Login",
    description: "Secure sign-up and sign-in for customers, members, staff, or students.",
    group: "Accounts & Control",
    iconName: "UserCheck",
  },
  {
    id: "google-login",
    name: "Google Login",
    description: "Quick one-click sign-in using an existing Google account.",
    group: "Accounts & Control",
    iconName: "ShieldCheck",
  },
  {
    id: "online-payments",
    name: "Online Payments",
    description: "Accept UPI, cards, and net banking through trusted payment gateways.",
    group: "Sales & Growth",
    iconName: "CreditCard",
  },
  {
    id: "whatsapp-ordering",
    name: "WhatsApp Ordering",
    description: "Send carts, bookings, or enquiries straight into your WhatsApp chat.",
    group: "Sales & Growth",
    iconName: "MessageCircle",
  },
  {
    id: "booking-calendar",
    name: "Booking Calendar",
    description: "Let visitors pick available dates and time slots without back-and-forth.",
    group: "Sales & Growth",
    iconName: "CalendarDays",
  },
  {
    id: "search-filters",
    name: "Search & Filters",
    description: "Help visitors find the right product, course, property, or post quickly.",
    group: "Sales & Growth",
    iconName: "Search",
  },
  {
    id: "ai-chatbot",
    name: "AI Chatbot",
    description: "Answer common customer questions and capture enquiries around the clock.",
    group: "Accounts & Control",
    iconName: "Bot",
  },
  {
    id: "analytics",
    name: "Analytics",
    description: "See which pages visitors view and where enquiries come from.",
    group: "Sales & Growth",
    iconName: "BarChart3",
  },
  {
    id: "seo",
    name: "SEO Setup",
    description: "Clean structure, meta titles, sitemaps, and speed tuning for Google.",
    group: "Setup & Care",
    iconName: "Globe",
  },
  {
    id: "domain-hosting",
    name: "Domain & Hosting Setup",
    description: "Connecting your domain name, SSL security, and reliable deployment.",
    group: "Setup & Care",
    iconName: "Server",
  },
  {
    id: "maintenance",
    name: "Maintenance",
    description: "Ongoing updates, backups, small edits, and technical support as needed.",
    group: "Setup & Care",
    iconName: "Wrench",
  },
];
