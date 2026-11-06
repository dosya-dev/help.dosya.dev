---
{
  "articleId": "hc-sort-files",
  "locale": "pt-br",
  "revision": 1,
  "title": "Ordenar arquivos por nome, tamanho ou data",
  "summary": "Ordene Arquivos com seis opções da barra ou uma coluna visível da tabela. Entenda a direção do primeiro clique e confira a ordem sem mudar os arquivos armazenados.",
  "category": "files",
  "articleSlug": "sort-files",
  "status": "published",
  "lastReviewed": "2026-11-01",
  "verification": "Revisado com base em apps/web/src/pages/files.tsx, apps/web/src/lib/list-sort.ts, apps/api/src/lib/list-sort.ts e apps/web/src/lib/file-columns.tsx em 2026-10-14. O comportamento em produção não foi consultado. Esta revisão aguarda publicação.",
  "related": [
    "hc-search-files",
    "hc-organize-files"
  ],
  "keywords": [
    "ordenar arquivos",
    "busca, ordenação e visualizações",
    "ajuda do dosya",
    "armazenamento na nuvem",
    "gerenciamento de arquivos"
  ],
  "sourceRevision": 6,
  "sourceHash": "6db34108fddde05cc1bcb23a4e7de339623d4055a9e0b2ce734d6c37a9aac95a"
}
---
A ordenação muda a ordem retornada na visualização padrão ativa de Arquivos. Ela não renomeia, move nem regrava os itens armazenados. As visualizações comuns de pastas, Excluídos e grupos têm seis opções na barra. A lista permite ordenar por qualquer coluna visível compatível. A biblioteca de fotos tem estado e opções de ordenação próprios.

<figure class="help-screenshot"><a class="workflow-map-link" href="/screenshots/sort-files-workflow-map-2026-10-14.webp" data-light-href="/screenshots/sort-files-workflow-map-2026-10-14.webp" data-dark-href="/screenshots/sort-files-workflow-map-2026-10-14-dark.webp"><picture class="workflow-map"><source data-theme-source="dark" media="not all" srcset="/screenshots/sort-files-workflow-map-2026-10-14-dark.webp" type="image/webp" /><img src="/screenshots/sort-files-workflow-map-2026-10-14.webp" alt="Mapa claro e escuro do fluxo de trabalho: abrir Files, escolher campo e direção da ordenação, conferir a primeira e a última linha e confirmar a ordem." width="1200" height="675" loading="lazy" decoding="async" /></picture></a><figcaption>O mapa mostra como ordenar uma visualização ativa de Arquivos pela barra de ferramentas ou pelos cabeçalhos da tabela. <a class="workflow-map-full" href="/screenshots/sort-files-workflow-map-2026-10-14.webp" data-light-href="/screenshots/sort-files-workflow-map-2026-10-14.webp" data-dark-href="/screenshots/sort-files-workflow-map-2026-10-14-dark.webp">Abrir captura de tela em tamanho real</a>.</figcaption></figure>

**Rótulos das opções disponíveis.** Fora da biblioteca de fotos, a barra oferece **Mais novo**, **Mais antigo**, **Nome A-Z**, **Nome Z-A**, **Maior** e **Menor**. Por padrão, os criados mais recentemente vêm primeiro.

## Etapas

1. Abra **Arquivos** e entre na pasta comum, na visualização Excluídos ou no grupo que deseja ordenar. Faça a busca antes se quiser ordenar apenas os resultados correspondentes.
2. Abra o menu de ordenação ao lado da caixa de busca e escolha uma das seis opções. A escolha vale apenas no estado atual da página. Atualizar a página ou compartilhar sua URL faz a visualização padrão voltar a **Mais novo**.
3. Para usar outro campo, mude para lista, escolha **Colunas** e ative a coluna. Os cabeçalhos compatíveis incluem Tipo, Extensão, Versão, Quem enviou, Região, Origem, Compartilhamentos e Comentários.
4. Selecione um cabeçalho uma vez. Campos de texto começam em ordem crescente. Tamanhos, datas, números de versão, compartilhamentos e contagens de comentários começam em ordem decrescente.
5. Selecione o mesmo cabeçalho outra vez para inverter a ordem. A seta ao lado do cabeçalho ativo mostra a direção atual. A barra exibe um rótulo composto, como **Quem enviou ↑**.
6. Confira a primeira e a última linha, comparando pastas e arquivos em suas próprias seções, pois as pastas continuam fixadas acima dos arquivos.

<figure class="help-screenshot"><a href="/screenshots/search-files-results-2026-10-12.webp"><img src="/screenshots/search-files-results-2026-10-12.webp" alt="Resultados de busca por roadmap em Files, com o menu Newest e a coluna Created visíveis acima de um resultado PDF." width="1160" height="900" loading="lazy" decoding="async" /></a><figcaption>Esta visualização Files mostra a ordenação na barra de ferramentas e a coluna Created ordenável para o conjunto atual de resultados. <a href="/screenshots/search-files-results-2026-10-12.webp">Abrir captura de tela em tamanho real</a>.</figcaption></figure>

**Rótulos de datas especiais.** Nos itens de Excluídos, a coluna normal Alterado em aparece como **Excluídos** e usa a data e hora da exclusão. Bibliotecas de fotos usam Data da foto com base no momento da captura, depois na criação na origem e depois no envio. O layout da biblioteca tem opções de ordenação e estado de carregamento separados. As seis opções padrão acima não o descrevem.

## Resultado esperado

A seta ativa ou o rótulo de ordenação indica o campo e a direção escolhidos. As linhas de cada seção de pastas ou arquivos seguem essa ordem. Ordenar a lista, por si só, não muda metadados nem bytes dos arquivos.

## Guias relacionados

- [Refinar a lista de Arquivos com a busca](/files/search-files)
- [Organizar arquivos em uma estrutura duradoura](/files/organize-files)
