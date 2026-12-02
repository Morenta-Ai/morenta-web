import { services } from "@/content/services";
import { site } from "@/content/site";

/** Serialises structured data so it cannot close the surrounding script tag. */
function toJsonLd(data: object): string {
  return JSON.stringify(data).replaceAll("<", "\\u003c");
}

export default function OrganizationJsonLd() {
  const data = {
    "@context": "https://schema.org",
    "@type": "ProfessionalService",
    name: site.name,
    legalName: site.legalName,
    url: site.url,
    email: site.email,
    logo: new URL("/icon.svg", site.url).toString(),
    description: site.description,
    address: { "@type": "PostalAddress", addressLocality: "Colombo", addressCountry: "LK" },
    areaServed: "Worldwide",
    knowsAbout: services.map((service) => service.title),
  };

  return <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: toJsonLd(data) }} />;
}
