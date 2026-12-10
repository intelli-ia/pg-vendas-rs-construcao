/**
 * Ponto único para tudo o que depende do cliente.
 * Preencheu aqui, a página inteira se atualiza.
 */
import { WHATSAPP_MESSAGE } from "@/lib/content";

// TODO: trocar pelo WhatsApp oficial (DDI + DDD + número, só dígitos — Paraguai: 595...)
const WHATSAPP_PHONE = "595000000000";

/** Todos os botões da página levam a este link, com a mensagem pré-preenchida do documento. */
export const WHATSAPP_URL = `https://api.whatsapp.com/send?phone=${WHATSAPP_PHONE}&text=${encodeURIComponent(WHATSAPP_MESSAGE)}`;

/** Rodapé. Vazio = o item não aparece. */
export const INSTAGRAM_URL: string = ""; // ex.: "https://instagram.com/rsgestaoeobra"
export const PRIVACY_URL: string = ""; // link da política de privacidade
/** Dados legais e localização validados (razão social, RUC, endereço). */
export const LEGAL_INFO: string = "";

/** IDs de rastreamento. Vazio = o script não é carregado. */
export const GTM_ID: string = "";
export const META_PIXEL_ID: string = "";

/** URL pública da página (usada no compartilhamento em redes sociais). */
export const SITE_URL = process.env.NEXT_PUBLIC_SITE_URL ?? "http://localhost:3000";

/**
 * Fotos REAIS das obras entregues (arquivos em public/fotos/).
 * Enquanto `src` estiver vazio, o espaço exibe um desenho técnico na identidade da marca.
 * `kind` escolhe o desenho provisório; `title` e `tag` aparecem sobre a foto.
 */
export type Obra = { src: string; title: string; tag: string; kind: "planta" | "fachada" | "loja" | "revestimento" | "cozinha" | "banho" };

export const OBRAS: Obra[] = [
  { src: "/fotos/obra-apartamento.webp", title: "Apartamento", tag: "Reforma residencial", kind: "planta" },
  { src: "/fotos/obra-cozinha.webp", title: "Cozinha", tag: "Reforma residencial", kind: "cozinha" },
  { src: "/fotos/obra-loja.webp", title: "Loja", tag: "Adequação comercial", kind: "loja" },
  { src: "/fotos/obra-banheiro.webp", title: "Banheiro", tag: "Acabamentos", kind: "banho" },
  { src: "/fotos/obra-residencia.webp", title: "Residência", tag: "Construção do zero", kind: "fachada" },
  { src: "/fotos/obra-revestimentos.webp", title: "Revestimentos", tag: "Acabamentos", kind: "revestimento" },
];

/**
 * Fotos de banco de imagens (Unsplash, licença livre), em public/fotos/. Vazio = desenho técnico.
 * Demais fotos do layout (arquivos em public/fotos/). Vazio = desenho técnico na identidade da marca.
 * Sugestão de conteúdo entre parênteses.
 */
export const PHOTOS = {
  /** fundo do topo, largura total (fachada ou obra em andamento, de preferência na horizontal) */
  hero: "/fotos/hero.webp",
  /** bloco "problema", ao lado dos cartões flutuantes (equipe no canteiro) */
  problem: "/fotos/problema.webp",
  /** faixa larga do manifesto (imóvel entregue) */
  manifesto: "/fotos/manifesto.webp",
  /** faixa atrás do formulário de contato (obra ou fachada) */
  contact: "/fotos/contato.webp",
};

/** Fotos dos cartões de serviço, na ordem: residencial, acabamentos, comercial, construção. */
export const SERVICE_PHOTOS: string[] = ["/fotos/servico-reformas.webp", "/fotos/servico-acabamentos.webp", "/fotos/servico-comercial.webp", "/fotos/servico-construcao.webp"];
