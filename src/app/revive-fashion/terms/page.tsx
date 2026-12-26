import type { Metadata } from "next";
import Link from "next/link";
import PolicySections from "@/components/legal/PolicySections";
import PageHeader from "@/components/ui/PageHeader";
import { reviveFashion, termsSections } from "@/content/revive-fashion";
import { site } from "@/content/site";

export const metadata: Metadata = {
  title: `${reviveFashion.name} terms of service`,
  description: `The terms for using the ${reviveFashion.name} app by ${site.legalName}: pickups, payment and your account.`,
  alternates: { canonical: reviveFashion.termsPath },
};

export default function ReviveFashionTermsPage() {
  return (
    <>
      <PageHeader
        label={reviveFashion.name}
        title="Terms of service"
        intro={
          <p>
            These terms are an agreement between you and {site.legalName} for using the {reviveFashion.name} app. Last
            updated {reviveFashion.policyUpdated}. Our{" "}
            <Link href={reviveFashion.privacyPath} className="text-accent-fg underline underline-offset-4">
              privacy policy
            </Link>{" "}
            explains how we handle your information.
          </p>
        }
      />
      <PolicySections sections={termsSections} />
    </>
  );
}
