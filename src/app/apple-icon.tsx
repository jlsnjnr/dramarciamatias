import { ImageResponse } from "next/og";

export const runtime = "edge";
export const size = { width: 180, height: 180 };
export const contentType = "image/png";

export default function AppleIcon() {
  return new ImageResponse(
    (
      <div
        style={{
          width: "100%",
          height: "100%",
          background: "#0E2A24",
          display: "flex",
          alignItems: "center",
          justifyContent: "center",
          fontSize: 110,
          fontFamily: "serif",
          fontWeight: 600,
          color: "#C9A961",
          letterSpacing: -2,
        }}
      >
        M
      </div>
    ),
    size,
  );
}
