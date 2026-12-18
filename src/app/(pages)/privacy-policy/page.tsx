import type { Metadata } from "next";
import PrivacyPolicyContent from "./PrivacyPolicyContent";

export const metadata: Metadata = {
  title: "Privacy Policy | Fanith – Data Protection & Privacy",
  description:
    "Read Fanith’s Privacy Policy to understand how we collect, use, store, and protect your personal information when you use our cricket fan community app and website.",
  alternates: {
    canonical: "https://www.fanith.com/privacy-policy",
  },
};

const breadcrumbSchema = {
  "@context": "https://schema.org",
  "@type": "BreadcrumbList",
  "itemListElement": [
    {
      "@type": "ListItem",
      "position": 1,
      "name": "Home",
      "item": "https://www.fanith.com/"
    },
    {
      "@type": "ListItem",
      "position": 2,
      "name": "Privacy Policy",
      "item": "https://www.fanith.com/privacy-policy"
    }
  ]
};

export default function PrivacyPolicyPage() {
  return (
    <>
    <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{
          __html: JSON.stringify(breadcrumbSchema).replace(/</g, "\\u003c"),
        }}
      />
    <PrivacyPolicyContent />
    </>
  );
}
