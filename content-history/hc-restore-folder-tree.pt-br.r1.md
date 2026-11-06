---
{
  "articleId": "hc-restore-folder-tree",
  "locale": "pt-br",
  "revision": 1,
  "title": "Restaurar uma árvore de pastas excluída",
  "summary": "Restaure uma árvore de pastas na pasta superior original ou na raiz do espaço de trabalho. Entenda a renomeação automática por conflito e confira cada item recuperado.",
  "category": "files",
  "articleSlug": "restore-folder-tree",
  "status": "published",
  "lastReviewed": "2026-11-01",
  "verification": "Revisado localmente em apps/web/src/pages/files.tsx, apps/desktop/src/renderer/pages/FileBrowserPage.tsx, apps/api/src/pages/api/folders/[id]/index.ts, apps/api/src/lib/folder-trash.ts, apps/api/src/lib/folder-trash.unit.test.ts e nos testes de restauração de pastas. O comportamento em produção não foi testado nesta atualização da documentação.",
  "related": [
    "hc-restore-deleted",
    "hc-permanent-delete"
  ],
  "keywords": [
    "restaurar árvore de pastas",
    "lixeira e restauração",
    "ajuda do dosya",
    "armazenamento na nuvem",
    "gerenciamento de arquivos"
  ],
  "sourceRevision": 6,
  "sourceHash": "24f0bcdb938c26e57c9a319f8756ca3a1b0089756635d12839200b08e2b1b5f8"
}
---
Restaurar uma raiz de pasta na lixeira recupera os registros de pastas e arquivos incluídos naquela exclusão. O dosya preserva as relações entre pastas aninhadas e define a pasta superior e o nome atuais da raiz.

<figure class="help-screenshot"><a class="workflow-map-link" href="/screenshots/restore-folder-tree-workflow-map-2026-10-14.webp" data-light-href="/screenshots/restore-folder-tree-workflow-map-2026-10-14.webp" data-dark-href="/screenshots/restore-folder-tree-workflow-map-2026-10-14-dark.webp"><picture class="workflow-map"><source data-theme-source="dark" media="not all" srcset="/screenshots/restore-folder-tree-workflow-map-2026-10-14-dark.webp" type="image/webp" /><img src="/screenshots/restore-folder-tree-workflow-map-2026-10-14.webp" alt="Fluxo de restauração de pasta no dosya: escolher a raiz na lixeira, definir a pasta superior e o nome e reativar a árvore aninhada." width="1200" height="675" loading="lazy" decoding="async" /></picture></a><figcaption>A restauração reativa a subárvore original em conjunto. Quando necessário, ela volta à raiz do espaço de trabalho ou recebe um nome de raiz numerado. <a class="workflow-map-full" href="/screenshots/restore-folder-tree-workflow-map-2026-10-14.webp" data-light-href="/screenshots/restore-folder-tree-workflow-map-2026-10-14.webp" data-dark-href="/screenshots/restore-folder-tree-workflow-map-2026-10-14-dark.webp">Abrir captura de tela em tamanho real</a>.</figcaption></figure>

## Antes de começar

- Abra **Excluídos** no espaço de trabalho em que a pasta foi removida. A lixeira é limitada a cada espaço de trabalho.
- A restauração reutiliza as permissões de exclusão: quem criou a pasta precisa de `delete_own_files`. Restaurar a pasta de outra pessoa exige `delete_any_file`.
- Selecione a raiz na lixeira, não um descendente incluído com ela. Uma requisição para um descendente retorna **This folder was deleted as part of another folder - restore that one instead**.
- A exclusão permanente não permite recuperação. Se a raiz não aparece mais em Excluídos após uma remoção permanente concluída, este fluxo de trabalho não pode restaurá-la.

## Passos

1. Em **Excluídos**, encontre a raiz da pasta e escolha **Restaurar** no menu ou na barra de seleção.
2. Aguarde **Restaurado**. A mensagem na web inclui o nome final da pasta e avisa quando ela foi restaurada na raiz do espaço de trabalho.
3. Abra a pasta superior original. Se ela ainda estiver ativa, localize ali a raiz restaurada.
4. Se a pasta superior original estiver excluída ou ausente, volte à raiz do espaço de trabalho e encontre a pasta restaurada.
5. Se outra pasta ativa no mesmo nível já tinha o nome original, procure `name (2)`, `name (3)` e os próximos sufixos disponíveis.
6. Abra a raiz restaurada, percorra algumas pastas aninhadas representativas e abra arquivos de amostra. Compare as contagens com o que esperava da árvore excluída.
7. Recrie os compartilhamentos que ainda forem necessários. Links revogados na exclusão continuam revogados após a restauração.

<figure class="help-screenshot"><a href="/screenshots/deleted-items-2026-10-12.webp"><img src="/screenshots/deleted-items-2026-10-12.webp" alt="Tela Deleted do dosya com a ação Restore na raiz de uma árvore de pastas." width="1440" height="1000" loading="lazy" decoding="async" /></a><figcaption>Escolha a entrada da raiz que representa a ação de exclusão. As linhas filhas não podem ser restauradas independentemente dessa árvore. <a href="/screenshots/deleted-items-2026-10-12.webp">Abrir captura de tela em tamanho real</a>.</figcaption></figure>

## Resultado esperado

A pasta e cada registro marcado por essa raiz na lixeira voltam à navegação ativa em uma única restauração. O uso de armazenamento não aumenta, pois os bytes na lixeira nunca deixaram de contar. As configurações de ocultação e as relações entre pastas aninhadas são mantidas. Só a raiz pode receber uma nova pasta superior ou um nome sem conflito.

## Solução de problemas

- **“You don’t have permission to restore this folder.”** Use uma conta cuja função tenha a permissão aplicável de excluir os próprios arquivos ou qualquer arquivo.
- **A pasta restaurada está na raiz.** A pasta superior original não está ativa. A mensagem na web informa que ela foi para a raiz do espaço de trabalho. Mova-a após restaurar ou recriar a pasta superior.
- **O nome restaurado mudou.** Outra pasta no mesmo nível tinha o nome original. O dosya escolhe o primeiro sufixo numérico disponível até `(99)` e, se necessário, um sufixo com data e hora.
- **Um bloqueio de backup do WordPress recusa o destino.** A pasta superior original ativa está protegida. Resolva esse estado do backup antes de tentar restaurar de novo.
- **Só parte do conteúdo esperado volta.** A restauração reativa exatamente os arquivos e pastas incluídos por essa raiz. Itens excluídos antes em ações separadas têm suas próprias entradas em Excluídos e precisam ser restaurados separadamente.
- **Uma segunda restauração diz que a pasta não está na lixeira.** A primeira requisição foi concluída antes e tornou a raiz ativa. Atualize Arquivos em vez de enviar outra requisição.

## Guias relacionados

- [Restaurar itens excluídos](/files/restore-deleted)
- [Excluir arquivos permanentemente](/files/permanently-delete-files)
