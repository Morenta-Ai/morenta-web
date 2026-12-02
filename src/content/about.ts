export type TeamMember = {
  name: string;
  role: string;
  photo?: { src: string; width: number; height: number };
};

export type CompanyFact = {
  label: string;
  value: string;
};

export const about = {
  title: "Engineers who build software the way we would want it built for us",
  intro:
    "Morenta is a software company in Colombo, Sri Lanka. We design, build and maintain mobile apps, web platforms and AI systems for clients here and abroad.",
  story: [
    "We started Morenta because we kept seeing the same thing: businesses paying for software that was late, hard to change and owned by someone else. We wanted to run a studio where the client always knows what is happening, owns what they pay for and gets software that keeps working after launch.",
    "We are a small team on purpose. The people you meet at the start are the people who design and build your product, and they are still around when you need the next feature.",
  ],
  facts: [
    { label: "Registered as", value: "Morenta (Pvt) Ltd" },
    { label: "Based in", value: "Colombo, Sri Lanka" },
    { label: "Clients in", value: "Sri Lanka and abroad" },
    { label: "Focus", value: "Mobile, web and AI" },
  ] satisfies CompanyFact[],
  team: [
    { name: "Team member", role: "Co-founder" },
    { name: "Team member", role: "Co-founder" },
    { name: "Team member", role: "Co-founder" },
  ] satisfies TeamMember[],
};
