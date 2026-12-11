import { Cairo, Libre_Baskerville } from "next/font/google";
import Analytics from "@/components/ui/Analytics";
import MotionProvider from "@/components/ui/MotionProvider";
import type { Content } from "@/lib/content";
import "@/app/globals.css";

/** Mesma família da referência: Cairo (títulos finos 300 + negrito 700). */
const cairo = Cairo({
  subsets: ["latin"],
  weight: ["300", "400", "500", "600", "700"],
  display: "swap",
  variable: "--font-cairo",
});

/** Serifada só para o texto da logo completa ("R&S" e a segunda linha). */
const logoSerif = Libre_Baskerville({
  subsets: ["latin"],
  weight: ["700"],
  display: "swap",
  variable: "--font-logo",
});

/** <html> e <body> de cada versão do site; o idioma vem do conteúdo. */
export default function RootShell({ content, children }: { content: Content; children: React.ReactNode }) {
  return (
    <html lang={content.lang} data-scroll-behavior="smooth" className={`${cairo.variable} ${logoSerif.variable}`}>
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
