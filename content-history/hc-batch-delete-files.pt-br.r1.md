---
{
  "articleId": "hc-batch-delete-files",
  "locale": "pt-br",
  "revision": 1,
  "title": "Excluir vários itens juntos",
  "summary": "Exclua vários arquivos e pastas do dosya com segurança, entenda os limites por lote, recusas por bloqueio e resultados parciais e confira cada item em Excluídos.",
  "category": "files",
  "articleSlug": "batch-delete-files",
  "status": "published",
  "lastReviewed": "2026-11-01",
  "verification": "Revisado localmente com base em apps/web/src/pages/files.tsx, apps/web/src/lib/bulk-run.ts, apps/api/src/pages/api/files/batch-delete.ts, apps/api/src/lib/backup-lock.ts, apps/api/src/lib/folder-trash.ts, apps/api/src/pages/api/internal/files/purge-trash.ts e seus testes unitários, e apps/desktop/src/renderer/pages/FileBrowserPage.tsx. A limpeza diária da lixeira usa o plano efetivo do proprietário do espaço de trabalho: retenção de 7 dias no Free e 30 nos demais. O comportamento em produção não foi testado nesta atualização da documentação.",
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
  "sourceRevision": 7,
  "sourceHash": "a67bef9bf12ae5a6747839871162828a7f4dfce54678f2b713944228d39c1443"
}
---
A exclusão comum em lote é reversível: ela envia os arquivos selecionados e subárvores completas de pastas para **Excluídos**. Os bytes continuam contando no armazenamento do espaço de trabalho até uma exclusão permanente posterior.

<figure class="help-screenshot"><a class="workflow-map-link" href="/screenshots/batch-delete-files-workflow-map-2026-10-14.webp" data-light-href="/screenshots/batch-delete-files-workflow-map-2026-10-14.webp" data-dark-href="/screenshots/batch-delete-files-workflow-map-2026-10-14-dark.webp"><picture class="workflow-map"><source data-theme-source="dark" media="not all" srcset="/screenshots/batch-delete-files-workflow-map-2026-10-14-dark.webp" type="image/webp" /><img src="/screenshots/batch-delete-files-workflow-map-2026-10-14.webp" alt="Fluxo de exclusão em lote do dosya com contagens, confirmação, progresso por lotes e conferência em Deleted." width="1200" height="675" loading="lazy" decoding="async" /></picture></a><figcaption>O envio à lixeira confirma a seleção visível, processa lotes de tamanho limitado e deixa raízes recuperáveis na lixeira para conferência. <a class="workflow-map-full" href="/screenshots/batch-delete-files-workflow-map-2026-10-14.webp" data-light-href="/screenshots/batch-delete-files-workflow-map-2026-10-14.webp" data-dark-href="/screenshots/batch-delete-files-workflow-map-2026-10-14-dark.webp">Abrir captura de tela em tamanho original</a>.</figcaption></figure>

## Antes de começar

- `delete_any_file` permite excluir sem considerar quem criou. `delete_own_files` vale só para itens do usuário conectado e subárvores cujo conteúdo passe pela mesma verificação de propriedade.
- Um arquivo selecionado bloqueado, ou um arquivo não excluído sob um ancestral bloqueado, causa a recusa de todo o lote da API. Linhas ocultas não são processadas.
- Um bloqueio ativo de backup do WordPress tem uma verificação prévia separada. Se algum arquivo ou pasta selecionado atingir a árvore protegida, a API retorna HTTP 423 com `error: backup_locked` e recusa toda a requisição mista antes de gravar qualquer parte. Após passar por essa verificação, uma pasta barrada por propriedade, bloqueio próprio ou de ancestral, ou autorização da subárvore é ignorada. As pastas aptas continuam sendo processadas.
- Selecionar uma pasta inclui todas as subpastas e arquivos não excluídos da cópia instantânea autorizada. A confirmação nomeia as raízes selecionadas, não cada descendente.
- A API aceita no máximo 500 IDs de arquivos por requisição. A web divide a seleção em lotes sequenciais de 20 IDs de arquivos e pastas somados para atualizar o progresso.

## Passos

1. Em **Arquivos**, selecione as linhas a remover. Selecionar a imagem de uma Live Photo inclui automaticamente seu vídeo vinculado na requisição de exclusão. A confirmação informa quantos vídeos extras foram incluídos.
2. Escolha **Excluir** na barra de seleção.
3. Leia **Excluir os itens selecionados?** e confira as contagens separadas de arquivos e pastas. Se houver pastas, leia o aviso de que tudo dentro delas também será excluído.
4. Pressione **Excluir**. O envio à lixeira não pode ser cancelado após começar. Aguarde todos os lotes terminarem.
5. Leia **Excluído** em caso de sucesso completo ou **Não foi possível excluir alguns itens.** com as contagens de excluídos e falhas calculadas por lote.
6. Abra **Excluídos** e confira cada arquivo ou raiz de pasta desejado. Os descendentes de uma pasta ficam vinculados à raiz na lixeira e são restaurados com ela, sem aparecer como raízes independentes.

<figure class="help-screenshot"><a href="/screenshots/organize-files-overview-2026-10-12.webp"><img src="/screenshots/organize-files-overview-2026-10-12.webp" alt="Lista Files do dosya com caixas de seleção e área de ações em lote usada antes de uma exclusão reversível." width="1440" height="1000" loading="lazy" decoding="async" /></a><figcaption>Compare as linhas selecionadas com Deleted após a operação, principalmente se a função só permite excluir os próprios envios. <a href="/screenshots/organize-files-overview-2026-10-12.webp">Abrir captura de tela em tamanho original</a>.</figcaption></figure>

## Resultado esperado

As linhas excluídas saem da listagem ativa e podem ser recuperadas durante a retenção da lixeira definida pelo plano efetivo do proprietário do espaço de trabalho: 7 dias no Free ou 30 dias nos demais planos. Uma rotina diária exclui permanentemente os dados aptos após esse prazo, mas um acúmulo de tarefas pode atrasar um item. Até a exclusão permanente, os bytes contam no armazenamento do espaço de trabalho. Os links de compartilhamento de arquivos e pastas são revogados no envio à lixeira. Você pode escolher **Excluir permanentemente** antes do prazo. Essa ação separada remove os bytes e não pode ser desfeita.

## Solução de problemas

- **“This file is locked and cannot be deleted.”** Um arquivo visível nesse lote tem `view_only` ou `full_lock`. Remova-o da seleção ou peça ao proprietário para mudar o bloqueio.
- **“This file is inside a locked folder. Unlock the folder to delete it.”** Desbloqueie o ancestral e selecione as linhas restantes de novo.
- **A resposta é HTTP 423 com `error: backup_locked`.** Ao menos um arquivo ou pasta solicitado atinge um backup protegido ativo do WordPress. Nada nessa requisição mista foi excluído. Aguarde até o horário retornado em `locked_until` antes de selecionar o lote novamente.
- **Uma pasta continuou ativa mesmo com a requisição concluída.** A exclusão de pastas em lote tenta processar cada uma. Ignora uma raiz se a função não tiver direitos sobre algum descendente necessário, se a árvore estiver bloqueada ou se a pasta estiver oculta. Exclua essa pasta separadamente para receber a recusa específica.
- **A contagem de sucesso parece maior que Excluídos.** A web conta uma requisição bem-sucedida de 20 itens pelo tamanho do lote. O endpoint pode omitir linhas ocultas, ausentes, já excluídas ou não autorizadas. Confira as raízes reais na lixeira e repita só para os itens visíveis que restam.
- **Você precisa liberar armazenamento agora.** Abra **Excluídos**, selecione os itens confirmados na lixeira e escolha **Excluir permanentemente**. Essa ação separada é irreversível. Pastas grandes podem exigir várias etapas de exclusão permanente com limites de processamento.

## Guias relacionados

- [Organizar arquivos](/files/organize-files)
- [Mover e renomear arquivos](/files/move-and-rename)
