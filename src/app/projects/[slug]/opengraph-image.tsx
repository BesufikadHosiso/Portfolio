import { ImageResponse } from "next/og";
import { getProjectBySlug } from "@/data/projects";
import { site } from "@/lib/site";

export const alt = "Project preview by Besufikad Hosiso";
export const size = {
  width: 1200,
  height: 630,
};

export const contentType = "image/png";

type Props = {
  params: Promise<{ slug: string }>;
};

export default async function ProjectOpenGraphImage({ params }: Props) {
  const { slug } = await params;
  const project = getProjectBySlug(slug);
  const title = project?.title ?? site.name;
  const summary = project?.oneLineSummary ?? site.description;
  const tags = (project?.tags ?? [site.role]).slice(0, 4);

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
            justifyContent: "space-between",
            alignItems: "center",
            fontSize: 26,
            color: "#15803D",
            textTransform: "uppercase",
            letterSpacing: "0.08em",
          }}
        >
          <span>{site.name}</span>
          <span style={{ color: "#5B6B5F" }}>{site.role}</span>
        </div>
        <div style={{ display: "flex", flexDirection: "column", gap: "22px" }}>
          <div
            style={{
              fontSize: 74,
              lineHeight: 1.06,
              fontWeight: 600,
              letterSpacing: "-0.04em",
              maxWidth: "980px",
            }}
          >
            {title}
          </div>
          <div
            style={{
              fontSize: 30,
              lineHeight: 1.4,
              color: "#5B6B5F",
              maxWidth: "940px",
            }}
          >
            {summary}
          </div>
        </div>
        <div style={{ display: "flex", gap: "12px", flexWrap: "wrap" }}>
          {tags.map((tag) => (
            <div
              key={tag}
              style={{
                display: "flex",
                padding: "10px 18px",
                borderRadius: 999,
                background: "#EAF1E8",
                border: "1px solid #DCE6D9",
                color: "#5B6B5F",
                fontSize: 22,
              }}
            >
              {tag}
            </div>
          ))}
        </div>
      </div>
    ),
    size,
  );
}
