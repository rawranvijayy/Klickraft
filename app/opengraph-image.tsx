import { ImageResponse } from "next/og";

export const alt = "Klickraft: look professional online";
export const size = { width: 1200, height: 630 };
export const contentType = "image/png";

export default function OpenGraphImage() {
  return new ImageResponse(
    (
      <div
        style={{
          display: "flex",
          flexDirection: "column",
          justifyContent: "space-between",
          width: "100%",
          height: "100%",
          padding: 72,
          background: "#0b1120",
          color: "#ffffff",
        }}
      >
        <div style={{ display: "flex", alignItems: "center", gap: 20, fontSize: 36, fontWeight: 700, letterSpacing: 4 }}>
          <div style={{ width: 64, height: 64, borderRadius: 16, background: "#2563eb" }} />
          KLICKRAFT
        </div>
        <div style={{ display: "flex", flexDirection: "column" }}>
          <div style={{ fontSize: 92, fontWeight: 700, lineHeight: 1.02, letterSpacing: -3 }}>Look professional online.</div>
          <div style={{ marginTop: 28, fontSize: 34, color: "#a9b4c8" }}>Websites for Indian businesses. Fixed prices.</div>
        </div>
        <div style={{ display: "flex", fontSize: 30, color: "#a3e635" }}>Quote within 24 hours</div>
      </div>
    ),
    size,
  );
}
