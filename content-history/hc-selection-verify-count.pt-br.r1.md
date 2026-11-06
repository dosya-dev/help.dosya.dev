---
{
  "articleId": "hc-selection-verify-count",
  "locale": "pt-br",
  "revision": 1,
  "title": "Conferir a contagem de uma seleção de vários arquivos",
  "summary": "Confira o indicador de seleção em Arquivos comparando linhas destacadas, limites de página, itens bloqueados e vídeos de Live Photos antes de uma ação em lote.",
  "category": "files",
  "articleSlug": "selection-verify-count",
  "status": "published",
  "lastReviewed": "2026-11-01",
  "verification": "Revisado com base em apps/web/src/pages/files.tsx, apps/web/src/lib/live-photos.ts e apps/web/src/lib/files-request.ts em 2026-10-14. O comportamento em produção não foi consultado. Esta revisão aguarda publicação. A correção específica do clique de seleção foi conferida em 2026-10-22 em apps/web/src/pages/files.tsx e apps/web/src/components/library/library-view.tsx: linhas comuns de pastas abrem com clique sem modificador. Linhas desbloqueadas da biblioteca alternam a seleção quando esse modo já está ativo. O carregamento de páginas adicionais da biblioteca é descrito sem trocar o botão de contagem dinâmica por um rótulo genérico. A data de revisão do artigo completo e as capturas mantêm o escopo original. Nenhuma ação em lote foi executada em produção.",
  "related": [
    "hc-select-multiple-files",
    "hc-clear-file-selection"
  ],
  "keywords": [
    "conferir contagem da seleção",
    "operações de seleção de vários arquivos",
    "ajuda do dosya",
    "armazenamento na nuvem"
  ],
  "sourceRevision": 6,
  "sourceHash": "5ca2a8e2eeff682a622349eb7bc4e972e89c66c8fa99d6d942ce31ef264bc920"
}
---
O indicador **Itens selecionados: N** conta as linhas de arquivos e pastas selecionadas na visualização atual. Isso não significa que todos os resultados de todas as páginas foram selecionados.

<figure class="help-screenshot"><a class="workflow-map-link" href="/screenshots/selection-verify-count-workflow-map-2026-10-14.webp" data-light-href="/screenshots/selection-verify-count-workflow-map-2026-10-14.webp" data-dark-href="/screenshots/selection-verify-count-workflow-map-2026-10-14-dark.webp"><picture class="workflow-map"><source data-theme-source="dark" media="not all" srcset="/screenshots/selection-verify-count-workflow-map-2026-10-14-dark.webp" type="image/webp" /><img src="/screenshots/selection-verify-count-workflow-map-2026-10-14.webp" alt="Mapa de quatro passos adaptado ao tema: selecionar linhas, comparar os destaques visíveis com o indicador, conferir a página atual e limpar erros." width="1200" height="675" loading="lazy" decoding="async" /></picture></a><figcaption>O fluxo de trabalho de contagem foca no que a página Files atual enviará a uma ação em lote. <a class="workflow-map-full" href="/screenshots/selection-verify-count-workflow-map-2026-10-14.webp" data-light-href="/screenshots/selection-verify-count-workflow-map-2026-10-14.webp" data-dark-href="/screenshots/selection-verify-count-workflow-map-2026-10-14-dark.webp">Abrir captura de tela em tamanho original</a>.</figcaption></figure>

**Abrangência da seleção.** Listagens comuns de pastas e buscas têm páginas. Ir para **Anterior** ou **Avançar**, mudar de pasta, busca, filtro, espaço de trabalho ou visualização limpa a seleção. Na biblioteca, **Marcar tudo** abrange só os itens já carregados, sem incluir os disponíveis ao carregar outra página.

## Passos

1. Abra exatamente a pasta, o filtro ou a seção da biblioteca onde executará a ação em lote. Observe **Página X de Y** quando houver paginação.
2. Selecione linhas pelas caixas ou com Ctrl/Command e clique. Numa pasta comum, o clique normal abre ou navega em vez de ampliar a seleção. Na biblioteca com modo de seleção ativo, um clique normal alterna a seleção de uma linha desbloqueada.
3. Compare cada linha destacada com **Itens selecionados: N**. O total soma arquivos e pastas, sem contar o conteúdo das pastas selecionadas.
4. Se usar **Marcar tudo**, confira a página atual antes de prosseguir. Arquivos com bloqueio completo ficam de fora, salvo se já desbloqueados. As pastas da página são incluídas.
5. Para uma Live Photo, o indicador conta a linha selecionada. Excluir ou mover também pode incluir seu vídeo vinculado e informar esse vídeo separadamente no texto de confirmação.
6. Escolha **Limpar** e refaça a seleção se o indicador ou os destaques não corresponderem aos alvos desejados. Faça isso antes de **Mover**, **Excluir**, **Restaurar** ou **Excluir permanentemente**.

<figure class="help-screenshot"><a href="/screenshots/download-multi-select-2026-10-12.webp"><img src="/screenshots/download-multi-select-2026-10-12.webp" alt="Lista Files com release-notes.txt e annual-report.pdf selecionados e o indicador 2 selected na barra de ferramentas." width="1160" height="900" loading="lazy" decoding="async" /></a><figcaption>Duas linhas de arquivos destacadas correspondem ao indicador 2 selected neste exemplo da página Files. <a href="/screenshots/download-multi-select-2026-10-12.webp">Abrir captura de tela em tamanho original</a>.</figcaption></figure>

**Comportamento do teclado.** Ctrl+A ou Command+A seleciona os arquivos e pastas carregados nesta visualização quando o foco está fora de um campo ou editor. O editor de texto impede que as teclas acionem esse atalho da página. Assim, selecionar texto nele não seleciona linhas de arquivos.

## Resultado esperado

O indicador corresponde ao número de linhas desejadas selecionadas na página ativa. Você entende os efeitos sobre mídias vinculadas antes de confirmar e sabe identificar cada linha que o próximo comando em lote usará.

## Guias relacionados

- [Montar uma seleção de vários arquivos](/files/select-multiple-files)
- [Remover toda a seleção de linhas](/files/clear-file-selection)
