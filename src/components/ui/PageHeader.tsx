import type { ReactNode } from "react";
import Container from "./Container";
import SectionHeader from "./SectionHeader";

type PageHeaderProps = {
  label: string;
  title: ReactNode;
  intro?: ReactNode;
  children?: ReactNode;
};

export default function PageHeader({ label, title, intro, children }: PageHeaderProps) {
  return (
    <section className="spotlight relative overflow-hidden border-b border-line">
      <div aria-hidden className="dot-grid absolute inset-0" />
      <Container className="relative pb-16 pt-36 lg:pb-24 lg:pt-44">
        <SectionHeader as="h1" label={label} title={title} intro={intro} className="max-w-4xl" />
        {children}
      </Container>
    </section>
  );
}
