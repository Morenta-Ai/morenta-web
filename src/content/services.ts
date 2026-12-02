export type Service = {
  slug: string;
  title: string;
  summary: string;
  deliverables: string[];
};

export const services: Service[] = [
  {
    slug: "mobile-app-development",
    title: "Mobile App Development",
    summary:
      "Android and iOS apps from one Flutter codebase, built to work on patchy connections and older phones.",
    deliverables: ["Flutter", "Android and iOS", "Offline-ready", "Store release"],
  },
  {
    slug: "full-stack-web-development",
    title: "Full Stack Web Development",
    summary:
      "Customer portals, admin dashboards and the APIs behind them, from the database schema to the deployed site.",
    deliverables: ["Next.js", "ASP.NET Core", "PostgreSQL", "Cloud hosting"],
  },
  {
    slug: "seo",
    title: "SEO",
    summary:
      "Technical SEO, site speed and content structure, so the people searching for what you sell can find you.",
    deliverables: ["Technical audit", "Core Web Vitals", "Structured data", "Reporting"],
  },
  {
    slug: "ui-ux-design",
    title: "UI/UX Design",
    summary:
      "Research, flows and interface design that we test with real users before a line of production code is written.",
    deliverables: ["User research", "Wireframes", "Design systems", "Prototypes"],
  },
  {
    slug: "ai-and-robotics",
    title: "AI & Robotics",
    summary:
      "Assistants, document automation, computer vision and connected hardware that take repetitive work off your team.",
    deliverables: ["LLM assistants", "Computer vision", "Automation", "IoT and robotics"],
  },
];
