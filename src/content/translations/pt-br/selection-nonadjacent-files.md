---
{
  "articleId": "hc-selection-nonadjacent-files",
  "locale": "pt-br",
  "revision": 1,
  "title": "Selecionar arquivos não consecutivos",
  "summary": "Selecione arquivos separados na web com caixas de seleção ou Command/Ctrl e clique, entenda os limites de bloqueio e tipos mistos e confira a contagem exata do lote.",
  "category": "files",
  "articleSlug": "selection-nonadjacent-files",
  "status": "published",
  "lastReviewed": "2026-11-01",
  "verification": "Código-fonte revisado localmente em 2026-10-14 com base em apps/web/src/pages/files.tsx, apps/web/src/components/select-checkbox.tsx, apps/web/src/components/library/library-view.tsx. O comportamento em produção não foi testado. Esta revisão aguarda publicação.",
  "related": [
    "hc-select-multiple-files",
    "hc-clear-file-selection"
  ],
  "keywords": [
    "seleção de arquivos não consecutivos",
    "operações de seleção de vários arquivos",
    "ajuda do dosya",
    "armazenamento na nuvem"
  ],
  "sourceRevision": 5,
  "sourceHash": "87a5109ca59e0d835133cf17d2d4a8b31b9d3e27fabda34e64cda281c668ecd2"
}
---
Na página Arquivos da web, você pode somar itens separados à seleção. Use a caixa de cada linha ou clique com Command no macOS e Ctrl no Windows ou Linux para alternar a seleção dos itens sem abri-los.

<figure class="help-screenshot"><a class="workflow-map-link" href="/screenshots/selection-nonadjacent-files-help-workflow-2026-10-14.webp" data-light-href="/screenshots/selection-nonadjacent-files-help-workflow-2026-10-14.webp" data-dark-href="/screenshots/selection-nonadjacent-files-help-workflow-2026-10-14-dark.webp"><picture class="workflow-map"><source data-theme-source="dark" media="not all" srcset="/screenshots/selection-nonadjacent-files-help-workflow-2026-10-14-dark.webp" type="image/webp" /><img src="/screenshots/selection-nonadjacent-files-help-workflow-2026-10-14.webp" alt="Fluxo de trabalho de seleção não consecutiva: comece com um arquivo, confira cada destaque e a contagem total, escolha uma ação em lote compatível ou use Clear sem alterar arquivos." width="1200" height="675" loading="lazy" decoding="async" /></picture></a><figcaption>Fluxo de trabalho de seleção não consecutiva: comece com um arquivo, confira cada destaque e a contagem total, escolha uma ação em lote compatível ou use Clear sem alterar arquivos. <a class="workflow-map-full" href="/screenshots/selection-nonadjacent-files-help-workflow-2026-10-14.webp" data-light-href="/screenshots/selection-nonadjacent-files-help-workflow-2026-10-14.webp" data-dark-href="/screenshots/selection-nonadjacent-files-help-workflow-2026-10-14-dark.webp">Abrir captura de tela em tamanho original</a>.</figcaption></figure>

Em uma lista comum de pasta, clicar numa linha sem a tecla modificadora abre os detalhes, em vez de adicioná-la. Nas bibliotecas Imagens, Vídeos ou Documentos, um clique comum alterna a seleção da linha após iniciar o modo de seleção. Um arquivo com bloqueio completo só entra na seleção após ser desbloqueado.

## Passos

1. Comece a seleção não consecutiva pela caixa do primeiro arquivo ou clicando com Command/Ctrl, conforme a plataforma.
2. Acrescente cada arquivo separado, alternando sua seleção e deixando as linhas intermediárias desmarcadas.
3. Leia a contagem total `_N_ selected` e confira cada nome de arquivo destacado.
4. Corrija a seleção clicando numa caixa marcada ou repetindo Command/Ctrl e clique em um item selecionado por engano.
5. Confirme que a ação oferecida aceita a seleção. Compartilhar permite um conjunto de arquivos, sem misturar arquivos com pastas.
6. Execute só após conferir ou pressione **Limpar** para desfazer toda a seleção sem alterar nenhum arquivo.

A seleção pertence à visualização atual e é limpa ao mudar de pasta, biblioteca, busca ou espaço de trabalho. Command/Ctrl+A aciona **Marcar tudo** para a visualização carregada. Esse atalho não serve para acrescentar apenas uma linha. A exclusão ainda exige sua própria confirmação.

## Resultado esperado

Só os arquivos escolhidos individualmente ficam destacados. A contagem do lote corresponde a eles, e as linhas intermediárias ficam intactas. Limpar a seleção não altera conteúdo na nuvem.

## Guias relacionados

- [Selecionar vários arquivos](/files/select-multiple-files)
- [Limpar uma seleção de arquivos](/files/clear-file-selection)
