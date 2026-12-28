const title = "About Our Software House in Bahawalpur";
const description =
  "Meet 4Vision Technologies, a Bahawalpur software house building mobile apps, web applications and Shopify stores for local and international clients.";

export const metadata = {
  title,
  description,
  alternates: { canonical: "/about" },
  openGraph: {
    title,
    description,
    url: "/about",
    siteName: "4Vision Technologies",
    type: "website",
    images: ["/favicon-512.png"],
  },
  twitter: { card: "summary", title, description, images: ["/favicon-512.png"] },
};

export default function AboutLayout({ children }) {
  return children;
}