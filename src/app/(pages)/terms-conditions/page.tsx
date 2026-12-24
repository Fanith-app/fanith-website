import type { Metadata } from "next";
import TermsConditionsContent from "./TermsConditionsContent";

export const metadata: Metadata = {
  title: "Terms & Conditions | Fanith – App Usage Terms",
  description:
    "Review Fanith’s Terms & Conditions to understand the rules, responsibilities, and guidelines for using our cricket fan community app, website, live fan rooms, and related services.",
  alternates: {
    canonical: "https://www.fanith.com/terms-conditions",
  },
  openGraph: {
  title: "Terms & Conditions | Fanith – App Usage Terms",
  description: "Review Fanith’s Terms & Conditions to understand the rules, responsibilities, and guidelines for using our cricket fan community app, website, live fan rooms, and related services.",
  url: "https://www.fanith.com/terms-conditions",
  siteName: "Fanith",
  images: ["/assets/images/mobileImage.png"],
  locale: "en_IN",
  type: "website",
},
twitter: {
  card: "summary_large_image",
  title: "Terms & Conditions | Fanith – App Usage Terms",
  description: "Review Fanith’s Terms & Conditions to understand the rules, responsibilities, and guidelines for using our cricket fan community app, website, live fan rooms, and related services.",
  images: ["/assets/images/mobileImage.png"],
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
      "name": "Terms & Conditions",
      "item": "https://www.fanith.com/terms-conditions"
    }
  ]
};

export default function TermsConditionsPage() {
  return (
    <>
    <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{
          __html: JSON.stringify(breadcrumbSchema).replace(/</g, "\\u003c"),
        }}
      />
    <TermsConditionsContent />
    </>
  );
}
