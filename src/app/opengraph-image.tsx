import { ImageResponse } from "next/og";

import { getSettings } from "@/content/api";

export const alt = "Portfolio";
export const size = { width: 1200, height: 630 };
export const contentType = "image/png";

/** Default social card: the hero, distilled. Used when Sanity has no OG image. */
export default async function OpengraphImage() {
  const settings = await getSettings();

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
          background: "#f7f5f1",
          color: "#1f1c19",
          fontFamily: "sans-serif",
        }}
      >
        <div
          style={{
            display: "flex",
            alignItems: "center",
            gap: 14,
            fontSize: 24,
            color: "#6f6a64",
            letterSpacing: 2,
            textTransform: "uppercase",
          }}
        >
          <div
            style={{ width: 14, height: 14, borderRadius: 99, background: "#e0482a" }}
          />
          {settings.location}
        </div>

        <div style={{ display: "flex", flexDirection: "column", gap: 24 }}>
          <div
            style={{
              display: "flex",
              fontSize: 132,
              fontWeight: 700,
              letterSpacing: -7,
              lineHeight: 0.9,
            }}
          >
            {settings.name}
            <span style={{ color: "#e0482a" }}>.</span>
          </div>
          <div style={{ display: "flex", fontSize: 40, color: "#6f6a64" }}>
            {settings.role}
          </div>
        </div>
      </div>
    ),
    size,
  );
}
