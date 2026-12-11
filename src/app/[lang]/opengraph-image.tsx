import { ImageResponse } from "next/og";
import { readFile } from "node:fs/promises";
import { join } from "node:path";
import { site } from "@/data/site";
import { locales } from "@/i18n/config";
import { getDictionary } from "@/i18n/content";

export const alt = "Omega Fire Ministries Porto-Novo";
export const size = { width: 1200, height: 630 };
export const contentType = "image/png";

export function generateStaticParams() {
  return locales.map((lang) => ({ lang }));
}

/** The preview card shown when the site is shared on WhatsApp, Facebook, X, etc. */
export default async function Image({ params }: { params: Promise<{ lang: string }> }) {
  const { lang } = await params;
  const t = getDictionary(lang === "en" ? "en" : "fr");
  const logo = `data:image/png;base64,${(await readFile(join(process.cwd(), "public/brand/ofm-logo.png"))).toString("base64")}`;
  return new ImageResponse(
    (
      <div
        style={{
          display: "flex",
          width: "100%",
          height: "100%",
          background: "radial-gradient(circle at 80% 110%, #ff5414 0%, #7a1c0c 28%, #08070b 62%)",
          color: "white",
          padding: 64,
          alignItems: "center",
          justifyContent: "space-between",
        }}
      >
        <div style={{ display: "flex", flexDirection: "column", justifyContent: "space-between", height: "100%", width: 680 }}>
          <span style={{ fontSize: 24, letterSpacing: 6, color: "#ffcd6b", fontWeight: 700 }}>OMEGA FIRE MINISTRIES</span>
          <div style={{ display: "flex", flexDirection: "column" }}>
            <span style={{ fontSize: 76, lineHeight: 1.02, fontWeight: 800 }}>{t.home.titleA}</span>
            <span style={{ fontSize: 76, lineHeight: 1.02, fontWeight: 800, color: "#ff8a3d" }}>{t.home.titleB}</span>
          </div>
          <span style={{ fontSize: 28, color: "rgba(255,255,255,0.75)" }}>
            {site.shortName} · {site.address.city}, {site.address.country}
          </span>
        </div>
        <div style={{ display: "flex", width: 420, height: 420, borderRadius: 999, background: "radial-gradient(circle, rgba(242,107,31,0.45), rgba(6,15,43,0) 70%)", alignItems: "center", justifyContent: "center" }}>
          <img src={logo} width={360} height={360} alt="" />
        </div>
      </div>
    ),
    size,
  );
}
