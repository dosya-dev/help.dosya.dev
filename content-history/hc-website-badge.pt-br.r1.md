---
{
  "articleId": "hc-website-badge",
  "locale": "pt-br",
  "revision": 1,
  "title": "Adicione o selo Backed up with dosya.dev ao seu site",
  "summary": "Escolha um selo claro, escuro ou automático em Integrações, copie o HTML e cole no rodapé de um site WordPress, Squarespace, Wix, Webflow, Shopify ou HTML simples.",
  "category": "integrations",
  "articleSlug": "website-badge",
  "status": "published",
  "lastReviewed": "2026-12-18",
  "verification": "Código revisado localmente em 2026-12-18 com base em apps/web/src/pages/integrations/badge.tsx, apps/web/src/lib/integrations.ts (badgeSnippet, BADGE_FILES, BADGE_SIZE), apps/web/src/components/layout/dashboard-sidebar.tsx e apps/web/src/i18n/messages/en.json. As etapas dos criadores de sites foram tiradas do texto da página e não foram repetidas dentro de cada criador de sites.",
  "related": [
    "hc-wordpress-connect",
    "hc-wordpress-backups",
    "hc-rclone-copy",
    "hc-s3-connect"
  ],
  "keywords": [
    "selo para site",
    "selo backed up with dosya",
    "selo de backup no rodapé",
    "html do selo do dosya",
    "adicionar selo no rodapé do wordpress",
    "selo de confiança de backup",
    "incorporar selo do dosya"
  ],
  "sourceRevision": 1,
  "sourceHash": "10250519dc2e244d5b8596434c2f7f9c52fbcb94b6256935271ea2e3d50f18bd"
}
---
O selo para site é uma pequena imagem “Backed up with dosya.dev” que você pode colocar no rodapé do seu site. Ela informa aos visitantes que os backups do site ficam no dosya. O selo é para sites cujos backups realmente estão guardados aqui, seja pela extensão para WordPress, pelo rclone, pelo S3 ou por outra ferramenta.

<figure class="help-screenshot"><a class="workflow-map-link" href="/screenshots/website-badge-help-workflow-2026-12-18.webp" data-light-href="/screenshots/website-badge-help-workflow-2026-12-18.webp" data-dark-href="/screenshots/website-badge-help-workflow-2026-12-18-dark.webp"><picture class="workflow-map"><source data-theme-source="dark" media="not all" srcset="/screenshots/website-badge-help-workflow-2026-12-18-dark.webp" type="image/webp" /><img src="/screenshots/website-badge-help-workflow-2026-12-18.webp" alt="Quatro painéis: abrir Selo para seu site em Integrações, escolher um estilo, copiar o código e o selo no rodapé de um site." width="1200" height="675" loading="lazy" decoding="async" /></picture></a><figcaption>A imagem é carregada do dosya.dev, então um selo colado continua atualizado sem nenhuma mudança da sua parte. <a class="workflow-map-full" href="/screenshots/website-badge-help-workflow-2026-12-18.webp" data-light-href="/screenshots/website-badge-help-workflow-2026-12-18.webp" data-dark-href="/screenshots/website-badge-help-workflow-2026-12-18-dark.webp">Abrir captura de tela em tamanho original</a>.</figcaption></figure>

## Antes de começar

Os backups do seu site já devem estar indo para o dosya. Se ainda não estiverem, configure isso primeiro. Para WordPress, veja [Conecte um site WordPress](/integrations/wordpress-connect).

Você precisa de uma forma de adicionar um trecho de HTML ao rodapé. A maioria dos criadores de sites tem um bloco de código ou de incorporação para isso.

## Escolha um estilo

A página oferece três estilos. A prévia mostra como o selo fica numa página clara e numa página escura.

- **Automático:** acompanha o modo claro ou escuro de cada visitante. Use quando o seu site tiver os dois modos.
- **Claro:** para rodapés claros.
- **Escuro:** para rodapés escuros.

O selo tem 213 por 32 pixels e leva ao dosya.dev. Não mude as cores nem redesenhe o selo.

## Etapas

1. No app web do dosya, abra **Integrações** na barra lateral e selecione o cartão **Selo para seu site**.
2. Em **Escolha um estilo**, escolha **Automático**, **Claro** ou **Escuro** e confira as duas prévias.
3. Em **Copie o código**, copie o trecho de HTML inteiro.
4. Em **Adicione ao seu site**, selecione a aba do seu criador de sites: WordPress, Squarespace, Wix, Webflow, Shopify ou **Qualquer site HTML**.
5. Siga as três instruções curtas dessa aba para colar o código no rodapé e depois salve ou publique.
6. Abra seu site publicado, encontre o selo no rodapé e clique nele para confirmar que abre o dosya.dev.

## Observações por criador de sites

- **WordPress:** num tema de blocos, use a parte de modelo Rodapé com um bloco HTML personalizado. Num tema clássico, use um widget HTML personalizado numa área do rodapé.
- **Squarespace:** adicione um bloco Código ao rodapé e desative a opção Display Source depois de colar.
- **Wix:** depois de colar, arraste a caixa incorporada para o rodapé e ajuste o tamanho para 213 por 32.
- **Qualquer site HTML:** cole o código dentro do rodapé, logo antes da tag de fechamento do footer, e depois envie ou publique a alteração.

Se o selo não aparecer, confira se o trecho inteiro foi colado, incluindo as tags de abertura e fechamento do link. Se o seu site bloqueia imagens de outros domínios, permita imagens de dosya.dev.

## Resultado esperado

O selo aparece no rodapé do seu site no estilo que você escolheu, e clicar nele abre o dosya.dev no navegador.

## Guias relacionados

- [Conecte um site WordPress](/integrations/wordpress-connect)
- [Gerenciar backups do WordPress](/integrations/wordpress-backups)
- [Copiar arquivos com rclone por WebDAV](/integrations/rclone)
- [Conectar um cliente compatível com S3](/integrations/s3-connect)
