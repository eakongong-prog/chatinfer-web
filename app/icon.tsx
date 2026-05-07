import { ImageResponse } from "next/og";

export const size = {
  width: 32,
  height: 32,
};
export const contentType = "image/png";

export default function Icon() {
  return new ImageResponse(
    (
      <div
        style={{
          width: 32,
          height: 32,
          display: "flex",
          alignItems: "center",
          justifyContent: "center",
          background: "#0f172a",
          borderRadius: 9999,
        }}
      >
        <span
          style={{
            fontSize: 18,
            fontWeight: 700,
            color: "#06b6d4",
            fontFamily: "sans-serif",
          }}
        >
          C
        </span>
      </div>
    ),
    { ...size }
  );
}
