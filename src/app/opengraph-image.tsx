import { ImageResponse } from "next/og";

import { displayName, site } from "@content/site";

export const alt = `${displayName}: ${site.hero.headline}`;
export const size = { width: 1200, height: 630 };
export const contentType = "image/png";

export default function OpengraphImage() {
  return new ImageResponse(
    (
      <div
        style={{
          width: "100%",
          height: "100%",
          display: "flex",
          flexDirection: "column",
          justifyContent: "space-between",
          padding: "64px 72px",
          background: "#080b1f",
          color: "#ffffff",
        }}
      >
        <div style={{ display: "flex", alignItems: "center", gap: 18, fontSize: 28, fontWeight: 700 }}>
          <div style={{ width: 16, height: 16, borderRadius: 16, background: "#d6ff3d" }} />
          {site.role ?? displayName}
        </div>
        <div style={{ fontSize: 76, fontWeight: 800, lineHeight: 1, letterSpacing: -3, maxWidth: 900 }}>
          {site.hero.headline}
        </div>
        <div style={{ display: "flex", justifyContent: "space-between", alignItems: "flex-end" }}>
          <div style={{ fontSize: 120, fontWeight: 900, letterSpacing: -6, lineHeight: 0.8, color: "#3346ff" }}>
            {displayName}
          </div>
        </div>
      </div>
    ),
    size,
  );
}
