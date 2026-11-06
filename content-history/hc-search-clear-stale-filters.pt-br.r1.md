---
{
  "articleId": "hc-search-clear-stale-filters",
  "locale": "pt-br",
  "revision": 1,
  "title": "Limpar filtros antigos da pesquisa",
  "summary": "Limpe as restrições reais da pesquisa web: volte à aba geral, remova tokens ext e limpe a consulta. Diferencie a pesquisa global dos filtros de Arquivos.",
  "category": "files",
  "articleSlug": "search-clear-stale-filters",
  "status": "published",
  "lastReviewed": "2026-11-01",
  "verification": "Revisado no código local em 2026-10-14 em apps/web/src/pages/search.tsx, apps/web/src/components/layout/global-search.tsx, apps/api/src/lib/listing/file-search-core.ts, apps/web/src/pages/files.tsx. O comportamento em produção não foi testado. Esta revisão aguarda publicação.",
  "related": [
    "hc-search-files",
    "hc-search-file-type"
  ],
  "keywords": [
    "limpar filtros antigos da pesquisa",
    "detalhes da pesquisa avançada de arquivos",
    "ajuda do dosya",
    "armazenamento na nuvem"
  ],
  "sourceRevision": 5,
  "sourceHash": "a0f603586eb9e825de0bae4c140bde1db0fd485cfb0dc6b6988f3fa36e852d83"
}
---
O dosya tem duas áreas de pesquisa. A pesquisa no cabeçalho e `/search` consultam o espaço de trabalho ativo. A pesquisa na barra de ferramentas de **Arquivos** também pode ficar dentro de uma pasta, filtro da barra lateral ou grupo.

<figure class="help-screenshot"><a class="workflow-map-link" href="/screenshots/search-clear-stale-filters-help-workflow-2026-10-14.webp" data-light-href="/screenshots/search-clear-stale-filters-help-workflow-2026-10-14.webp" data-dark-href="/screenshots/search-clear-stale-filters-help-workflow-2026-10-14-dark.webp"><picture class="workflow-map"><source data-theme-source="dark" media="not all" srcset="/screenshots/search-clear-stale-filters-help-workflow-2026-10-14-dark.webp" type="image/webp" /><img src="/screenshots/search-clear-stale-filters-help-workflow-2026-10-14.webp" alt="Fluxo de trabalho para reiniciar a pesquisa: volte a All, limpe e substitua a consulta, redefina a visualização na barra lateral de Files e pesquise no espaço de trabalho desejado." width="1200" height="675" loading="lazy" decoding="async" /></picture></a><figcaption>Fluxo de trabalho para reiniciar a pesquisa: volte aos resultados de All, limpe e substitua a consulta, redefina a visualização na barra lateral de Arquivos e pesquise de novo no espaço de trabalho desejado. <a class="workflow-map-full" href="/screenshots/search-clear-stale-filters-help-workflow-2026-10-14.webp" data-light-href="/screenshots/search-clear-stale-filters-help-workflow-2026-10-14.webp" data-dark-href="/screenshots/search-clear-stale-filters-help-workflow-2026-10-14-dark.webp">Abrir captura de tela em tamanho real</a>.</figcaption></figure>

A página de resultados só tem as abas **Tudo**, **Arquivos**, **Pastas**, **Compartilhado** e **Solicitações de arquivos**. O tipo de arquivo pode ser indicado na consulta como `ext:pdf`. Não há etiquetas de filtro de data ou pasta nessa página. Em Arquivos, caminho de navegação, seleção na barra lateral, grupo e campo de pesquisa são restrições separadas.

## Passos

1. Na página de resultados, escolha **Tudo** para que uma aba de categoria não esconda um tipo válido de resultado.
2. Remova tokens `ext:_type_` do início ou do fim da consulta quando não quiser mais restringir os resultados a essa extensão.
3. Limpe o campo de consulta por completo e digite o novo nome sem aspas nem textos antigos no fim.
4. Se estiver usando **Arquivos**, limpe o campo **Pesquisar arquivos...** e confira o caminho de navegação, o grupo e a linha ativa da barra lateral.
5. Escolha **Tudo** na barra lateral de Arquivos ou use **Mostrar todos os arquivos** se outra visualização de conteúdo ou estado continuar ativa.
6. Execute a pesquisa sem os filtros antigos no espaço de trabalho desejado e confira as contagens antes de abrir um item.

Um token `ext:` não diferencia maiúsculas de minúsculas, aceita um ponto opcional e deve conter de 1 a 16 letras ou dígitos. Só tokens no início e no fim são interpretados como filtros. Mudar a aba de resultados altera apenas a exibição local, sem fazer uma consulta mais ampla no espaço de trabalho.

## Resultado esperado

A próxima pesquisa reflete só a nova consulta e o espaço de trabalho ativo. Se restar alguma restrição de pasta ou tipo, ela aparecerá no caminho de navegação ou na barra lateral de Arquivos, e não como um filtro da página de resultados.

## Guias relacionados

- [Pesquisar arquivos](/files/search-files)
- [Filtrar a pesquisa por tipo de arquivo](/files/search-file-type)
