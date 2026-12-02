import ButtonLink from "@/components/ui/ButtonLink";
import PageHeader from "@/components/ui/PageHeader";

export default function NotFound() {
  return (
    <PageHeader
      label="404"
      title="We could not find that page"
      intro={<p>It may have moved, or the link may be mistyped. These will get you back on track.</p>}
    >
      <div className="mt-10 flex flex-wrap gap-3">
        <ButtonLink href="/" withArrow>
          Go to the home page
        </ButtonLink>
        <ButtonLink href="/#contact" variant="secondary">
          Contact us
        </ButtonLink>
      </div>
    </PageHeader>
  );
}
