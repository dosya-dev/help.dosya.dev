---
{
  "articleId": "hc-batch-delete-files",
  "locale": "pt-br",
  "revision": 2,
  "title": "Excluir vários itens juntos",
  "summary": "Exclua vários arquivos e pastas do dosya com segurança, entenda os limites por lote, recusas por bloqueio e resultados parciais e confira cada item em Excluídos.",
  "category": "files",
  "articleSlug": "batch-delete-files",
  "status": "published",
  "lastReviewed": "2026-11-10",
  "verification": "Revisado localmente em 2026-11-10 com base em apps/web/src/pages/files.tsx (runBulkDelete), apps/web/src/lib/folder-trash.ts, apps/web/src/lib/folder-purge.ts, apps/api/src/pages/api/files/batch-delete.ts, apps/api/src/pages/api/folders/[id].ts, apps/api/src/lib/backup-lock.ts, apps/api/src/lib/folder-trash.ts, apps/api/src/pages/api/internal/files/purge-trash.ts e seus testes unitários, e apps/desktop/src/renderer/pages/FileBrowserPage.tsx. A limpeza diária da lixeira usa o plano vigente do proprietário do espaço de trabalho: retenção de 7 dias no Free e 30 nos demais. O comportamento em produção não foi testado nesta atualização da documentação.",
  "related": [
    "hc-organize-files",
    "hc-move-rename"
  ],
  "keywords": [
    "excluir arquivos em lote",
    "ações de arquivos em lote",
    "ajuda do dosya",
    "armazenamento na nuvem",
    "gerenciamento de arquivos"
  ],
  "sourceRevision": 8,
  "sourceHash": "5b9d42d8872502b99579448d7213dc34ae308c1594c2cfbb57554f1cc6707ae3"
}
---
A exclusão comum em lote é reversível: ela envia os arquivos selecionados e subárvores completas de pastas para **Excluídos**. Os bytes continuam contando no armazenamento do espaço de trabalho até uma exclusão permanente posterior.

<figure class="help-screenshot"><a class="workflow-map-link" href="/screenshots/batch-delete-files-workflow-map-2026-10-14.webp" data-light-href="/screenshots/batch-delete-files-workflow-map-2026-10-14.webp" data-dark-href="/screenshots/batch-delete-files-workflow-map-2026-10-14-dark.webp"><picture class="workflow-map"><source data-theme-source="dark" media="not all" srcset="/screenshots/batch-delete-files-workflow-map-2026-10-14-dark.webp" type="image/webp" /><img src="/screenshots/batch-delete-files-workflow-map-2026-10-14.webp" alt="Fluxo de exclusão em lote do dosya com contagens, confirmação, progresso por lotes e conferência em Deleted." width="1200" height="675" loading="lazy" decoding="async" /></picture></a><figcaption>O envio à lixeira confirma a seleção visível, processa lotes de tamanho limitado e deixa raízes recuperáveis na lixeira para conferência. <a class="workflow-map-full" href="/screenshots/batch-delete-files-workflow-map-2026-10-14.webp" data-light-href="/screenshots/batch-delete-files-workflow-map-2026-10-14.webp" data-dark-href="/screenshots/batch-delete-files-workflow-map-2026-10-14-dark.webp">Abrir captura de tela em tamanho original</a>.</figcaption></figure>

## Antes de começar

- `delete_any_file` permite excluir sem considerar quem criou. `delete_own_files` vale só para itens do usuário conectado e subárvores cujo conteúdo passe pela mesma verificação de propriedade.
- Se um arquivo selecionado estiver bloqueado, ou se um arquivo ativo estiver em uma pasta superior bloqueada, todo o seu grupo de até 20 arquivos será recusado, e os outros arquivos desse grupo também continuarão ativos. Linhas ocultas não são processadas.
- Um bloqueio ativo de backup do WordPress tem uma verificação prévia separada. Um grupo de arquivos ou uma pasta que atinja a árvore protegida retorna HTTP 423 com `error: backup_locked` e é recusado por inteiro. O app para computador envia os arquivos e as pastas selecionados em uma única requisição. Por isso, nele, um único item protegido causa a recusa de toda a requisição mista antes de gravar qualquer parte. Depois dessa verificação, qualquer pasta dessa requisição mista que não passe na checagem de propriedade, de bloqueio (próprio ou de uma pasta superior) ou de autorização da subárvore é ignorada. As pastas aptas continuam sendo processadas.
- Selecionar uma pasta inclui todas as subpastas e arquivos não excluídos da cópia instantânea autorizada. A confirmação nomeia as raízes selecionadas, não cada descendente.
- A API aceita no máximo 500 IDs de arquivos por requisição. O app web envia os arquivos selecionados em grupos sequenciais de 20 IDs de arquivos. Depois, move cada pasta selecionada separadamente, em etapas com limites de processamento, para que o progresso continue avançando em uma seleção grande.

## Passos

1. Em **Arquivos**, selecione as linhas a remover. Selecionar a imagem de uma Live Photo inclui automaticamente seu vídeo vinculado na requisição de exclusão. A confirmação informa quantos vídeos extras foram incluídos.
2. Escolha **Excluir** na barra de seleção.
3. Leia **Excluir os itens selecionados?** e confira as contagens separadas de arquivos e pastas. Se houver pastas, leia o aviso de que tudo dentro delas também será excluído.
4. Pressione **Excluir**. O envio à lixeira não pode ser cancelado após começar. Aguarde o término de cada grupo de arquivos e de cada pasta.
5. Se tudo der certo, você verá **Excluído**. Caso contrário, verá **Não foi possível excluir alguns itens.** com as contagens de excluídos e falhas. Essa mensagem informa apenas as contagens e não diz por que cada item falhou.
6. Abra **Excluídos** e confira cada arquivo ou raiz de pasta desejado. Os descendentes de uma pasta ficam vinculados à raiz na lixeira e são restaurados com ela, sem aparecer como raízes independentes.

<figure class="help-screenshot"><a href="/screenshots/organize-files-overview-2026-10-12.webp"><img src="/screenshots/organize-files-overview-2026-10-12.webp" alt="Lista Files do dosya com caixas de seleção e área de ações em lote usada antes de uma exclusão reversível." width="1440" height="1000" loading="lazy" decoding="async" /></a><figcaption>Compare as linhas selecionadas com Deleted após a operação, principalmente se a função só permite excluir os próprios envios. <a href="/screenshots/organize-files-overview-2026-10-12.webp">Abrir captura de tela em tamanho original</a>.</figcaption></figure>

## Resultado esperado

As linhas excluídas saem da listagem ativa e podem ser recuperadas durante a retenção da lixeira definida pelo plano efetivo do proprietário do espaço de trabalho: 7 dias no Free ou 30 dias nos demais planos. Uma rotina diária exclui permanentemente os dados aptos após esse prazo, mas um acúmulo de tarefas pode atrasar um item. Até a exclusão permanente, os bytes contam no armazenamento do espaço de trabalho. Os links de compartilhamento de arquivos e pastas são revogados no envio à lixeira. Você pode escolher **Excluir permanentemente** antes do prazo. Essa ação separada remove os bytes e não pode ser desfeita.

## Solução de problemas

- **Alguns arquivos continuaram ativos após uma falha parcial.** Um arquivo visível com `view_only` ou `full_lock`, ou um arquivo dentro de uma pasta bloqueada, causa a recusa de todos os arquivos do seu grupo de até 20. Remova o arquivo bloqueado da seleção, peça ao proprietário para mudar o bloqueio ou desbloqueie a pasta superior. Depois, selecione as linhas restantes de novo. Os clientes da API recebem o motivo diretamente: “This file is locked and cannot be deleted” ou “This file is inside a locked folder. Unlock the folder to delete it.”
- **A resposta é HTTP 423 com `error: backup_locked`.** Ao menos um arquivo ou pasta solicitado atinge um backup protegido ativo do WordPress. Nada nesse grupo ou requisição foi excluído. Aguarde até o horário retornado em `locked_until` antes de selecionar esses itens novamente.
- **Uma pasta continuou ativa.** O app web conta essa pasta como falha quando a função não tem direitos sobre um item necessário dentro dela, a árvore está bloqueada ou a pasta está oculta. Exclua essa pasta separadamente para ver o motivo exato da recusa. Uma requisição que lista pastas em `folder_ids`, como faz o app para computador, tenta processar cada uma e ignora uma pasta raiz nessas condições sem causar falha nas outras.
- **Parte de uma pasta grande continua ativa.** A mensagem de falha informa quantos arquivos já foram removidos. Esses arquivos estão em **Excluídos**. Exclua a pasta de novo para continuar com o restante.
- **A contagem de sucesso parece maior que Excluídos.** O app web conta uma requisição de arquivos bem-sucedida pelo tamanho total do grupo. O endpoint pode omitir linhas ocultas, ausentes, já excluídas ou não autorizadas. Confira o que realmente está no nível superior da lixeira e repita só para os itens visíveis que restam.
- **Você precisa liberar armazenamento agora.** Abra **Excluídos**, selecione os itens confirmados na lixeira e escolha **Excluir permanentemente**. Essa ação separada é irreversível. Pastas grandes podem exigir várias etapas de exclusão permanente com limites de processamento.

## Guias relacionados

- [Organizar arquivos](/files/organize-files)
- [Mover e renomear arquivos](/files/move-and-rename)
