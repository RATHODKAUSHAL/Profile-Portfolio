import type { Metadata, Viewport } from "next"
import { Geist, Great_Vibes } from "next/font/google"
import "./globals.css"
import ClientLayout from "@/components/ClientLayout"
import RouteProgress from "@/components/RouteProgress"
import SignatureLoader, { signatureSeenScript } from "@/components/SignatureLoader"
import JsonLd from "@/components/JsonLd"
import AnalyticsConsent from "@/components/AnalyticsConsent"
import { absoluteUrl, siteConfig } from "@/lib/site"
import { personId, websiteId } from "@/lib/seo"

// Fonts
const geist = Geist({
  subsets: ["latin"],
  variable: "--font-body",
  display: "swap",
})

// Script face for the signature loader. "block" avoids a fallback-font flash
// while the name is being written.
const greatVibes = Great_Vibes({
  subsets: ["latin"],
  weight: "400",
  variable: "--font-signature",
  display: "block",
})

// ✅ CORRECT place for viewport + themeColor
export const viewport: Viewport = {
  width: "device-width",
  initialScale: 1,
  maximumScale: 5,
  themeColor: "#ffffff",
}

// ✅ metadata WITHOUT viewport / themeColor
// Canonicals are set per page so new routes never inherit the home URL.
// OG/Twitter images come from app/opengraph-image.tsx; icons from app/icon.tsx.
export const metadata: Metadata = {
  metadataBase: new URL(siteConfig.siteUrl),
  applicationName: siteConfig.name,
  title: {
    default: siteConfig.title,
    template: `%s | ${siteConfig.name}`,
  },
  description: siteConfig.description,
  keywords: [...siteConfig.keywords],
  authors: [{ name: siteConfig.author.name, url: "/about" }],
  creator: siteConfig.author.name,
  publisher: siteConfig.author.name,
  category: "technology",
  alternates: {
    types: {
      "application/rss+xml": [{ url: "/feed.xml", title: "Kaushal Rathod's developer blog" }],
    },
  },
  openGraph: {
    type: "website",
    locale: siteConfig.locale,
    url: siteConfig.siteUrl,
    title: siteConfig.title,
    description: siteConfig.description,
    siteName: siteConfig.name,
  },
  twitter: {
    card: "summary_large_image",
    title: siteConfig.title,
    description: siteConfig.description,
  },
  robots: {
    index: true,
    follow: true,
    googleBot: {
      index: true,
      follow: true,
      "max-image-preview": "large",
      "max-snippet": -1,
      "max-video-preview": -1,
    },
  },
  referrer: "origin-when-cross-origin",
  formatDetection: {
    email: false,
    address: false,
    telephone: false,
  },
  verification: {
    google: "GianrNYJnwhD4DHgw_SMpVb-c5zT7GFtPq_vKJs98do",
    // Set BING_SITE_VERIFICATION to the code from Bing Webmaster Tools.
    ...(process.env.BING_SITE_VERIFICATION
      ? { other: { "msvalidate.01": process.env.BING_SITE_VERIFICATION } }
      : {}),
  },
}

export default function RootLayout({
  children,
}: {
  children: React.ReactNode
}) {
  const { author } = siteConfig

  const personSchema = {
    "@context": "https://schema.org",
    "@type": "Person",
    "@id": personId,
    name: author.name,
    alternateName: author.alternateName,
    givenName: author.givenName,
    familyName: author.familyName,
    jobTitle: author.role,
    description: author.longBio,
    url: siteConfig.siteUrl,
    mainEntityOfPage: absoluteUrl("/about"),
    image: [
      {
        "@type": "ImageObject",
        url: absoluteUrl("/Images/kaushal-rathod-software-developer.webp"),
        width: 1122,
        height: 1402,
        caption: `${author.name}, software developer`,
      },
      {
        "@type": "ImageObject",
        url: absoluteUrl(author.image),
        width: 1600,
        height: 1200,
        caption: `${author.name} in Ahmedabad`,
      },
    ],
    email: `mailto:${author.email}`,
    sameAs: author.sameAs,
    nationality: { "@type": "Country", name: author.location.country },
    address: {
      "@type": "PostalAddress",
      addressLocality: author.location.city,
      addressRegion: author.location.region,
      addressCountry: author.location.countryCode,
    },
    worksFor: {
      "@type": "Organization",
      name: author.employer.name,
      url: author.employer.url,
    },
    hasOccupation: {
      "@type": "Occupation",
      name: author.role,
      occupationLocation: { "@type": "City", name: author.location.city },
      skills:
        "Next.js, React, TypeScript, Node.js, React Native, Expo, Laravel, PostgreSQL, MySQL",
    },
    knowsAbout: [
      "Full-stack web development",
      "Mobile app development",
      "Next.js",
      "React",
      "TypeScript",
      "Node.js",
      "Express",
      "Laravel",
      "PHP",
      "React Native",
      "Expo",
      "Android application development",
      "PostgreSQL",
      "MySQL",
      "Prisma",
      "Supabase",
      "REST APIs",
      "Logistics software",
      "Technical SEO",
      "Web performance",
    ],
    // Ties the person to the work he built, so search engines and AI tools
    // connect "Kaushal Rathod" with these projects (ids match each case study).
    workExample: [
      { "@id": `${absoluteUrl("/projects/trukky-enterprise")}#project`, name: "Trukky Enterprise", url: absoluteUrl("/projects/trukky-enterprise") },
      { "@id": `${absoluteUrl("/projects/parcel-measurement")}#project`, name: "Parcel Measurement", url: absoluteUrl("/projects/parcel-measurement") },
      { "@id": `${absoluteUrl("/projects/oryen-solutions")}#project`, name: "Oryen Solutions website", url: absoluteUrl("/projects/oryen-solutions") },
      { "@type": "SoftwareApplication", name: "FleetConnekt", url: absoluteUrl("/projects/fleetconnekt") },
      { "@type": "WebSite", name: "48jobs.com", url: "https://48jobs.com" },
    ],
    contactPoint: {
      "@type": "ContactPoint",
      contactType: "project enquiries",
      email: author.email,
      url: absoluteUrl("/contact"),
      availableLanguage: ["English"],
      areaServed: "Worldwide",
    },
  }

  const websiteSchema = {
    "@context": "https://schema.org",
    "@type": "WebSite",
    "@id": websiteId,
    name: siteConfig.name,
    alternateName: "Kaushal Rathod Portfolio",
    url: siteConfig.siteUrl,
    description: siteConfig.description,
    author: { "@id": personId },
    publisher: { "@id": personId },
    inLanguage: "en-US",
  }

  return (
    <html lang="en" suppressHydrationWarning>
      <head>
        <script dangerouslySetInnerHTML={{ __html: signatureSeenScript }} />
        <noscript>
          <style>{`[data-animated-content]{visibility:visible!important}`}</style>
        </noscript>
        {author.sameAs.map((href) => (
          <link key={href} rel="me" href={href} />
        ))}
      </head>
      <body
        className={`${geist.variable} ${greatVibes.variable} antialiased`}
      >
        <SignatureLoader />
        <RouteProgress />
        <JsonLd data={[personSchema, websiteSchema]} />
        <ClientLayout>{children}</ClientLayout>
        <AnalyticsConsent />
      </body>
    </html>
  )
}
