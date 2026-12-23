import { ImageResponse } from "next/og";

export const alt = "Neeraj P Rao: computer vision and robotics projects";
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
          justifyContent: "space-between",
          padding: "72px 80px",
          backgroundColor: "#000",
          backgroundImage: "radial-gradient(circle at 85% 15%, rgba(249,115,22,0.35), transparent 45%)",
          color: "#fff",
          fontFamily: "sans-serif",
        }}
      >
        <div style={{ display: "flex", fontSize: 28, color: "#a1a1aa", letterSpacing: 2 }}>
          neerajprao.vercel.app
        </div>
        <div style={{ display: "flex", flexDirection: "column" }}>
          <div style={{ fontSize: 88, fontWeight: 700, letterSpacing: -2 }}>Neeraj P Rao</div>
          <div style={{ fontSize: 44, color: "#d4d4d8", marginTop: 12 }}>
            Computer Vision &amp; Robotics
          </div>
        </div>
        <div style={{ display: "flex", fontSize: 28, color: "#a1a1aa" }}>
          B.Tech CSE, RV University, Bengaluru · YOLO · ROS 2 · Arduino
        </div>
      </div>
    ),
    size,
  );
}
