import { ImageResponse } from "next/og";

import { profile } from "@/data/profile";

export const alt = `${profile.name}, ${profile.role}`;
export const size = { width: 1200, height: 630 };
export const contentType = "image/png";

const stackLine = "Java · Spring Boot WebFlux · NestJS · Kafka · RabbitMQ · PostgreSQL";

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
          padding: "72px 80px",
          background: "#0a0a0a",
          color: "#f5f5f5",
        }}
      >
        <div
          style={{
            display: "flex",
            justifyContent: "space-between",
            fontSize: 22,
            letterSpacing: 4,
            textTransform: "uppercase",
            color: "#a3a3a3",
          }}
        >
          <span>Portfolio</span>
          <span>{profile.location}</span>
        </div>

        <div style={{ display: "flex", flexDirection: "column", gap: 24 }}>
          <div style={{ fontSize: 88, fontWeight: 700, letterSpacing: -3, lineHeight: 1 }}>
            {profile.name}
          </div>
          <div style={{ fontSize: 40, color: "#d4d4d4" }}>{profile.role}</div>
        </div>

        <div
          style={{
            display: "flex",
            borderTop: "1px solid #2a2a2a",
            paddingTop: 28,
            fontSize: 24,
            color: "#a3a3a3",
          }}
        >
          {stackLine}
        </div>
      </div>
    ),
    size,
  );
}
