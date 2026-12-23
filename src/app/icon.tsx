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
          display: "flex",
          alignItems: "center",
          justifyContent: "center",
          // Signature gradient (blue, purple, pink at 135deg) with a black N.
          backgroundImage: "linear-gradient(135deg, hsl(190, 100%, 75%), hsl(280, 100%, 75%), hsl(330, 100%, 75%))",
          color: "#000",
          fontSize: 22,
          fontWeight: 700,
          borderRadius: 7,
        }}
      >
        N
      </div>
    ),
    size,
  );
}
