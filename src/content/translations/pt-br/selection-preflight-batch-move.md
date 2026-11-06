---
{
  "articleId": "hc-selection-preflight-batch-move",
  "locale": "pt-br",
  "revision": 1,
  "title": "Fazer a verificação prévia de uma movimentação em lote",
  "summary": "Confira a seleção da página, o destino, as permissões, os bloqueios e os conflitos de nome antes de mover arquivos ou pastas. Depois confira cada resultado.",
  "category": "files",
  "articleSlug": "selection-preflight-batch-move",
  "status": "published",
  "lastReviewed": "2026-11-01",
  "verification": "Revisado com base em apps/web/src/pages/files.tsx, apps/web/src/components/folder-picker-dialog.tsx, apps/api/src/pages/api/files/[id]/move.ts e apps/api/src/pages/api/folders/[id]/move.ts em 2026-10-14. O comportamento em produção não foi consultado. Esta revisão aguarda publicação.",
  "related": [
    "hc-select-multiple-files",
    "hc-clear-file-selection"
  ],
  "keywords": [
    "verificação prévia da seleção para mover em lote",
    "operações de seleção de vários arquivos",
    "ajuda do dosya",
    "armazenamento na nuvem"
  ],
  "sourceRevision": 5,
  "sourceHash": "dadfc34b13cc9fadd0c87ca65b4201929c14f9494c35e5aa26f6629b279f161a"
}
---
Mover em lote atua nas linhas selecionadas na visualização atual de Arquivos. Faça a verificação prévia da página exata e do destino, pois mudar de página, pasta, filtro, busca, tipo de biblioteca ou espaço de trabalho limpa a seleção.

<figure class="help-screenshot"><a class="workflow-map-link" href="/screenshots/selection-preflight-batch-move-workflow-map-2026-10-14.webp" data-light-href="/screenshots/selection-preflight-batch-move-workflow-map-2026-10-14.webp" data-dark-href="/screenshots/selection-preflight-batch-move-workflow-map-2026-10-14-dark.webp"><picture class="workflow-map"><source data-theme-source="dark" media="not all" srcset="/screenshots/selection-preflight-batch-move-workflow-map-2026-10-14-dark.webp" type="image/webp" /><img src="/screenshots/selection-preflight-batch-move-workflow-map-2026-10-14.webp" alt="Mapa de quatro passos adaptado ao tema: conferir linhas selecionadas, abrir Move, escolher um destino e revisar itens movidos ou ignorados." width="1200" height="675" loading="lazy" decoding="async" /></picture></a><figcaption>Este mapa separa a conferência da seleção na página das verificações de destino e resultado. <a class="workflow-map-full" href="/screenshots/selection-preflight-batch-move-workflow-map-2026-10-14.webp" data-light-href="/screenshots/selection-preflight-batch-move-workflow-map-2026-10-14.webp" data-dark-href="/screenshots/selection-preflight-batch-move-workflow-map-2026-10-14-dark.webp">Abrir captura de tela em tamanho original</a>.</figcaption></figure>

**Permissões e impedimentos.** Mover um arquivo exige `upload_files`. Mover uma pasta exige `rename_folders`. Um membro com acesso restrito a uma pasta não pode mover conteúdo para fora da subárvore atribuída. Bloqueios completos de arquivos, pastas ancestrais bloqueadas, destinos ocultos, alvos bloqueados e backups bloqueados do WordPress podem impedir a operação.

## Passos

1. Em **Arquivos**, abra a pasta de origem e a página que contém os itens. Remova buscas ou filtros que ocultem uma linha que você quer mover.
2. Selecione cada arquivo ou pasta pela caixa, com Ctrl e clique ou Command e clique. Leia **Itens selecionados: N**. **Marcar tudo** abrange só as linhas carregadas nesta página e ignora arquivos com bloqueio completo ainda não desbloqueados.
3. Confira o destino antes de começar. Um arquivo ou pasta com o mesmo nome causa uma recusa `409`. Mover um item para sua pasta atual é recusado por ele já estar ali.
4. Escolha **Mover** e use **Buscar pastas…**, a árvore de pastas ou **Raiz (nível superior)**. A busca espera 250 ms antes de solicitar resultados. O seletor nunca muda de espaço de trabalho.
5. Selecione o destino desejado e escolha **Mover**. O dosya move os itens selecionados em paralelo. A imagem de uma Live Photo leva seu vídeo vinculado mesmo sem a linha do vídeo estar selecionada.
6. Leia a notificação final. **Movidos** informa a contagem dos itens selecionados movidos com sucesso. **Movimentação concluída** informa quantos foram movidos ou ignorados. Reabra a origem e o destino antes de tentar mover de novo uma linha ignorada.

<figure class="help-screenshot"><a href="/screenshots/download-multi-select-2026-10-12.webp"><img src="/screenshots/download-multi-select-2026-10-12.webp" alt="Lista Files com duas linhas selecionadas, indicador 2 selected e controles Download ZIP, Share, Move, Delete, Select all e Clear." width="1160" height="900" loading="lazy" decoding="async" /></a><figcaption>A barra de ferramentas de Files mostra a contagem e as ações em lote exatas que usarão a seleção atual. <a href="/screenshots/download-multi-select-2026-10-12.webp">Abrir captura de tela em tamanho original</a>.</figcaption></figure>

**Resolva a recusa antes de tentar de novo.** As APIs podem retornar `This file is locked and cannot be moved`, `Target folder is locked`, `A file with this name already exists in the target folder`, `Folder is already here` ou `Cannot move a folder into its own subfolder`. Renomeie ou mude de local o item em conflito, desbloqueie a origem ou o destino pertinente ou escolha um local dentro da subárvore permitida.

## Resultado esperado

Cada item movido com sucesso aparece uma vez na pasta escolhida e sai da origem. Cada item ignorado permanece no lugar. Assim, você pode corrigir a causa específica de bloqueio, permissão, ciclo ou conflito de nome sem mover de novo as linhas bem-sucedidas.

## Guias relacionados

- [Selecionar vários arquivos para uma ação](/files/select-multiple-files)
- [Limpar uma seleção sem alterar arquivos](/files/clear-file-selection)
