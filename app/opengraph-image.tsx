import { ImageResponse } from "next/og";
import { profile } from "@/data/profile";

export const alt = `${profile.name} — ${profile.title}`;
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
          justifyContent: "space-between",
          padding: "72px",
          background: "#0a0a0a",
          backgroundImage:
            "radial-gradient(circle at 80% 0%, rgba(34,211,238,0.22), transparent 55%), linear-gradient(rgba(34,211,238,0.06) 1px, transparent 1px), linear-gradient(90deg, rgba(34,211,238,0.06) 1px, transparent 1px)",
          backgroundSize: "100% 100%, 48px 48px, 48px 48px",
          color: "#f4f7fa",
          fontFamily: "sans-serif",
        }}
      >
        <div style={{ display: "flex", alignItems: "center", gap: 16, color: "#22d3ee", fontSize: 26 }}>
          <div
            style={{
              display: "flex",
              width: 52,
              height: 52,
              borderRadius: 12,
              border: "2px solid rgba(34,211,238,0.5)",
              alignItems: "center",
              justifyContent: "center",
              fontWeight: 700,
            }}
          >
            {profile.initials}
          </div>
          <span>prem.lawand · cybersecurity portfolio</span>
        </div>

        <div style={{ display: "flex", flexDirection: "column" }}>
          <div style={{ fontSize: 92, fontWeight: 700, letterSpacing: -2 }}>{profile.name}</div>
          <div style={{ fontSize: 36, color: "#22d3ee", marginTop: 12 }}>{profile.title}</div>
          <div style={{ fontSize: 26, color: "#a3adba", marginTop: 24, maxWidth: 940 }}>
            SOC Monitoring · SIEM · Threat Detection · Network Security · Incident Response
          </div>
        </div>

        <div style={{ display: "flex", alignItems: "center", gap: 12, fontSize: 24, color: "#4ade80" }}>
          <div style={{ width: 12, height: 12, borderRadius: 6, background: "#4ade80" }} />
          {profile.availability} · {profile.location}
        </div>
      </div>
    ),
    size,
  );
}
