---
{
  "articleId": "hc-review-deleted-items",
  "locale": "pt-br",
  "revision": 1,
  "title": "Revisar itens excluídos antes da limpeza",
  "summary": "Confira nomes, datas de exclusão, pastas, permissões e impacto no armazenamento em Excluídos antes de optar por restauração reversível ou limpeza permanente.",
  "category": "files",
  "articleSlug": "review-deleted-items",
  "status": "published",
  "lastReviewed": "2026-11-01",
  "verification": "Revisado no código em 2026-10-14 em apps/web/src/components/files-sidebar.tsx, apps/web/src/pages/files.tsx, apps/web/src/lib/file-columns.tsx, apps/api/src/pages/api/files/index.ts, apps/api/src/lib/listing/folder-listing-core.ts, apps/api/src/pages/api/files/[id]/index.ts, apps/api/src/pages/api/folders/[id]/index.ts e apps/web/src/lib/folder-purge.ts. Verificados visibilidade de Excluídos, paginação só de arquivos com padrão de 100 e máximo de 500, busca separada de pastas na lixeira, coluna de data Excluídos, navegação pelas raízes da lixeira, controles de contexto, permissões e resultados de restauração/exclusão permanente, aviso de cota, confirmações exatas e exclusão de pastas em etapas limitadas. Só revisão local do código/interface. A lixeira em produção não foi alterada.",
  "related": [
    "hc-restore-deleted",
    "hc-permanent-delete"
  ],
  "keywords": [
    "revisar itens excluídos",
    "lixeira e restauração",
    "ajuda do dosya",
    "armazenamento na nuvem",
    "gerenciamento de arquivos"
  ],
  "sourceRevision": 6,
  "sourceHash": "ed5ceff04228481100f1fa2499247073d4d2feb05e24b416563bfe9869bcbe04"
}
---
Use **Excluídos** para decidir entre restaurar e excluir permanentemente. Os bytes na lixeira ainda contam no armazenamento do espaço de trabalho, mas a opção de recuperação deixa de existir após a exclusão permanente do arquivo ou da pasta.

<figure class="help-screenshot"><a class="workflow-map-link" href="/screenshots/review-deleted-items-workflow-map-2026-10-14.webp" data-light-href="/screenshots/review-deleted-items-workflow-map-2026-10-14.webp" data-dark-href="/screenshots/review-deleted-items-workflow-map-2026-10-14-dark.webp"><picture class="workflow-map"><source data-theme-source="dark" media="not all" srcset="/screenshots/review-deleted-items-workflow-map-2026-10-14-dark.webp" type="image/webp" /><img src="/screenshots/review-deleted-items-workflow-map-2026-10-14.webp" alt="Mapa de revisão de itens excluídos: seleção do espaço de trabalho, data e hora de exclusão, navegação por pastas na lixeira e escolha entre restaurar e excluir permanentemente." width="1200" height="675" loading="lazy" decoding="async" /></picture></a><figcaption>Confira o espaço de trabalho e a raiz da lixeira corretos, exiba datas exatas de exclusão quando necessário e diferencie restauração recuperável de exclusão irreversível. <a class="workflow-map-full" href="/screenshots/review-deleted-items-workflow-map-2026-10-14.webp" data-light-href="/screenshots/review-deleted-items-workflow-map-2026-10-14.webp" data-dark-href="/screenshots/review-deleted-items-workflow-map-2026-10-14-dark.webp">Abrir captura de tela em tamanho real</a>.</figcaption></figure>

## Passos

1. Selecione o espaço de trabalho, abra **Arquivos** e escolha **Excluídos** na barra lateral. A linha só aparece para funções com **Excluir os próprios arquivos** ou **Excluir qualquer arquivo**, pois essas permissões também regem restauração e exclusão permanente.
2. Use a lista quando a data importar. Em Excluídos, a coluna comum **Alterado em** vira a coluna obrigatória **Excluídos** e mostra `deleted_at`. Abra **Colunas** e ative **Datas exatas** para ver data e hora locais completas em vez de um rótulo relativo.
3. Use **Pesquisar arquivos...** e a ordem **Mais novo** ou **Mais antigo** para filtrar a listagem atual da lixeira. O padrão de 100 entradas e o máximo de 500 valem só para arquivos. As pastas são buscadas separadamente, sem esse limite por página. Confira as páginas seguintes antes de concluir que um item está ausente.
4. Abra uma pasta na lixeira para conferir seus descendentes. Toda linha de pasta oferece **Abrir** e **Informações**. Só uma pasta raiz da lixeira sobre a qual sua função pode agir também oferece **Restaurar** e **Excluir permanentemente**. Um descendente excluído com ela deve ser tratado pela raiz.
5. Clique com o botão direito em um arquivo na lixeira e confira o menu conforme suas permissões. Um arquivo que você pode restaurar ou excluir permanentemente só mostra **Restaurar** e **Excluir permanentemente**. Se não puder agir nele, só mostra **Informações**. Essas linhas não abrem o visualizador ou painel de detalhes comuns, nem oferecem renomear, mover, compartilhar, baixar, bloquear ou ocultar.
6. Para recuperar, escolha **Restaurar**. Se a pasta do arquivo ainda estiver na lixeira, a resposta será `This file's folder is in the trash - restore the folder first`. Uma pasta restaurada volta à pasta superior anterior se ela ainda existir. Se ela também tiver sido removida, a mensagem web informa a restauração na raiz do espaço de trabalho.
7. Para limpar, selecione só linhas verificadas e escolha **Excluir permanentemente**. Leia **Isso não pode ser desfeito.** Uma pasta selecionada inclui todos os arquivos e subpastas abaixo dela.

<figure class="help-screenshot"><a href="/screenshots/deleted-items-2026-10-12.webp"><img src="/screenshots/deleted-items-2026-10-12.webp" alt="Visualização Deleted do dosya com arquivos e pastas na lixeira para conferir datas, restaurar ou excluir permanentemente." width="1440" height="1000" loading="lazy" decoding="async" /></a><figcaption>Deleted limita os controles de arquivos a consulta, restauração ou exclusão permanente conforme as permissões. As pastas continuam disponíveis para navegação. <a href="/screenshots/deleted-items-2026-10-12.webp">Abrir captura de tela em tamanho real</a>.</figcaption></figure>

Uma função com **Excluir os próprios arquivos** só pode agir nos arquivos que enviou e nas pastas que criou. **Excluir qualquer arquivo** abrange itens de outros membros. Conteúdo oculto segue suas regras de visibilidade. Um membro restrito a uma pasta não pode abrir Excluídos e recebe `Trash is not available to a folder-confined member`. `You don't have permission to restore this file`, ou a mensagem equivalente para pastas, indica incompatibilidade de função ou propriedade.

A exclusão permanente de arquivos remove objetos armazenados e metadados e libera os bytes cobrados. Pastas grandes são esvaziadas por requisições repetidas e limitadas. O diálogo informa quantos arquivos já foram removidos. Cancelar impede novas requisições após o término das que estão em andamento. Uma pasta parcialmente esvaziada fica na lixeira e pode exigir outra rodada. Uma etapa concluída no progresso não comprova que toda a árvore foi removida.

O aviso informa: **Os itens na lixeira ainda ocupam espaço de armazenamento. Exclua-os permanentemente para liberar espaço.** Restaurar não exige cota extra, pois os bytes continuaram contabilizados na lixeira. Arquivos restaurados mantêm o estado de ocultação e bloqueio. Links de compartilhamento revogados na exclusão inicial não são recriados.

Se não houver nada, a mensagem exata é **A lixeira está vazia**. Se faltar uma linha esperada, confira o espaço de trabalho, a permissão conforme a propriedade, o alcance da pasta, a visibilidade dos itens ocultos, o texto da pesquisa, a página e se a retenção programada já excluiu o item permanentemente.

## Resultado esperado

Você identifica cada candidato por nome, data e hora de exclusão, pasta na lixeira e ação permitida antes da limpeza. Registros restaurados voltam a um local ativo. Registros excluídos permanentemente e seus bytes são removidos sem possibilidade de recuperação.

## Guias relacionados

- [Restaurar itens excluídos](/files/restore-deleted)
- [Excluir arquivos permanentemente](/files/permanently-delete-files)
