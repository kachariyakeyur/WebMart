export interface WebsiteType {
  id: string;
  name: string;
  description: string;
  category: "Showcase" | "Commerce & Booking" | "Industry" | "Custom";
  iconName:
    | "Building2"
    | "Briefcase"
    | "Rocket"
    | "ShoppingBag"
    | "CalendarCheck"
    | "Newspaper"
    | "UtensilsCrossed"
    | "GraduationCap"
    | "Stethoscope"
    | "Home"
    | "Plane"
    | "Ticket"
    | "HeartHandshake"
    | "FolderSearch"
    | "AppWindow"
    | "RefreshCw";
  recommendedLevel: string;
}

export const websiteTypes: WebsiteType[] = [
  {
    id: "business",
    name: "Business",
    description: "Clear company overview, services, and instant contact options.",
    category: "Showcase",
    iconName: "Building2",
    recommendedLevel: "Frontend Website",
  },
  {
    id: "portfolio",
    name: "Portfolio",
    description: "Showcase work cleanly for freelancers, studios, and creators.",
    category: "Showcase",
    iconName: "Briefcase",
    recommendedLevel: "Frontend Website",
  },
  {
    id: "landing-page",
    name: "Landing Page",
    description: "Focused single page built for campaigns, launches, or enquiries.",
    category: "Showcase",
    iconName: "Rocket",
    recommendedLevel: "Frontend Website",
  },
  {
    id: "ecommerce",
    name: "E-commerce",
    description: "Product catalog, cart, checkout, orders, and WhatsApp or online pay.",
    category: "Commerce & Booking",
    iconName: "ShoppingBag",
    recommendedLevel: "Fullstack Website",
  },
  {
    id: "booking-appointment",
    name: "Booking & Appointment",
    description: "Time-slot selection, customer details, and booking confirmations.",
    category: "Commerce & Booking",
    iconName: "CalendarCheck",
    recommendedLevel: "Fullstack Website",
  },
  {
    id: "blog-news",
    name: "Blog & News",
    description: "Clean reading experience with categories, search, and easy publishing.",
    category: "Showcase",
    iconName: "Newspaper",
    recommendedLevel: "Fullstack Website",
  },
  {
    id: "restaurant-ordering",
    name: "Restaurant Ordering",
    description: "Interactive digital menu, table info, and direct or WhatsApp ordering.",
    category: "Commerce & Booking",
    iconName: "UtensilsCrossed",
    recommendedLevel: "Fullstack Website",
  },
  {
    id: "school-coaching",
    name: "School or Coaching Management",
    description: "Courses, timetables, admissions, notices, and student portals.",
    category: "Industry",
    iconName: "GraduationCap",
    recommendedLevel: "Advanced Web Application",
  },
  {
    id: "clinic",
    name: "Clinic",
    description: "Doctor profiles, treatments, timings, and easy patient appointments.",
    category: "Industry",
    iconName: "Stethoscope",
    recommendedLevel: "Fullstack Website",
  },
  {
    id: "real-estate",
    name: "Real Estate Listing",
    description: "Filterable properties, photos, map notes, and buyer enquiries.",
    category: "Industry",
    iconName: "Home",
    recommendedLevel: "Fullstack Website",
  },
  {
    id: "travel",
    name: "Travel",
    description: "Tour packages, itineraries, galleries, and custom trip enquiries.",
    category: "Industry",
    iconName: "Plane",
    recommendedLevel: "Fullstack Website",
  },
  {
    id: "event",
    name: "Event",
    description: "Schedule, speakers, venue details, and RSVP or ticket registration.",
    category: "Commerce & Booking",
    iconName: "Ticket",
    recommendedLevel: "Frontend + Backend",
  },
  {
    id: "ngo",
    name: "NGO",
    description: "Mission, programs, volunteer signup, and transparent donation flows.",
    category: "Industry",
    iconName: "HeartHandshake",
    recommendedLevel: "Frontend + Backend",
  },
  {
    id: "directory",
    name: "Directory",
    description: "Searchable listings by category, area, tags, and verified profiles.",
    category: "Custom",
    iconName: "FolderSearch",
    recommendedLevel: "Fullstack Website",
  },
  {
    id: "custom-web-app",
    name: "Custom Web App",
    description: "Tailored dashboards, portals, tools, or workflows built around you.",
    category: "Custom",
    iconName: "AppWindow",
    recommendedLevel: "Advanced Web Application",
  },
  {
    id: "redesign",
    name: "Redesign",
    description: "Refresh an outdated site for modern speed, mobile usability, and clarity.",
    category: "Custom",
    iconName: "RefreshCw",
    recommendedLevel: "Frontend Website",
  },
];
