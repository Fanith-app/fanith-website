// "use client";

import Banner from "@/src/components/common/Banner";
import CenteredCTA from "@/src/components/common/ExperienceFanith";
import HowItWorks from "@/src/components/home/HowItWorks";
import LiveMatchEnergy from "@/src/components/home/LiveMatchEnergy";
import { Metadata } from "next";

export const metadata: Metadata = {
  title: "Fanith Features – Fan Room, FanPedia, FanDom & Live Match Chat",
  description: "Explore Fanith's features — live IPL match chat rooms, real-time polls, FanPedia player stats, FanDom badges, and Fan Tribe leaderboards. Everything a cricket fan needs in one app.",
  alternates: {
    canonical: "https://www.fanith.com/features",
  },
  openGraph: {
  title: "Fanith Features – Fan Room, FanPedia, FanDom & Live Match Chat",
  description: "Explore Fanith's features — live IPL match chat rooms, real-time polls, FanPedia player stats, FanDom badges, and Fan Tribe leaderboards. Everything a cricket fan needs in one app.",
  url: "https://www.fanith.com/features",
  siteName: "Fanith",
  images: ["/assets/images/mobileImage.png"],
  locale: "en_IN",
  type: "website",
},
twitter: {
  card: "summary_large_image",
  title: "Fanith Features – Fan Room, FanPedia, FanDom & Live Match Chat",
  description: "Explore Fanith's features — live IPL match chat rooms, real-time polls, FanPedia player stats, FanDom badges, and Fan Tribe leaderboards.",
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
      "name": "Features",
      "item": "https://www.fanith.com/features"
    }
  ]
};

const mobileApplicationJsonLd = {
  '@context': 'https://schema.org',
  '@type': 'MobileApplication',
  '@id': 'https://www.fanith.com/#mobileapplication',
  'name': 'Fanith',
  'url': 'https://fanith.com/',
  'applicationCategory': 'SocialNetworkingApplication',
  'operatingSystem': 'Android, iOS',
  'downloadUrl': [
    'https://play.google.com/store/apps/details?id=com.fanithapp',
    'https://apps.apple.com/in/app/fanith/id6760101126'
  ],
  'description': "Join Fanith — India's #1 cricket fan app. Chat live in IPL Fan Rooms, support your Fan Tribe, earn FanDom points, and experience every match with fans like you. Download free on Android & iOS."
};

export default function FeaturesPage() {
  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{
          __html: JSON.stringify(breadcrumbSchema).replace(/</g, "\\u003c"),
        }}
      />
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{
          __html: JSON.stringify(mobileApplicationJsonLd)
        }}
      />
      <main className="w-full bg-[linear-gradient(121deg,rgba(158,29,29,0)_-23.79%,#0E0E0E_18.36%,#0E0E0E_79.09%,rgba(158,29,29,0)_124.81%)]">
      <Banner
        title="The Ultimate Experience for Every Sports Fan"
        description="Explore everything Fanith offers — from live match chat rooms to FanDom rewards and FanPedia player insights."
        backgroundImage="/assets/images/Features-Banner-Image.webp"
        // bottomcurve="lg:h-150 lg:[clip-path:ellipse(80%_90%_at_50%_0%)]"
        ctaText="Download App"
        ctaLink="/join-beta"
      />

      {/* ================= FEATURE TABS SECTION ================= */}
      {/* <Suspense fallback={<div className="text-center py-12">Loading...</div>}>
        <FeatureTabs />
      </Suspense> */}

      <LiveMatchEnergy />

      {/* <HighlightCards
        items={[
          {
            title: "Pick Your Team",
            description: "Chat instantly during every match.",
            image: "/assets/images/pickteam.jpg",
          },
          {
            title: "Engage Live",
            description: "Explore FanPedia stats & insights.",
            image: "/assets/images/engagelive.jpg",
          },
          {
            title: "Compete & Rise",
            description: "Build your FanDom score and unlock rewards.",
            image: "/assets/images/coin.jpg",
          },
        ]}
      /> */}

      <HowItWorks />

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
  );
}