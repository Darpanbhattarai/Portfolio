import { readFile } from "node:fs/promises";
import { join } from "node:path";
import { ImageResponse } from "next/og";

export const alt = "Darpan Bhattarai. Building intelligent solutions for real-world challenges.";
export const size = { width: 1200, height: 630 };
export const contentType = "image/png";

export default async function Image() {
  const portrait = await readFile(join(process.cwd(), "src/assets/og-portrait.png"), "base64");
  return new ImageResponse(
    (
      <div style={{ display: "flex", width: "100%", height: "100%", background: "#141211", color: "#f5f5f5" }}>
        <div style={{ display: "flex", flexDirection: "column", justifyContent: "center", width: 620, paddingLeft: 72 }}>
          <div style={{ width: 28, height: 28, borderRadius: 14, background: "#3b82f6" }} />
          <div style={{ marginTop: 36, fontSize: 84, lineHeight: 1, letterSpacing: -4 }}>Darpan Bhattarai</div>
          <div style={{ marginTop: 28, fontSize: 32, lineHeight: 1.35, color: "#b8b4b0" }}>Building intelligent solutions for real-world challenges.</div>
        </div>
        {/* eslint-disable-next-line @next/next/no-img-element */}
        <img src={`data:image/png;base64,${portrait}`} width={640} height={630} alt="" style={{ position: "absolute", right: -40, top: 0 }} />
      </div>
    ),
    size,
  );
}
