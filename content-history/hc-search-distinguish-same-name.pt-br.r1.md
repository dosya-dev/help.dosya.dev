---
{
  "articleId": "hc-search-distinguish-same-name",
  "locale": "pt-br",
  "revision": 1,
  "title": "Distinguir arquivos com o mesmo nome",
  "summary": "Diferencie resultados com o mesmo nome pelo espaço de trabalho, pasta de destino, tamanho, pessoa que enviou, data e versão antes de alterar o arquivo desejado.",
  "category": "files",
  "articleSlug": "search-distinguish-same-name",
  "status": "published",
  "lastReviewed": "2026-11-01",
  "verification": "Revisado no código local em 2026-10-14 em apps/web/src/pages/search.tsx, apps/web/src/components/layout/global-search.tsx, apps/web/src/components/file-viewer.tsx, apps/api/src/lib/listing/file-search-core.ts. O comportamento em produção não foi testado. Esta revisão aguarda publicação.",
  "related": [
    "hc-search-files",
    "hc-search-file-type"
  ],
  "keywords": [
    "distinguir arquivos com o mesmo nome na pesquisa",
    "detalhes da pesquisa avançada de arquivos",
    "ajuda do dosya",
    "armazenamento na nuvem"
  ],
  "sourceRevision": 5,
  "sourceHash": "938d65b99bcd8075d529f6fa759e9fc5095f7ed37002ebd1e172acd6dfd21c57"
}
---
O dosya permite o mesmo nome de arquivo em pastas diferentes. Os resultados não mostram um caminho completo. Identifique o arquivo em duas etapas: compare os metadados e abra a pasta de destino ou os detalhes do visualizador.

<figure class="help-screenshot"><a class="workflow-map-link" href="/screenshots/search-distinguish-same-name-help-workflow-2026-10-14.webp" data-light-href="/screenshots/search-distinguish-same-name-help-workflow-2026-10-14.webp" data-dark-href="/screenshots/search-distinguish-same-name-help-workflow-2026-10-14-dark.webp"><picture class="workflow-map"><source data-theme-source="dark" media="not all" srcset="/screenshots/search-distinguish-same-name-help-workflow-2026-10-14-dark.webp" type="image/webp" /><img src="/screenshots/search-distinguish-same-name-help-workflow-2026-10-14.webp" alt="Fluxo de trabalho para nomes iguais: pesquise o nome completo no espaço de trabalho desejado, confira cada pasta candidata e os dados de pasta e versão e só use ações no arquivo verificado." width="1200" height="675" loading="lazy" decoding="async" /></picture></a><figcaption>Fluxo de trabalho para nomes iguais: pesquise o nome completo no espaço de trabalho desejado, confira cada pasta candidata e os dados de pasta e versão e só use ações no arquivo verificado. <a class="workflow-map-full" href="/screenshots/search-distinguish-same-name-help-workflow-2026-10-14.webp" data-light-href="/screenshots/search-distinguish-same-name-help-workflow-2026-10-14.webp" data-dark-href="/screenshots/search-distinguish-same-name-help-workflow-2026-10-14-dark.webp">Abrir captura de tela em tamanho real</a>.</figcaption></figure>

A página completa de resultados mostra tamanho do arquivo, pessoa que enviou e data e hora de criação. Selecionar um arquivo abre a pasta que o contém. A pesquisa compacta do cabeçalho mostra até cinco arquivos no menu, com tamanho e pessoa que enviou. Use a página completa quando houver mais candidatos do que essa prévia mostra.

## Passos

1. Antes de pesquisar nomes iguais, confira o espaço de trabalho ativo e digite o nome completo do arquivo, com a extensão.
2. Na página de resultados, compare o tamanho, a pessoa que enviou e a data e hora de criação de cada arquivo com o mesmo nome.
3. Abra um candidato para ir à pasta que o contém e leia o caminho de navegação (**breadcrumb**).
4. Abra o visualizador e confira a versão atual, o tamanho, a região de armazenamento, a pessoa que enviou e as datas e horas, quando disponíveis.
5. Repita com o candidato restante até os dados da pasta e da versão corresponderem ao arquivo que deseja usar.
6. Use **Renomear**, **Mover**, **Compartilhar**, **Restaurar** ou **Excluir** só depois que o visualizador e o caminho de navegação identificarem o registro correto.

A pesquisa busca trechos do nome, então linhas aparentemente exatas podem incluir nomes parecidos. Nem toda tela mostra um proprietário fixo ou o caminho completo na linha do resultado. Os identificadores dos arquivos normalmente não aparecem na lista. Use a pasta de destino e os detalhes do visualizador como contexto decisivo.

## Resultado esperado

O arquivo escolhido é identificado por espaço de trabalho, pasta que o contém, metadados e versão, sem depender só do nome repetido. Os outros registros com o mesmo nome permanecem intactos.

## Guias relacionados

- [Pesquisar arquivos](/files/search-files)
- [Filtrar a pesquisa por tipo de arquivo](/files/search-file-type)
