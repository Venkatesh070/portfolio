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
          THANNEERU.IN
        </div>
        <div style={{ display: "flex", flexDirection: "column" }}>
          <div style={{ fontSize: 58, lineHeight: 1.05, letterSpacing: -1.5, maxWidth: 980 }}>
            Venkatesh Thanneeru
          </div>
          <div style={{ marginTop: 18, fontSize: 30, color: "#a9b4c8", maxWidth: 920 }}>
            Web & Mobile App Developer
          </div>
        </div>
        <div style={{ display: "flex", gap: 24, fontSize: 22, color: "#8eb4ff" }}>
          <span>React</span>
          <span>Next.js</span>
          <span>React Native</span>
          <span>Flutter</span>
          <span>Node.js</span>
        </div>
      </div>
    ),
    ogSize,
  );
}
