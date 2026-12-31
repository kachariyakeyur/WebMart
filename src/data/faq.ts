export interface FaqItem {
  id: string;
  question: string;
  answer: string;
}

export const faqItems: FaqItem[] = [
  {
    id: "pricing",
    question: "Why are there no fixed prices on this website?",
    answer:
      "Every business needs a different mix of pages, features, and complexity. A one-page launch site and a custom web app take very different work. Tell us what you need and you will get a clear, free quote tailored to your exact scope.",
  },
  {
    id: "which-level",
    question: "I am not sure which build level I need. Can you help?",
    answer:
      "Yes. You do not need to know technical terms. Use the Plan Your Website page or message us on WhatsApp with what your business does, and we will recommend the simplest level that solves your problem.",
  },
  {
    id: "edit-myself",
    question: "Can I update text, products, or photos myself later?",
    answer:
      "Yes. An admin panel can be added to a Fullstack Website or Advanced Web Application based on your requirements, giving you a private dashboard to add, edit, or delete content, products, and enquiries yourself without coding.",
  },
  {
    id: "timeline",
    question: "How long does a website take to build?",
    answer:
      "It depends on the build level and how quickly content is ready. Simple Frontend sites take much less time than custom databases or web applications. We will share a realistic schedule with your free quote before work starts.",
  },
  {
    id: "redesign",
    question: "Can you redesign my existing website or add features to it?",
    answer:
      "Yes. Whether your current site looks dated, loads slowly on phones, or needs booking, WhatsApp ordering, or an admin panel, we can plan a clean redesign or upgrade.",
  },
  {
    id: "domain-hosting",
    question: "Do you help with domain names and hosting?",
    answer:
      "Yes. We can help you pick and connect your domain name, set up HTTPS security, and deploy your website so everything runs smoothly — and keep ownership clearly in your name.",
  },
  {
    id: "outside-surat",
    question: "I am not in Surat. Can we still work together?",
    answer:
      "Yes. We are based in Surat and work comfortably over WhatsApp, phone, and email with businesses anywhere.",
  },
  {
    id: "privacy-planner",
    question: "Does the Plan Your Website form store my details?",
    answer:
      "No. This website has no backend or database of its own. Nothing you select or type is saved on a server — it simply prepares a message for you to send via WhatsApp or your own email app.",
  },
];
