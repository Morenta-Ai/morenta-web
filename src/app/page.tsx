import type { Metadata } from "next";
import ClosingCta from "@/components/home/ClosingCta";
import Commitments from "@/components/home/Commitments";
import FaqList from "@/components/home/FaqList";
import FeaturedWork from "@/components/home/FeaturedWork";
import Hero from "@/components/home/Hero";
import Partners from "@/components/home/Partners";
import Process from "@/components/home/Process";
import ServicesIndex from "@/components/home/ServicesIndex";
import StackMarquee from "@/components/home/StackMarquee";
import { faqs } from "@/content/faqs";
import { partners } from "@/content/partners";
import { projects } from "@/content/projects";

export const metadata: Metadata = {
  alternates: { canonical: "/" },
};

export default function HomePage() {
  const [featuredProject] = projects;

  return (
    <>
      <Hero />
      <StackMarquee />
      <ServicesIndex />
      <FeaturedWork project={featuredProject} />
      <Partners partners={partners} />
      <Process />
      <Commitments />
      <FaqList faqs={faqs} />
      <ClosingCta />
    </>
  );
}
