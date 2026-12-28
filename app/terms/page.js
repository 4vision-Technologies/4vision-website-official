
import TermsContent from "./TermsContent";

const title = "Terms & Conditions";
const description =
  "Read the terms that apply when you use the 4Vision Technologies website, including project proposals, content use and liability.";

export const metadata = {
  title,
  description,
  alternates: {
    canonical: "/terms",
  },
  openGraph: {
    title,
    description,
    url: "/terms",
    images: ["/favicon-512.png"],
  },
};

export default function TermsPage() {
  return <TermsContent />;
}
