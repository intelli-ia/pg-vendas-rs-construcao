# R&S Gestão e Obra — Página de Vendas

Página de captação de orçamentos (reformas, acabamentos e construção) com todos os botões levando ao
WhatsApp com mensagem pré-preenchida. Next.js 16 · React 19 · Tailwind CSS 4 · TypeScript.

Referência visual: dattoengenharia.com. Identidade: logo do cliente (azul-marinho `#022648` e dourado `#ba8a1c`).

```bash
npm install
npm run dev        # http://localhost:3000
npm run build      # build de produção
npm run typecheck
```

## Antes de publicar

Quase tudo se resolve em [`src/lib/config.ts`](src/lib/config.ts).

| Pendência | Onde |
| --- | --- |
| **WhatsApp oficial** (hoje é um número provisório) | `WHATSAPP_PHONE` |
| **Fotos reais das obras entregues** (o bloco fala em "resultados reais") | arquivos em `public/fotos/` + `OBRAS` |
| Fotos de fundo (hero, problema, manifesto, contato) — hoje com fotos do Unsplash (licença livre) em `public/fotos/*.webp`; trocar por fotos reais da R&S quando houver | `PHOTOS` em `src/lib/config.ts` |
| Uma foto por serviço (4 cartões de "Que obras executamos") | `SERVICE_PHOTOS` |
| Instagram, política de privacidade e dados legais do rodapé | `INSTAGRAM_URL`, `PRIVACY_URL`, `LEGAL_INFO` |
| GTM e Meta Pixel | `GTM_ID`, `META_PIXEL_ID` |
| Domínio final | variável de ambiente `NEXT_PUBLIC_SITE_URL` |

Enquanto as fotos não chegam, cada espaço mostra um desenho técnico (planta, fachada, vista de cozinha...)
na identidade da marca. Ao preencher `src`, a foto real entra no lugar automaticamente.

## Estrutura

- `src/lib/content.ts` — copy oficial do documento (alterar somente com aprovação).
- `src/components/sections/` — os 11 blocos, na ordem do documento.
- `src/components/ui/BlueprintArt.tsx` — desenhos técnicos em SVG usados como textura e marcadores de foto.
- `src/components/ui/ProgressPanel.tsx` — painel ilustrativo de reporte semanal (hero).
- `public/marca/` — logo do cliente recortada (versões para fundo claro e escuro) e símbolo sem texto.

## Observações

- O nome no texto é **R&S Gestão e Obra** (como na copy); a logo enviada diz **R&S Construções e Reformas**.
- No bloco 8, a frase "vale verificar quais serviços..., quem acompanha..., qual é o critério... e como..." foi
  apresentada como lista de 4 itens, sem mudar as palavras.
