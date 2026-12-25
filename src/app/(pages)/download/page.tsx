// "use client";

import DownloadBanner from '@/src/components/common/DownlaodBanner';
import DownloadHowItWorks from '@/src/components/common/DownloadHowItWorks';
import DownloadSecondSection from '@/src/components/common/DownloadSecondSection';
import CenteredCTA from '@/src/components/common/ExperienceFanith';
import { Metadata } from 'next';

export const metadata: Metadata = {
  title: "Download Fanith App – Live Cricket Fan Chat for Android & iOS",
  description: "Download the Fanith app on Android or iOS. Join live IPL Fan Rooms, chat with cricket fans in real time, earn badges, and never miss a match moment. Free to download.",
  alternates: {
    canonical: "https://www.fanith.com/download",
  },
  openGraph: {
  title: "Download Fanith App – Live Cricket Fan Chat for Android & iOS",
  description: "Download the Fanith app on Android or iOS. Join live IPL Fan Rooms, chat with cricket fans in real time, earn badges, and never miss a match moment. Free to download.",
  url: "https://www.fanith.com/download",
  siteName: "Fanith",
  images: ["/assets/images/mobileImage.png"],
  locale: "en_IN",
  type: "website",
},
twitter: {
  card: "summary_large_image",
  title: "Download Fanith App – Live Cricket Fan Chat for Android & iOS",
  description: "Download Fanith on Android or iOS and join live cricket fan rooms.",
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
      "name": "Download",
      "item": "https://www.fanith.com/download"
    }
  ]
};

const page = () => {
  return (
    <>
    <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{
          __html: JSON.stringify(breadcrumbSchema).replace(/</g, "\\u003c"),
        }}
      />
    <main className='w-full'>
      <DownloadBanner
        title="Download the Fanith Cricket Fan App"
        description="Follow the match, chat live, and share moments — all in one place."
        backgroundImage="/assets/images/download-banner.webp"
      />

      <DownloadSecondSection
        image="/assets/images/download-second-section.webp"
      />

      <DownloadHowItWorks />

      <CenteredCTA
        title={
          <>
            Ready to watch matches the{" "}
            <span className="text-[#960018]">Fanith</span> way?
          </>
        }
        description="Explore everything Fanith offers — from live match chat rooms to FanDom rewards and FanPedia player insights."
      />

    </main>
    </>
  )
}

export default page