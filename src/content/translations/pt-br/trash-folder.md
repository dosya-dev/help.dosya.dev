---
{
  "articleId": "hc-trash-folder",
  "locale": "pt-br",
  "revision": 1,
  "title": "Mover uma pasta para os itens excluídos",
  "summary": "Saiba como mover uma subárvore de pastas para Excluídos. Entenda permissões, bloqueios, links revogados, armazenamento mantido e os limites da exclusão permanente.",
  "category": "files",
  "articleSlug": "trash-folder",
  "status": "published",
  "lastReviewed": "2026-11-01",
  "verification": "Revisado localmente em apps/web/src/pages/files.tsx, apps/desktop/src/renderer/pages/FileBrowserPage.tsx, apps/api/src/pages/api/folders/[id]/index.ts, apps/api/src/pages/api/files/batch-delete.ts, apps/api/src/lib/folder-trash.ts e nos testes de lixeira de pastas. O comportamento em produção não foi testado nesta atualização da documentação. Verificação pontual do código em 2026-10-23: confirmada a limpeza de arquivos por plano e de pastas das folhas para a raiz em apps/api/src/pages/api/internal/files/purge-trash.ts e seus testes unitários. Corrigida a afirmação obsoleta de que não havia expiração automática. Mantida a data de revisão original do artigo completo. Nenhuma ação em produção.",
  "related": [
    "hc-restore-deleted",
    "hc-permanent-delete"
  ],
  "keywords": [
    "pasta na lixeira",
    "lixeira e restauração",
    "ajuda do dosya",
    "armazenamento na nuvem",
    "gerenciamento de arquivos"
  ],
  "sourceRevision": 7,
  "sourceHash": "e6c324e9f5148344a870af213f64c5dec2af2b352ae74fddce967043dc348bb1"
}
---
Excluir uma pasta ativa normalmente move sua subárvore autorizada para **Excluídos**. A recuperação só é possível até a remoção permanente manual ou automática. A limpeza diária da lixeira usa o plano efetivo do proprietário: o conteúdo fica elegível após sete dias no Grátis ou 30 dias em planos pagos. As pastas vazias elegíveis nas pontas da árvore são removidas após seu conteúdo. Assim, uma árvore pode desaparecer ao longo de várias execuções.

<figure class="help-screenshot"><a class="workflow-map-link" href="/screenshots/trash-folder-workflow-map-2026-10-14.webp" data-light-href="/screenshots/trash-folder-workflow-map-2026-10-14.webp" data-dark-href="/screenshots/trash-folder-workflow-map-2026-10-14-dark.webp"><picture class="workflow-map"><source data-theme-source="dark" media="not all" srcset="/screenshots/trash-folder-workflow-map-2026-10-14-dark.webp" type="image/webp" /><img src="/screenshots/trash-folder-workflow-map-2026-10-14.webp" alt="Fluxo de exclusão de pasta no dosya: da revisão da subárvore à raiz recuperável em Deleted e ao limite da exclusão permanente." width="1200" height="675" loading="lazy" decoding="async" /></picture></a><figcaption>A primeira exclusão registra uma raiz na lixeira para toda a subárvore autorizada e mantém seus bytes recuperáveis. <a class="workflow-map-full" href="/screenshots/trash-folder-workflow-map-2026-10-14.webp" data-light-href="/screenshots/trash-folder-workflow-map-2026-10-14.webp" data-dark-href="/screenshots/trash-folder-workflow-map-2026-10-14-dark.webp">Abrir captura de tela em tamanho real</a>.</figcaption></figure>

## Antes de começar

- Uma pasta criada por você usa `delete_own_files`. Uma pasta criada por outro membro exige `delete_any_file`. Cada descendente ativo também precisa passar pelas regras de propriedade e bloqueio aplicáveis.
- Um bloqueio direto `view_only` ou `full_lock`, um ancestral ainda bloqueado, um arquivo descendente bloqueado ou um backup protegido do WordPress pode impedir a exclusão.
- Membros restritos a uma pasta só podem excluir dentro da subárvore atribuída a eles.
- A exclusão revoga links de compartilhamento ativos da raiz, das pastas filhas e dos arquivos descendentes. Restaurar a árvore não reativa esses links.

## Passos

1. Abra o menu da pasta e escolha **Excluir**.
2. Leia **Excluir pasta?** e confira o nome da raiz exibido. Em uma seleção em lote, leia **Excluir os itens selecionados?** e o aviso de que tudo nas pastas selecionadas será incluído.
3. Pressione **Excluir** uma vez. Evite repetir a ação da API fora da interface: um segundo DELETE simples na raiz já na lixeira inicia a remoção permanente.
4. Aguarde **Excluído** e abra **Excluídos** na navegação de Arquivos.
5. Localize a raiz da pasta pelo nome de exibição original. Os descendentes ficam vinculados a ela e podem não aparecer como itens independentes na lista sem hierarquia de Excluídos.
6. Se precisar da subárvore, escolha **Restaurar** antes do fim do prazo de retenção aplicável. Caso contrário, deixe-a para a limpeza automática por plano ou use a ação distinta **Excluir permanentemente** após confirmar que não precisa mais dela.

<figure class="help-screenshot"><a href="/screenshots/deleted-items-2026-10-12.webp"><img src="/screenshots/deleted-items-2026-10-12.webp" alt="Tela Deleted do dosya com a raiz de uma pasta na lixeira e as ações Restore e Delete permanently." width="1440" height="1000" loading="lazy" decoding="async" /></a><figcaption>A entrada em Deleted representa toda a árvore recolhida. A exclusão permanente atua nos arquivos descendentes e nos registros das pastas. <a href="/screenshots/deleted-items-2026-10-12.webp">Abrir captura de tela em tamanho real</a>.</figcaption></figure>

## Resultado esperado

A raiz e seus descendentes autorizados desaparecem da navegação de itens ativos e das cópias de estado da sincronização. As relações com as pastas superiores, os bytes e o uso de armazenamento ficam registrados para restauração. Os links de compartilhamento existentes passam a constar como revogados, sem expor o conteúdo excluído.

## Solução de problemas

- **“This folder is locked and cannot be deleted.”** Remova ou altere o bloqueio direto da pasta antes de tentar de novo.
- **“This folder is inside a locked folder. Unlock the folder to delete it.”** Desbloqueie a cadeia de ancestrais com a mesma conta.
- **“This folder contains a locked file and cannot be deleted.”** Encontre esse descendente e resolva seu bloqueio. O dosya não o deixará para trás sem avisar.
- **“This folder contains items you don’t have permission to delete.”** Um descendente pertence a outro membro e sua função não tem `delete_any_file`. Peça a um membro autorizado que exclua a árvore.
- **A raiz não aparece em Excluídos.** Atualize o espaço de trabalho atual e confira se a primeira requisição deu certo. Uma raiz oculta ou não autorizada pode ser ignorada em um lote.
- **O uso de armazenamento não diminuiu.** Isso é esperado na lixeira recuperável. Só a remoção permanente concluída libera os bytes armazenados.

## Guias relacionados

- [Restaurar itens excluídos](/files/restore-deleted)
- [Excluir arquivos permanentemente](/files/permanently-delete-files)
