import type { Metadata } from "next";
import Image from "next/image";
import ClosingCta from "@/components/home/ClosingCta";
import Commitments from "@/components/home/Commitments";
import Container from "@/components/ui/Container";
import PageHeader from "@/components/ui/PageHeader";
import SectionHeader from "@/components/ui/SectionHeader";
import { about, type TeamMember } from "@/content/about";

export const metadata: Metadata = {
  title: "About",
  description: about.intro,
  alternates: { canonical: "/about" },
};

function TeamCard({ member }: { member: TeamMember }) {
  return (
    <li>
      <div className="relative aspect-[4/5] overflow-hidden rounded-card border border-line bg-raised">
        {member.photo && (
          <Image
            src={member.photo.src}
            alt={member.name}
            width={member.photo.width}
            height={member.photo.height}
            sizes="(min-width: 1024px) 25vw, 50vw"
            className="size-full object-cover"
          />
        )}
      </div>
      <h3 className="mt-4 text-lg font-semibold tracking-tight">{member.name}</h3>
      <p className="text-sm text-fg-subtle">{member.role}</p>
    </li>
  );
}

export default function AboutPage() {
  return (
    <>
      <PageHeader label="About" title={about.title} intro={<p>{about.intro}</p>} />

      <Container className="grid gap-12 py-24 lg:grid-cols-[0.8fr_1.2fr] lg:gap-20 lg:py-32">
        <dl className="self-start border-t border-line">
          {about.facts.map((fact) => (
            <div key={fact.label} className="flex justify-between gap-6 border-b border-line py-4">
              <dt className="font-mono text-xs text-fg-subtle">{fact.label}</dt>
              <dd className="text-right text-sm">{fact.value}</dd>
            </div>
          ))}
        </dl>
        <div className="space-y-6">
          {about.story.map((paragraph) => (
            <p key={paragraph} className="font-display text-[1.35rem] leading-snug tracking-tight lg:text-[1.55rem]">
              {paragraph}
            </p>
          ))}
        </div>
      </Container>

      <section aria-labelledby="team-heading" className="pb-24 lg:pb-32">
        <Container>
          <SectionHeader id="team-heading" label="Team" title="The people you will work with" />
          <ul className="mt-12 grid grid-cols-2 gap-6 lg:grid-cols-4">
            {about.team.map((member, index) => (
              <TeamCard key={`${member.name}-${index}`} member={member} />
            ))}
          </ul>
        </Container>
      </section>

      <Commitments />
      <ClosingCta />
    </>
  );
}
