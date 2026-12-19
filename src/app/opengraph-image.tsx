import { ImageResponse } from "next/og";
import { SITE_URL } from "@/lib/siteConfig";

export const alt = "Vinay Kumar Reddy — Early-Career Full-Stack Software Engineer";
export const size = { width: 1200, height: 630 };
export const contentType = "image/png";

export default async function Image() {
  return new ImageResponse(
    (
      <div
        style={{
          width: "100%",
          height: "100%",
          background: "#050505",
          display: "flex",
          flexDirection: "column",
          justifyContent: "space-between",
          padding: "64px 72px",
          color: "#FFFFFF",
          fontFamily: "sans-serif",
          border: "1px solid #222222",
        }}
      >
        <div
          style={{
            display: "flex",
            justifyContent: "space-between",
            fontSize: 20,
            letterSpacing: "0.18em",
            textTransform: "uppercase",
            color: "#888888",
          }}
        >
          <span>VINAY. / 2026</span>
          <span>Bhimavaram, India</span>
        </div>

        <div style={{ display: "flex", flexDirection: "column", gap: 18 }}>
          <div
            style={{
              fontSize: 108,
              fontWeight: 700,
              letterSpacing: "-0.04em",
              lineHeight: 0.92,
              display: "flex",
            }}
          >
            VINAY KUMAR REDDY
          </div>
          <div
            style={{
              fontSize: 30,
              color: "#A1A1AA",
              maxWidth: 820,
              lineHeight: 1.35,
              display: "flex",
            }}
          >
            Early-Career Full-Stack Software Engineer · Python, Next.js, AI &amp;
            Automation · 6th Rank Internal SIH 2026
          </div>
        </div>

        <div
          style={{
            display: "flex",
            justifyContent: "space-between",
            borderTop: "1px solid #222222",
            paddingTop: 24,
            fontSize: 18,
            color: "#888888",
          }}
        >
          <span>github.com/ViNaY-9490</span>
          <span style={{ color: "#FFFFFF" }}>{new URL(SITE_URL).host}</span>
        </div>
      </div>
    ),
    { ...size }
  );
}
