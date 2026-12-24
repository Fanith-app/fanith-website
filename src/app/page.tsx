
import FanCommunity from '../components/home/FanCommunity'
import HomeBanner from '../components/home/HomeBanner'
import LiveMatchEnergy from '../components/home/LiveMatchEnergy'
import PartnersAndFeatures from '../components/home/PartnersAndFeatures'
import WhatYouCanDo from '../components/home/WhatYouCanDo'
import WhyPeopleLoveFanith from '../components/home/WhyPeopleLoveFanith'

const jsonLd = {
  '@context': 'https://schema.org',
  '@graph': [
    {
      '@type': 'Organization',
      '@id': 'https://www.fanith.com/#organization',
      'name': 'Fanith',
      'url': 'https://www.fanith.com/',
      'logo': 'https://www.fanith.com/assets/images/Fanith_Logo.png',
      'foundingDate': '2022-07-18',
      'sameAs': [
        'https://play.google.com/store/apps/details?id=com.fanithapp',
        'https://apps.apple.com/in/app/fanith/id6760101126',
        'https://www.facebook.com/people/Fanith/61585037715830/',
        'https://x.com/fanith_app/',
        'https://www.instagram.com/fanith.app/',
        'https://www.linkedin.com/showcase/fanith/'
      ]
    },
    {
      '@type': 'MobileApplication',
      '@id': 'https://www.fanith.com/#mobileapplication',
      'name': 'Fanith',
      'url': 'https://www.fanith.com/',
      'publisher': {
        '@id': 'https://www.fanith.com/#organization'
      },
      'applicationCategory': 'SocialNetworkingApplication',
      'operatingSystem': 'Android, iOS',
      'downloadUrl': [
        'https://play.google.com/store/apps/details?id=com.fanithapp',
        'https://apps.apple.com/in/app/fanith/id6760101126'
      ],
      'description':
        "Join Fanith — India's #1 cricket fan app. Chat live in IPL Fan Rooms, support your Fan Tribe, earn FanDom points, and experience every match with fans like you. Download free on Android & iOS."
    }
  ]
}

export default async function page() {
  return (
    <>
    
    <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{
          __html: JSON.stringify(jsonLd).replace(/</g, '\\u003c')
        }}
      />

    <div className="min-h-screen">
      <HomeBanner />
      <LiveMatchEnergy />
      <WhatYouCanDo />
      {/* <StadiumCTA filledPercentage={64} joinedFans={48000} /> */}
      <WhyPeopleLoveFanith />
      {/* <LaunchCountdown /> */}
      {/* <EarlyAccess /> */}
      <PartnersAndFeatures />
      {/* <HowItWorks /> */}
      <FanCommunity />

    </div>
    </>
  )
}