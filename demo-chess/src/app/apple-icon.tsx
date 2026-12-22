import { ImageResponse } from "next/og";
import { cloneElement } from "react";
import { mark } from "@/demo";

export const size = { width: 180, height: 180 };
export const contentType = "image/png";

/** The home screen icon on a phone, with the same king as the browser tab. */
export default function AppleIcon() {
  return new ImageResponse(
    <div style={{ width: "100%", height: "100%", display: "flex", alignItems: "center", justifyContent: "center", background: "#2f5d50" }}>
      {cloneElement(mark, { width: 130, height: 130 })}
    </div>,
    size,
  );
}
