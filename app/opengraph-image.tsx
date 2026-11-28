import { ImageResponse } from "next/og";

export const alt = "SangamX — Software Engineering Collective";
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
          backgroundColor: "#120c07",
          color: "#fdf6dc",
          padding: "72px",
          fontFamily: "sans-serif",
        }}
      >
        <div
          style={{
            display: "flex",
            alignItems: "center",
            justifyContent: "space-between",
          }}
        >
          <div style={{ fontSize: 40, fontWeight: 800, display: "flex" }}>
            <span>sangam</span>
            <span style={{ color: "#e07a2f" }}>x.</span>
          </div>
          <div
            style={{
              display: "flex",
              fontSize: 18,
              color: "#b9ad95",
              border: "1px solid rgba(253,246,220,0.2)",
              borderRadius: 999,
              padding: "10px 22px",
            }}
          >
            Developer Collective · ₹ INR
          </div>
        </div>

        <div style={{ display: "flex", flexDirection: "column", gap: 20 }}>
          <div
            style={{
              display: "flex",
              flexDirection: "column",
              fontSize: 68,
              fontWeight: 800,
              lineHeight: 1.05,
              letterSpacing: "-0.03em",
              maxWidth: 980,
            }}
          >
            <span>We build websites &amp;</span>
            <div style={{ display: "flex", gap: 18 }}>
              <span style={{ color: "#e07a2f" }}>applications</span>
              <span>that</span>
            </div>
            <span>transform brands.</span>
          </div>
          <div style={{ display: "flex", fontSize: 26, color: "#b9ad95", maxWidth: 820 }}>
            Websites · Mobile Apps · Full-Stack SaaS · UI/UX Systems · Motion
          </div>
        </div>

        <div
          style={{
            display: "flex",
            justifyContent: "space-between",
            fontSize: 20,
            color: "#9c8f78",
            borderTop: "1px solid rgba(253,246,220,0.14)",
            paddingTop: 24,
          }}
        >
          <span>sangam-x.vercel.app</span>
          <span style={{ color: "#e07a2f" }}>Start a project →</span>
        </div>
      </div>
    ),
    { ...size }
  );
}
