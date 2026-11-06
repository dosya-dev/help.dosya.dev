---
{
  "articleId": "hc-mobile-preview-ebook",
  "locale": "pt-br",
  "revision": 1,
  "title": "Ler um livro digital no app dosya para celular",
  "summary": "Leia livros digitais compatíveis no celular, retome o progresso salvo, use conteúdo, busca, temas e marcadores e resolva falhas de download ou exibição.",
  "category": "files",
  "articleSlug": "mobile-preview-ebook",
  "status": "published",
  "lastReviewed": "2026-11-01",
  "verification": "Código revisado localmente em 2026-10-14: apps/mobile/src/files/format.ts, apps/mobile/app/file/[id]/read.tsx, apps/mobile/src/reader/BookReader.tsx, apps/mobile/src/reader/ReaderMenu.tsx, apps/mobile/src/reader/TocSheet.tsx, apps/mobile/src/reader/SearchSheet.tsx, apps/mobile/src/reader/ThemesSheet.tsx, apps/mobile/src/reader/readerPrefs.ts, apps/mobile/src/reader/reader-page/main.js, apps/mobile/src/reader/bookCache.ts. O comportamento em produção não foi testado. Esta revisão aguarda publicação.",
  "related": [
    "hc-mobile-browse",
    "hc-mobile-download-file"
  ],
  "keywords": [
    "celular prévia livro digital",
    "Prévias de documentos no celular",
    "Ajuda do dosya",
    "armazenamento em nuvem"
  ],
  "sourceRevision": 5,
  "sourceHash": "9be71b3dcb8bb08fecffce07c696ee94195055af4f4939725a21e998730841ab"
}
---
O leitor do dosya para celular aceita EPUB, MOBI, AZW, AZW3, CBZ e FB2. CBR não é compatível, pois o leitor integrado não consegue abrir seu contêiner RAR.

<figure class="help-screenshot"><a class="workflow-map-link" href="/screenshots/mobile-preview-ebook-help-workflow-2026-10-14.webp" data-light-href="/screenshots/mobile-preview-ebook-help-workflow-2026-10-14.webp" data-dark-href="/screenshots/mobile-preview-ebook-help-workflow-2026-10-14-dark.webp"><picture class="workflow-map"><source data-theme-source="dark" media="not all" srcset="/screenshots/mobile-preview-ebook-help-workflow-2026-10-14-dark.webp" type="image/webp" /><img src="/screenshots/mobile-preview-ebook-help-workflow-2026-10-14.webp" alt="Fluxo de trabalho de livro digital no celular: capa com Read ou Continue reading, preparo do download, navegação, ferramentas do menu e conferência do progresso salvo." width="1200" height="675" loading="lazy" decoding="async" /></picture></a><figcaption>Fluxo de trabalho de livro digital no celular: abra um livro compatível, escolha **Read** ou **Continue reading**, aguarde o preparo, navegue pelas páginas, use as ferramentas e confira o progresso. <a class="workflow-map-full" href="/screenshots/mobile-preview-ebook-help-workflow-2026-10-14.webp" data-light-href="/screenshots/mobile-preview-ebook-help-workflow-2026-10-14.webp" data-dark-href="/screenshots/mobile-preview-ebook-help-workflow-2026-10-14-dark.webp">Abrir captura de tela em tamanho real</a>.</figcaption></figure>

O visualizador de arquivos mostra uma capa gerada e **Ler**. Quando há progresso salvo, mostra a porcentagem arredondada e muda o botão para **Continuar leitura**.

## Etapas

1. Abra um livro digital compatível e confira nome, formato, tamanho e indicador de bloqueio.
2. Toque em **Ler** ou **Continuar leitura** e aguarde o download e o preparo do arquivo pelo leitor.
3. Com os controles ocultos, toque na quarta parte mais à esquerda ou mais à direita da área central da página para virar. Toque no centro para mostrar os controles.
4. Abra o menu do leitor para acessar **Conteúdo**, **Pesquisar**, **Temas e configurações**, **Compartilhar** e **Marcar página**.
5. Use **Conteúdo** ou um resultado de busca para mudar de trecho e leia até que uma nova posição e porcentagem sejam salvas.
6. Feche e reabra o livro para conferir se ele retoma a posição salva e mostra o marcador ou progresso esperado.

### Recursos do leitor

A busca aceita livros digitais e começa após pelo menos dois caracteres digitados. Os modos PDF e texto simples não a oferecem. **Conteúdo** reúne o sumário e os marcadores salvos. Temas e tamanho da fonte persistem entre livros. Os controles **A** menor e maior ajustam o tamanho em passos de 10 pontos, de 70% a 200%, e param nesses limites. Uma busca no livro inteiro retorna no máximo 100 trechos. Refine a consulta se o trecho desejado não estiver nessa lista limitada.

Links externos só abrem no navegador do sistema se a URL for considerada segura. **Compartilhar** envia o arquivo local em cache pelo painel do sistema.

### Download, cache e erros

Livros sem restrições usam o cache compartilhado de bytes com tamanho limitado e podem reabrir sem baixar a mesma versão. Livros apenas para visualização continuam legíveis, mas seu caminho local temporário é liberado ao fechar o leitor. Um livro com bloqueio completo sem token de desbloqueio volta à tela de detalhes do arquivo.

Um erro de download pela rede mostra a mensagem e **Repetir**. Se o processo de exibição da WebView for encerrado ou o leitor rejeitar o arquivo, a sobreposição mostra **Este livro não abriu** e oferece **Tentar novamente**, **Fechar livro** e **Detalhes**.

## Resultado esperado

O livro compatível abre na posição salva. A navegação e as ferramentas respondem, os marcadores e o progresso continuam salvos após fechar, e os arquivos restritos seguem as regras de bloqueio e cache temporário.

## Guias relacionados

- [Navegar pelos arquivos no celular](/files/mobile-browse-files)
- [Baixar no celular](/files/mobile-download-file)
