---
{
  "articleId": "hc-preview-ebook",
  "locale": "pt-br",
  "revision": 1,
  "title": "Abra a prévia de um EPUB ou livro digital no dosya",
  "summary": "Leia livros digitais compatíveis na web, use sumário, busca, marcadores, temas e progresso local e resolva falhas ao abrir o livro.",
  "category": "files",
  "articleSlug": "preview-ebook",
  "status": "published",
  "lastReviewed": "2026-11-01",
  "verification": "Revisado localmente no código em 2026-10-14: apps/web/src/components/book-viewer.tsx, apps/web/src/lib/reader/readingState.ts e apps/web/src/lib/helpers.ts. O comportamento em produção não foi testado. Esta revisão aguarda publicação.",
  "related": [
    "hc-preview-files",
    "hc-archive-preview"
  ],
  "keywords": [
    "prévia de livro digital",
    "prévias de documentos e dados",
    "ajuda do dosya",
    "armazenamento em nuvem"
  ],
  "sourceRevision": 5,
  "sourceHash": "b302d1a0618681152a1c8a6835a034f7c4b3f7ad2685ec66d36d9d71d6ef492f"
}
---
O leitor web abre EPUB, MOBI, AZW3, FB2 e CBZ com o mecanismo de livros incluído no app. Ele oferece navegação por páginas, sumário, busca, marcadores, temas de leitura e controles de tamanho do texto.

<figure class="help-screenshot"><a class="workflow-map-link" href="/screenshots/preview-ebook-help-workflow-2026-10-14.webp" data-light-href="/screenshots/preview-ebook-help-workflow-2026-10-14.webp" data-dark-href="/screenshots/preview-ebook-help-workflow-2026-10-14-dark.webp"><picture class="workflow-map"><source data-theme-source="dark" media="not all" srcset="/screenshots/preview-ebook-help-workflow-2026-10-14-dark.webp" type="image/webp" /><img src="/screenshots/preview-ebook-help-workflow-2026-10-14.webp" alt="Fluxo de trabalho da prévia de livro digital: abrir livro compatível, conferir seção e porcentagem, adicionar marcador local e confirmar retomada perto da posição salva no mesmo navegador." width="1200" height="675" loading="lazy" decoding="async" /></picture></a><figcaption>Fluxo de trabalho da prévia de livro digital: abra um livro compatível, confira a seção e a porcentagem da posição, adicione um marcador local e confirme a retomada perto da posição salva no mesmo navegador. <a class="workflow-map-full" href="/screenshots/preview-ebook-help-workflow-2026-10-14.webp" data-light-href="/screenshots/preview-ebook-help-workflow-2026-10-14.webp" data-dark-href="/screenshots/preview-ebook-help-workflow-2026-10-14-dark.webp">Abrir captura de tela em tamanho original</a>.</figcaption></figure>

A linha de posição mostra a seção e a porcentagem atuais. O leitor aguarda uma pausa na troca de páginas antes de gravar a posição. Os marcadores e o progresso ficam neste navegador, associados ao arquivo. Não são sincronizados com outro navegador nem com o app para celular.

## Passo a passo

1. Abra um livro digital compatível no visualizador web de **Arquivos** e aguarde a primeira posição legível.
2. Use **Conteúdo**, **Página anterior** ou **Próxima** para ir a uma seção conhecida.
3. Na prévia do livro, confira o título da seção e a porcentagem na linha de posição.
4. Use **Pesquisar no livro**, um tema de leitura ou os controles para diminuir e aumentar o texto conforme necessário.
5. Escolha **Marcar esta página** e confira se o marcador local ficou salvo em **Marcadores**.
6. Feche e reabra o mesmo livro no mesmo navegador e confirme a retomada perto da posição salva.

O leitor mantém no máximo 200 resultados acumulados por sessão de busca. Se a requisição dos bytes do arquivo falhar, a mensagem inclui **Não foi possível baixar o livro (_status_).** Um erro do leitor pode mostrar **Não foi possível abrir este livro.** Baixe o original para testar em outro leitor. Limpar o armazenamento do navegador também remove o progresso e os marcadores salvos neste dispositivo.

## Resultado esperado

O livro aparece com navegação funcional e porcentagem de leitura visível, e o mesmo navegador retoma a posição salva. Uma falha no download ou na análise gera um erro em vez de mostrar um leitor vazio.

## Guias relacionados

- [Abra a prévia de arquivos](/files/preview-files)
- [Examine um arquivo compactado](/files/archive-preview)
