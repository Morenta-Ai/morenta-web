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
    <section className="on-night bg-night text-mist">
      <Container className="pb-16 pt-14 lg:pb-24 lg:pt-20">
        <SectionHeader as="h1" surface="night" label={label} title={title} intro={intro} className="max-w-4xl" />
        {children}
      </Container>
    </section>
  );
}
