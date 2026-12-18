import type { Metadata } from "next";
import { Geist, Geist_Mono, Kanit } from "next/font/google";
import Script from "next/script";
import { ToastContainer } from 'react-toastify';
import 'react-toastify/dist/ReactToastify.css';
import Footer from "../components/layout/Footer";
import Header from "../components/layout/Header";
import { CenterPopupProvider } from "../context/CenterPopupContext";
import "./globals.css";

const geistSans = Geist({
  variable: "--font-geist-sans",
  subsets: ["latin"],
});

const geistKanit = Kanit({
  variable: "--font-geist-kanit",
  subsets: ["latin"],
  weight: ["300", "400", "500", "600", "700", "800", "900"],
});

const geistMono = Geist_Mono({
  variable: "--font-geist-mono",
  subsets: ["latin"],
});

export const metadata: Metadata = {
  title: "Fanith – Live IPL Fan Rooms, Chat & Cricket Fan Community App",
  description: "Join Fanith — India's #1 cricket fan app. Chat live in IPL Fan Rooms, support your Fan Tribe, earn FanDom points, and experience every match with fans like you. Download free on Android & iOS.",
  icons: {
    icon: "/favicon.ico",
  },
  openGraph: {
    title: "Fanith – Live IPL Fan Rooms, Chat & Cricket Fan Community App",
    description:
      "Join Fanith and experience live IPL fan rooms, cricket chats, FanDom points, FanPedia and an engaging cricket fan community.",
    url: "https://www.fanith.com/",
    siteName: "Fanith",
    images: [
      {
        url: "assets/images/mobileImage.png",
        width: 1200,
        height: 630,
        alt: "Fanith Cricket Fan Community App",
      },
    ],
    locale: "en_IN",
    type: "website",
  },
  twitter: {
    card: "summary_large_image",
    title: "Fanith – Live IPL Fan Rooms, Chat & Cricket Fan Community App",
    description:
      "Join Fanith for live IPL fan rooms, cricket chats, FanDom points and an exciting cricket fan community.",
    images: [
      "assets/images/mobileImage.png",
    ],
  },
  alternates: {
    canonical: "https://www.fanith.com",
  },
  verification: {
    google: "kFOkQWQf-7p4NMQl4oiIhKsuTYDYTBQJS1QdJyS2qsk",
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en">
      <head>
        {/* Google tag (gtag.js) */}
        <Script async src="https://www.googletagmanager.com/gtag/js?id=G-WDBDHCKBRE" strategy="afterInteractive" />
        <Script id="ga4" strategy="afterInteractive">
          {`
            window.dataLayer = window.dataLayer || [];
            function gtag(){dataLayer.push(arguments);}
            gtag('js', new Date());

            gtag('config', 'G-WDBDHCKBRE');
          `}
        </Script>
        {/* <!-- Google Tag Manager --> */}
        <Script id="google-tag-manager">
          {`
            (function(w,d,s,l,i){w[l] = w[l] || [];w[l].push({'gtm.start':
            new Date().getTime(),event:'gtm.js'});var f=d.getElementsByTagName(s)[0],
            j=d.createElement(s),dl=l!='dataLayer'?'&l='+l:'';j.async=true;j.src=
          'https://www.googletagmanager.com/gtm.js?id='+i+dl;f.parentNode.insertBefore(j,f);
            })(window,document,'script','dataLayer','GTM-5LVD24J8');
          `}
        </Script>
        {/* <!-- End Google Tag Manager --> */}
        {/* Microsoft Clarity Tag */}
        <Script id="microsoft-clarity" type="text/javascript">
          {`
            (function(c,l,a,r,i,t,y){
            c[a] = c[a] || function () { (c[a].q = c[a].q || []).push(arguments) };
            t=l.createElement(r);t.async=1;t.src="https://www.clarity.ms/tag/"+i;
            y=l.getElementsByTagName(r)[0];y.parentNode.insertBefore(t,y);
            })(window, document, "clarity", "script", "v4c5y9q2hd");
          `}
        </Script>
      </head>
      <body className={`${geistMono.variable} ${geistSans.variable} ${geistKanit.variable} antialiased`}>
        {/* Google Tag Manager (noscript) */}
          <noscript><iframe src="https://www.googletagmanager.com/ns.html?id=GTM-5LVD24J8"
          height="0" width="0" style={{ display: "none", visibility: "hidden" }}></iframe></noscript>
        {/* End Google Tag Manager (noscript) */}
        <CenterPopupProvider>
          <Header />
          <main className="pt-0">{children}</main>
          <Footer />
          <ToastContainer />
        </CenterPopupProvider>
      </body>
    </html>
  );
}
