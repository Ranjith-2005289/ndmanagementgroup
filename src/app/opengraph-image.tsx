import { ImageResponse } from "next/og";
import { siteConfig } from "@/config/site";

export const alt = `${siteConfig.name}: manpower, recruitment and commercial services in Karnataka`;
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
          padding: "72px",
          background: "#0D2240",
          color: "#fff",
          fontFamily: "sans-serif",
          position: "relative",
        }}
      >
        <div style={{ position: "absolute", right: -120, top: -120, width: 420, height: 420, background: "#1F5AA6", transform: "rotate(45deg)", display: "flex" }} />
        <div style={{ position: "absolute", right: -60, top: 180, width: 200, height: 200, background: "#C9A13B", transform: "rotate(45deg)", display: "flex" }} />
        <div style={{ display: "flex", alignItems: "center", gap: 20 }}>
          <div style={{ width: 72, height: 72, borderRadius: 12, background: "#1F5AA6", display: "flex", alignItems: "center", justifyContent: "center", fontSize: 32, fontWeight: 800 }}>ND</div>
          <div style={{ display: "flex", fontSize: 34, fontWeight: 800, letterSpacing: 2 }}>
            ND <span style={{ color: "#C9A13B", marginLeft: 12 }}>MANAGEMENT</span>
          </div>
        </div>
        <div style={{ display: "flex", flexDirection: "column", maxWidth: 860 }}>
          <div style={{ fontSize: 64, fontWeight: 800, lineHeight: 1.1 }}>Building Stronger Workforces.</div>
          <div style={{ fontSize: 64, fontWeight: 800, lineHeight: 1.1, color: "#E2C26A" }}>Delivering Reliable Solutions.</div>
          <div style={{ marginTop: 28, fontSize: 28, color: "#DCE7F5" }}>
            Manpower supply · Recruitment · Commercial services · Bengaluru, Karnataka
          </div>
        </div>
      </div>
    ),
    size,
  );
}
