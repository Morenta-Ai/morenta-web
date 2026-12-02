export type Partner = {
  name: string;
  href?: string;
  logo?: { src: string; width: number; height: number };
};

export const partners: Partner[] = [
  { name: "Partner one" },
  { name: "Partner two" },
  { name: "Partner three" },
  { name: "Partner four" },
  { name: "Partner five" },
  { name: "Partner six" },
];
