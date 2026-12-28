import { ImageResponse } from "next/og";

export const alt = "Naveen Kumar, Battery Materials Researcher";
export const size = { width: 1200, height: 630 };
export const contentType = "image/png";

export default async function Image() {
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
          background: "linear-gradient(135deg, #faf8f3 0%, #f2efe6 65%, #dcefe9 100%)",
          color: "#0b3b37",
          fontFamily: "serif",
        }}
      >
        <div style={{ fontSize: 28, color: "#b45309", display: "flex", fontFamily: "sans-serif", letterSpacing: 3 }}>
          GLOBAL KOREA SCHOLARSHIP (GKS-R&D) · PHD SCHOLAR
        </div>
        <div style={{ fontSize: 100, fontWeight: 700, marginTop: 18, display: "flex" }}>Naveen Kumar</div>
        <div style={{ fontSize: 42, color: "#0f766e", marginTop: 10, display: "flex", fontFamily: "sans-serif" }}>
          Battery Materials Researcher
        </div>
        <div style={{ fontSize: 28, color: "#56615d", marginTop: 34, display: "flex", fontFamily: "sans-serif" }}>
          Hard carbon anodes · Sodium-ion · Solid-state batteries · Jeju National University
        </div>
      </div>
    ),
    size,
  );
}
