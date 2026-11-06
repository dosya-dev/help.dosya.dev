---
{
  "articleId": "hc-extension-capture-visible-page",
  "locale": "pt-br",
  "revision": 1,
  "title": "Capture a área visível da página com a extensão",
  "summary": "Capture a área visível no navegador, identifique a recusa acima de 50 MiB que indica envio retomável e confira com segurança o PNG concluído em Recent saves.",
  "category": "extension",
  "articleSlug": "extension-capture-visible-page",
  "status": "published",
  "lastReviewed": "2026-11-01",
  "verification": "Código-fonte revisado localmente em 2026-10-14: apps/extension/src/entrypoints/popup/components/Actions.tsx, apps/extension/src/lib/background/handlers.ts, apps/extension/src/lib/capture/screenshot.ts, apps/extension/src/lib/capture/filename.ts, apps/extension/src/lib/config.ts, apps/extension/src/entrypoints/background.ts, apps/api/src/pages/api/upload/file.ts. O comportamento de “Capture a área visível da página com a extensão” não foi exercitado em produção. Esta revisão aguarda publicação.",
  "related": [
    "hc-extension-save",
    "hc-extension-save-folder"
  ],
  "keywords": [
    "extensão capturar área visível da página",
    "detalhes de captura da extensão do navegador",
    "ajuda do dosya",
    "envio de arquivo pelo navegador"
  ],
  "sourceRevision": 5,
  "sourceHash": "2dfa8bd9f4f17e039104da1de783b5621a53f1e6c4ed1f13785ff39552dcd2c6"
}
---
A captura registra exatamente a área visível da página no navegador quando você seleciona **Save visible screenshot**. A extensão coloca o PNG na fila imediatamente. Organize a página antes de começar a salvar.

<figure class="help-screenshot"><a class="workflow-map-link" href="/screenshots/extension-capture-visible-page-help-workflow-2026-10-14.webp" data-light-href="/screenshots/extension-capture-visible-page-help-workflow-2026-10-14.webp" data-dark-href="/screenshots/extension-capture-visible-page-help-workflow-2026-10-14-dark.webp"><picture class="workflow-map"><source data-theme-source="dark" media="not all" srcset="/screenshots/extension-capture-visible-page-help-workflow-2026-10-14-dark.webp" type="image/webp" /><img src="/screenshots/extension-capture-visible-page-help-workflow-2026-10-14.webp" alt="Quatro painéis: preparar a área visível exata, confirmar Saving to, escolher Save visible screenshot e ler a recusa acima de 50 MiB que indica envio retomável." width="1200" height="675" loading="lazy" decoding="async" /></picture></a><figcaption>Prepare área visível e destino, capture uma vez e distinga recusa por tamanho no envio em uma requisição de um PNG concluído. <a class="workflow-map-full" href="/screenshots/extension-capture-visible-page-help-workflow-2026-10-14.webp" data-light-href="/screenshots/extension-capture-visible-page-help-workflow-2026-10-14.webp" data-dark-href="/screenshots/extension-capture-visible-page-help-workflow-2026-10-14-dark.webp">Abrir captura de tela em tamanho original</a>.</figcaption></figure>

## Etapas

1. Feche menus, avisos de cookies, dados da conta e sobreposições privadas que não devem aparecer na imagem. Role até a área visível exata que deseja preservar.
2. Abra **Save to dosya** e confira o e-mail da conta, o espaço de trabalho e a pasta de **Saving to**. Use **Choose a folder** antes de capturar para corrigir um destino errado.
3. Selecione **Save visible screenshot**. O popup mostra **Cmd Shift S** no macOS e **Ctrl Shift S** nos demais sistemas, mas o atalho prioriza texto selecionado. Use o botão se houver seleção ativa na página.
4. Aguarde a conclusão da linha na fila em vez de capturar a mesma área de novo. O envio em uma requisição recusa arquivos PNG acima de 50 MiB com **Files over 50 MB use /api/upload/init and the resumable upload**. Uma página restrita do navegador informa **This page cannot be captured**.
5. Encontre o PNG gerado em **Recent saves**. O nome segue `<page title> YYYY-MM-DD HH.MM.png`. Caracteres inseguros viram hífens e um título inutilizável vira `untitled`.
6. Abra a linha concluída e compare o PNG salvo com a área preparada. Notificações também podem dizer **Saved to dosya**, mas no Safari a conferência ocorre no popup.

<figure class="help-screenshot"><a href="/screenshots/extension-save-controls-2026-10-10-r2.webp"><img src="/screenshots/extension-save-controls-2026-10-10-r2.webp" alt="Popup Save to dosya com destino Saving to e ação de captura de tela visível." width="360" height="560" loading="lazy" decoding="async" /></a><figcaption>O popup coloca a área visível atual na fila diretamente. Não mostra prévia separada da captura de tela. <a href="/screenshots/extension-save-controls-2026-10-10-r2.webp">Abrir captura de tela em tamanho original</a>.</figcaption></figure>

## Resultado esperado

O PNG concluído abre em **Recent saves** no destino escolhido antes da captura. Contém só a área visível, usa o nome gerado com data e hora e tem um comprovante na fila.

Se a linha disser **Waiting for network**, mantenha a captura na fila. Use **Retry now** nessa linha após uma falha definitiva em vez de criar outra captura.

## Guias relacionados

- [Salve pelo navegador](/extension/save-from-browser)
- [Escolha a pasta de destino](/extension/extension-save-folder)
