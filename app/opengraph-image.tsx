import { ImageResponse } from "next/og"

export const alt = "INEXPORT — Dari Nusantara untuk Dunia"
export const size = { width: 1200, height: 630 }
export const contentType = "image/png"

export default function OpenGraphImage() {
  return new ImageResponse(
    <div style={{ width: "100%", height: "100%", display: "flex", position: "relative", overflow: "hidden", background: "#171314", color: "white", padding: 76, fontFamily: "Arial, sans-serif" }}>
      <div style={{ position: "absolute", width: 620, height: 620, borderRadius: 999, background: "#BC1824", filter: "blur(80px)", opacity: 0.48, left: -220, top: -280 }} />
      <div style={{ position: "absolute", width: 560, height: 560, borderRadius: 999, background: "#FFA628", filter: "blur(90px)", opacity: 0.38, right: -180, bottom: -300 }} />
      <div style={{ display: "flex", flexDirection: "column", justifyContent: "space-between", position: "relative", width: "100%" }}>
        <div style={{ display: "flex", alignItems: "center", fontSize: 34, fontWeight: 800, letterSpacing: -1 }}><span style={{ color: "#FFA628" }}>IN</span><span>EXPORT</span></div>
        <div style={{ display: "flex", flexDirection: "column" }}><div style={{ fontSize: 26, textTransform: "uppercase", letterSpacing: 5, color: "#ffb552", fontWeight: 700 }}>Dari Nusantara untuk Dunia</div><div style={{ marginTop: 20, maxWidth: 970, fontSize: 66, lineHeight: 1.05, fontWeight: 900, letterSpacing: -3 }}>Prepare. Connect. Deal. Export.</div><div style={{ marginTop: 24, fontSize: 25, color: "#dfd7d8" }}>Export readiness, sourcing B2B, negosiasi, dokumen, dan progres—dalam satu alur.</div></div>
      </div>
    </div>,
    size,
  )
}
