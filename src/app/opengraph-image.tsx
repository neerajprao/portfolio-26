import { ImageResponse } from "next/og";

export const alt = "Neeraj P Rao: LLM, speech and vision systems";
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
          backgroundImage:
            "radial-gradient(circle at 85% 12%, hsla(280, 100%, 60%, 0.35), transparent 45%), radial-gradient(circle at 10% 95%, hsla(190, 100%, 60%, 0.25), transparent 40%)",
          color: "#fff",
          fontFamily: "sans-serif",
        }}
      >
        <div style={{ display: "flex", fontSize: 28, color: "#a1a1aa", letterSpacing: 2 }}>
          neerajprao.vercel.app
        </div>
        <div style={{ display: "flex", flexDirection: "column" }}>
          <div style={{ fontSize: 88, fontWeight: 700, letterSpacing: -2 }}>Neeraj P Rao</div>
          <div
            style={{
              display: "flex",
              fontSize: 52,
              fontWeight: 700,
              marginTop: 12,
              backgroundImage: "linear-gradient(135deg, hsl(190, 100%, 75%), hsl(280, 100%, 75%), hsl(330, 100%, 75%))",
              backgroundClip: "text",
              color: "transparent",
            }}
          >
            LLM, speech and vision systems
          </div>
          <div style={{ display: "flex", width: 160, height: 8, borderRadius: 4, marginTop: 28, backgroundImage: "linear-gradient(135deg, hsl(190, 100%, 75%), hsl(280, 100%, 75%), hsl(330, 100%, 75%))" }} />
        </div>
        <div style={{ display: "flex", fontSize: 28, color: "#a1a1aa" }}>
          CSE (AI/ML), RV University, Bengaluru · Graduating 2027
        </div>
      </div>
    ),
    size,
  );
}
