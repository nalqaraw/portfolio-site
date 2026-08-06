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
          background: "#211c1a",
          color: "#f0e7e1",
          fontFamily: "sans-serif",
        }}
      >
        <div
          style={{
            display: "flex",
            width: 72,
            height: 72,
            borderRadius: 18,
            background: "#a85e4a",
            color: "#fdfbf7",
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
        <div style={{ fontSize: 32, color: "#eeb9a4", marginTop: 16 }}>
          {site.roles.join("  ·  ")}
        </div>
        <div style={{ fontSize: 24, color: "#b0a099", marginTop: 28, maxWidth: 900 }}>
          Java &amp; Spring Boot · React &amp; TypeScript · Kafka · REST APIs
        </div>
      </div>
    ),
    size
  );
}
