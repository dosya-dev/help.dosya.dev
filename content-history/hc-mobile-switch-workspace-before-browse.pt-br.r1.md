---
{
  "articleId": "hc-mobile-switch-workspace-before-browse",
  "locale": "pt-br",
  "revision": 1,
  "title": "Mude de espaço de trabalho no celular antes de navegar",
  "summary": "Mude o contexto de Arquivos antes de navegar no celular. Identifique destinos de backup e funções restritas e entenda como as consultas usam chaves para carregar o espaço de trabalho escolhido.",
  "category": "files",
  "articleSlug": "mobile-switch-workspace-before-browse",
  "status": "published",
  "lastReviewed": "2026-11-01",
  "verification": "Código-fonte revisado localmente em 2026-10-14 com apps/mobile/src/files/WorkspaceSwitcher.tsx, apps/mobile/src/files/WorkspaceSwitchSplash.tsx, apps/mobile/src/files/WorkspaceHeader.tsx, apps/mobile/src/files/workspaceStore.ts e apps/mobile/src/files/hooks.ts. O comportamento em produção não foi testado. Esta revisão aguarda publicação.",
  "related": [
    "hc-mobile-browse",
    "hc-mobile-switch-account"
  ],
  "keywords": [
    "mudar de espaço de trabalho no celular antes de navegar",
    "detalhes de navegação e busca no celular",
    "ajuda do dosya",
    "armazenamento na nuvem"
  ],
  "sourceRevision": 5,
  "sourceHash": "f25a7d0de798cc454d8877a5868bdc3459cb0758c1535e825b806c61dfb334fa"
}
---
O nome do espaço de trabalho no topo do dosya controla o contexto de **Arquivos**, **Busca**, **Backup** e **Configurações**. Mude antes de navegar para que as ações com arquivos e buscas seguintes usem o espaço de trabalho desejado.

<figure class="help-screenshot"><a class="workflow-map-link" href="/screenshots/mobile-switch-workspace-before-browse-help-workflow-2026-10-14.webp" data-light-href="/screenshots/mobile-switch-workspace-before-browse-help-workflow-2026-10-14.webp" data-dark-href="/screenshots/mobile-switch-workspace-before-browse-help-workflow-2026-10-14-dark.webp"><picture class="workflow-map"><source data-theme-source="dark" media="not all" srcset="/screenshots/mobile-switch-workspace-before-browse-help-workflow-2026-10-14-dark.webp" type="image/webp" /><img src="/screenshots/mobile-switch-workspace-before-browse-help-workflow-2026-10-14.webp" alt="Fluxo de trabalho para mudar de espaço de trabalho no celular: abra Your workspaces, escolha o destino, confira o nome e a lista raiz de Files e reconfira o cabeçalho antes de agir em um arquivo." width="1200" height="675" loading="lazy" decoding="async" /></picture></a><figcaption>Fluxo de trabalho para mudar de espaço de trabalho no celular: abra Your workspaces, escolha o destino, confira o nome e a lista raiz de Files e reconfira o cabeçalho antes de agir em um arquivo. <a class="workflow-map-full" href="/screenshots/mobile-switch-workspace-before-browse-help-workflow-2026-10-14.webp" data-light-href="/screenshots/mobile-switch-workspace-before-browse-help-workflow-2026-10-14.webp" data-dark-href="/screenshots/mobile-switch-workspace-before-browse-help-workflow-2026-10-14-dark.webp">Abrir captura de tela em tamanho real</a>.</figcaption></figure>

O painel se chama **Seus espaços**. Uma marca de seleção indica o espaço de trabalho ativo. Um escudo indica um destino de backup configurado, e um destino em uso pode mostrar **Fazendo backup**. Espaços com armazenamento habilitado mostram espaço livre. O cabeçalho de um membro restrito também informa a função e a pasta raiz.

## Etapas

1. Toque no nome do espaço de trabalho atual no cabeçalho para abrir **Seus espaços**.
2. Compare os nomes dos espaços, a marca de seleção ativa, o texto da função ou pasta raiz, o escudo de backup e o armazenamento disponível.
3. Toque no espaço de trabalho cujos arquivos pretende ver. Tocar na linha já ativa não faz nada.
4. Aguarde a tela **Trocando de espaço**, com duração fixa de dois segundos enquanto as telas selecionam e carregam consultas vinculadas ao ID do novo espaço de trabalho.
5. Confirme o nome escolhido no cabeçalho e confira a listagem da raiz de **Arquivos**.
6. Antes de enviar, excluir, compartilhar ou buscar, confira de novo esse cabeçalho, pois essas ações usam o espaço de trabalho ativo.

A troca atualiza `activeId` imediatamente e o salva no armazenamento seguro. As telas então selecionam chaves de consulta com o ID do novo espaço de trabalho e buscam seus dados conforme necessário. Entradas em cache do espaço anterior podem continuar salvas, mas deixam de ser a listagem ativa. Uma função restrita a uma pasta pode começar na raiz nomeada, em vez da raiz global. A troca não move arquivos, não muda a participação nem altera quais espaços de trabalho recebem o backup do celular.

## Resultado esperado

Após a transição de dois segundos, o cabeçalho e a listagem pertencem ao espaço de trabalho selecionado. Os arquivos existentes ficam onde estavam, e as próximas navegações ou buscas usam o novo espaço ativo, respeitando os limites da função e da pasta raiz.

## Guias relacionados

- [Navegue pelos arquivos no celular](/files/mobile-browse-files)
- [Mude de conta no celular](/account/mobile-switch-account)
