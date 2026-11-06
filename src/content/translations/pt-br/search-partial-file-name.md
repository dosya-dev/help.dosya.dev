---
{
  "articleId": "hc-search-partial-file-name",
  "locale": "pt-br",
  "revision": 1,
  "title": "Encontrar um arquivo por parte do nome",
  "summary": "Pesquise uma parte estável do nome do arquivo. Entenda a busca por trechos sem diferenciar maiúsculas de minúsculas e o mínimo de dois caracteres no cabeçalho. Confira os candidatos pelos metadados.",
  "category": "files",
  "articleSlug": "search-partial-file-name",
  "status": "published",
  "lastReviewed": "2026-11-01",
  "verification": "Revisado no código local em 2026-10-14 em apps/web/src/components/layout/global-search.tsx, apps/web/src/pages/search.tsx, apps/api/src/lib/listing/file-search-core.ts, apps/web/src/lib/search/match.ts. O comportamento em produção não foi testado. Esta revisão aguarda publicação.",
  "related": [
    "hc-search-files",
    "hc-search-file-type"
  ],
  "keywords": [
    "pesquisar parte do nome de arquivo",
    "detalhes da pesquisa avançada de arquivos",
    "ajuda do dosya",
    "armazenamento na nuvem"
  ],
  "sourceRevision": 5,
  "sourceHash": "879ba0b01efd49067ef18fe606d8c24b294eb591f87c46ba847fab083dc9411e"
}
---
Use a parte do nome menos sujeita a mudar: um código de projeto, uma palavra incomum ou um trecho de data. O dosya encontra esse texto em qualquer posição do nome, sem exigir caracteres curingas.

<figure class="help-screenshot"><a class="workflow-map-link" href="/screenshots/search-partial-file-name-help-workflow-2026-10-14.webp" data-light-href="/screenshots/search-partial-file-name-help-workflow-2026-10-14.webp" data-dark-href="/screenshots/search-partial-file-name-help-workflow-2026-10-14-dark.webp"><picture class="workflow-map"><source data-theme-source="dark" media="not all" srcset="/screenshots/search-partial-file-name-help-workflow-2026-10-14-dark.webp" type="image/webp" /><img src="/screenshots/search-partial-file-name-help-workflow-2026-10-14.webp" alt="Fluxo de trabalho por parte do nome: escolha um trecho característico, digite ao menos dois caracteres, filtre por Files, compare metadados e confira a pasta do arquivo." width="1200" height="675" loading="lazy" decoding="async" /></picture></a><figcaption>Fluxo de trabalho por parte do nome: escolha um trecho característico, digite ao menos dois caracteres, filtre por Files, compare os metadados dos candidatos e confira a pasta do arquivo. <a class="workflow-map-full" href="/screenshots/search-partial-file-name-help-workflow-2026-10-14.webp" data-light-href="/screenshots/search-partial-file-name-help-workflow-2026-10-14.webp" data-dark-href="/screenshots/search-partial-file-name-help-workflow-2026-10-14-dark.webp">Abrir captura de tela em tamanho real</a>.</figcaption></figure>

A pesquisa de arquivos do cabeçalho espera a consulta ter ao menos dois caracteres, sem contar os espaços nas pontas, e aguarda 250 ms antes de pedir resultados. A busca SQL encontra trechos sem diferenciar maiúsculas de minúsculas. Porcentagem e sublinhado são tratados como texto, não como curingas.

## Passos

1. Antes de pesquisar por parte do nome, confira o espaço de trabalho ativo e escolha um trecho característico de pelo menos dois caracteres.
2. Digite esse trecho sem sufixos temporários de conflito sobre os quais tenha dúvida.
3. Escolha o grupo de resultados **Arquivos** ou abra a página completa se o menu compacto não mostrar o suficiente.
4. Adicione um token `ext:_type_` no início ou no fim só se souber a extensão.
5. Compare o nome, o tamanho, a pessoa que enviou e a data e hora de criação entre os arquivos candidatos.
6. Abra a pasta que contém o arquivo e os detalhes do visualizador antes de alterar ou compartilhar o arquivo selecionado.

Uma consulta de um caractere no cabeçalho não chama o endpoint de arquivos, embora sugestões estáticas de navegação ainda possam aparecer. O menu compacto limita a exibição a cinco arquivos e três pastas. Use a página completa se esses limites esconderem possíveis candidatos.

## Resultado esperado

A consulta parcial gera um conjunto pequeno e relevante de candidatos. A pasta e os metadados confirmam o arquivo desejado, sem depender apenas do trecho do nome.

## Guias relacionados

- [Pesquisar arquivos](/files/search-files)
- [Filtrar a pesquisa por tipo de arquivo](/files/search-file-type)
