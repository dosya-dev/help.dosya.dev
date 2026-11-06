---
{
  "articleId": "hc-selection-contiguous-file-group",
  "locale": "pt-br",
  "revision": 1,
  "title": "Selecionar um grupo de arquivos consecutivos",
  "summary": "Selecione arquivos consecutivos sem atalho de intervalo com Shift, usando caixas de seleção ou Marcar tudo e removendo os excedentes. Depois confira cada item incluído.",
  "category": "files",
  "articleSlug": "selection-contiguous-file-group",
  "status": "published",
  "lastReviewed": "2026-11-01",
  "verification": "Código-fonte revisado localmente em 2026-10-14 com base em apps/web/src/pages/files.tsx, apps/web/src/components/select-checkbox.tsx, apps/web/src/components/library/library-view.tsx. O comportamento em produção não foi testado. Esta revisão aguarda publicação.",
  "related": [
    "hc-select-multiple-files",
    "hc-clear-file-selection"
  ],
  "keywords": [
    "seleção de grupo de arquivos consecutivos",
    "operações de seleção de vários arquivos",
    "ajuda do dosya",
    "armazenamento na nuvem"
  ],
  "sourceRevision": 5,
  "sourceHash": "a9d3e82df7db05878580d0d0b742ab1cc46a38397a89b9323a3bbd6dda767032"
}
---
A lista de Arquivos na web do dosya não seleciona intervalos com Shift e clique. Para selecionar um grupo de arquivos consecutivos, marque as caixas de cada linha ou use **Marcar tudo** e desmarque todas as linhas fora da sequência desejada.

<figure class="help-screenshot"><a class="workflow-map-link" href="/screenshots/selection-contiguous-file-group-help-workflow-2026-10-14.webp" data-light-href="/screenshots/selection-contiguous-file-group-help-workflow-2026-10-14.webp" data-dark-href="/screenshots/selection-contiguous-file-group-help-workflow-2026-10-14-dark.webp"><picture class="workflow-map"><source data-theme-source="dark" media="not all" srcset="/screenshots/selection-contiguous-file-group-help-workflow-2026-10-14-dark.webp" type="image/webp" /><img src="/screenshots/selection-contiguous-file-group-help-workflow-2026-10-14.webp" alt="Fluxo de trabalho de seleção consecutiva: ordene a sequência, use Select all se for eficiente, confira os dois limites e inicie a ação em lote só com a contagem e os destaques de acordo." width="1200" height="675" loading="lazy" decoding="async" /></picture></a><figcaption>Fluxo de trabalho de seleção consecutiva: ordene a sequência, use Select all se for eficiente, confira os dois limites e inicie a ação em lote só com a contagem e os destaques de acordo. <a class="workflow-map-full" href="/screenshots/selection-contiguous-file-group-help-workflow-2026-10-14.webp" data-light-href="/screenshots/selection-contiguous-file-group-help-workflow-2026-10-14.webp" data-dark-href="/screenshots/selection-contiguous-file-group-help-workflow-2026-10-14-dark.webp">Abrir captura de tela em tamanho original</a>.</figcaption></figure>

As caixas de seleção aparecem ao passar o ponteiro e continuam visíveis quando há uma seleção. Clicar com Ctrl no Windows/Linux ou Command no macOS alterna a seleção da linha. Shift e clique não seleciona intervalos. Arquivos com bloqueio completo ficam de fora até serem desbloqueados.

## Passos

1. Ordene os arquivos em uma sequência visível de linhas vizinhas e anote o primeiro e o último nome.
2. Marque a caixa da primeira linha e depois a de cada linha seguinte até o limite final.
3. Se a maior parte da página deve ser selecionada, use **Marcar tudo** e desmarque cada arquivo ou pasta fora da sequência.
4. Compare a contagem `_N_ selected` com o número de linhas desejadas, incluindo as pastas selecionadas.
5. Confira as linhas nos dois limites e procure itens destacados além de qualquer um deles.
6. Escolha a ação em lote só quando a contagem e todos os destaques estiverem de acordo. Use **Limpar** para recomeçar se houver diferença.

**Marcar tudo** abrange os itens já carregados na visualização e exclui arquivos bloqueados ainda não desbloqueados. Pode incluir pastas e arquivos. O compartilhamento em lote aceita uma pasta ou um conjunto de arquivos, sem misturar os dois tipos, mesmo que os itens pareçam consecutivos.

## Resultado esperado

Cada linha desejada, do primeiro ao último limite, fica selecionada uma única vez. Nenhuma linha de fora fica destacada, e a contagem do lote corresponde à seleção conferida, sem depender de um gesto com Shift que não é compatível.

## Guias relacionados

- [Selecionar vários arquivos](/files/select-multiple-files)
- [Limpar uma seleção de arquivos](/files/clear-file-selection)
