import { ImageResponse } from "next/og";
import { site } from "@/data/site";

export const size = { width: 1200, height: 630 };
export const contentType = "image/png";
export const alt = `${site.name} — ${site.roles.join(" · ")}`;

export default function OpengraphImage() {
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
          background: "#1c1917",
          color: "#e7e5e4",
          fontFamily: "sans-serif",
        }}
      >
        <div
          style={{
            display: "flex",
            width: 72,
            height: 72,
            borderRadius: 18,
            background: "#b45309",
            color: "#fffbeb",
            fontSize: 34,
            fontWeight: 700,
            alignItems: "center",
            justifyContent: "center",
            marginBottom: 40,
          }}
        >
          NA
        </div>
        <div style={{ fontSize: 68, fontWeight: 700, letterSpacing: "-0.02em" }}>{site.name}</div>
        <div style={{ fontSize: 32, color: "#fbbf24", marginTop: 16 }}>
          {site.roles.join("  ·  ")}
        </div>
        <div style={{ fontSize: 24, color: "#a8a29e", marginTop: 28, maxWidth: 900 }}>
          Java &amp; Spring Boot · React &amp; TypeScript · Kafka · REST APIs
        </div>
      </div>
    ),
    size
  );
}
