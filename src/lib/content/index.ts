import { es } from "./es";
import { pt, type Content } from "./pt";

export type { Content };
export type Locale = Content["locale"];

/** "pt" = Brasil (rota "/"); "es" = Paraguai (rota "/py"). */
export const CONTENT: Record<Locale, Content> = { pt, es };

export const getContent = (locale: Locale): Content => CONTENT[locale];
