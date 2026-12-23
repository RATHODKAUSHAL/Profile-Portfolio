import { ImageResponse } from "next/og";
import { siteConfig } from "@/lib/site";

export const ogSize = { width: 1200, height: 630 };

type OgCardProps = {
  eyebrow: string;
  title: string;
  subtitle?: string;
  background?: string;
};

// Shared 1200x630 social card so every page gets a correctly sized OG image.
export function renderOgCard({
  eyebrow,
  title,
  subtitle = `${siteConfig.author.name} · ${siteConfig.author.role}`,
  background = "#ffffff",
}: OgCardProps) {
  return new ImageResponse(
    (
      <div
        style={{
          width: "100%",
          height: "100%",
          display: "flex",
          flexDirection: "column",
          justifyContent: "space-between",
          padding: 72,
          backgroundColor: background,
          backgroundImage:
            "radial-gradient(circle at 0% 0%, #f0f0f0 0%, rgba(0,0,0,0.0) 55%), radial-gradient(circle at 100% 100%, #f5f5f5 0%, rgba(0,0,0,0.0) 55%)",
          fontFamily: "sans-serif",
          color: "#0a0a0a",
        }}
      >
        <div
          style={{
            display: "flex",
            alignSelf: "flex-start",
            fontSize: 26,
            fontWeight: 600,
            border: "2px solid #e5e5e5",
            borderRadius: 999,
            padding: "8px 24px",
            background: "#f5f5f5",
            color: "#0a0a0a",
          }}
        >
          {eyebrow}
        </div>
        <div
          style={{
            display: "flex",
            fontSize: title.length > 48 ? 64 : 80,
            fontWeight: 700,
            lineHeight: 1.05,
            letterSpacing: -2,
            color: "#0a0a0a",
          }}
        >
          {title}
        </div>
        <div style={{ display: "flex", justifyContent: "space-between", fontSize: 30, color: "#737373" }}>
          <span>{subtitle}</span>
          <span style={{ fontWeight: 700, color: "#0a0a0a" }}>
            {new URL(siteConfig.siteUrl).host}
          </span>
        </div>
      </div>
    ),
    ogSize,
  );
}

// Pages that define their own `openGraph` block don't inherit app/opengraph-image,
// so they reference the generated site card explicitly.
export const siteOgImage = {
  url: "/opengraph-image",
  width: ogSize.width,
  height: ogSize.height,
  alt: `${siteConfig.author.name}, ${siteConfig.author.role}`,
};
