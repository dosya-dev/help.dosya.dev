---
{
  "articleId": "hc-clear-file-filters",
  "locale": "pt-br",
  "revision": 1,
  "title": "Limpar filtros que escondem arquivos",
  "summary": "Limpe a pesquisa, saia da visualização do grupo e remova os filtros da barra lateral e de data ou pasta do mapa para voltar a ver a lista de arquivos desejada no dosya na web.",
  "category": "files",
  "articleSlug": "clear-file-filters",
  "status": "published",
  "lastReviewed": "2026-11-01",
  "verification": "Verificado no código local de apps/web/src/pages/files.tsx, apps/web/src/lib/files-params.ts, apps/web/src/components/files-sidebar.tsx e apps/web/src/components/map-filter-panel.tsx em 2026-10-14. O estado dos filtros em produção não foi alterado.",
  "related": [
    "hc-search-files",
    "hc-organize-files"
  ],
  "keywords": [
    "limpar filtros de arquivos",
    "pesquisa, ordenação e visualizações",
    "ajuda do dosya",
    "armazenamento na nuvem",
    "gerenciamento de arquivos"
  ],
  "sourceRevision": 6,
  "sourceHash": "8912fc2e24b1db55120b350e26b5a151cd11ff3e2b291a666a4c738a07d598d7"
}
---
Na página Arquivos da web, consulta, pasta, filtro da barra lateral e grupo são estados independentes. Não há um botão para limpar tudo. Remova o que esconde o item e preserve os limites de pesquisa de que ainda precisa.

<figure class="help-screenshot"><a class="workflow-map-link" href="/screenshots/clear-file-filters-workflow-map-2026-10-14.webp" data-light-href="/screenshots/clear-file-filters-workflow-map-2026-10-14.webp" data-dark-href="/screenshots/clear-file-filters-workflow-map-2026-10-14-dark.webp"><picture class="workflow-map"><source data-theme-source="dark" media="not all" srcset="/screenshots/clear-file-filters-workflow-map-2026-10-14-dark.webp" type="image/webp" /><img src="/screenshots/clear-file-filters-workflow-map-2026-10-14.webp" alt="Fluxo de trabalho para limpar filtros de arquivos: limpar pesquisa, selecionar All na barra lateral, navegar por pastas, reiniciar a paginação e usar Clear separado em Map." width="1200" height="675" loading="lazy" decoding="async" /></picture></a><figcaption>Remova cada filtro separadamente e compare a pasta atual e o estado da URL antes de concluir que um arquivo está ausente. <a class="workflow-map-full" href="/screenshots/clear-file-filters-workflow-map-2026-10-14.webp" data-light-href="/screenshots/clear-file-filters-workflow-map-2026-10-14.webp" data-dark-href="/screenshots/clear-file-filters-workflow-map-2026-10-14-dark.webp">Abrir captura de tela em tamanho real</a>.</figcaption></figure>

## Passos

1. Confira primeiro o caminho de navegação. Se estiver na pasta errada, escolha a pasta necessária no caminho ou **Início**. A navegação preserva a pesquisa e o filtro de tipo atuais, então continue as verificações.
2. Limpe o campo **Pesquisar arquivos...**. A página aguarda 300 milissegundos para aplicar a consulta vazia e reinicia automaticamente a paginação na página 1.
3. Na barra lateral, selecione **Tudo** para sair de **Documentos**, **Vídeos**, **Imagens**, **Compartilhado**, **Excluídos** ou **Oculto** e fechar um grupo ativo. **Tudo** mantém a pasta atual e a consulta. Já entrar ou sair de **Excluídos** leva à raiz dessa visualização, pois IDs de pastas na lixeira têm outro significado.
4. Confira se a URL não contém valores indesejados de q, filter ou group. A pasta é representada separadamente. Mantenha-a ou limpe-a conforme o alcance desejado.
5. Não redefina o formato de exibição, o tamanho das miniaturas, as colunas ou a ordem, a menos que queira mudar a apresentação. São preferências de visualização, não filtros.
6. Se o item escondido estava em **Mapa**, use o botão **Limpar**. No Mapa, **Limpar** remove a pasta selecionada, **De** e **Até**, mas mantém **Mostrar locais aproximados** como está.

<figure class="help-screenshot"><a href="/screenshots/search-files-results-2026-10-12.webp"><img src="/screenshots/search-files-results-2026-10-12.webp" alt="Referência dos resultados em Files do dosya, com campo de pesquisa, lista atual e controles para remover restrições da visualização." width="1160" height="900" loading="lazy" decoding="async" /></a><figcaption>Limpe a consulta por nome nesta área de resultados e use **All** e o caminho de navegação se ainda houver um limite de pasta ou da barra lateral. <a href="/screenshots/search-files-results-2026-10-12.webp">Abrir captura de tela em tamanho real</a>.</figcaption></figure>

## Resultado esperado

A lista de Arquivos volta à pasta escolhida sem consulta, grupo ou filtro ativo da barra lateral. Mudanças de consulta, filtro e pasta reiniciam a paginação, mostrando a primeira página. A limpeza dos controles é uma operação de leitura: não restaura arquivos excluídos, não desbloqueia arquivos protegidos nem revela itens fora da árvore de pastas atribuída ao membro.

## Solução de problemas

- **Arquivos continuam ausentes após selecionar Tudo.** Esvazie **Pesquisar arquivos...**, confira o caminho de navegação e verifique se o item foi excluído, está oculto ou tem bloqueio completo.
- **Pastas continuam visíveis durante a pesquisa.** Isso é esperado. A consulta por nome filtra as linhas de arquivos diretos. As linhas de pastas são carregadas separadamente.
- **O resultado informa Nenhum arquivo corresponde à sua busca.** Limpe ou altere a consulta por nome. Se o carregamento falhou, use **Tentar novamente** abaixo de **Não foi possível carregar esta pasta**.
- **Um marcador do mapa continua oculto após Limpar.** Ative **Mostrar locais aproximados** se o item tiver apenas uma coordenada de origem do envio.

## Guias relacionados

- [Pesquisar arquivos](/files/search-files)
- [Organizar arquivos](/files/organize-files)
