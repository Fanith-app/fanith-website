import FanPediaView from "@/src/components/fanpedia/FanPediaView";
import type { Metadata } from "next";

/**
 * Fan Pedia hub — /fanpedia.
 *
 * The screen itself lives in FanPediaView, shared with the per-player URLs
 * (/fanpedia/cricket/player/ishan-kishan). Here it runs with no preselected player, so
 * it falls back to the #1 ranked player exactly as it always has.
 */

export const metadata: Metadata = {
  title: "Fan Pedia — Cricket Player & Team Stats | Fanith",
  description:
    "Explore player, team, league and tribe stats on Fanith Fan Pedia. Career numbers, milestones, leaderboards and trending fan posts.",
  alternates: { canonical: "https://www.fanith.com/fanpedia" },
  openGraph: {
  title: "Fan Pedia — Cricket Player & Team Stats | Fanith",
  description: "Explore player, team, league and tribe stats on Fanith Fan Pedia. Career numbers, milestones, leaderboards and trending fan posts.",
  url: "https://www.fanith.com/fanpedia",
  siteName: "Fanith",
  images: ["/assets/images/mobileImage.png"],
  locale: "en_IN",
  type: "website",
},
twitter: {
  card: "summary_large_image",
  title: "Fan Pedia — Cricket Player & Team Stats | Fanith",
  description: "Explore player, team, league and tribe stats on Fanith Fan Pedia.",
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
      "name": "Fan Pedia",
      "item": "https://www.fanith.com/fanpedia"
    }
  ]
};

export default function FanPediaPage() {
  return (
    <>
    <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{
          __html: JSON.stringify(breadcrumbSchema).replace(/</g, "\\u003c"),
        }}
      />
    <FanPediaView />
    </>
  );
}
