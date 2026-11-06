---
{
  "articleId": "hc-archive-download-one-entry",
  "locale": "pt-br",
  "revision": 1,
  "title": "Confira uma entrada baixada de um arquivo compactado",
  "summary": "Baixe uma entrada elegível pela linha indexada, entenda as recusas de acesso e compressão e verifique a cópia local sem alterar o arquivo compactado.",
  "category": "files",
  "articleSlug": "archive-download-one-entry",
  "status": "published",
  "lastReviewed": "2026-11-01",
  "verification": "Verificado localmente com apps/web/src/components/archive-viewer/archive-viewer.tsx, apps/api/src/pages/api/files/[id]/archive/entry.ts, apps/api/src/lib/container/refusals.ts e apps/web/src/lib/archive-tree.ts. O comportamento de download em produção não foi testado novamente.",
  "related": [
    "hc-archive-preview",
    "hc-archive-save-entry"
  ],
  "keywords": [
    "baixar uma entrada de arquivo compactado",
    "Detalhes de inspeção e extração de arquivos compactados",
    "ajuda do dosya",
    "armazenamento na nuvem"
  ],
  "sourceRevision": 6,
  "sourceHash": "154896b648de79d140a55e14b0dae7a66cb6ac5363cf9466dcffa575771c1fe8"
}
---
Baixar uma entrada cria uma cópia local dela. Isso não extrai todos os itens nem altera o ZIP, ISO ou IMG armazenado no dosya.

<figure class="help-screenshot"><a class="workflow-map-link" href="/screenshots/archive-download-one-entry-help-workflow-2026-10-14.webp" data-light-href="/screenshots/archive-download-one-entry-help-workflow-2026-10-14.webp" data-dark-href="/screenshots/archive-download-one-entry-help-workflow-2026-10-14-dark.webp"><picture class="workflow-map"><source data-theme-source="dark" media="not all" srcset="/screenshots/archive-download-one-entry-help-workflow-2026-10-14-dark.webp" type="image/webp" /><img src="/screenshots/archive-download-one-entry-help-workflow-2026-10-14.webp" alt="Fluxo de trabalho para baixar uma entrada de arquivo compactado: abra Archive contents, selecione a linha do arquivo pelo índice, use Download e confira os bytes salvos, considerando a normalização local do nome." width="1200" height="675" loading="lazy" decoding="async" /></picture></a><figcaption>Fluxo de trabalho para baixar uma entrada de arquivo compactado: abra Archive contents, selecione a linha do arquivo pelo índice, use Download e confira os bytes salvos, considerando a normalização local do nome. <a class="workflow-map-full" href="/screenshots/archive-download-one-entry-help-workflow-2026-10-14.webp" data-light-href="/screenshots/archive-download-one-entry-help-workflow-2026-10-14.webp" data-dark-href="/screenshots/archive-download-one-entry-help-workflow-2026-10-14-dark.webp">Abrir captura de tela em tamanho real</a>.</figcaption></figure>

### Antes de começar

- Você precisa conseguir visualizar o arquivo compactado pelo caminho de pastas. Um arquivo `view_only` ou uma pasta ancestral bloqueada ou oculta pode impedir a requisição da entrada.
- Entradas ZIP com Store (método 0) ou Deflate (método 8) são elegíveis. Este visualizador não permite baixar entradas protegidas por senha ou com métodos de compressão incompatíveis.
- Use o caminho e o tamanho descompactado da entrada para distinguir nomes iguais em pastas diferentes.

## Etapas

1. Em **Arquivos**, abra o arquivo compactado e aguarde **Conteúdo do arquivo**.
2. Expanda as pastas desejadas ou digite parte do nome em **Filtrar entradas**. Selecione a linha exata do arquivo, não a de uma pasta.
3. Confira o caminho exibido, o nome normalizado para exibição e o tamanho. Uma linha bloqueada informa **Esta entrada está protegida por senha** ou **Este arquivo foi compactado com um método incompatível com o visualizador (método N).**
4. Na área da entrada, escolha **Baixar**. Se o formato não tiver prévia no app, use **Baixar este arquivo** no cartão alternativo.
5. Permita que o navegador salve a resposta. O cabeçalho de download usa o último segmento bruto do caminho como nome UTF-8. Assim, o navegador ou sistema operacional pode normalizá-lo de forma diferente do nome exibido pelo dosya. Compare o tamanho em bytes e o conteúdo com a entrada selecionada.


### Se o download for recusado

**That entry is a folder, not a file.** indica que a linha numérica agora aponta para um diretório. Reabra o arquivo compactado e escolha um arquivo. A resposta 409 identifica uma entrada criptografada, e a 415 informa uma compressão incompatível. Uma recusa 413 na listagem indica que o diretório excedeu o limite de processamento. Nesse caso, baixe o arquivo compactado inteiro e inspecione-o localmente.

As requisições do arquivo compactado identificam entradas pelo índice numérico no diretório, sem aceitar um caminho pela URL. Os nomes também são exibidos sem caracteres de controle, controles bidirecionais e segmentos `.` ou `..`. O índice impede que um caminho manipulado selecione outra entrada no servidor. As regras de nomes do navegador e do sistema operacional definem o destino local. Escolha uma pasta isolada e continue tratando os bytes como não confiáveis.

## Resultado esperado

O navegador salva a entrada escolhida com o nome da resposta, derivado do último segmento bruto do caminho. A normalização local pode alterar o nome no disco. Nenhuma pasta ou arquivo é adicionado ao dosya, e o arquivo compactado e sua versão permanecem inalterados. Exclua a cópia local pelo sistema operacional se não precisar mais dela.

## Guias relacionados

- [Inspecione um arquivo compactado antes de extrair arquivos](/files/archive-preview)
- [Salve uma entrada de arquivo compactado no dosya](/files/archive-save-entry)
