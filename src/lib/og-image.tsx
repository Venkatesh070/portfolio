import { ImageResponse } from "next/og";

export const ogSize = { width: 1200, height: 630 };

export function createOgImage() {
  return new ImageResponse(
    (
      <div
        style={{
          width: "100%",
          height: "100%",
          display: "flex",
          flexDirection: "column",
          justifyContent: "space-between",
          background: "#070a12",
          color: "#f4f7fb",
          padding: "72px",
        }}
      >
        <div style={{ display: "flex", fontSize: 28, letterSpacing: 6, color: "#4c8dff" }}>
          VENKATESH.
        </div>
        <div style={{ display: "flex", flexDirection: "column" }}>
          <div style={{ fontSize: 64, lineHeight: 1.05, letterSpacing: -1.5, maxWidth: 920 }}>
            Engineering digital products. Building what comes next.
          </div>
          <div style={{ marginTop: 24, fontSize: 28, color: "#a9b4c8" }}>
            Freelance Mobile & Web Application Developer
          </div>
        </div>
        <div style={{ display: "flex", gap: 28, fontSize: 22, color: "#8eb4ff" }}>
          <span>React Native</span>
          <span>Flutter</span>
          <span>Next.js</span>
          <span>Node.js</span>
        </div>
      </div>
    ),
    ogSize,
  );
}
