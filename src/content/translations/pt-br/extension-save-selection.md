---
{
  "articleId": "hc-extension-save-selection",
  "locale": "pt-br",
  "revision": 1,
  "title": "Salve o texto selecionado de uma página web",
  "summary": "Salve o texto selecionado de uma página em um arquivo de texto gerado com título e origem. Confira no dosya o resultado, limitado a um milhão de caracteres.",
  "category": "extension",
  "articleSlug": "extension-save-selection",
  "status": "published",
  "lastReviewed": "2026-11-01",
  "verification": "Código-fonte revisado localmente em 2026-10-14: apps/extension/src/entrypoints/popup/components/Actions.tsx, apps/extension/src/lib/background/menus.ts, apps/extension/src/lib/capture/selection.ts, apps/extension/src/lib/capture/filename.ts, apps/extension/src/lib/config.ts, apps/extension/src/lib/background/handlers.ts. O comportamento de “Salve o texto selecionado de uma página web” não foi exercitado em produção. Esta revisão aguarda publicação.",
  "related": [
    "hc-extension-connect",
    "hc-extension-save"
  ],
  "keywords": [
    "extensão salvar texto selecionado",
    "fluxos de trabalho da extensão do navegador",
    "ajuda do dosya",
    "armazenamento na nuvem"
  ],
  "sourceRevision": 6,
  "sourceHash": "a9ce9898daba4a2468f515579d5af46c88f6bb67dfbdf2122f99ebf1ecb3da54"
}
---
A captura salva texto simples com o título e a URL da página de origem. Não preserva HTML, imagens, cores nem a formatação visual da página.

<figure class="help-screenshot"><a class="workflow-map-link" href="/screenshots/extension-save-selection-workflow-map-2026-10-14.webp" data-light-href="/screenshots/extension-save-selection-workflow-map-2026-10-14.webp" data-dark-href="/screenshots/extension-save-selection-workflow-map-2026-10-14-dark.webp"><picture class="workflow-map"><source data-theme-source="dark" media="not all" srcset="/screenshots/extension-save-selection-workflow-map-2026-10-14-dark.webp" type="image/webp" /><img src="/screenshots/extension-save-selection-workflow-map-2026-10-14.webp" alt="Quatro painéis: selecionar texto na página, escolher Save selection, aguardar o arquivo de texto gerado e conferir Title, Source e conteúdo." width="1200" height="675" loading="lazy" decoding="async" /></picture></a><figcaption>Salve uma seleção de texto simples dentro do limite, com o contexto da página, e confira o arquivo gerado no dosya. <a class="workflow-map-full" href="/screenshots/extension-save-selection-workflow-map-2026-10-14.webp" data-light-href="/screenshots/extension-save-selection-workflow-map-2026-10-14.webp" data-dark-href="/screenshots/extension-save-selection-workflow-map-2026-10-14-dark.webp">Abrir captura de tela em tamanho original</a>.</figcaption></figure>

## Etapas

1. Selecione exatamente o texto da página que deseja preservar, sem dados sensíveis. Uma seleção só com espaços em branco não pode ser salva.
2. Abra **Save to dosya**, confira **Saving to** e escolha **Save selection**. A dica diz **Select text on the page first**.
3. Ou clique com o botão direito no texto selecionado e escolha **Save selection to dosya**. O atalho global também salva a seleção quando não está vazia.
4. Se a extensão responder **Select some text first**, selecione novamente um texto visível em uma página compatível e tente mais uma vez.
5. Aguarde a conclusão da linha gerada `<page title>.txt`. O conteúdo selecionado é cortado no limite de 1.000.000 de caracteres.
6. Abra o arquivo e confira o formato exato: `Title: <document title>`, `Source: <page URL>`, uma linha em branco e o texto capturado.

<figure class="help-screenshot"><a href="/screenshots/extension-save-controls-2026-10-10-r2.webp"><img src="/screenshots/extension-save-controls-2026-10-10-r2.webp" alt="Popup Save to dosya com Save selection e o destino selecionado." width="360" height="560" loading="lazy" decoding="async" /></a><figcaption>Save selection cria um arquivo de texto com contexto, sem etapa separada de formatação ou prévia. <a href="/screenshots/extension-save-controls-2026-10-10-r2.webp">Abrir captura de tela em tamanho original</a>.</figcaption></figure>

## Resultado esperado

O dosya contém um arquivo `.txt` no destino escolhido, com o título da página, a URL e o texto selecionado. O conteúdo continua como texto simples e respeita o limite de um milhão de caracteres.

Se o atalho global não encontrar uma seleção, captura a área visível da tela. Use a ação **Save selection** quando precisar definir claramente o tipo de resultado.

## Guias relacionados

- [Conecte a extensão](/extension/install-and-connect)
- [Salve pelo navegador](/extension/save-from-browser)
