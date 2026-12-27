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
            display: "flex",
            alignItems: "center",
            justifyContent: "center",
          }}
        >
          <div
            style={{
              width: 118,
              height: 118,
              border: "3px solid #EDEBE6",
              borderRadius: 118,
            }}
          />
          <div
            style={{
              display: "flex",
              flexDirection: "column",
              alignItems: "center",
              width: 92,
              height: 118,
              marginLeft: 22,
              marginRight: 22,
            }}
          >
            <div
              style={{
                width: 92,
                height: 3,
                background: "#EDEBE6",
              }}
            />
            <div
              style={{
                width: 3,
                height: 115,
                background: "#EDEBE6",
              }}
            />
          </div>
          <div
            style={{
              width: 118,
              height: 118,
              border: "3px solid #EDEBE6",
              borderRadius: 118,
            }}
          />
        </div>
        <div
          style={{
            marginTop: 36,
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
