---
{
  "articleId": "hc-archive-entry-preview",
  "locale": "pt-br",
  "revision": 1,
  "title": "Veja a prévia de um arquivo dentro de um arquivo compactado",
  "summary": "Veja a prévia de um arquivo compatível dentro de um arquivo compactado ZIP, ISO ou IMG. Entenda os limites de texto, os métodos de compressão bloqueados e a só visualização no dosya.",
  "category": "files",
  "articleSlug": "archive-entry-preview",
  "status": "published",
  "lastReviewed": "2026-11-01",
  "verification": "Verificado localmente com base em apps/web/src/components/archive-viewer/archive-viewer.tsx, apps/desktop/src/renderer/components/files/ArchiveViewer.tsx, apps/web/src/lib/text-detect.ts, apps/api/src/pages/api/files/[id]/archive/entry.ts e apps/api/src/lib/container/refusals.ts. O comportamento em produção não foi testado novamente.",
  "related": [
    "hc-archive-preview",
    "hc-preview-files"
  ],
  "keywords": [
    "prévia de entrada de arquivo compactado",
    "ferramentas de arquivo compactado",
    "ajuda do dosya",
    "armazenamento na nuvem",
    "gerenciamento de arquivos"
  ],
  "sourceRevision": 6,
  "sourceHash": "eff85f1fbda37ff5f20107db5aaa0a66d3f695389bd23c147fa59497b5b5bd4e"
}
---
A prévia do arquivo compactado exibe uma entrada compatível sem salvá-la antes como arquivo separado no dosya. Isso ajuda a confirmar o conteúdo, mas não concede permissão para baixar nem altera o contêiner.

<figure class="help-screenshot"><a class="workflow-map-link" href="/screenshots/archive-entry-preview-workflow-map-2026-10-14.webp" data-light-href="/screenshots/archive-entry-preview-workflow-map-2026-10-14.webp" data-dark-href="/screenshots/archive-entry-preview-workflow-map-2026-10-14-dark.webp"><picture class="workflow-map"><source data-theme-source="dark" media="not all" srcset="/screenshots/archive-entry-preview-workflow-map-2026-10-14-dark.webp" type="image/webp" /><img src="/screenshots/archive-entry-preview-workflow-map-2026-10-14.webp" alt="Fluxo de trabalho da prévia de entrada de arquivo compactado: linha de arquivo selecionada pelo índice e conteúdo exibido na área de prévia." width="1200" height="675" loading="lazy" decoding="async" /></picture></a><figcaption>Use o nome e o tamanho da linha para identificar a entrada selecionada e compare-os com a legenda na área de prévia. <a class="workflow-map-full" href="/screenshots/archive-entry-preview-workflow-map-2026-10-14.webp" data-light-href="/screenshots/archive-entry-preview-workflow-map-2026-10-14.webp" data-dark-href="/screenshots/archive-entry-preview-workflow-map-2026-10-14-dark.webp">Abrir captura de tela em tamanho original</a>.</figcaption></figure>

## Conteúdos com prévia

No navegador e no app para computador, a prévia de arquivos compactados mostra imagens, PDFs, vídeo, áudio e texto legível. Para entradas, a detecção de texto usa só o nome: extensões comuns de código-fonte, configuração, marcação, legendas e texto simples, além de nomes sem extensão reconhecidos, como `README` e `Dockerfile`. Nenhum tipo MIME é informado nessa verificação.

Entradas de texto acima de 2 MiB não são buscadas para exibição na prévia. O cartão informa **Este item é grande demais para a prévia no app (size).** e oferece **Baixar este arquivo**. Para texto compatível, o dosya busca a entrada inteira, mas exibe no máximo 200.000 caracteres. Ao encurtar, informa **Mostrando os primeiros 200.000 caracteres. Baixe o arquivo para ver o restante.**

## Etapas

1. Abra o ZIP, ISO ou IMG no navegador ou no app para computador.
2. Navegue na lista **Conteúdo do arquivo** ou digite em **Filtrar entradas** para filtrar por nome.
3. Selecione uma linha de arquivo que mostre tamanho. Linhas de diretório expandem ou recolhem pastas e não se tornam seleções de prévia.
4. Confirme que a barra da entrada selecionada mostra o nome desejado. A legenda das prévias de imagem, mídia e texto inclui o nome normalizado e o tamanho descompactado.
5. Use os controles nativos nas prévias de PDF, vídeo ou áudio conforme necessário. Tipos incompatíveis mostram um cartão de download em vez de conteúdo enganoso.
6. Feche a prévia ao terminar a inspeção. Esse fluxo de trabalho não exige extração.

<figure class="help-screenshot"><a href="/screenshots/preview-supported-image-2026-10-12.webp"><img src="/screenshots/preview-supported-image-2026-10-12.webp" alt="Exemplo de imagem compatível com o conteúdo visual que deve aparecer após selecionar uma entrada de imagem em um arquivo compactado." width="1440" height="1000" loading="lazy" decoding="async" /></a><figcaption>Uma imagem compatível abre direto na área de prévia. Quando há nomes finais repetidos, a identificação pela linha do arquivo compactado continua sendo a conferência decisiva. <a href="/screenshots/preview-supported-image-2026-10-12.webp">Abrir captura de tela em tamanho original</a>.</figcaption></figure>

## Acesso e erros

Requisições de prévia usam as permissões de visualização. Um arquivo compactado ou uma pasta ancestral em modo só visualização ainda pode permitir a prévia, embora **Baixar** e **Salvar no dosya** sejam recusados depois pelas regras mais rígidas. Bloqueios completos, conteúdo oculto e pastas fora da pasta de acesso restrito permitida ao membro continuam indisponíveis.

Só entradas STORE e DEFLATE abrem. Proteção por senha gera **Esta entrada está protegida por senha**. Outros algoritmos retornam erros como **This entry uses Deflate64 compression, which is not supported.** Se o comprimento dos dados diferir do tamanho declarado, o dosya trata o contêiner como malformado em vez de transmitir bytes sem verificação.

A mensagem **Não foi possível abrir esta entrada.** indica erro de busca ou decodificação na prévia de texto. Selecione a linha mais uma vez e confirme a versão do arquivo compactado. Se a mesma prévia continuar falhando, tente baixar o arquivo compactado inteiro e abri-lo com um utilitário local confiável. Respostas de entradas podem ficar em cache privado por 3.600 segundos. URLs de versões específicas impedem que a entrada de uma versão seja confundida com a de outra.

## Resultado esperado

A prévia mostra a entrada exata selecionada, oferece apenas o download ou informa a recusa e explica por que a exibição está indisponível. O arquivo compactado armazenado não recebe nova versão e nenhum item extraído é criado na nuvem.

## Guias relacionados

- [Confira arquivos compactados](/files/archive-preview)
- [Veja prévias de arquivos](/files/preview-files)
