---
{
  "articleId": "hc-extension-verify-saved-item",
  "locale": "pt-br",
  "revision": 1,
  "title": "Confira no dosya um arquivo salvo pela extensão",
  "summary": "Abra a linha concluída em Recent saves pelo ID exato do arquivo. Confira o nome gerado, o destino, o tipo e o conteúdo capturado no dosya.",
  "category": "extension",
  "articleSlug": "extension-verify-saved-item",
  "status": "published",
  "lastReviewed": "2026-11-01",
  "verification": "Código-fonte revisado localmente em 2026-10-14: apps/extension/src/entrypoints/popup/components/RecentSaves.tsx, apps/extension/src/lib/background/handlers.ts, apps/extension/src/lib/store/items.ts, apps/extension/src/lib/capture/selection.ts. O comportamento de “Confira no dosya um arquivo salvo pela extensão” não foi exercitado em produção. Esta revisão aguarda publicação.",
  "related": [
    "hc-extension-save",
    "hc-extension-save-folder"
  ],
  "keywords": [
    "extensão conferir item salvo",
    "detalhes de captura da extensão do navegador",
    "ajuda do dosya",
    "envio de arquivo pelo navegador"
  ],
  "sourceRevision": 5,
  "sourceHash": "c129ddfe8645624a268e195e75f53a1a0bbdd03e92b305545f2b8ac6f03752bd"
}
---
A linha concluída em **Recent saves** é o comprovante mais seguro da extensão, pois abre o arquivo pelo ID exato retornado pelo envio ao dosya.

<figure class="help-screenshot"><a class="workflow-map-link" href="/screenshots/extension-verify-saved-item-help-workflow-2026-10-14.webp" data-light-href="/screenshots/extension-verify-saved-item-help-workflow-2026-10-14.webp" data-dark-href="/screenshots/extension-verify-saved-item-help-workflow-2026-10-14-dark.webp"><picture class="workflow-map"><source data-theme-source="dark" media="not all" srcset="/screenshots/extension-verify-saved-item-help-workflow-2026-10-14-dark.webp" type="image/webp" /><img src="/screenshots/extension-verify-saved-item-help-workflow-2026-10-14.webp" alt="Quatro painéis: encontrar a linha concluída, abrir o arquivo pelo ID exato, comparar os pixels capturados e compartilhar só após conferir." width="1200" height="675" loading="lazy" decoding="async" /></picture></a><figcaption>Use a linha concluída em Recent saves para conferir o objeto exato armazenado antes de copiar um link ou depender dele. <a class="workflow-map-full" href="/screenshots/extension-verify-saved-item-help-workflow-2026-10-14.webp" data-light-href="/screenshots/extension-verify-saved-item-help-workflow-2026-10-14.webp" data-dark-href="/screenshots/extension-verify-saved-item-help-workflow-2026-10-14-dark.webp">Abrir captura de tela em tamanho original</a>.</figcaption></figure>

## Etapas

1. Abra o popup e encontre o nome desejado em **Recent saves**. A linha concluída tem uma marca verde, em vez de uma mensagem de nova tentativa.
2. Leia o rótulo da pasta e o tempo relativo desde que o item foi salvo. Selecione o corpo da linha. O dosya abre `app.dosya.dev/files?view=<fileId>` para esse resultado exato.
3. Confira o destino e o nome gerado. Capturas de tela terminam em `.png`, seleções em `.txt`. Imagens da página usam o tipo da origem ou o tipo deduzido.
4. Para uma captura de tela, compare os pixels salvos com a área visível capturada naquele momento. O PNG não contém um registro separado da URL de origem.
5. Para uma seleção, confira `Title:`, `Source:`, a linha em branco de separação e o texto escolhido. Para uma imagem, compare as dimensões e o conteúdo realmente armazenados.
6. Mantenha o arquivo se os resultados de todas as conferências coincidirem. Use **Copy link** só após conferir, pois criar ou copiar um link de compartilhamento não valida os dados armazenados.

<figure class="help-screenshot"><a href="/screenshots/extension-save-controls-2026-10-10-r2.webp"><img src="/screenshots/extension-save-controls-2026-10-10-r2.webp" alt="Popup Save to dosya com linhas de Recent saves que identificam envios concluídos e destinos." width="360" height="560" loading="lazy" decoding="async" /></a><figcaption>A linha concluída abre o arquivo pelo ID e evita ambiguidade entre nomes repetidos ou gerados. <a href="/screenshots/extension-save-controls-2026-10-10-r2.webp">Abrir captura de tela em tamanho original</a>.</figcaption></figure>

## Resultado esperado

A linha concluída abre um arquivo com nome, tipo, pasta e conteúdo correspondentes ao método de captura. O link com o ID exato serve como comprovante do envio.

Só as dez linhas mais recentes aparecem no popup. Registros locais dos itens duram 30 dias. Os dados de arquivo associados a linhas com falha são removidos após sete dias.

## Guias relacionados

- [Salve pelo navegador](/extension/save-from-browser)
- [Escolha a pasta de destino](/extension/extension-save-folder)
