---
{
  "articleId": "hc-extension-save-page-image",
  "locale": "pt-br",
  "revision": 1,
  "title": "Salve uma imagem específica de uma página no dosya",
  "summary": "Escolha o destino antes, use Save image to dosya na página, responda ao pedido de permissão da origem se ele aparecer e confira a imagem concluída.",
  "category": "extension",
  "articleSlug": "extension-save-page-image",
  "status": "published",
  "lastReviewed": "2026-11-01",
  "verification": "Código-fonte revisado localmente em 2026-10-14: apps/extension/src/lib/background/menus.ts, apps/extension/src/lib/capture/capture.ts, apps/extension/src/entrypoints/page.content.ts, apps/extension/src/lib/capture/filename.ts, apps/extension/src/lib/config.ts, apps/extension/src/entrypoints/popup/components/PermissionBanner.tsx. O comportamento de “Salve uma imagem específica de uma página no dosya” não foi exercitado em produção. Esta revisão aguarda publicação.",
  "related": [
    "hc-extension-save",
    "hc-extension-save-folder"
  ],
  "keywords": [
    "extensão salvar imagem da página",
    "detalhes de captura da extensão do navegador",
    "ajuda do dosya",
    "envio de arquivo pelo navegador"
  ],
  "sourceRevision": 5,
  "sourceHash": "058be25f21659fed0234c32be4ea70a47baafd291fb0bd0bdf0483bbc22ef655"
}
---
Salve uma imagem pelo menu do botão direito da página, usando o destino já guardado no popup. A extensão não mostra prévia da imagem nem seletor de destino durante essa ação do menu.

<figure class="help-screenshot"><a class="workflow-map-link" href="/screenshots/extension-save-page-image-help-workflow-2026-10-14.webp" data-light-href="/screenshots/extension-save-page-image-help-workflow-2026-10-14.webp" data-dark-href="/screenshots/extension-save-page-image-help-workflow-2026-10-14-dark.webp"><picture class="workflow-map"><source data-theme-source="dark" media="not all" srcset="/screenshots/extension-save-page-image-help-workflow-2026-10-14-dark.webp" type="image/webp" /><img src="/screenshots/extension-save-page-image-help-workflow-2026-10-14.webp" alt="Quatro painéis: definir Saving to, escolher Save image to dosya, revisar todos os hosts no aviso de permissão e comparar a imagem concluída." width="1200" height="675" loading="lazy" decoding="async" /></picture></a><figcaption>Escolha o destino antes de usar o menu de contexto, confira todos os hosts bloqueados exibidos juntos e verifique a imagem resultante. <a class="workflow-map-full" href="/screenshots/extension-save-page-image-help-workflow-2026-10-14.webp" data-light-href="/screenshots/extension-save-page-image-help-workflow-2026-10-14.webp" data-dark-href="/screenshots/extension-save-page-image-help-workflow-2026-10-14-dark.webp">Abrir captura de tela em tamanho original</a>.</figcaption></figure>

## Etapas

1. Abra **Save to dosya** e defina o destino desejado em **Saving to** antes de voltar à página.
2. Clique com o botão direito na imagem exata e escolha **Save image to dosya**. O navegador pede imediatamente ao processo em segundo plano que busque essa origem e a coloque na fila.
3. Se a busca direta for bloqueada, reabra o popup e confira todos os hosts separados por vírgula em **A site blocked saving an image**. **Allow** solicita de uma vez todas as origens HTTP(S) indicadas nesse aviso. Dispense o aviso com **Not now** se algum host listado for inesperado.
4. Aguarde a conclusão do envio da linha existente. O envio de uma imagem acima do limite de 50 MiB da fila para com **Larger than 50 MB**. **Not now** mantém a linha bloqueada como falha.
5. Leia o nome gerado. O dosya prefere um segmento final utilizável da URL da imagem. Caso contrário, combina o título da página com uma extensão deduzida do tipo de conteúdo.
6. Abra a linha concluída em **Recent saves** e compare as dimensões e o conteúdo visível da imagem com a origem escolhida.

<figure class="help-screenshot"><a href="/screenshots/extension-save-controls-2026-10-10-r2.webp"><img src="/screenshots/extension-save-controls-2026-10-10-r2.webp" alt="Popup Save to dosya com destino escolhido antes de salvar uma imagem pelo menu de contexto da página." width="360" height="560" loading="lazy" decoding="async" /></a><figcaption>O popup fornece o destino guardado. O menu de contexto da página fornece a origem da imagem. <a href="/screenshots/extension-save-controls-2026-10-10-r2.webp">Abrir captura de tela em tamanho original</a>.</figcaption></figure>

## Resultado esperado

Um arquivo de imagem abre pela linha concluída no destino definido antes. A permissão opcional cobriu só a lista de hosts revisada no aviso, sem liberar todos os sites na instalação.

Se o arquivo salvo diferir do elemento visual da página, o site pode fornecer uma origem responsiva ou protegida. Compare o arquivo concluído antes de excluir ou capturar algo de novo.

## Guias relacionados

- [Salve pelo navegador](/extension/save-from-browser)
- [Escolha a pasta de destino](/extension/extension-save-folder)
