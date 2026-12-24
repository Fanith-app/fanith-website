import BlogPageWrapper from "@/src/components/ui/BlogPageWrapper";
import { Metadata } from "next";

export const metadata: Metadata = {
  title: "Fanith Blog – IPL Match Highlights, Fan Stories & Cricket Updates",
  description: "Read IPL match highlights, fan stories, commentary recaps, and Fanith platform news. Stay in the game with fresh cricket content from the Fanith community.",
  alternates: {
    canonical: "https://www.fanith.com/blog",
  },
  openGraph: {
  title: "Fanith Blog – IPL Match Highlights, Fan Stories & Cricket Updates",
  description: "Read IPL match highlights, fan stories, commentary recaps, and Fanith platform news. Stay in the game with fresh cricket content from the Fanith community.",
  url: "https://www.fanith.com/blog",
  siteName: "Fanith",
  images: ["/assets/images/mobileImage.png"],
  locale: "en_IN",
  type: "website",
},
twitter: {
  card: "summary_large_image",
  title: "Fanith Blog – IPL Match Highlights, Fan Stories & Cricket Updates",
  description: "Read IPL match highlights, fan stories, commentary recaps, and Fanith platform news.",
  images: ["/assets/images/mobileImage.png"],
},
}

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
      "name": "Blog",
      "item": "https://www.fanith.com/blog"
    }
  ]
};

export default function Page() {
  return (
    <>
    <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{
          __html: JSON.stringify(breadcrumbSchema).replace(/</g, "\\u003c"),
        }}
      />
    <BlogPageWrapper />
    </>
  );
}