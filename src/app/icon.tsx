import { ImageResponse } from "next/og";

export const size = { width: 32, height: 32 };
export const contentType = "image/png";

export default function Icon() {
  return new ImageResponse(
    (
      <div
        style={{
          width: "100%",
          height: "100%",
          background: "#050505",
          borderRadius: 6,
          display: "flex",
          alignItems: "center",
          justifyContent: "center",
          color: "#FFFFFF",
          fontSize: 20,
          fontWeight: 700,
          fontFamily: "sans-serif",
          border: "1px solid #222222",
        }}
      >
        V.
      </div>
    ),
    { ...size }
  );
}
