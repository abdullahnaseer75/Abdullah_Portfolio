import { ImageResponse } from "next/og";
import { readFileSync } from "node:fs";
import { join } from "node:path";
import { SITE } from "@/lib/constants";

export const runtime = "nodejs";
export const alt = SITE.title;
export const size = { width: 1200, height: 630 };
export const contentType = "image/png";

export default function OpenGraphImage() {
  let profileBase64 = "";

  try {
    const profile = readFileSync(join(process.cwd(), "public/profile-avatar.png"));
    profileBase64 = `data:image/png;base64,${profile.toString("base64")}`;
  } catch {
    /* fallback without photo if asset missing at build time */
  }

  return new ImageResponse(
    (
      <div
        style={{
          width: "100%",
          height: "100%",
          display: "flex",
          flexDirection: "column",
          alignItems: "flex-start",
          justifyContent: "space-between",
          padding: "72px",
          background: "linear-gradient(135deg, #030712 0%, #1e1b4b 45%, #4f46e5 100%)",
          color: "#f9fafb",
          fontFamily: "system-ui, sans-serif",
        }}
      >
        <div style={{ display: "flex", alignItems: "center", gap: "20px" }}>
          {profileBase64 ? (
            <img
              src={profileBase64}
              alt=""
              width={88}
              height={88}
              style={{
                borderRadius: "20px",
                border: "3px solid rgba(255,255,255,0.2)",
                objectFit: "cover",
              }}
            />
          ) : (
            <div
              style={{
                width: "88px",
                height: "88px",
                borderRadius: "20px",
                background: "linear-gradient(135deg, #6366f1, #8b5cf6)",
              }}
            />
          )}
          <span style={{ fontSize: "28px", fontWeight: 600, opacity: 0.9 }}>
            {SITE.name}
          </span>
        </div>

        <div style={{ display: "flex", flexDirection: "column", gap: "20px" }}>
          <div
            style={{
              fontSize: "64px",
              fontWeight: 700,
              lineHeight: 1.05,
              letterSpacing: "-0.03em",
              maxWidth: "900px",
            }}
          >
            {SITE.role}
          </div>
          <div
            style={{
              fontSize: "28px",
              lineHeight: 1.4,
              opacity: 0.75,
              maxWidth: "780px",
            }}
          >
            {SITE.tagline}
          </div>
        </div>

        <div style={{ fontSize: "22px", opacity: 0.55 }}>
          {SITE.url.replace("https://", "")}
        </div>
      </div>
    ),
    { ...size },
  );
}
