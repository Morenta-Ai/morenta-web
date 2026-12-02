export type ProjectImage = {
  src: string;
  alt: string;
  width: number;
  height: number;
};

export type ProjectPart = {
  name: string;
  platform: string;
  description: string;
};

export type Project = {
  slug: string;
  name: string;
  headline: string;
  sector: string;
  year: string;
  summary: string;
  challenge: string;
  approach: string;
  serviceSlugs: string[];
  stack: string[];
  parts: ProjectPart[];
  highlights: string[];
  gallery: ProjectImage[];
};

const customerScreen = (name: string, alt: string): ProjectImage => ({
  src: `/work/revive/customer-${name}.webp`,
  alt,
  width: 716,
  height: 1509,
});

const collectorScreen = (name: string, alt: string): ProjectImage => ({
  src: `/work/revive/collector-${name}.webp`,
  alt,
  width: 792,
  height: 1714,
});

export const projects: Project[] = [
  {
    slug: "revive",
    name: "Revive",
    headline: "A textile recycling platform: three apps and the API behind them",
    sector: "Circular economy",
    year: "2026",
    summary:
      "Revive turns old clothes into income. A household books a doorstep pickup, a collector weighs the bag and pays them by the kilogram, and the clothes go on to be recycled or rejuvenated and sold again.",
    challenge:
      "Most used clothing is thrown away. Households have no easy way to hand it over and little reason to bother, and collectors spend more of their day finding supply than collecting it. Payment was the hardest part: if people are paid by weight, the weight has to be trusted by everyone.",
    approach:
      "We designed the service around the moment of collection. The collector weighs the bag and records it in the app, and that one reading sets the price, pays the customer and appears on the dispatch map. Readings that look wrong are held for review. Behind it, a single API serves all three apps, and automated tests check it against each app's contract on every change.",
    serviceSlugs: ["mobile-app-development", "full-stack-web-development", "ui-ux-design"],
    stack: ["Flutter", "Dart", "Next.js", "TypeScript", "ASP.NET Core", "PostgreSQL", "Vercel"],
    parts: [
      {
        name: "Customer app",
        platform: "Flutter, Android and iOS",
        description:
          "Book a pickup, follow the collector, get paid per kilogram, then redeem the balance as cash, vouchers or a donation.",
      },
      {
        name: "Collector app",
        platform: "Flutter, Android and iOS",
        description:
          "A nearby job board and map, a four-step pickup with scale or manual weighing, load tracking to the hub and daily earnings.",
      },
      {
        name: "Dispatch portal",
        platform: "Next.js web app",
        description:
          "A live map of collectors and pickups for the call centre, plus rates, the garment catalogue, donations and staff roles.",
      },
      {
        name: "Platform API",
        platform: "ASP.NET Core and PostgreSQL",
        description:
          "One server for all three apps, with each app's contract checked by automated tests on every change.",
      },
    ],
    highlights: [
      "Every pickup is weighed, priced and paid inside the app",
      "Weights that look wrong are flagged for review before payment",
      "Customers see the kilograms and emissions they have kept out of landfill",
    ],
    gallery: [
      customerScreen("schedule", "Revive customer app: choosing a pickup date"),
      customerScreen("wallet", "Revive customer app: wallet balance and transactions"),
      collectorScreen("board", "Revive collector app: nearby job board"),
      collectorScreen("weigh", "Revive collector app: weighing a bag on the scale"),
      customerScreen("impact", "Revive customer app: environmental impact summary"),
      collectorScreen("earnings", "Revive collector app: earnings overview"),
    ],
  },
];

export function getProject(slug: string): Project | undefined {
  return projects.find((project) => project.slug === slug);
}
