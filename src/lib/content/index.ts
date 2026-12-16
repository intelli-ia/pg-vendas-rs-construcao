import { es } from "./es";
import { pt, type Content } from "./pt";

export type { Content };
export type Locale = Content["locale"];

/** "es" = Paraguai (rota "/", principal); "pt" = Brasil (rota "/br"). */
export const CONTENT: Record<Locale, Content> = { pt, es };

export const getContent = (locale: Locale): Content => CONTENT[locale];
