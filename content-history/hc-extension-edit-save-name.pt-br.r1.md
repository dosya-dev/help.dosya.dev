---
{
  "articleId": "hc-extension-edit-save-name",
  "locale": "pt-br",
  "revision": 1,
  "title": "Renomeie um item salvo pelo navegador",
  "summary": "Salve com o nome gerado pela extensão, abra o item concluído no dosya e use Renomear, preservando a extensão do arquivo após o envio.",
  "category": "extension",
  "articleSlug": "extension-edit-save-name",
  "status": "published",
  "lastReviewed": "2026-11-01",
  "verification": "Código-fonte revisado localmente em 2026-10-14: apps/extension/src/lib/capture/filename.ts, apps/extension/src/entrypoints/popup/components/RecentSaves.tsx, apps/web/src/pages/files.tsx, apps/api/src/pages/api/files/[id]/rename.ts. O comportamento de “Renomeie um item salvo pelo navegador” não foi exercitado em produção. Esta revisão aguarda publicação.",
  "related": [
    "hc-extension-save",
    "hc-extension-save-folder"
  ],
  "keywords": [
    "extensão alterar nome salvo",
    "detalhes de captura da extensão do navegador",
    "ajuda do dosya",
    "envio de arquivo pelo navegador"
  ],
  "sourceRevision": 5,
  "sourceHash": "0903815c4e959d07599e1862bb3d3a46e2be8187d5b0f449cf8fcb10dac13038"
}
---
A extensão não tem campo de nome do arquivo antes do envio. Salve o item com o nome gerado, abra o comprovante concluído no dosya e renomeie o arquivo lá.

<figure class="help-screenshot"><a class="workflow-map-link" href="/screenshots/extension-edit-save-name-help-workflow-2026-10-14.webp" data-light-href="/screenshots/extension-edit-save-name-help-workflow-2026-10-14.webp" data-dark-href="/screenshots/extension-edit-save-name-help-workflow-2026-10-14-dark.webp"><picture class="workflow-map"><source data-theme-source="dark" media="not all" srcset="/screenshots/extension-edit-save-name-help-workflow-2026-10-14-dark.webp" type="image/webp" /><img src="/screenshots/extension-edit-save-name-help-workflow-2026-10-14.webp" alt="Quatro painéis: aceitar o nome gerado, abrir o arquivo concluído pelo ID, escolher Renomear no dosya e conferir o arquivo renomeado." width="1200" height="675" loading="lazy" decoding="async" /></picture></a><figcaption>A extensão gera o nome original. Renomeie o arquivo concluído no dosya e confira extensão, conteúdo e destino. <a class="workflow-map-full" href="/screenshots/extension-edit-save-name-help-workflow-2026-10-14.webp" data-light-href="/screenshots/extension-edit-save-name-help-workflow-2026-10-14.webp" data-dark-href="/screenshots/extension-edit-save-name-help-workflow-2026-10-14-dark.webp">Abrir captura de tela em tamanho original</a>.</figcaption></figure>

## Etapas

1. Escolha o destino na extensão e salve uma vez a captura de tela, a seleção ou a imagem da página. Não procure um campo de título antes de salvar, pois não existe.
2. Anote o nome gerado em **Recent saves**. Capturas de tela incluem o título da página e a data e hora locais. Seleções usam o título da página com `.txt`. Imagens dão preferência ao nome da origem.
3. Aguarde a marca de conclusão na linha e selecione o corpo da linha para abrir no dosya o arquivo exato pelo ID.
4. Abra o menu de ações do arquivo e escolha **Renomear**. Essa ação exige a permissão `rename_files` no espaço de trabalho.
5. Digite um novo nome útil, mantendo a extensão desejada, e confirme no diálogo **Renomear**. O app web informa **Renomeado** ou **Erro ao renomear.**
6. Reabra o arquivo e confira o nome, a extensão, a prévia e o destino, sem criar outra captura pelo navegador.

<figure class="help-screenshot"><a href="/screenshots/extension-save-controls-2026-10-10-r2.webp"><img src="/screenshots/extension-save-controls-2026-10-10-r2.webp" alt="Popup Save to dosya sem campo de nome do arquivo, com destino e ações de captura." width="360" height="560" loading="lazy" decoding="async" /></a><figcaption>O popup gera nomes automaticamente. Use Renomear no dosya após o envio. <a href="/screenshots/extension-save-controls-2026-10-10-r2.webp">Abrir captura de tela em tamanho original</a>.</figcaption></figure>

## Resultado esperado

O envio original da extensão continua sendo um só arquivo. O dosya exibe o nome informado após a ação **Renomear** ser concluída com sucesso. Conteúdo e destino não mudam.

Se **Renomear** não aparecer ou a API retornar erro de permissão, peça ao administrador do espaço de trabalho uma função com `rename_files` ou mantenha o nome gerado.

## Guias relacionados

- [Salve pelo navegador](/extension/save-from-browser)
- [Escolha a pasta de destino](/extension/extension-save-folder)
