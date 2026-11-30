import { ImageResponse } from "next/og";

export const alt = "Siddhya Technology - Software Development Company in India";
export const size = { width: 1200, height: 630 };
export const contentType = "image/png";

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
          padding: 80,
          background: "#1a237e",
          color: "white",
        }}
      >
        <div style={{ fontSize: 76, fontWeight: 700 }}>Siddhya Technology</div>
        <div style={{ fontSize: 40, marginTop: 24 }}>Software Development Company in India</div>
        <div style={{ fontSize: 30, marginTop: 40, opacity: 0.8 }}>
          Web · Mobile · ERPNext · Cloud · AI
        </div>
      </div>
    ),
    size,
  );
}
