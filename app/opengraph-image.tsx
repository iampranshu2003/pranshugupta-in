import { ImageResponse } from "next/og";

export const alt = "Pranshu Gupta — Android & System-App Developer";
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
          backgroundColor: "#09090b",
          color: "#f4f4f5",
          padding: "64px",
          fontFamily: "system-ui, sans-serif",
        }}
      >
        <div style={{ display: "flex", alignItems: "center", gap: "12px" }}>
          <div
            style={{
              width: "12px",
              height: "12px",
              borderRadius: "9999px",
              backgroundColor: "#34d399",
            }}
          />
          <span style={{ fontSize: "24px", color: "#8a8f98" }}>
            pranshugupta.in
          </span>
        </div>

        <div style={{ display: "flex", flexDirection: "column", gap: "18px" }}>
          <div
            style={{
              fontSize: "76px",
              fontWeight: 600,
              letterSpacing: "-0.03em",
              lineHeight: 1.05,
            }}
          >
            Pranshu Gupta
          </div>
          <div
            style={{
              fontSize: "30px",
              color: "#8a8f98",
              maxWidth: "880px",
              lineHeight: 1.4,
            }}
          >
            Android &amp; system-app developer at Primebook. Portfolio, writing,
            and live lab notebook.
          </div>
        </div>

        <div style={{ display: "flex", gap: "12px" }}>
          {["Kotlin", "Jetpack Compose", "KMP", "On-device ML"].map((tag) => (
            <div
              key={tag}
              style={{
                backgroundColor: "#111114",
                border: "1px solid rgba(255,255,255,0.12)",
                color: "#a1a1aa",
                padding: "10px 20px",
                borderRadius: "10px",
                fontSize: "20px",
              }}
            >
              {tag}
            </div>
          ))}
        </div>
      </div>
    ),
    { ...size },
  );
}
