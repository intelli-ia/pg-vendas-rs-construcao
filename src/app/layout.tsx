import type { Metadata, Viewport } from "next";
import { Cairo } from "next/font/google";
import Analytics from "@/components/ui/Analytics";
import MotionProvider from "@/components/ui/MotionProvider";
import { SITE_URL } from "@/lib/config";
import { BRAND, HERO, TAGLINE } from "@/lib/content";
import "./globals.css";

/** Mesma família da referência: Cairo (títulos finos 300 + negrito 700). */
const cairo = Cairo({
  subsets: ["latin"],
  weight: ["300", "400", "500", "600", "700"],
  display: "swap",
  variable: "--font-cairo",
});

const title = `${BRAND} | ${TAGLINE.join(" · ")}`;
const description = `${HERO.title.lead} ${HERO.title.highlight} ${HERO.text}`;

export const metadata: Metadata = {
  metadataBase: new URL(SITE_URL),
  title,
  description,
  alternates: { canonical: "/" },
  openGraph: { title, description, type: "website", locale: "pt_BR", siteName: BRAND },
  twitter: { card: "summary_large_image", title, description },
};

export const viewport: Viewport = {
  themeColor: "#02122a",
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="pt-BR" data-scroll-behavior="smooth" className={cairo.variable}>
      <body className="font-body antialiased">
        {/* sem JavaScript, o conteúdo animado continua visível */}
        <noscript>
          <style>{`[data-reveal]{opacity:1!important;transform:none!important}`}</style>
        </noscript>
        <MotionProvider>{children}</MotionProvider>
        <Analytics />
      </body>
    </html>
  );
}
