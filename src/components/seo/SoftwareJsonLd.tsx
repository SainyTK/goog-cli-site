import {
  LATEST_RELEASE,
  OG_IMAGE,
  REPO_URL,
  SITE_AUTHOR,
  SITE_DESCRIPTION,
  SITE_NAME,
  SITE_URL,
} from "@/constants";

const SOFTWARE_SCHEMA = {
  "@context": "https://schema.org",
  "@type": "SoftwareApplication",
  name: SITE_NAME,
  description: SITE_DESCRIPTION,
  url: SITE_URL,
  image: new URL(OG_IMAGE.url, SITE_URL).toString(),
  applicationCategory: "DeveloperApplication",
  operatingSystem: "macOS, Linux, Windows",
  softwareVersion: LATEST_RELEASE.version.replace(/^v/, ""),
  datePublished: LATEST_RELEASE.date,
  downloadUrl: `${REPO_URL}/releases`,
  codeRepository: REPO_URL,
  author: {
    "@type": "Person",
    name: SITE_AUTHOR,
    url: `https://github.com/${SITE_AUTHOR}`,
  },
  offers: { "@type": "Offer", price: "0", priceCurrency: "USD" },
};

export function SoftwareJsonLd() {
  return (
    <script
      type="application/ld+json"
      // biome-ignore lint/security/noDangerouslySetInnerHtml: JSON-LD must be emitted as raw script content
      dangerouslySetInnerHTML={{ __html: JSON.stringify(SOFTWARE_SCHEMA) }}
    />
  );
}
