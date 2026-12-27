const title = "Our Work: App, Web & Shopify Projects";
const description =
  "See our work in mobile app development, web applications, Shopify stores and UI/UX design from 4Vision Technologies, a software house in Bahawalpur.";

export const metadata = {
  title,
  description,
  alternates: { canonical: "/portfolio" },
  openGraph: {
    title,
    description,
    url: "/portfolio",
    siteName: "4Vision Technologies",
    type: "website",
    images: ["/favicon-512.png"],
  },
  twitter: { card: "summary", title, description, images: ["/favicon-512.png"] },
};

export default function PortfolioLayout({ children }) {
  return children;
}