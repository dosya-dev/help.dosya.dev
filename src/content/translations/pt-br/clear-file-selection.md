---
{
  "articleId": "hc-clear-file-selection",
  "locale": "pt-br",
  "revision": 1,
  "title": "Limpar uma seleção de vários arquivos",
  "summary": "Limpe a seleção de todos os arquivos e pastas pela barra de ações em lote de Arquivos, entenda as limpezas automáticas e evite agir sobre seleções antigas.",
  "category": "files",
  "articleSlug": "clear-file-selection",
  "status": "published",
  "lastReviewed": "2026-11-01",
  "verification": "Código-fonte revisado localmente em 2026-10-14 com base em apps/web/src/pages/files.tsx, apps/web/src/hooks/use-files-listing.ts, apps/web/src/lib/files-request.ts e apps/web/src/lib/library-request.ts. O fluxo de trabalho de seleção não foi testado na página Arquivos em produção.",
  "related": [
    "hc-organize-files",
    "hc-move-rename"
  ],
  "keywords": [
    "limpar seleção de arquivos",
    "ações de arquivos em lote",
    "ajuda do dosya",
    "armazenamento na nuvem",
    "gerenciamento de arquivos"
  ],
  "sourceRevision": 6,
  "sourceHash": "2096885fd11a1cba87f47c0703f116210778ac6ad14a475b1497f28ac8c4f9cc"
}
---
A página Arquivos do navegador guarda na memória do cliente os IDs de arquivos e pastas selecionados. **Limpar** esvazia os dois conjuntos sem chamar a API. Nenhum objeto armazenado ou tarefa no servidor muda.

<figure class="help-screenshot"><a class="workflow-map-link" href="/screenshots/clear-file-selection-workflow-map-2026-10-14.webp" data-light-href="/screenshots/clear-file-selection-workflow-map-2026-10-14.webp" data-dark-href="/screenshots/clear-file-selection-workflow-map-2026-10-14-dark.webp"><picture class="workflow-map"><source data-theme-source="dark" media="not all" srcset="/screenshots/clear-file-selection-workflow-map-2026-10-14-dark.webp" type="image/webp" /><img src="/screenshots/clear-file-selection-workflow-map-2026-10-14.webp" alt="Barra de ações em lote de Files com indicador de itens selecionados e botão Clear, que remove todos os destaques de arquivos e pastas." width="1200" height="675" loading="lazy" decoding="async" /></picture></a><figcaption>Use Clear na barra de ações em lote e confirme que o indicador e todos os destaques de seleção sumiram. <a class="workflow-map-full" href="/screenshots/clear-file-selection-workflow-map-2026-10-14.webp" data-light-href="/screenshots/clear-file-selection-workflow-map-2026-10-14.webp" data-dark-href="/screenshots/clear-file-selection-workflow-map-2026-10-14-dark.webp">Abrir captura de tela em tamanho original</a>.</figcaption></figure>

## Antes de começar

- Use a página Arquivos no navegador. A barra de ações em lote descrita é um controle da web.
- Confira o indicador, como **Itens selecionados: 3**, antes de limpar, para verificar a remoção completa da seleção.
- Se um diálogo de confirmação de exclusão ou outra operação já estiver aberto, cancele-o antes. Limpar a seleção não reverte uma requisição já iniciada.

## Passos

1. Localize as linhas ou cartões destacados. Pastas e arquivos entram na mesma contagem.
2. Na barra de ações em lote, escolha **Limpar** ao lado de **Marcar tudo**.
3. Aguarde a animação de recolhimento de 140 ms, ou a mudança imediata com redução de movimento.
4. Confirme que o indicador de seleção sumiu e que cada caixa, contorno ou linha destacada voltou ao estado normal.
5. Comece a próxima seleção do zero.

Mudar de espaço de trabalho, pasta, filtro, grupo, texto de busca, ordenação, página da lista comum, tipo ou ordenação da biblioteca também limpa a seleção automaticamente. Uma atualização de dados em segundo plano não apaga uma seleção em andamento só porque as linhas mudaram.

<figure class="help-screenshot"><a href="/screenshots/organize-files-overview-2026-10-12.webp"><img src="/screenshots/organize-files-overview-2026-10-12.webp" alt="Visão de Files usada para conferir se nenhum cartão ou linha de pasta ou arquivo continua marcado após limpar a seleção." width="1160" height="900" loading="lazy" decoding="async" /></a><figcaption>Uma seleção vazia mantém a visualização de Files e impede a interação com a barra de ações em lote. <a href="/screenshots/organize-files-overview-2026-10-12.webp">Abrir captura de tela em tamanho original</a>.</figcaption></figure>

## Resultado esperado

A contagem da seleção atual passa a zero, a barra de ações em lote fica inativa e recolhida, e nenhum endpoint de lote recebe uma requisição. Arquivos, pastas, favoritos, grupos, versões e totais de armazenamento ficam intactos.

Não há registro para desfazer, pois limpar só redefine a interface local. Se limpou por engano, selecione de novo os itens necessários.

## Solução de problemas

**Limpar não está visível.** A barra só aparece após selecionar um item pela caixa de seleção ou com um clique com tecla modificadora. Se nenhum item estiver destacado, não há mais seleção para limpar.

**A contagem antiga aparece por um instante ao fechar a barra.** O componente mantém a contagem final durante os 140 ms de recolhimento para o rótulo não mostrar zero por um instante. A barra não aceita cliques quando a seleção está vazia.

**Uma ação em lote continuou.** Limpar não cancela uma tarefa já enviada de mover, excluir, restaurar ou gerar arquivo compactado. Leia a notificação de resultado dessa operação e atualize a pasta afetada.

## Guias relacionados

- [Organizar arquivos](/files/organize-files)
- [Mover e renomear arquivos](/files/move-and-rename)
