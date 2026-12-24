import FAQWrapper from "@/src/components/ui/FAQWrapper";
import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "Fanith FAQ – Fan Room, FanDom, App Install & Feature Help",
  description: "Got questions about Fanith? Find answers on how to download the app, join live IPL Fan Rooms, earn FanDom badges, set up your profile, and brand partnership info.",
  alternates: {
    canonical: "https://www.fanith.com/faq",
  },
  openGraph: {
  title: "Fanith FAQ – Fan Room, FanDom, App Install & Feature Help",
  description: "Got questions about Fanith? Find answers on how to download the app, join live IPL Fan Rooms, earn FanDom badges, set up your profile, and brand partnership info.",
  url: "https://www.fanith.com/faq",
  siteName: "Fanith",
  images: ["/assets/images/mobileImage.png"],
  locale: "en_IN",
  type: "website",
},
twitter: {
  card: "summary_large_image",
  title: "Fanith FAQ – Fan Room, FanDom, App Install & Feature Help",
  description: "Find answers about Fanith app installation, Fan Rooms, FanDom badges and more.",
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
      "name": "FAQ",
      "item": "https://www.fanith.com/faq"
    }
  ]
};


const faqSchema = {
  "@context": "https://schema.org",
  "@type": "FAQPage",
  "mainEntity": [
    {
      "@type": "Question",
      "name": "How do I install the Fanith app?",
      "acceptedAnswer": {
        "@type": "Answer",
        "text": "Fanith is currently web-based. Simply visit our website and sign up. Mobile apps are coming soon."
      }
    },
    {
      "@type": "Question",
      "name": "What is FanDom and how do points work?",
      "acceptedAnswer": {
        "@type": "Answer",
        "text": "FanDom rewards your engagement like chats, polls, and reactions."
      }
    },
    {
      "@type": "Question",
      "name": "How can brands collaborate with Fanith?",
      "acceptedAnswer": {
        "@type": "Answer",
        "text": "Brands can collaborate with Fanith through sponsored game rooms, branded fan challenges, exclusive content integrations, and in-app promotions tailored to sports audiences."
      }
    },
    {
      "@type": "Question",
      "name": "What types of sponsorship opportunities are available?",
      "acceptedAnswer": {
        "@type": "Answer",
        "text": "Fanith offers sponsorships such as match-day brand placements, FanDom reward sponsorships, FanPedia brand integrations, and custom campaign activations."
      }
    },
    {
      "@type": "Question",
      "name": "Can brands target specific sports or teams?",
      "acceptedAnswer": {
        "@type": "Answer",
        "text": "Yes, brands can target specific sports, leagues, teams, or fan segments to maximize relevance and engagement."
      }
    },
    {
      "@type": "Question",
      "name": "How can a brand get started?",
      "acceptedAnswer": {
        "@type": "Answer",
        "text": "Brands can reach out through our official partnership form or email us at partnerships@fanith.com to discuss collaboration opportunities."
      }
    },
    {
      "@type": "Question",
      "name": "What is FanDom?",
      "acceptedAnswer": {
        "@type": "Answer",
        "text": "FanDom is Fanith’s engagement scoring system that rewards fan activity."
      }
    },
    {
      "@type": "Question",
      "name": "How do I earn FanDom points?",
      "acceptedAnswer": {
        "@type": "Answer",
        "text": "You earn points by chatting, voting, reacting, and participating in matches."
      }
    },
    {
      "@type": "Question",
      "name": "What is FanPedia?",
      "acceptedAnswer": {
        "@type": "Answer",
        "text": "FanPedia is a sports knowledge hub with player stats and insights."
      }
    },
    {
      "@type": "Question",
      "name": "What are Fanith’s community guidelines?",
      "acceptedAnswer": {
        "@type": "Answer",
        "text": "Fanith promotes respectful fan engagement. Hate speech, harassment, spam, or abusive behavior is strictly prohibited."
      }
    },
    {
      "@type": "Question",
      "name": "How does content moderation work?",
      "acceptedAnswer": {
        "@type": "Answer",
        "text": "Content is moderated using a combination of automated tools and human review to ensure a safe and positive fan environment."
      }
    },
    {
      "@type": "Question",
      "name": "How is my data protected?",
      "acceptedAnswer": {
        "@type": "Answer",
        "text": "We follow industry-standard security practices to protect user data and ensure privacy."
      }
    },
    {
      "@type": "Question",
      "name": "Can I report inappropriate content?",
      "acceptedAnswer": {
        "@type": "Answer",
        "text": "Yes, users can report content directly within the platform, and our moderation team reviews all reports promptly."
      }
    },
    {
      "@type": "Question",
      "name": "What content is not allowed?",
      "acceptedAnswer": {
        "@type": "Answer",
        "text": "Prohibited content includes hate speech, harassment, spam, and abusive behavior."
      }
    },
    {
      "@type": "Question",
      "name": "How to report users?",
      "acceptedAnswer": {
        "@type": "Answer",
        "text": "You can report users directly within the platform or through our feedback channels."
      }
    },
    {
      "@type": "Question",
      "name": "How does moderation work?",
      "acceptedAnswer": {
        "@type": "Answer",
        "text": "Content is moderated using a combination of automated tools and human review to ensure a safe and positive fan environment."
      }
    },
    {
      "@type": "Question",
      "name": "Is my data secure?",
      "acceptedAnswer": {
        "@type": "Answer",
        "text": "We follow industry-standard security practices to protect user data and ensure privacy."
      }
    }
  ]
};

const structuredData = {
  "@context": "https://schema.org",
  "@graph": [
    breadcrumbSchema,
    faqSchema,
  ],
};


export default function Page() {
  return (
    <>
    <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{
          __html: JSON.stringify(structuredData).replace(/</g, "\\u003c"),
        }}
      />
    <FAQWrapper />
    </>
  );
}