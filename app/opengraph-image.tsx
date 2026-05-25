import { ImageResponse } from "next/og";

export const size = {
  width: 1200,
  height: 630,
};

export const contentType = "image/png";

export default function Image() {
  return new ImageResponse(
    (
      <div
        style={{
          width: "100%",
          height: "100%",
          display: "flex",
          alignItems: "center",
          justifyContent: "center",
          background: "#07172E",
          color: "#FFFFFF",
          fontFamily: "Inter, Arial, sans-serif",
          position: "relative",
        }}
      >
        <div
          style={{
            position: "absolute",
            fontSize: 420,
            lineHeight: 1,
            opacity: 0.13,
            transform: "translateY(-16px)",
          }}
        >
          α
        </div>
        <div style={{ display: "flex", flexDirection: "column", alignItems: "center", gap: 26 }}>
          <div style={{ display: "flex", fontSize: 92, fontWeight: 700, letterSpacing: "-0.04em" }}>
            <span>alpha</span>
            <span style={{ color: "#1FA582" }}>econs</span>
          </div>
          <div style={{ fontSize: 30, color: "#D6DBE5" }}>
            Singapore&apos;s most engaging JC Economics tuition.
          </div>
        </div>
      </div>
    ),
    size,
  );
}
