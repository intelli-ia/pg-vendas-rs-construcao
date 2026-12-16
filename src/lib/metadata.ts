import type { Metadata } from "next";
import { SITE_URL } from "@/lib/config";
import { CONTENT, type Content } from "@/lib/content";

/** Metadados de cada versão. `path` é a rota da versão; as duas se apontam via hreflang. */
export function buildMetadata(t: Content, path: string): Metadata {
  const title = `${t.brand} | ${t.tagline.join(" · ")}`;
  const description = `${t.hero.title.lead} ${t.hero.title.highlight} ${t.hero.text}`;
  return {
    metadataBase: new URL(SITE_URL),
    title,
    description,
    alternates: {
      canonical: path,
      languages: { [CONTENT.pt.lang]: "/br", [CONTENT.es.lang]: "/", "x-default": "/" },
    },
    openGraph: { title, description, type: "website", locale: t.ogLocale, siteName: t.brand, url: path },
    twitter: { card: "summary_large_image", title, description },
  };
}
