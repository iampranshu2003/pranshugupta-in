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
          backgroundColor: "#ffffff",
          color: "#141414",
          padding: "64px",
          fontFamily: "system-ui, sans-serif",
        }}
      >
        <div style={{ display: "flex", alignItems: "center", gap: "12px" }}>
          <div
            style={{
              width: "14px",
              height: "14px",
              borderRadius: "9999px",
              backgroundColor: "#1f3dff",
            }}
          />
          <span style={{ fontSize: "24px", color: "#6b6b66" }}>
            pranshugupta.in
          </span>
        </div>

        <div style={{ display: "flex", flexDirection: "column", gap: "18px" }}>
          <div
            style={{
              display: "flex",
              flexDirection: "column",
              fontSize: "70px",
              fontWeight: 700,
              letterSpacing: "-0.035em",
              lineHeight: 1.08,
            }}
          >
            <span>I build Android apps,</span>
            <span style={{ color: "#8c8c87" }}>
              system UI &amp; on-device ML.
            </span>
          </div>
          <div
            style={{
              fontSize: "28px",
              color: "#6b6b66",
            }}
          >
            Pranshu Gupta · SDE 1 at Primebook · New Delhi
          </div>
        </div>

        <div style={{ display: "flex", gap: "12px" }}>
          {["Kotlin", "Jetpack Compose", "KMP", "On-device ML"].map((tag) => (
            <div
              key={tag}
              style={{
                backgroundColor: "#f5f5f3",
                border: "1px solid #e6e6e1",
                color: "#141414",
                padding: "10px 20px",
                borderRadius: "9999px",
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
