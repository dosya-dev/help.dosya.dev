---
{
  "articleId": "hc-extension-save-confirmation-missing",
  "locale": "pt-br",
  "revision": 1,
  "title": "Confira um envio da extensão quando faltar a confirmação",
  "summary": "Use Recent saves quando faltar a notificação, leia o estado exato da fila e tente de novo pela linha existente, sem criar outra captura.",
  "category": "extension",
  "articleSlug": "extension-save-confirmation-missing",
  "status": "published",
  "lastReviewed": "2026-11-01",
  "verification": "Código-fonte revisado localmente em 2026-10-14: apps/extension/src/entrypoints/popup/components/RecentSaves.tsx, apps/extension/src/entrypoints/popup/state.ts, apps/extension/src/lib/upload/one-shot.ts, apps/extension/src/lib/queue/runner.ts, apps/extension/src/lib/background/handlers.ts, apps/extension/src/entrypoints/background.ts. O comportamento de “Confira um envio da extensão quando faltar a confirmação” não foi exercitado em produção. Esta revisão aguarda publicação.",
  "related": [
    "hc-extension-reconnect",
    "hc-extension-permissions"
  ],
  "keywords": [
    "extensão confirmação de envio ausente",
    "soluções de problemas da extensão do navegador",
    "ajuda do dosya",
    "envio de arquivo pelo navegador"
  ],
  "sourceRevision": 5,
  "sourceHash": "ebbb33fb36f9995721a42a8a20a3aebc65b8e1add16e0c727d6ddc7b3b14b86d"
}
---
A falta de notificação do sistema não significa que o envio falhou. O Safari não tem API de notificação para a extensão. Outros navegadores podem suprimir notificações, mas manter o comprovante em **Recent saves**.

<figure class="help-screenshot"><a class="workflow-map-link" href="/screenshots/extension-save-confirmation-missing-help-workflow-2026-10-14.webp" data-light-href="/screenshots/extension-save-confirmation-missing-help-workflow-2026-10-14.webp" data-dark-href="/screenshots/extension-save-confirmation-missing-help-workflow-2026-10-14-dark.webp"><picture class="workflow-map"><source data-theme-source="dark" media="not all" srcset="/screenshots/extension-save-confirmation-missing-help-workflow-2026-10-14-dark.webp" type="image/webp" /><img src="/screenshots/extension-save-confirmation-missing-help-workflow-2026-10-14.webp" alt="Quatro painéis: encontrar o nome gerado, ler o estado na fila, tentar de novo pela linha existente e abrir o arquivo concluído pelo ID." width="1200" height="675" loading="lazy" decoding="async" /></picture></a><figcaption>Use Recent saves como comprovante quando faltar a notificação. Tente de novo o envio registrado em vez de recapturar a página. <a class="workflow-map-full" href="/screenshots/extension-save-confirmation-missing-help-workflow-2026-10-14.webp" data-light-href="/screenshots/extension-save-confirmation-missing-help-workflow-2026-10-14.webp" data-dark-href="/screenshots/extension-save-confirmation-missing-help-workflow-2026-10-14-dark.webp">Abrir captura de tela em tamanho original</a>.</figcaption></figure>

## Etapas

1. Abra o popup e encontre o nome gerado em **Recent saves**, em vez de buscar um nome digitado. A extensão não permite definir o nome antes de salvar.
2. Aguarde enquanto o estado ativo for **Waiting for network**, **Rate limited** ou **Finishing an earlier attempt**. O popup atualiza a fila a cada dois segundos, aproximadamente.
3. Se a linha mostrar **Signed out**, entre de novo e volte a ela. Se disser **Capture is gone**, os dados armazenados não estão mais disponíveis e o envio não pode ser concluído.
4. Se o envio puder ser tentado de novo, selecione **Retry now** uma vez para manter a identidade de idempotência do item. Uma nova tentativa a partir do pedido de permissão de uma imagem bloqueada recaptura a origem e substitui a linha com falha. Repetir a ação na página por conta própria sempre cria outro item.
5. Quando aparecer a marca de conclusão, abra o corpo da linha. O link leva diretamente a `app.dosya.dev/files?view=<fileId>`.
6. Confira o arquivo exato e o destino no dosya. Considere a linha do popup como referência quando não aparecer a notificação **Saved to dosya** do sistema operacional.

<figure class="help-screenshot"><a href="/screenshots/extension-consent-2026-10-10.webp"><img src="/screenshots/extension-consent-2026-10-10.webp" alt="Página de autorização da extensão dosya usada para novo login quando a fila mostra Signed out." width="448" height="554" loading="lazy" decoding="async" /></a><figcaption>Após entrar, volte à linha existente com falha e escolha Retry now em vez de recapturar. <a href="/screenshots/extension-consent-2026-10-10.webp">Abrir captura de tela em tamanho original</a>.</figcaption></figure>

## Resultado esperado

A linha original da fila abre um arquivo concluído ou mostra um motivo específico que impede a conclusão. A notificação suprimida, sobretudo no Safari, deixa de causar uma segunda captura desnecessária.

O popup mostra só as dez linhas locais mais recentes. Comprovantes antigos ainda podem existir no dosya depois de saírem dessa lista reduzida.

## Guias relacionados

- [Reconecte a extensão do navegador](/extension/extension-reconnect)
- [Confira as permissões da extensão](/extension/extension-permissions)
