import { ImageResponse } from "next/og";
import { siteConfig } from "@/config/site";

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
          justifyContent: "center",
          padding: "80px",
          background: "#0a0a0c",
          backgroundImage: "radial-gradient(circle at 20% 20%, rgba(77,120,255,0.35), transparent 60%)",
        }}
      >
        <div style={{ display: "flex", fontSize: 28, color: "#4d78ff", fontWeight: 600, letterSpacing: 2 }}>
          {siteConfig.positioning.toUpperCase()}
        </div>
        <div
          style={{
            display: "flex",
            fontSize: 64,
            color: "#f5f5f7",
            fontWeight: 700,
            marginTop: 24,
            maxWidth: 900,
          }}
        >
          {siteConfig.heroHeadline}
        </div>
        <div style={{ display: "flex", fontSize: 28, color: "#9a9aa2", marginTop: 32 }}>{siteConfig.name}</div>
      </div>
    ),
    { ...size },
  );
}
