
import PrivacyPolicyContent from "./PrivacyPolicyContent";

const title = "Privacy Policy";
const description =
  "Learn how 4Vision Technologies collects, uses and protects information shared through its website and contact forms.";

export const metadata = {
  title,
  description,
  alternates: {
    canonical: "/privacy-policy",
  },
  openGraph: {
    title,
    description,
    url: "/privacy-policy",
    images: ["/favicon-512.png"],
  },
};

export default function PrivacyPolicyPage() {
  return <PrivacyPolicyContent />;
}
