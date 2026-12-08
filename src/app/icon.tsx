import { ImageResponse } from "next/og";

import { profile } from "@/data/profile";

export const size = { width: 64, height: 64 };
export const contentType = "image/png";

export default function Icon() {
  return new ImageResponse(
    (
      <div
        style={{
          width: "100%",
          height: "100%",
          display: "flex",
          alignItems: "center",
          justifyContent: "center",
          background: "#0a0a0a",
          color: "#f5f5f5",
          fontSize: 30,
          fontWeight: 700,
          letterSpacing: -1,
          borderRadius: 12,
        }}
      >
        {profile.initials}
      </div>
    ),
    size,
  );
}
