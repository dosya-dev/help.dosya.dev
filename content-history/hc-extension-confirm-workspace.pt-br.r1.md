---
{
  "articleId": "hc-extension-confirm-workspace",
  "locale": "pt-br",
  "revision": 1,
  "title": "Confirme a conta e o espaço de trabalho da extensão",
  "summary": "Confira o e-mail da conta conectada e o destino Saving to antes de capturar. Confirme o espaço de trabalho e a pasta que o item na fila usará.",
  "category": "extension",
  "articleSlug": "extension-confirm-workspace",
  "status": "published",
  "lastReviewed": "2026-11-01",
  "verification": "Código-fonte revisado localmente em 2026-10-14: apps/extension/src/entrypoints/popup/components/Header.tsx, apps/extension/src/entrypoints/popup/components/DestinationRow.tsx, apps/extension/src/entrypoints/popup/components/FolderPicker.tsx, apps/extension/src/entrypoints/popup/state.ts, apps/extension/src/lib/store/prefs.ts, apps/extension/src/lib/background/handlers.ts, apps/extension/src/lib/api/routes.ts. O comportamento de “Confirme conta e espaço de trabalho da extensão” não foi exercitado em produção. Esta revisão aguarda publicação.",
  "related": [
    "hc-extension-save",
    "hc-extension-save-folder"
  ],
  "keywords": [
    "extensão confirmar espaço de trabalho",
    "detalhes de captura da extensão do navegador",
    "ajuda do dosya",
    "envio de arquivo pelo navegador"
  ],
  "sourceRevision": 5,
  "sourceHash": "6e3de61f49598016215fec4a7ffc7b1f33ad5be4b9405b0ff7bd8fa558def376"
}
---
A extensão mostra identidade e destino em dois lugares: o botão da conta no cabeçalho tem o e-mail da conta conectada, e **Saving to** identifica o espaço de trabalho e a pasta da próxima captura.

<figure class="help-screenshot"><a class="workflow-map-link" href="/screenshots/extension-confirm-workspace-help-workflow-2026-10-14.webp" data-light-href="/screenshots/extension-confirm-workspace-help-workflow-2026-10-14.webp" data-dark-href="/screenshots/extension-confirm-workspace-help-workflow-2026-10-14-dark.webp"><picture class="workflow-map"><source data-theme-source="dark" media="not all" srcset="/screenshots/extension-confirm-workspace-help-workflow-2026-10-14-dark.webp" type="image/webp" /><img src="/screenshots/extension-confirm-workspace-help-workflow-2026-10-14.webp" alt="Quatro painéis: ler email de Account, conferir Saving to, escolher o destino desejado e verificar a linha de teste concluída." width="1200" height="675" loading="lazy" decoding="async" /></picture></a><figcaption>Confira se o perfil do navegador corresponde ao email de Account e comprove que a captura na fila usou o espaço de trabalho e pasta conferidos. <a class="workflow-map-full" href="/screenshots/extension-confirm-workspace-help-workflow-2026-10-14.webp" data-light-href="/screenshots/extension-confirm-workspace-help-workflow-2026-10-14.webp" data-dark-href="/screenshots/extension-confirm-workspace-help-workflow-2026-10-14-dark.webp">Abrir captura de tela em tamanho original</a>.</figcaption></figure>

## Etapas

1. Abra **Save to dosya** no perfil do navegador ao qual a captura deve pertencer e leia o e-mail no botão **Account**.
2. Leia o valor em **Saving to**, no formato `<workspace> / <folder>`. Sem destino salvo, o botão diz **Choose a folder**.
3. Selecione a linha de destino. Em **Choose a folder**, mude o espaço de trabalho se o seletor aparecer, busque na lista de pastas e escolha a desejada.
4. Sem escolha salva, confira com cuidado a raiz selecionada automaticamente. A extensão escolhe o primeiro espaço de trabalho elegível sem criptografia. Espaços de trabalho do Vault não são oferecidos.
5. Capture um item de teste sem dados sensíveis. Mudar **Saving to** depois afeta as próximas capturas, sem mover o teste já na fila.
6. Abra a linha concluída de **Recent saves** e confirme que o rótulo da pasta corresponde ao espaço de trabalho e à pasta da etapa 3.

<figure class="help-screenshot"><a href="/screenshots/extension-save-controls-2026-10-10-r2.webp"><img src="/screenshots/extension-save-controls-2026-10-10-r2.webp" alt="Popup Save to dosya com conta conectada, linha Saving to e ações de captura." width="360" height="560" loading="lazy" decoding="async" /></a><figcaption>O email identifica a conta dosya. O rótulo Saving to combinado identifica o destino. <a href="/screenshots/extension-save-controls-2026-10-10-r2.webp">Abrir captura de tela em tamanho original</a>.</figcaption></figure>

## Resultado esperado

O popup mostra o e-mail e o destino `<workspace> / <folder>` desejados, e o teste concluído abre nesse destino. A escolha persiste após fechar e reabrir o popup.

Só cinco destinos recentes são mantidos. Com um espaço de trabalho elegível, o seletor de pastas não precisa mostrar um seletor de espaço de trabalho.

## Guias relacionados

- [Salve pelo navegador](/extension/save-from-browser)
- [Escolha a pasta de destino](/extension/extension-save-folder)
