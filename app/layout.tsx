import "./globals.css";
import type { Metadata } from "next";
import localFont from "next/font/local";
import { ToastContainer } from "react-toastify";
import "react-toastify/dist/ReactToastify.css";
import { Inter } from "next/font/google";
import MetaPixel from "./components/consent/MetaPixel";
import CookieBanner from "./components/consent/CookieBanner";

const geistSans = localFont({
  src: "./fonts/GeistVF.woff",
  variable: "--font-geist-sans",
  weight: "500",
});
const satoshi = localFont({
  src: "../public/fonts/satoshi/Satoshi-Variable.woff",
  variable: "--font-satoshi",
});
const geistMono = localFont({
  src: "./fonts/GeistMonoVF.woff",
  variable: "--font-geist-mono",
  weight: "500",
});

const inter = Inter({
  display: "swap",
  variable: "--inter",
  subsets: ["latin"],
  weight: ["100", "200", "300", "400", "500", "600", "700", "800", "900"],
});

export const metadata: Metadata = {
  title: {
    default: "BrazzPR – 360 Strategic Marketing and PR Agency",
    template: "%s | BrazzPR",
  },
  description: "Reaching Endless Possibilities with Marketing and PR.",
  keywords: [
    "BrazzPR",
    "PR",
    "Marketing",
    "Advertising",
    "Branding",
    "Public Relations",
  ],

  icons: {
    icon: "/brand/brazz.svg",
  },

  openGraph: {
    title: "BrazzPR – 360 Strategic Marketing and PR Agency",
    description: "Reaching Endless Possibilities with Marketing and PR.",
    url: "https://brazzprandcomms.com",
    siteName: "BrazzPR",
    images: [
      {
        url: "/brazz0.png",
        width: 1200,
        height: 630,
        alt: "BrazzPR — Marketing & PR Agency",
      },
    ],
    locale: "en_US",
    type: "website",
  },

  twitter: {
    card: "summary_large_image",
    title: "BrazzPR – 360 Strategic Marketing and PR Agency",
    description: "Reaching Endless Possibilities with Marketing and PR.",
    images: ["/brazz0.png"],
  },
};

const organizationJsonLd = {
  "@context": "https://schema.org",
  "@type": "ProfessionalService",
  "@id": "https://www.brazzprandcomms.com/#organization",
  "name": "BrazzPR",
  "alternateName": "BrazzPR and Comms",
  "url": "https://www.brazzprandcomms.com/",
  "email": "hello@brazzprandcomms.com",
  "telephone": "+2348098546762",
  "contactPoint": [
    {
      "@type": "ContactPoint",
      "telephone": "+2348098546762",
      "contactType": "customer service",
      "areaServed": "NG"
    },
    {
      "@type": "ContactPoint",
      "telephone": "+447498987137",
      "contactType": "customer service",
      "areaServed": "GB"
    }
  ],
  "foundingDate": "2018",
  "description": "Strategic PR, 360 marketing and creative communications agency serving brands in Lagos, Nigeria, wider Africa and London.",
  "areaServed": [
    {
      "@type": "City",
      "name": "Lagos"
    },
    {
      "@type": "Country",
      "name": "Nigeria"
    },
    {
      "@type": "Continent",
      "name": "Africa"
    },
    {
      "@type": "City",
      "name": "London"
    }
  ],
  "sameAs": [
    "https://www.linkedin.com/company/brazzpr-and-comms/",
    "https://x.com/brazzpr",
    "https://www.instagram.com/brazzprandcomms"
  ],
  "hasOfferCatalog": {
    "@type": "OfferCatalog",
    "name": "Services",
    "itemListElement": [
      {
        "@type": "Offer",
        "itemOffered": {
          "@type": "Service",
          "name": "360 Marketing Strategy"
        }
      },
      {
        "@type": "Offer",
        "itemOffered": {
          "@type": "Service",
          "name": "Public Relations and Media Relations"
        }
      },
      {
        "@type": "Offer",
        "itemOffered": {
          "@type": "Service",
          "name": "Traditional Marketing (Print, TV, Radio and OOH)"
        }
      },
      {
        "@type": "Offer",
        "itemOffered": {
          "@type": "Service",
          "name": "Events and Experiential Marketing"
        }
      },
      {
        "@type": "Offer",
        "itemOffered": {
          "@type": "Service",
          "name": "Influencer Marketing and Creative Campaigns"
        }
      },
      {
        "@type": "Offer",
        "itemOffered": {
          "@type": "Service",
          "name": "Branding and Creative Direction"
        }
      },
      {
        "@type": "Offer",
        "itemOffered": {
          "@type": "Service",
          "name": "Digital Content and Video Production"
        }
      },
      {
        "@type": "Offer",
        "itemOffered": {
          "@type": "Service",
          "name": "Executive Profiling"
        }
      },
      {
        "@type": "Offer",
        "itemOffered": {
          "@type": "Service",
          "name": "Digital Marketing"
        }
      }
    ]
  }
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en">
      <body
        className={`${geistSans.variable} ${geistMono.variable} ${satoshi.variable} ${inter.variable} antialiased`}
      >
        <ToastContainer
          autoClose={2000}
          hideProgressBar={true}
          theme="colored"
        />
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(organizationJsonLd) }}
        />
        {children}
        <CookieBanner />
        <MetaPixel />
      </body>
    </html>
  );
}
