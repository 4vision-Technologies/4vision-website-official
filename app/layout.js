import { Plus_Jakarta_Sans, Inter, Geist_Mono } from "next/font/google";
import "./globals.css";
import Navbar from "@/Components/Navbar";
import Footer from "@/Components/Footer";
import WhatsAppButton from "@/Components/WhatsAppButton";
import LoadingProvider from "@/Components/LoadingProvider";
import { BRAND } from "@/lib/data";

const plusJakarta = Plus_Jakarta_Sans({
  variable: "--font-plus-jakarta",
  subsets: ["latin"],
  display: "swap",
});

const inter = Inter({
  variable: "--font-inter",
  subsets: ["latin"],
  display: "swap",
});

const geistMono = Geist_Mono({
  variable: "--font-geist-mono",
  subsets: ["latin"],
  display: "swap",
  preload: false,
});

// Set NEXT_PUBLIC_SITE_URL to the live domain in your hosting settings.
const SITE_URL = process.env.NEXT_PUBLIC_SITE_URL || "http://localhost:3000";

const title = "Mobile, Web & Shopify Development | 4Vision Technologies";
const description =
  "4Vision Technologies builds mobile apps, web applications and Shopify stores, with UI/UX design, AI, SEO and digital marketing. Based in Bahawalpur.";

export const metadata = {
  metadataBase: new URL(SITE_URL),
  title: {
    default: title,
    template: `%s | ${BRAND.name}`,
  },
  description,
  applicationName: BRAND.name,
  openGraph: {
    title,
    description,
    siteName: BRAND.name,
    locale: "en_US",
    type: "website",
    images: [{ url: "/favicon-512.png", width: 512, height: 512, alt: `${BRAND.name} logo` }],
  },
  twitter: {
    card: "summary",
    title,
    description,
    images: ["/favicon-512.png"],
  },
  robots: { index: true, follow: true },
  icons: {
    icon: [
      { url: "/favicon-32.png?v=2", sizes: "32x32", type: "image/png" },
      { url: "/favicon-16.png?v=2", sizes: "16x16", type: "image/png" },
      { url: "/favicon-512.png?v=2", sizes: "512x512", type: "image/png" },
      { url: "/logo-icon.webp?v=2", type: "image/png" },
    ],
    shortcut: "/favicon-32.png?v=2",
    apple: "/apple-touch-icon.png?v=2",
  },
};

export const viewport = {
  width: "device-width",
  initialScale: 1,
};

const organizationJsonLd = {
  "@context": "https://schema.org",
  "@type": "Organization",
  name: BRAND.name,
  url: SITE_URL,
  logo: new URL("/logo-icon.png", SITE_URL).toString(),
  email: BRAND.email,
  telephone: BRAND.phoneRaw,
  address: {
    "@type": "PostalAddress",
    streetAddress: "Street No. 9, Satellite Town, Opposite Jamia Freedia",
    addressLocality: BRAND.city,
    addressRegion: "Punjab",
    addressCountry: "PK",
  },
  sameAs: [BRAND.linkedin, BRAND.instagram, BRAND.github],
};

// Runs before first paint so a saved dark theme never flashes light.
// Light is the default until every component supports dark mode.
const themeScript = `
try {
  if (localStorage.getItem("theme") === "dark") {
    document.documentElement.classList.add("dark");
  }
} catch (e) {}
`;

export default function RootLayout({ children }) {
  return (
    <html
      lang="en"
      className={`${plusJakarta.variable} ${inter.variable} ${geistMono.variable}`}
      data-scroll-behavior="smooth"
      suppressHydrationWarning
    >
      <head>
        <script dangerouslySetInnerHTML={{ __html: themeScript }} />
      </head>
      <body className="font-body antialiased">
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{
            __html: JSON.stringify(organizationJsonLd).replace(/</g, "\\u003c"),
          }}
        />
        <a
          href="#main-content"
          className="sr-only focus:not-sr-only focus:fixed focus:left-4 focus:top-4 focus:z-[100] focus:rounded-md focus:bg-primary focus:px-4 focus:py-2 focus:text-on-primary"
        >
          Skip to content
        </a>
        <LoadingProvider>
          <Navbar />
          <div id="main-content" tabIndex={-1} className="outline-none">
            {children}
          </div>
          <Footer />
          <WhatsAppButton />
        </LoadingProvider>
      </body>
    </html>
  );
}