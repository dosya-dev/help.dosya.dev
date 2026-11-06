---
{
  "articleId": "hc-search-current-folder",
  "locale": "pt-br",
  "revision": 1,
  "title": "Pesquisar dentro da pasta correta",
  "summary": "Pesquise nomes de arquivos e pastas em uma pasta do dosya, entenda a busca não recursiva e a espera de 300 ms e resolva a falta de resultados esperados.",
  "category": "files",
  "articleSlug": "search-current-folder",
  "status": "published",
  "lastReviewed": "2026-11-01",
  "verification": "Revisado localmente em 2026-10-14 em apps/web/src/pages/files.tsx, apps/web/src/lib/files-request.ts, apps/api/src/pages/api/files/index.ts e apps/api/src/lib/repo/repo-d1/listing.ts. Os dados de pesquisa em produção não foram acessados. Correção pontual da pesquisa em pastas verificada em 2026-10-22 em apps/api/src/lib/listing/folder-listing-core.ts e apps/api/src/pages/api/files/index.search-sort.unit.test.ts: a consulta por nome no diretório atual filtra linhas de pastas e arquivos, sem pesquisar descendentes recursivamente. A data de revisão do artigo completo e as capturas existentes mantêm o alcance original. Nenhuma pesquisa foi executada em produção.",
  "related": [
    "hc-search-files",
    "hc-organize-files"
  ],
  "keywords": [
    "pesquisar pasta atual",
    "pesquisa, ordenação e visualizações",
    "ajuda do dosya",
    "armazenamento na nuvem"
  ],
  "sourceRevision": 7,
  "sourceHash": "a484922c74ee241190fd97c64fe3d81bfca75f8a66c1ebac5111866a146d7d5b"
}
---
O campo comum **Pesquisar arquivos...** pesquisa nomes de arquivos e pastas diretamente na pasta indicada no caminho de navegação. Não há um seletor separado de alcance, e itens correspondentes em pastas descendentes não são incluídos.

<figure class="help-screenshot"><a class="workflow-map-link" href="/screenshots/search-current-folder-workflow-map-2026-10-14.webp" data-light-href="/screenshots/search-current-folder-workflow-map-2026-10-14.webp" data-dark-href="/screenshots/search-current-folder-workflow-map-2026-10-14-dark.webp"><picture class="workflow-map"><source data-theme-source="dark" media="not all" srcset="/screenshots/search-current-folder-workflow-map-2026-10-14-dark.webp" type="image/webp" /><img src="/screenshots/search-current-folder-workflow-map-2026-10-14.webp" alt="Fluxo de trabalho da pesquisa na pasta atual: caminho de navegação, nome do arquivo, atualização em 300 milissegundos, itens diretos e paginação." width="1200" height="675" loading="lazy" decoding="async" /></picture></a><figcaption>Abra a pasta primeiro e pesquise os arquivos diretamente nela. Confira o caminho de navegação quando um resultado em uma subpasta ficar fora do alcance. <a class="workflow-map-full" href="/screenshots/search-current-folder-workflow-map-2026-10-14.webp" data-light-href="/screenshots/search-current-folder-workflow-map-2026-10-14.webp" data-dark-href="/screenshots/search-current-folder-workflow-map-2026-10-14-dark.webp">Abrir captura de tela em tamanho real</a>.</figcaption></figure>

## Passos

1. Em **Arquivos** na web, use o caminho de navegação ou abra pastas até chegar à pasta desejada. Para um membro restrito a uma pasta, a raiz aparente é a pasta de acesso restrito atribuída, e a pesquisa não alcança pastas acima dela.
2. Clique em **Pesquisar arquivos...** e digite parte do nome do arquivo. A comparação não diferencia maiúsculas de minúsculas em texto ASCII. % e _ são pesquisados como caracteres comuns, não como curingas.
3. Aguarde 300 milissegundos após a última tecla. O dosya grava a consulta em q na URL e volta à página 1 dos resultados.
4. Confira as linhas de arquivos e pastas correspondentes diretamente nessa pasta. A consulta também filtra pastas. Arquivos dentro de uma subpasta correspondente só entram na pesquisa quando você a abre.
5. Use **Anterior** ou **Avançar** se aparecer **Página X de Y**. A requisição web pede 100 linhas por página. A API aceita páginas de 10 a 500 linhas.
6. Para pesquisar em outra pasta, abra-a mantendo a consulta. A navegação preserva q, pesquisa os itens diretamente na nova pasta e reinicia a paginação.

<figure class="help-screenshot"><a href="/screenshots/search-files-results-2026-10-12.webp"><img src="/screenshots/search-files-results-2026-10-12.webp" alt="Resultados em Files do dosya para comparar cada nome de arquivo com o caminho de navegação atual e os controles de página." width="1160" height="900" loading="lazy" decoding="async" /></a><figcaption>Confira o caminho de navegação atual e cada nome retornado. As subpastas visíveis são opções de navegação, não resultados recursivos de arquivos. <a href="/screenshots/search-files-results-2026-10-12.webp">Abrir captura de tela em tamanho real</a>.</figcaption></figure>

## Resultado esperado

O resultado contém linhas de arquivos listados e não excluídos cujos nomes contêm a consulta e cujo ID de pasta corresponde exatamente ao local atual. Um item ainda pode aparecer como linha restrita se seu próprio modo de bloqueio for `full_lock`. Desbloqueie-o antes de abrir os dados do arquivo. Na raiz do espaço de trabalho, a mesma regra vale para arquivos na raiz. A pesquisa não examina texto de documentos, etiquetas de áudio, comentários nem outros metadados.

A operação só lê dados. Respeita a permissão da página Arquivos, a restrição a uma pasta, as regras de arquivos ocultos e a visibilidade do bloqueio completo. Limpar a consulta não expõe conteúdo além do acesso do membro.

## Solução de problemas

- **Falta um resultado de uma subpasta.** Abra essa subpasta e mantenha a consulta para pesquisar nela. A pesquisa na pasta atual não é recursiva, por definição.
- **Pastas aparecem ao lado dos arquivos encontrados.** A consulta filtra nomes de arquivos e pastas. Uma pasta encontrada é uma opção de navegação, não um resultado recursivo dos arquivos internos.
- **Aparece Nenhum arquivo corresponde à sua busca.** Remova a pontuação ou encurte a parte do nome e aguarde a pausa de atualização.
- **Aparece Não foi possível carregar esta pasta.** Leia o erro específico abaixo e pressione **Tentar novamente**. Se o acesso mudou, volte a uma pasta dentro do alcance atribuído.

## Guias relacionados

- [Pesquisar arquivos](/files/search-files)
- [Organizar arquivos](/files/organize-files)
