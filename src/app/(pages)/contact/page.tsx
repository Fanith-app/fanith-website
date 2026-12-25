import Banner from '@/src/components/common/Banner'
import SupportTabs from '@/src/components/SupportTabs'
import { Metadata } from 'next'
import { Suspense } from 'react'

export const metadata: Metadata = {
  title: "Contact Fanith – Support, Partnerships & Brand Sponsorships",
  description: "Reach out to the Fanith team for app support, brand partnerships, or sponsorship opportunities. We're here to help cricket fans and partners alike.",
  alternates: {
    canonical: "https://www.fanith.com/contact",
  },
  openGraph: {
  title: "Contact Fanith – Support, Partnerships & Brand Sponsorships",
  description: "Reach out to the Fanith team for app support, brand partnerships, or sponsorship opportunities. We're here to help cricket fans and partners alike.",
  url: "https://www.fanith.com/contact",
  siteName: "Fanith",
  images: ["/assets/images/mobileImage.png"],
  locale: "en_IN",
  type: "website",
},
twitter: {
  card: "summary_large_image",
  title: "Contact Fanith – Support, Partnerships & Brand Sponsorships",
  description: "Contact Fanith for app support, partnerships and sponsorship opportunities.",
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
      "name": "Contact",
      "item": "https://www.fanith.com/contact"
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
    <main className='w-full space-y-8'>
      <div className="relative  ">
        {/* Keep the Banner content above the glow */}
        <div className="relative z-10"></div>
        <Banner
          title="Contact Fanith for Support & Partnerships"
          description="Whether you have product questions, need support, or want to partner with us, feel free to reach out."
          backgroundImage="/assets/images/contact-us.webp"
          // ctaText="Join Beta"
          // ctaLink="/join-beta"
          bottomcurve='lg:h-150 lg:[clip-path:ellipse(70%_90%_at_50%_0%)]  '
        />


        {/* Full-width curved glow element (Tailwind only) */}
        {/* <div
          aria-hidden
          className={
            "pointer-events-none absolute left-1/2 -translate-x-1/2 -bottom-10 " +
            "lg:w-200 xl:w-250 2xl:w-300 max-w-none h-60 rounded-t-[100%] " +
            "bg-[radial-gradient(ellipse_at_50%_0%,rgba(160,16,16,0.88)_0%,rgba(128,12,12,0.6)_30%,rgba(96,10,10,0.25)_55%,transparent_85%)] " +
            "blur-[30px] z-0" + "overflow-hidden"
          }
        /> */}

      </div>

      <Suspense fallback={<div className="text-center py-12">Loading...</div>}>
        <SupportTabs />
      </Suspense>
    </main>
    </>
  )
}

export default page