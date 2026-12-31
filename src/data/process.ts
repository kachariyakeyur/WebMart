export interface ProcessStep {
  number: string;
  title: string;
  summary: string;
  outcome: string;
}

export const processSteps: ProcessStep[] = [
  {
    number: "01",
    title: "Discuss",
    summary:
      "We talk about your business, who visits your site, and what you need it to do — in plain English.",
    outcome: "Clear scope & free quote",
  },
  {
    number: "02",
    title: "Design",
    summary:
      "We plan the pages and layout for phones first, then desktop, so the site feels clear and easy to use.",
    outcome: "Approved layout direction",
  },
  {
    number: "03",
    title: "Build",
    summary:
      "We code the frontend, forms, database, admin panel, or custom app features cleanly and share progress.",
    outcome: "Working preview link",
  },
  {
    number: "04",
    title: "Launch",
    summary:
      "We connect your domain, set up hosting, SSL, SEO basics, and test everything before going live.",
    outcome: "Live, fast website",
  },
  {
    number: "05",
    title: "Support",
    summary:
      "Need small edits, updates, or new features later? We stay available to help your site grow smoothly.",
    outcome: "Peace of mind after launch",
  },
];
