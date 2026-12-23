import CaseStudyPage, { caseStudyMetadata, type CaseStudy } from "@/components/CaseStudyPage";

const study: CaseStudy = {
  slug: "trukky-enterprise",
  name: "Trukky Enterprise",
  label: "Web platform · Logistics SaaS",
  heading: "Trukky Enterprise: a transport management system for Indian road freight",
  intro:
    "Trukky Enterprise gives companies that ship by road one workspace for bookings, vendor bids, live truck tracking, cargo insurance and prepaid credits. I build it end to end at Trukky, on the Next.js frontend and the Laravel backend.",
  tags: ["Logistics", "B2B SaaS", "Full stack"],
  image: {
    src: "/Images/trukky-enterprise-login.webp",
    alt: "Trukky Enterprise login screen with WhatsApp and email one-time-code sign-in",
  },
  liveUrl: "https://enterprise.trukky.com",
  schemaType: "WebApplication",
  summary:
    "Transport management system for Indian road freight with bookings, vendor bidding, live vehicle tracking, vendor KYC, cargo insurance and a prepaid company wallet. Built with Next.js and Laravel.",
  problem: {
    heading: "The product",
    body:
      "Companies moving goods by truck often run bookings over phone calls, spreadsheets and WhatsApp groups. Trukky Enterprise moves that work into one place: a team creates a booking, invites its own vendors to quote, awards the load, tracks the truck and keeps insurance and payments alongside it.",
  },
  features: [
    {
      title: "Bookings for one or many trucks",
      body: "Create a booking with route, dates, truck type and material. A booking for several trucks becomes one booking per truck, so each keeps its own number, vehicle, driver and tracking.",
    },
    {
      title: "Vendor bidding",
      body: "Invite your own transport vendors to quote through a secure link that needs no login. Compare the bids and award the load from the booking screen.",
    },
    {
      title: "Live truck tracking",
      body: "Follow vehicles on a map and share a public tracking link with a customer, without giving them access to the workspace.",
    },
    {
      title: "Vendor onboarding and KYC",
      body: "Add vendors and send them a link to upload their documents, so verification happens before they are given a load.",
    },
    {
      title: "Cargo insurance",
      body: "Request cargo insurance for a shipment from inside the platform and follow its status next to the booking.",
    },
    {
      title: "Prepaid wallet, teams and hubs",
      body: "Companies recharge a prepaid wallet online and get a low-balance warning. Teams, hubs and roles reflect how the company is set up. Sign-in uses a one-time code on WhatsApp or email.",
    },
  ],
  role: [
    "Built features across the Next.js frontend and the Laravel API, from database migrations to the screens that use them.",
    "Worked on the booking, vendor bidding and company wallet flows.",
    "Wrote feature tests for backend changes and shipped through the team's CI and release scripts.",
    "Built at Trukky together with the rest of the product team.",
  ],
  stack: [
    "Next.js",
    "React",
    "TypeScript",
    "shadcn/ui",
    "Tailwind CSS",
    "Laravel",
    "PHP",
    "PostgreSQL",
    "Inertia.js (admin)",
    "MapLibre / Leaflet",
    "Cashfree payments",
    "Amazon S3",
    "Pest",
    "GitHub Actions",
  ],
  notes: {
    heading: "Good to know",
    items: [
      "Trukky Enterprise is a live product at enterprise.trukky.com. Sign-up is open to companies.",
      "There is also an admin panel for Trukky's own team to manage companies, vendors and payments.",
      "This page describes the product at a high level. Internal code and data stay private.",
    ],
  },
  related: { href: "/projects/parcel-measurement", label: "Parcel Measurement case study" },
};

export const metadata = caseStudyMetadata(
  study,
  "Trukky Enterprise: Logistics TMS Case Study",
  "Trukky Enterprise case study: a transport management system for Indian road freight with bookings, vendor bids, live tracking and insurance. Built with Next.js and Laravel.",
);

export default function TrukkyEnterprisePage() {
  return <CaseStudyPage study={study} />;
}
