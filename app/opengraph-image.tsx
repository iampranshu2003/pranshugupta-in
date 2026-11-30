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
          backgroundColor: "#121419",
          color: "#e3e5eb",
          padding: "64px",
          fontFamily: "system-ui, sans-serif",
        }}
      >
        <div style={{ display: "flex", alignItems: "center", gap: "14px" }}>
          <div
            style={{
              width: "16px",
              height: "16px",
              borderRadius: "9999px",
              backgroundColor: "#a9c1ff",
            }}
          />
          <span style={{ fontSize: "26px", color: "#a0a6b3" }}>
            pranshugupta.in
          </span>
        </div>

        <div style={{ display: "flex", flexDirection: "column", gap: "20px" }}>
          <div
            style={{
              fontSize: "76px",
              fontWeight: 700,
              letterSpacing: "-0.03em",
              lineHeight: 1.05,
            }}
          >
            Pranshu Gupta
          </div>
          <div
            style={{
              fontSize: "32px",
              color: "#a0a6b3",
              maxWidth: "900px",
              lineHeight: 1.35,
            }}
          >
            Android &amp; system-app developer at Primebook. Portfolio, writing,
            and live lab notebook.
          </div>
        </div>

        <div style={{ display: "flex", gap: "14px" }}>
          {["Kotlin", "Jetpack Compose", "KMP", "On-device ML"].map((tag) => (
            <div
              key={tag}
              style={{
                backgroundColor: "#2a3550",
                color: "#e3e5eb",
                padding: "10px 22px",
                borderRadius: "9999px",
                fontSize: "22px",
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
