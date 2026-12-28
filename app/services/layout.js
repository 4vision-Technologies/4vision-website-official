import { BRAND, DETAILED_SERVICES } from "@/lib/data";

const title = "App, Web, Shopify & SEO Services | 4Vision Technologies";
const description =
  "Mobile and web app development, Figma UI/UX, AI, vibe coding, Shopify, SEO and digital marketing from 4Vision Technologies in Bahawalpur.";

export const metadata = {
  title,
  description,
  alternates: { canonical: "/services" },
  openGraph: {
    title,
    description,
    url: "/services",
    siteName: BRAND.name,
    type: "website",
  },
  twitter: { card: "summary", title, description },
};

const jsonLd = {
  "@context": "https://schema.org",
  "@type": "ItemList",
  itemListElement: DETAILED_SERVICES.map((service, i) => ({
    "@type": "ListItem",
    position: i + 1,
    item: {
      "@type": "Service",
      name: service.title,
      provider: { "@type": "Organization", name: BRAND.name },
    },
  })),
};

export default function ServicesLayout({ children }) {
  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{
          __html: JSON.stringify(jsonLd).replace(/</g, "\\u003c"),
        }}
      />
      {children}
    </>
  );
}