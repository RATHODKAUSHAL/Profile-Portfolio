"use client";

import { useState } from "react";
import { Github, Globe, Linkedin, Mail, MapPin, RotateCw } from "lucide-react";
import TiltedCard from "@/components/reactbits/TiltedCard";
import { siteConfig } from "@/lib/site";

const { author } = siteConfig;
const github = author.sameAs[0];
const linkedin = author.sameAs[1];
const shortUrl = (url: string) => url.replace(/^https?:\/\/(www\.)?/, "").replace(/\/$/, "");

const details = [
  { icon: Mail, label: "Email", value: author.email },
  { icon: Linkedin, label: "LinkedIn", value: shortUrl(linkedin) },
  { icon: Github, label: "GitHub", value: shortUrl(github) },
  { icon: Globe, label: "Website", value: shortUrl(siteConfig.siteUrl) },
  { icon: MapPin, label: "Location", value: `${author.location.city}, ${author.location.country} · IST` },
];

function Front() {
  return (
    <div className="absolute inset-0 flex flex-col justify-between bg-neutral-950 p-5 text-white sm:p-7">
      <div className="flex items-start justify-between">
        <span className="flex h-10 w-10 items-center justify-center rounded-xl bg-white text-sm font-bold text-neutral-950">
          KR
        </span>
        <span className="flex items-center gap-1.5 rounded-full border border-neutral-700 px-2.5 py-1 text-[0.65rem] font-medium text-neutral-300">
          <span className="h-1.5 w-1.5 rounded-full bg-white" aria-hidden="true" />
          Open to freelance
        </span>
      </div>
      <div>
        <p
          className="text-[clamp(2.1rem,7vw,3rem)] leading-none"
          style={{ fontFamily: "var(--font-signature), cursive" }}
        >
          {author.name}
        </p>
        <p className="mt-2 text-sm font-medium text-neutral-300">
          {author.role} · Web &amp; mobile apps
        </p>
      </div>
      <div className="flex items-end justify-between text-[0.7rem] text-neutral-400">
        <span>Next.js · React Native · Laravel</span>
        <span className="flex items-center gap-1">
          <RotateCw className="h-3 w-3" aria-hidden="true" /> Tap to flip
        </span>
      </div>
    </div>
  );
}

function Back() {
  return (
    <div className="absolute inset-0 flex flex-col justify-between bg-white p-5 text-neutral-950 sm:p-7">
      <div className="flex items-center justify-between">
        <p className="text-base font-bold tracking-tight">{author.name}</p>
        <span className="text-[0.7rem] font-medium uppercase tracking-[0.16em] text-neutral-500">Contact</span>
      </div>
      <dl className="grid gap-1.5 text-[0.78rem] sm:gap-2 sm:text-sm">
        {details.map(({ icon: Icon, label, value }) => (
          <div key={label} className="flex min-w-0 items-center gap-2.5">
            <dt className="shrink-0">
              <Icon className="h-3.5 w-3.5 text-neutral-500" aria-hidden="true" />
              <span className="sr-only">{label}</span>
            </dt>
            <dd className="truncate">{value}</dd>
          </div>
        ))}
      </dl>
      <div className="flex items-end justify-between text-[0.7rem] text-neutral-500">
        <span>Remote, worldwide</span>
        <span className="flex items-center gap-1">
          <RotateCw className="h-3 w-3" aria-hidden="true" /> Flip back
        </span>
      </div>
    </div>
  );
}

/**
 * A business card that tilts on hover and flips on click, tap, Enter or Space.
 * The card itself is one button, so the real links sit below it.
 */
export default function BusinessCard({ className = "" }: { className?: string }) {
  const [flipped, setFlipped] = useState(false);

  return (
    <div className={`w-full max-w-[440px] ${className}`.trim()}>
      <div className="aspect-[1.75] w-full">
        <TiltedCard
          containerHeight="100%"
          containerWidth="100%"
          imageHeight="100%"
          imageWidth="100%"
          rotateAmplitude={12}
          scaleOnHover={1.04}
          glare={0.3}
          radius={20}
          shadow={0.5}
          showTooltip={false}
          captionText={`${author.name}'s business card. Press to see the ${flipped ? "front" : "contact details"}.`}
          backContent={<Back />}
          flipped={flipped}
          onFlip={setFlipped}
        >
          <Front />
        </TiltedCard>
      </div>
      <p className="sr-only">
        {author.name}, {author.role}. {details.map((item) => `${item.label}: ${item.value}`).join(". ")}.
      </p>
      <div className="mt-4 flex flex-wrap gap-2">
        <a className="soft-btn" href={`mailto:${author.email}`}>
          <Mail className="h-4 w-4" aria-hidden="true" /> Email
        </a>
        <a className="soft-btn" href={linkedin} rel="me noopener noreferrer" target="_blank">
          <Linkedin className="h-4 w-4" aria-hidden="true" /> LinkedIn
        </a>
        <a className="soft-btn" href={github} rel="me noopener noreferrer" target="_blank">
          <Github className="h-4 w-4" aria-hidden="true" /> GitHub
        </a>
      </div>
    </div>
  );
}
