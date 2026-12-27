const title = "Contact Our Software House in Bahawalpur";
const description =
  "Contact 4Vision Technologies to discuss app, web or Shopify development, UI/UX design, AI, SEO or digital marketing. Reach us by email or WhatsApp.";

export const metadata = {
  title,
  description,
  alternates: { canonical: "/contact" },
  openGraph: {
    title,
    description,
    url: "/contact",
    siteName: "4Vision Technologies",
    type: "website",
    images: ["/favicon-512.png"],
  },
  twitter: { card: "summary", title, description, images: ["/favicon-512.png"] },
};

export default function ContactLayout({ children }) {
  return children;
}