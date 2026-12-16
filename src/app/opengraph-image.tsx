import { ImageResponse } from "next/og";
import { site, siteUrl } from "@/lib/site";

export const alt = site.defaultOgAlt;
export const size = {
  width: 1200,
  height: 630,
};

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
          background: "#F6F9F5",
          color: "#0F1A12",
          padding: "64px",
          fontFamily: "sans-serif",
        }}
      >
        <div
          style={{
            display: "flex",
            alignItems: "center",
            gap: "16px",
            fontSize: 28,
            color: "#15803D",
            letterSpacing: "0.08em",
            textTransform: "uppercase",
          }}
        >
          <div
            style={{
              width: 14,
              height: 14,
              borderRadius: 999,
              background: "#30D158",
            }}
          />
          <span>{site.role}</span>
        </div>
        <div style={{ display: "flex", flexDirection: "column", gap: "20px" }}>
          <div
            style={{
              fontSize: 84,
              lineHeight: 1.05,
              fontWeight: 600,
              letterSpacing: "-0.04em",
              maxWidth: "980px",
            }}
          >
            {site.name}
          </div>
          <div
            style={{
              fontSize: 34,
              lineHeight: 1.35,
              color: "#5B6B5F",
              maxWidth: "900px",
            }}
          >
            Building reliable web products across frontend, backend, and database layers.
          </div>
        </div>
        <div
          style={{
            display: "flex",
            justifyContent: "space-between",
            alignItems: "center",
            fontSize: 24,
            color: "#5B6B5F",
          }}
        >
          <span>{siteUrl.replace(/^https?:\/\//, "")}</span>
          <span>{site.location}</span>
        </div>
      </div>
    ),
    size,
  );
}
