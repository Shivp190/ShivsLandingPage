import { ImageResponse } from "next/og"

import { site } from "@/lib/site"

export const alt = "Shiv Patel, Data & BI Analyst in Pensacola, FL"
export const size = { width: 1200, height: 630 }
export const contentType = "image/png"

export default function OpenGraphImage() {
  return new ImageResponse(
    (
      <div
        style={{
          width: "100%",
          height: "100%",
          display: "flex",
          flexDirection: "column",
          justifyContent: "center",
          padding: 96,
          background: "#02090e",
          color: "#eaf1f1",
        }}
      >
        <div style={{ fontSize: 108, fontWeight: 700 }}>{site.name}</div>
        <div style={{ fontSize: 48, color: "#00b894", marginTop: 8 }}>{site.role}</div>
        <div style={{ fontSize: 34, color: "#9aa9ab", marginTop: 40 }}>
          SQL, Python, R and Power BI
        </div>
        <div style={{ fontSize: 34, color: "#9aa9ab", marginTop: 8 }}>{site.location}</div>
      </div>
    ),
    size,
  )
}
