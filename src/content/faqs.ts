export type Faq = {
  question: string;
  answer: string;
};

export const faqs: Faq[] = [
  {
    question: "How much does a project cost?",
    answer:
      "It depends on scope. After a short call we send a written, fixed quote, so you know the full cost before anything starts.",
  },
  {
    question: "How long does it take?",
    answer:
      "A marketing website usually takes three to six weeks. A first version of a mobile app or web platform usually takes two to four months.",
  },
  {
    question: "Do you work with clients outside Sri Lanka?",
    answer:
      "Yes. We work remotely with clients abroad, and our hours overlap with Europe, the Middle East, Asia and Australia.",
  },
  {
    question: "Who owns the code?",
    answer: "You do. The repositories, designs and accounts are yours from the first day of the project.",
  },
  {
    question: "Can you take over an existing app?",
    answer:
      "Yes. We start with a short code and infrastructure review, then tell you plainly what we would keep, fix or rebuild.",
  },
  {
    question: "Do you offer support after launch?",
    answer:
      "Yes. Monthly maintenance plans cover updates, security patches, monitoring and small improvements.",
  },
];
