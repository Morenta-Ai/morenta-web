import { ImageResponse } from "next/og";
import { site } from "@/content/site";

export const alt = `${site.name}: mobile, web and AI software studio in ${site.location}`;
export const size = { width: 1200, height: 630 };
export const contentType = "image/png";

export default function OpenGraphImage() {
  return new ImageResponse(
    (
      <div
        style={{
          width: "100%",
          height: "100%",
          display: "flex",
          flexDirection: "column",
          justifyContent: "space-between",
          padding: 80,
          background: "radial-gradient(60% 60% at 80% 0%, #2a2522 0%, #0b0b0c 70%)",
          color: "#f2f1ed",
        }}
      >
        <div style={{ display: "flex", alignItems: "center", gap: 20 }}>
          <svg width="64" height="64" viewBox="0 0 32 32">
            <rect width="32" height="32" rx="7" fill="#ff6a2b" />
            <path
              d="M8.5 22.5v-13l7.5 8 7.5-8v13"
              fill="none"
              stroke="#0b0b0c"
              strokeWidth="3"
              strokeLinecap="round"
              strokeLinejoin="round"
            />
          </svg>
          <span style={{ fontSize: 44, fontWeight: 600, letterSpacing: -1 }}>morenta</span>
        </div>
        <div style={{ display: "flex", fontSize: 76, fontWeight: 600, lineHeight: 1.05, letterSpacing: -2, maxWidth: 940 }}>
          <span>
            We build the apps and platforms your business runs on<span style={{ color: "#ff6a2b" }}>.</span>
          </span>
        </div>
        <div style={{ display: "flex", fontSize: 28, color: "#a7a7ad" }}>
          Mobile apps · Web platforms · SEO · UI/UX design · AI and robotics
        </div>
      </div>
    ),
    size,
  );
}
