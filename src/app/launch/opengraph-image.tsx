import { ImageResponse } from "next/og";

import { oto } from "./config";

export const alt = oto.title;

export const size = {
  width: 1200,
  height: 630,
};

export const contentType = "image/png";

export default function Image() {
  return new ImageResponse(
    (
      <div
        style={{
          width: "100%",
          height: "100%",
          display: "flex",
          flexDirection: "column",
          alignItems: "center",
          justifyContent: "center",
          background: "#0B0B0C",
          color: "#EDEBE6",
        }}
      >
        <div
          style={{
            fontSize: 180,
            fontWeight: 300,
            letterSpacing: 28,
            lineHeight: 1,
          }}
        >
          {oto.title}
        </div>
        <div
          style={{
            marginTop: 28,
            fontSize: 28,
            color: "#8C8A85",
            fontWeight: 300,
          }}
        >
          {oto.opening}
        </div>
      </div>
    ),
    { ...size },
  );
}
