"use client";

import { createContext, useContext } from "react";
import { whatsappUrl } from "@/lib/config";
import type { Content } from "@/lib/content";

const ContentContext = createContext<Content | null>(null);

/** Entrega o texto do idioma da página aos componentes de cliente (botões, cabeçalho, formulário...). */
export function ContentProvider({ content, children }: { content: Content; children: React.ReactNode }) {
  return <ContentContext.Provider value={content}>{children}</ContentContext.Provider>;
}

export function useContent(): Content {
  const content = useContext(ContentContext);
  if (!content) throw new Error("useContent precisa estar dentro de <ContentProvider>");
  return content;
}

/** Link do WhatsApp com a mensagem inicial do idioma atual. */
export function useWhatsappUrl(): string {
  return whatsappUrl(useContent().whatsappMessage);
}
