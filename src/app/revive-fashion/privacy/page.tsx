import type { Metadata } from "next";
import Link from "next/link";
import PolicySections from "@/components/legal/PolicySections";
import PageHeader from "@/components/ui/PageHeader";
import { privacySections, reviveFashion } from "@/content/revive-fashion";
import { site } from "@/content/site";

export const metadata: Metadata = {
  title: `${reviveFashion.name} privacy policy`,
  description: `How the ${reviveFashion.name} and ${reviveFashion.collectorName} apps by ${site.legalName} collect, use and share personal information.`,
  alternates: { canonical: reviveFashion.privacyPath },
};

export default function ReviveFashionPrivacyPage() {
  return (
    <>
      <PageHeader
        label={reviveFashion.name}
        title="Privacy policy"
        intro={
          <p>
            This policy covers the {reviveFashion.name} and {reviveFashion.collectorName} apps by {site.legalName}. Last
            updated {reviveFashion.policyUpdated}. You can also read{" "}
            <Link href={reviveFashion.deleteAccountPath} className="text-accent-fg underline underline-offset-4">
              how to delete your account
            </Link>
            .
          </p>
        }
      />
      <PolicySections sections={privacySections} />
    </>
  );
}
