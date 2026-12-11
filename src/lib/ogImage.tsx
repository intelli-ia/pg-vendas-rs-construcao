import { readFile } from "node:fs/promises";
import { join } from "node:path";
import { ImageResponse } from "next/og";
import type { Content } from "@/lib/content";

export const OG_SIZE = { width: 1200, height: 630 };

/** Imagem de compartilhamento (WhatsApp, Facebook, LinkedIn...) no idioma da página. */
export async function renderOgImage(t: Content) {
  const symbol = await readFile(join(process.cwd(), "public/marca/simbolo-light.png"));
  const symbolSrc = `data:image/png;base64,${symbol.toString("base64")}`;
  const gold = "#ba8a1c";
  return new ImageResponse(
    (
      <div style={{ width: "100%", height: "100%", display: "flex", background: "linear-gradient(135deg,#031a3a 0%,#02122a 60%,#010b1c 100%)", color: "#fff" }}>
        <div style={{ width: 16, height: "100%", background: gold, display: "flex" }} />
        <div style={{ flex: 1, display: "flex", flexDirection: "column", justifyContent: "center", padding: "0 40px 0 64px" }}>
          <div style={{ display: "flex", fontSize: 22, letterSpacing: 5, color: "#e3c77a", fontWeight: 700, textTransform: "uppercase" }}>{t.tagline.join(" · ")}</div>
          <div style={{ display: "flex", flexDirection: "column", marginTop: 28, fontSize: 46, lineHeight: 1.22, textTransform: "uppercase", width: 700 }}>
            <div style={{ display: "flex" }}>{t.hero.title.lead}</div>
            <div style={{ display: "flex", color: "#e3c77a", fontWeight: 700 }}>{t.hero.title.highlight}</div>
          </div>
          <div style={{ display: "flex", marginTop: 56, fontSize: 26, color: "#aeb9cc" }}>{t.brand}</div>
        </div>
        <div style={{ width: 400, display: "flex", flexDirection: "column", alignItems: "center", justifyContent: "center", paddingRight: 56 }}>
          {/* eslint-disable-next-line @next/next/no-img-element */}
          <img src={symbolSrc} width={330} height={216} alt="" />
          <div style={{ display: "flex", marginTop: 6, fontSize: 64, fontWeight: 700 }}>
            R<span style={{ color: gold }}>&amp;</span>S
          </div>
          <div style={{ display: "flex", marginTop: 4, fontSize: 26, fontWeight: 700, letterSpacing: 3, textTransform: "uppercase" }}>{t.logoLine}</div>
        </div>
      </div>
    ),
    { ...OG_SIZE },
  );
}
