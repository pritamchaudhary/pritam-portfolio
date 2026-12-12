import { ImageResponse } from "next/og";

export const size = { width: 1200, height: 630 };
export const contentType = "image/png";

export default function OpenGraphImage() {
  return new ImageResponse(
    <div style={{ width: "100%", height: "100%", background: "#11151e", color: "#f5f4eb", display: "flex", padding: "72px", position: "relative", overflow: "hidden", fontFamily: "Arial, sans-serif" }}>
      <div style={{ display: "flex", flexDirection: "column", zIndex: 2 }}>
        <div style={{ fontSize: 22, letterSpacing: 4, color: "#d9fa58", fontWeight: 700 }}>PRITAM KUMAR / SOFTWARE ENGINEER</div>
        <div style={{ display: "flex", flexDirection: "column", fontSize: 123, fontWeight: 700, letterSpacing: -8, lineHeight: 1.02, marginTop: 95 }}><span>Ideas into</span><span>impact<span style={{ color: "#d9fa58" }}>.</span></span></div>
        <div style={{ fontSize: 25, color: "#b8bdc0", marginTop: 47 }}>Full stack products · Data systems · AI experiences</div>
      </div>
      <div style={{ position: "absolute", width: 460, height: 460, borderRadius: 230, right: -55, top: 90, background: "radial-gradient(circle at 28% 22%, #e8ffae 0%, #b6d774 38%, #4c753c 72%, #233e31 100%)", boxShadow: "0 40px 110px #a8d36544" }}/>
      <div style={{ position: "absolute", width: 560, height: 280, border: "2px solid #aec79355", borderRadius: "50%", right: -90, top: 180 }}/>
    </div>,
    size,
  );
}
