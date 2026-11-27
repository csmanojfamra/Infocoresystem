import { ImageResponse } from "next/og";

export const alt = "Infotech Core System – Credit Co-operative Society Software";
export const size = { width: 1200, height: 630 };
export const contentType = "image/png";

export default function OgImage() {
  return new ImageResponse(
    (
      <div style={{ width: "100%", height: "100%", display: "flex", flexDirection: "column", justifyContent: "space-between", padding: 72, background: "linear-gradient(135deg,#0c1638 0%,#13235f 60%,#1d3fd8 100%)", color: "white", fontFamily: "sans-serif" }}>
        <div style={{ display: "flex", alignItems: "center", gap: 18 }}>
          <div style={{ width: 64, height: 64, borderRadius: 16, background: "#2550eb", display: "flex", alignItems: "flex-end", justifyContent: "center", gap: 10, paddingBottom: 14 }}>
            <div style={{ width: 8, height: 28, background: "white", borderRadius: 4 }} />
            <div style={{ width: 8, height: 18, background: "white", borderRadius: 4 }} />
            <div style={{ width: 8, height: 36, background: "white", borderRadius: 4 }} />
          </div>
          <div style={{ fontSize: 34, fontWeight: 700 }}>Infotech Core System</div>
        </div>
        <div style={{ display: "flex", flexDirection: "column" }}>
          <div style={{ fontSize: 68, fontWeight: 800, lineHeight: 1.1, maxWidth: 950 }}>Credit Co-operative Society Software</div>
          <div style={{ fontSize: 30, marginTop: 24, color: "#bfd3fe" }}>Cloud core banking · Deposits · Loans · Gold loan · Agent app · Compliance</div>
        </div>
        <div style={{ display: "flex", fontSize: 26, color: "#6ee7b7" }}>Book a free demo →</div>
      </div>
    ),
    size,
  );
}
