import { ImageResponse } from "next/og";
import { profile, site } from "@/data/profile";

export const alt = `${profile.name} — ${profile.identity}`;
export const size = { width: 1200, height: 630 };
export const contentType = "image/png";

export default function OG() {
  return new ImageResponse(
    (
      <div
        style={{
          width: "100%",
          height: "100%",
          display: "flex",
          flexDirection: "column",
          justifyContent: "space-between",
          padding: 72,
          background: "#08090b",
          color: "#edeef0",
          backgroundImage:
            "linear-gradient(rgba(255,255,255,0.04) 1px, transparent 1px), linear-gradient(90deg, rgba(255,255,255,0.04) 1px, transparent 1px)",
          backgroundSize: "48px 48px",
        }}
      >
        <div style={{ display: "flex", alignItems: "center", gap: 14, fontSize: 24, color: "#8b9099", letterSpacing: 3 }}>
          <div style={{ width: 12, height: 12, borderRadius: 12, background: "#3ecf8e" }} />
          {profile.identity.toUpperCase()} · {site.brand.toUpperCase()}
        </div>
        <div style={{ display: "flex", flexDirection: "column" }}>
          <div style={{ fontSize: 96, fontWeight: 700, letterSpacing: -4, lineHeight: 1 }}>ADAPA NISHITH</div>
          <div style={{ fontSize: 96, fontWeight: 700, letterSpacing: -4, lineHeight: 1, color: "#8b9099" }}>REDDY</div>
          <div style={{ marginTop: 32, fontSize: 36, color: "#edeef0" }}>{profile.statement}</div>
        </div>
        <div style={{ display: "flex", gap: 28, fontSize: 22, color: "#8b9099" }}>
          <span style={{ color: "#3fd4c8" }}>Electronics</span>
          <span style={{ color: "#a18bff" }}>Computing</span>
          <span style={{ color: "#4d8dff" }}>Automation</span>
          <span style={{ marginLeft: "auto", letterSpacing: 4 }}>{site.signature.toUpperCase()}</span>
        </div>
      </div>
    ),
    size,
  );
}
