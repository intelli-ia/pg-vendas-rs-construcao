import type { Metadata, Viewport } from "next";
import RootShell from "@/components/RootShell";
import { CONTENT } from "@/lib/content";
import { buildMetadata } from "@/lib/metadata";

export const metadata: Metadata = buildMetadata(CONTENT.pt, "/br");

export const viewport: Viewport = {
  themeColor: "#02122a",
};

/** Versão Brasil (português) — rota "/br". */
export default function BrLayout({ children }: { children: React.ReactNode }) {
  return <RootShell content={CONTENT.pt}>{children}</RootShell>;
}
