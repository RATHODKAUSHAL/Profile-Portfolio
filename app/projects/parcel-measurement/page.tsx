import CaseStudyPage, { caseStudyMetadata, type CaseStudy } from "@/components/CaseStudyPage";

const study: CaseStudy = {
  slug: "parcel-measurement",
  name: "Parcel Measurement",
  label: "Mobile app · Computer vision · In development",
  heading: "Parcel Measurement: cargo dimensions from the phone camera",
  intro:
    "An Android and iOS app that measures the length, width and height of cartons, crates, drums and bags with the phone camera. It needs no measuring tape, no reference object and no depth sensor, and everything is calculated on the phone. I built it at Trukky.",
  tags: ["React Native", "Augmented reality", "On-device ML"],
  coverText: "L × W × H",
  schemaType: "SoftwareApplication",
  operatingSystem: "Android, iOS",
  summary:
    "React Native app that measures cargo length, width and height from the phone camera using ARCore/ARKit and on-device segmentation, with no depth sensor or backend.",
  problem: {
    heading: "The problem",
    body:
      "Freight is priced on size as well as weight, but measuring every carton with a tape is slow and the numbers are often guessed. The app lets someone stand at a corner of the cargo, tap Measure once and get length, width and height with an accuracy range, on any recent phone.",
  },
  features: [
    {
      title: "One-tap camera measurement",
      body: "Aim at the cargo from a corner. The app finds it, marks its corners as you move, and one tap on Measure gives length, width and height, each with a ± range. Another angle can be added to narrow the range.",
    },
    {
      title: "No depth sensor needed",
      body: "The AR session (ARCore or ARKit) knows where the phone and the floor are in metres. Combined with the cargo's outline, that is enough to work out its size on phones with or without LiDAR.",
    },
    {
      title: "On-device cargo detection",
      body: "Native Expo modules in Swift and Kotlin find the cargo's outline with Apple Vision on iOS and Google ML Kit on Android. Photos never leave the phone and are deleted as soon as the outline is read.",
    },
    {
      title: "Boxes and round cargo",
      body: "A box and an upright cylinder are both fitted to the outlines, and the better fit wins. Cargo that fits neither is marked irregular instead of being given a wrong number.",
    },
    {
      title: "Honest refusals",
      body: "The app refuses to measure, and says why, when the cargo is cut off, no floor is found, or the view cannot pin a dimension down, for example a photo of only one face.",
    },
    {
      title: "Photo method and scan replay",
      body: "An experimental photo method uses a reference object such as an A4 sheet, a bank card or a ₹500 note. Walk-around scans can be recorded and replayed on a computer to debug a measurement.",
    },
  ],
  role: [
    "Built the React Native app, its screens and the AR camera flow with ViroReact.",
    "Wrote the measurement maths in TypeScript: floor-plane geometry, the box and cylinder fit, and the accuracy range.",
    "Wrote local Expo modules in Swift and Kotlin for cargo detection and the walk-around scanner.",
    "Covered the geometry and measurement code with 100 unit tests.",
  ],
  stack: [
    "React Native",
    "Expo",
    "TypeScript",
    "ViroReact",
    "ARCore",
    "ARKit",
    "Google ML Kit",
    "Apple Vision",
    "Swift",
    "Kotlin",
    "Jest",
  ],
  notes: {
    heading: "Where it stands",
    items: [
      "The app is still in development and has not been tested on physical phones yet.",
      "On simulated photos the camera method stays within 5% from one corner photo and within 3% from two. Real-world accuracy will only be known after testing against a tape measure.",
      "The only permission the camera method asks for is the camera, and usage telemetry from the AR library is switched off.",
      "Built at Trukky. This page describes the approach at a high level.",
    ],
  },
  related: { href: "/projects/fleetconnekt", label: "FleetConnekt case study" },
};

export const metadata = caseStudyMetadata(
  study,
  "Parcel Measurement App: AR Case Study",
  "Parcel Measurement case study: a React Native app that measures cargo length, width and height with the phone camera, using ARCore, ARKit and on-device ML.",
);

export default function ParcelMeasurementPage() {
  return <CaseStudyPage study={study} />;
}
