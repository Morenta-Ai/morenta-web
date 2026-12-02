import type { Faq } from "./faqs";

export type Offering = {
  title: string;
  description: string;
};

export type Service = {
  slug: string;
  title: string;
  shortTitle: string;
  summary: string;
  intro: string;
  deliverables: string[];
  offerings: Offering[];
  stack: string[];
  questions: Faq[];
};

export const services: Service[] = [
  {
    slug: "mobile-app-development",
    title: "Mobile App Development",
    shortTitle: "Mobile apps",
    summary:
      "Android and iOS apps from one Flutter codebase, built to work on patchy connections and older phones.",
    intro:
      "We build Android and iOS apps from a single Flutter codebase, so you pay for one app instead of two and both platforms get every update on the same day.",
    deliverables: ["Flutter", "Android and iOS", "Offline-ready", "Store release"],
    offerings: [
      {
        title: "Customer apps",
        description: "Booking, ordering, loyalty and payments, designed for people who will open the app once a week.",
      },
      {
        title: "Field and staff apps",
        description: "Job boards, maps, checklists and photo capture for teams who work away from a desk.",
      },
      {
        title: "Offline first",
        description: "Apps that keep working on a weak signal and sync when the connection comes back.",
      },
      {
        title: "Store release and upkeep",
        description: "App Store and Google Play listings, review submissions and updates for new OS versions.",
      },
    ],
    stack: ["Flutter", "Dart", "Riverpod", "Firebase", "Google Maps", "REST and GraphQL APIs"],
    questions: [
      {
        question: "Why Flutter instead of separate native apps?",
        answer:
          "One codebase means one team, one set of tests and the same features on both platforms. For most business apps the result is indistinguishable from native.",
      },
      {
        question: "Will you publish the app for us?",
        answer:
          "Yes. We prepare the store listings and handle review, but the developer accounts are registered in your name.",
      },
    ],
  },
  {
    slug: "full-stack-web-development",
    title: "Full Stack Web Development",
    shortTitle: "Web platforms",
    summary:
      "Customer portals, admin dashboards and the APIs behind them, from the database schema to the deployed site.",
    intro:
      "We build the whole web stack: the site your customers see, the dashboard your staff use and the API and database that hold it together.",
    deliverables: ["Next.js", "ASP.NET Core", "PostgreSQL", "Cloud hosting"],
    offerings: [
      {
        title: "Company websites",
        description: "Fast, accessible marketing sites that your team can update without calling a developer.",
      },
      {
        title: "Portals and dashboards",
        description: "Admin panels, call-centre tools and customer portals with roles and audit trails.",
      },
      {
        title: "APIs and integrations",
        description: "Payment gateways, SMS, maps and the systems you already use, connected through a documented API.",
      },
      {
        title: "Hosting and DevOps",
        description: "Automated tests, deploys and monitoring on Vercel, AWS or Azure, set up in your accounts.",
      },
    ],
    stack: ["Next.js", "React", "TypeScript", "ASP.NET Core", "Node.js", "PostgreSQL", "Vercel", "AWS"],
    questions: [
      {
        question: "Can you work with our existing system?",
        answer:
          "Usually, yes. We review it first and then integrate with it, extend it or replace it in stages, whichever costs you less.",
      },
      {
        question: "Where will the site be hosted?",
        answer:
          "In cloud accounts you own. We recommend a host based on traffic, budget and where your customers are.",
      },
    ],
  },
  {
    slug: "seo",
    title: "SEO",
    shortTitle: "SEO",
    summary:
      "Technical SEO, site speed and content structure, so the people searching for what you sell can find you.",
    intro:
      "Most SEO problems are engineering problems: slow pages, missing metadata and content search engines cannot read. We fix those first, then help you grow from there.",
    deliverables: ["Technical audit", "Core Web Vitals", "Structured data", "Reporting"],
    offerings: [
      {
        title: "Technical audit",
        description: "Crawl errors, indexing, redirects, metadata and duplicate content, with a ranked list of fixes.",
      },
      {
        title: "Speed and Core Web Vitals",
        description: "Faster loading and smoother pages, which search engines and visitors both reward.",
      },
      {
        title: "Structured data and local SEO",
        description: "Schema markup and Google Business Profile setup, so you show up for local searches.",
      },
      {
        title: "Monthly reporting",
        description: "Rankings, traffic and enquiries in a short report you can read in five minutes.",
      },
    ],
    stack: ["Google Search Console", "Google Analytics", "PageSpeed Insights", "Schema.org", "Ahrefs"],
    questions: [
      {
        question: "How soon will we see results?",
        answer:
          "Technical fixes often show within weeks. Ranking for competitive searches usually takes three to six months of steady work.",
      },
      {
        question: "Do you guarantee first place on Google?",
        answer: "No one honestly can. We commit to the work and report on what it changes.",
      },
    ],
  },
  {
    slug: "ui-ux-design",
    title: "UI/UX Design",
    shortTitle: "UI/UX design",
    summary:
      "Research, flows and interface design that we test with real users before a line of production code is written.",
    intro:
      "Good design is cheaper than rework. We talk to your users, sketch the flows, then test a clickable prototype before anyone writes production code.",
    deliverables: ["User research", "Wireframes", "Design systems", "Prototypes"],
    offerings: [
      {
        title: "User research",
        description: "Interviews and reviews of how people use your product today, summarised into clear priorities.",
      },
      {
        title: "Flows and wireframes",
        description: "Every screen and state mapped out, including errors and empty states that are easy to forget.",
      },
      {
        title: "Interface design",
        description: "Polished screens for web and mobile, built on a design system your developers can reuse.",
      },
      {
        title: "Prototypes and testing",
        description: "Clickable prototypes put in front of real users, with changes made before the build starts.",
      },
    ],
    stack: ["Figma", "FigJam", "Maze", "Design tokens", "WCAG 2.2"],
    questions: [
      {
        question: "Can you design for an app another team will build?",
        answer: "Yes. We hand over Figma files, a design system and specs that any competent team can build from.",
      },
      {
        question: "Do you design for accessibility?",
        answer: "Yes. Colour contrast, text sizes and keyboard use are checked against WCAG 2.2 AA as we design.",
      },
    ],
  },
  {
    slug: "ai-and-robotics",
    title: "AI & Robotics",
    shortTitle: "AI & robotics",
    summary:
      "Assistants, document automation, computer vision and connected hardware that take repetitive work off your team.",
    intro:
      "We use AI where it saves real time: answering routine questions, reading documents, checking images and running machines. Each project starts with a small pilot so you can measure the gain before you invest more.",
    deliverables: ["LLM assistants", "Computer vision", "Automation", "IoT and robotics"],
    offerings: [
      {
        title: "Assistants and chatbots",
        description: "Assistants that answer from your own documents and hand over to a person when they should.",
      },
      {
        title: "Document automation",
        description: "Invoices, forms and reports read, checked and entered into your systems without retyping.",
      },
      {
        title: "Computer vision",
        description: "Counting, inspection and recognition from cameras or photos, on a server or on the device.",
      },
      {
        title: "Robotics and IoT",
        description: "Sensors, controllers and dashboards for machines, with the firmware and software to run them.",
      },
    ],
    stack: ["Python", "Claude and OpenAI APIs", "LangGraph", "OpenCV", "PyTorch", "ROS 2", "Raspberry Pi"],
    questions: [
      {
        question: "Is our data safe with an AI system?",
        answer:
          "We choose providers that do not train on your data, keep processing in the region you need and log what the system does.",
      },
      {
        question: "How do we know it will work before we commit?",
        answer: "We start with a short pilot on your real data and agree beforehand on what success looks like.",
      },
    ],
  },
];

export function getService(slug: string): Service | undefined {
  return services.find((service) => service.slug === slug);
}
