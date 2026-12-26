import type { Metadata } from "next";
import Link from "next/link";
import PolicySections from "@/components/legal/PolicySections";
import PageHeader from "@/components/ui/PageHeader";
import { deleteAccountSections, reviveFashion } from "@/content/revive-fashion";
import { site } from "@/content/site";

export const metadata: Metadata = {
  title: `Delete your ${reviveFashion.name} account`,
  description: `How to delete your account in the ${reviveFashion.name} app by ${site.name}, and what happens to your information.`,
  alternates: { canonical: reviveFashion.deleteAccountPath },
};

export default function ReviveFashionDeleteAccountPage() {
  return (
    <>
      <PageHeader
        label={reviveFashion.name}
        title="Delete your account"
        intro={
          <p>
            How to delete your account in the {reviveFashion.name} app by {site.name}. Our{" "}
            <Link href={reviveFashion.privacyPath} className="text-accent-fg underline underline-offset-4">
              privacy policy
            </Link>{" "}
            explains how we handle your information.
          </p>
        }
      />
      <PolicySections sections={deleteAccountSections} />
    </>
  );
}
