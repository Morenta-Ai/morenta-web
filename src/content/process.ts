export type ProcessStage = {
  name: string;
  duration: string;
  description: string;
  deliverables: string[];
};

export type Commitment = {
  title: string;
  description: string;
};

export const processStages: ProcessStage[] = [
  {
    name: "Discover",
    duration: "1 to 2 weeks",
    description:
      "We talk to the people who will use what we build, map the problem and agree on scope, cost and timeline in writing.",
    deliverables: ["Scope document", "Fixed quote", "Delivery plan"],
  },
  {
    name: "Design",
    duration: "2 to 4 weeks",
    description:
      "Flows, wireframes and a clickable prototype, tested with real users before any production code is written.",
    deliverables: ["User flows", "Prototype", "Design system"],
  },
  {
    name: "Build",
    duration: "Two-week sprints",
    description:
      "Working software at the end of every sprint, on a staging link you can open on your own phone or laptop.",
    deliverables: ["Sprint demos", "Staging site", "Source code access"],
  },
  {
    name: "Launch and care",
    duration: "Ongoing",
    description:
      "We release to the app stores or production, watch it closely in the first weeks and keep it updated after.",
    deliverables: ["Store release", "Monitoring", "Support plan"],
  },
];

export const commitments: Commitment[] = [
  {
    title: "You own everything",
    description: "Source code, designs, domains and cloud accounts are in your name from the first day.",
  },
  {
    title: "You see progress every two weeks",
    description: "A demo you can click through, not a status report.",
  },
  {
    title: "Scope and price are written down",
    description: "We agree both before work starts, and any change is priced before it is made.",
  },
  {
    title: "One team from start to finish",
    description: "The people who scope your project are the people who design and build it.",
  },
  {
    title: "We stay after launch",
    description: "Maintenance plans keep your app secure and up to date, and bugs we introduce are ours to fix.",
  },
];
