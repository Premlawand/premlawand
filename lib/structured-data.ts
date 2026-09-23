import { certifications } from "@/data/certifications";
import { experience } from "@/data/experience";
import { education, profile } from "@/data/profile";
import { skillCategories } from "@/data/skills";
import { siteConfig } from "@/lib/site";

export function getPersonJsonLd() {
  const sameAs = Object.values(profile.social).filter(Boolean);
  const current = experience.find((e) => e.current);

  return {
    "@context": "https://schema.org",
    "@graph": [
      {
        "@type": "Person",
        "@id": `${siteConfig.url}/#person`,
        name: profile.name,
        jobTitle: profile.title,
        description: siteConfig.description,
        url: siteConfig.url,
        image: `${siteConfig.url}/opengraph-image`,
        email: `mailto:${profile.email}`,
        telephone: profile.phone,
        address: {
          "@type": "PostalAddress",
          addressLocality: "Pune",
          addressRegion: "Maharashtra",
          addressCountry: "IN",
        },
        sameAs,
        worksFor: current ? { "@type": "Organization", name: current.company } : undefined,
        alumniOf: education.map((e) => ({ "@type": "CollegeOrUniversity", name: e.institution })),
        knowsAbout: skillCategories.flatMap((c) => c.skills.map((s) => s.name)),
        hasCredential: certifications
          .filter((c) => c.type === "certification")
          .map((c) => ({
            "@type": "EducationalOccupationalCredential",
            name: c.title,
            credentialCategory: "certificate",
            recognizedBy: { "@type": "Organization", name: c.issuer },
          })),
      },
      {
        "@type": "WebSite",
        "@id": `${siteConfig.url}/#website`,
        url: siteConfig.url,
        name: siteConfig.name,
        description: siteConfig.description,
        inLanguage: "en",
        publisher: { "@id": `${siteConfig.url}/#person` },
      },
      {
        "@type": "ProfilePage",
        "@id": `${siteConfig.url}/#profilepage`,
        url: siteConfig.url,
        name: siteConfig.title,
        mainEntity: { "@id": `${siteConfig.url}/#person` },
        isPartOf: { "@id": `${siteConfig.url}/#website` },
      },
    ],
  };
}
