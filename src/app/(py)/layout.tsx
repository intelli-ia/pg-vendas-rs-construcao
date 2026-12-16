import type { Metadata, Viewport } from "next";
import RootShell from "@/components/RootShell";
import { CONTENT } from "@/lib/content";
import { buildMetadata } from "@/lib/metadata";

export const metadata: Metadata = buildMetadata(CONTENT.es, "/");

export const viewport: Viewport = {
  themeColor: "#02122a",
};

/** Versão Paraguai (espanhol) — rota "/" (principal). */
export default function PyLayout({ children }: { children: React.ReactNode }) {
  return <RootShell content={CONTENT.es}>{children}</RootShell>;
}
