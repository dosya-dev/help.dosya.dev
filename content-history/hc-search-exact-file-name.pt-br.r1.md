---
{
  "articleId": "hc-search-exact-file-name",
  "locale": "pt-br",
  "revision": 1,
  "title": "Pesquisar o nome exato de um arquivo",
  "summary": "Encontre um arquivo pelo nome completo e extensão. Entenda a busca por trechos, sem modo exato com aspas, e confira os metadados e a pasta antes de abrir.",
  "category": "files",
  "articleSlug": "search-exact-file-name",
  "status": "published",
  "lastReviewed": "2026-11-01",
  "verification": "Revisado no código local em 2026-10-14 em apps/web/src/components/layout/global-search.tsx, apps/web/src/pages/search.tsx, apps/api/src/lib/listing/file-search-core.ts, apps/web/src/components/file-viewer.tsx. O comportamento em produção não foi testado. Esta revisão aguarda publicação.",
  "related": [
    "hc-search-files",
    "hc-search-file-type"
  ],
  "keywords": [
    "pesquisar nome exato de arquivo",
    "detalhes da pesquisa avançada de arquivos",
    "ajuda do dosya",
    "armazenamento na nuvem"
  ],
  "sourceRevision": 5,
  "sourceHash": "85e1bc4669ebc920d6a98bfaa39d74605ea2f25afbf7f13f9e7a943433617c51"
}
---
A pesquisa do dosya busca trechos do nome sem diferenciar maiúsculas de minúsculas. Digitar o nome completo e a extensão restringe a busca, mas as aspas não ativam um modo de correspondência exata no serviço.

<figure class="help-screenshot"><a class="workflow-map-link" href="/screenshots/search-exact-file-name-help-workflow-2026-10-14.webp" data-light-href="/screenshots/search-exact-file-name-help-workflow-2026-10-14.webp" data-dark-href="/screenshots/search-exact-file-name-help-workflow-2026-10-14-dark.webp"><picture class="workflow-map"><source data-theme-source="dark" media="not all" srcset="/screenshots/search-exact-file-name-help-workflow-2026-10-14-dark.webp" type="image/webp" /><img src="/screenshots/search-exact-file-name-help-workflow-2026-10-14.webp" alt="Fluxo de trabalho por nome exato: digite nome e extensão completos, confira a contagem de Files e os resultados, abra a pasta do arquivo e verifique os detalhes." width="1200" height="675" loading="lazy" decoding="async" /></picture></a><figcaption>Fluxo de trabalho por nome exato: digite nome e extensão completos, confira a contagem de Files e os resultados, abra a pasta do arquivo e verifique os detalhes. <a class="workflow-map-full" href="/screenshots/search-exact-file-name-help-workflow-2026-10-14.webp" data-light-href="/screenshots/search-exact-file-name-help-workflow-2026-10-14.webp" data-dark-href="/screenshots/search-exact-file-name-help-workflow-2026-10-14-dark.webp">Abrir captura de tela em tamanho real</a>.</figcaption></figure>

A pesquisa do cabeçalho consulta arquivos após uma pausa de 250 ms se houver pelo menos dois caracteres, sem contar os espaços nas pontas. Mostra até cinco arquivos e três pastas. A página completa pede até 50 linhas por tipo de resultado e as separa em abas com contagens.

## Passos

1. Abra a pesquisa no espaço de trabalho do arquivo e digite o nome completo, com a extensão.
2. Aguarde os 250 ms da pesquisa do cabeçalho ou abra a página completa de resultados para ver as contagens totais por categoria.
3. Escolha **Arquivos** e compare cada nome retornado, caractere por caractere. Ignore resultados parecidos gerados pela busca por trechos.
4. Use o tamanho, a pessoa que enviou e a data e hora de criação para distinguir linhas com nomes idênticos.
5. Abra a pasta do arquivo candidato e a aba **Detalhes** para conferir o contexto da pasta e a versão atual.
6. Se nada corresponder, remova só os caracteres incertos ou pesquise uma parte característica do nome. Não adicione aspas esperando uma sintaxe de pesquisa exata.

Você pode pôr um token como `ext:pdf` no início ou no fim da consulta para filtrar pela extensão. `ext:pdf` sozinho lista esse tipo. As regras de acesso continuam excluindo itens ocultos, descendentes de pastas bloqueadas ou fora do alcance permitido. Um resultado ausente pode indicar falta de permissão, não erro de digitação.

## Resultado esperado

O registro desejado é identificado pela comparação do nome completo e pela conferência da pasta e dos metadados. Resultados parecidos e arquivos inacessíveis não são confundidos com um nome exato encontrado.

## Guias relacionados

- [Pesquisar arquivos](/files/search-files)
- [Filtrar a pesquisa por tipo de arquivo](/files/search-file-type)
