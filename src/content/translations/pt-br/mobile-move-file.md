---
{
  "articleId": "hc-mobile-move-file",
  "locale": "pt-br",
  "revision": 1,
  "title": "Mover um arquivo no celular",
  "summary": "Mova um arquivo na nuvem para uma pasta visível do mesmo espaço de trabalho, resolva erros de restrição, bloqueio e nome repetido e confira a alteração só nos metadados.",
  "category": "files",
  "articleSlug": "mobile-move-file",
  "status": "published",
  "lastReviewed": "2026-11-01",
  "verification": "Verificado localmente com apps/mobile/app/pick-destination.tsx, src/files/FileActionsSheet.tsx, mutations.ts, mutationHooks.ts e apps/api/src/pages/api/files/[id]/move.ts, além de testes das restrições. O guia revisado aguarda publicação em produção.",
  "related": [
    "hc-mobile-browse",
    "hc-mobile-permissions"
  ],
  "keywords": [
    "mover arquivo no celular",
    "ações de arquivo no celular",
    "mover arquivo na nuvem",
    "armazenamento na nuvem",
    "backup de arquivos"
  ],
  "sourceRevision": 6,
  "sourceHash": "f20737d1b506147608771fee977aec1bd3b829ed443a8eb264d079b0ab65befe"
}
---
Ao mover um arquivo armazenado, você o leva de uma pasta a outra no espaço de trabalho atual. A ação altera metadados na nuvem, sem baixar nem duplicar os dados. O seletor do celular não permite levar o objeto a outro espaço de trabalho.

<figure class="help-screenshot"><a class="workflow-map-link" href="/screenshots/mobile-move-file-workflow-map-2026-10-14.webp" data-light-href="/screenshots/mobile-move-file-workflow-map-2026-10-14.webp" data-dark-href="/screenshots/mobile-move-file-workflow-map-2026-10-14-dark.webp"><picture class="workflow-map"><source data-theme-source="dark" media="not all" srcset="/screenshots/mobile-move-file-workflow-map-2026-10-14-dark.webp" type="image/webp" /><img src="/screenshots/mobile-move-file-workflow-map-2026-10-14.webp" alt="Fluxo de mover arquivo no celular: ações na origem, navegação só por pastas e verificações do destino no servidor." width="1200" height="675" loading="lazy" decoding="async" /></picture></a><figcaption>Navegue pelas pastas do espaço de trabalho atual, escolha o diretório exibido e deixe a API validar a origem e o destino. <a class="workflow-map-full" href="/screenshots/mobile-move-file-workflow-map-2026-10-14.webp" data-light-href="/screenshots/mobile-move-file-workflow-map-2026-10-14.webp" data-dark-href="/screenshots/mobile-move-file-workflow-map-2026-10-14-dark.webp">Abrir captura de tela em tamanho real</a>.</figcaption></figure>

## Etapas

1. Abra **Arquivos**, selecione o espaço de trabalho correto e encontre o arquivo a mover.
2. Abra as ações dele e toque em **Mover**. A ação aparece para funções cujas permissões carregadas incluem `upload_files`. A API confere essa permissão novamente ao concluir.
3. Em **Mover para…**, toque nas pastas para entrar nelas. O seletor só mostra subpastas, ordenadas pelo nome. **Sem subpastas** indica que o diretório exibido não tem pastas filhas visíveis, mas você ainda pode selecioná-lo.
4. Toque em **Mover para cá** para usar o diretório exibido. No nível superior, é a raiz do espaço de trabalho.
5. Aguarde **Movido**. O seletor fecha e as consultas de arquivos são atualizadas. Abra o destino e confirme que o item saiu da pasta anterior.

O seletor usa o espaço de trabalho ativo e não oferece destinos em outros espaços. Um membro restrito a uma pasta só pode navegar e mover dentro da pasta de acesso restrito atribuída. Escolher a raiz fora dessa área gera **You cannot move a file outside the folder you're confined to**. Selecionar uma origem fora do escopo retorna **This file is outside the folder you're confined to**.

Outras recusas exatas indicam a restrição que impediu a ação:

- **You don't have permission to move files** indica que a função não tem `upload_files`.
- **This file is locked and cannot be moved** protege uma origem bloqueada.
- **This file is inside a locked folder. Unlock the folder to move it.** indica uma pasta ancestral bloqueada.
- **Target folder not found** indica um destino ausente ou oculto.
- **Target folder is locked** impede gravar nele.
- **File is already in this folder** recusa uma ação sem mudança.
- **A file with this name already exists in the target folder** impede nomes repetidos. O app não renomeia automaticamente o arquivo movido.

Um bloqueio ativo de backup do WordPress também pode impedir a movimentação na origem ou no destino. A mensagem informa até quando o backup está protegido, em UTC. O aviso de erro vem do servidor, o seletor fica aberto e nenhuma movimentação parcial é gravada.

Se a movimentação for concluída, a API muda a referência à pasta do arquivo, invalida as listas de origem e destino e as cópias instantâneas de sincronização e registra a atividade `file_moved`. O ID, os dados armazenados e o histórico de versões permanecem. O estado na nuvem é compartilhado imediatamente. Não há botão específico para desfazer. Se o destino estiver errado, mova o arquivo de volta manualmente.

<figure class="help-screenshot"><a href="/screenshots/app-choice-mobile-availability-2026-10-12.webp"><img src="/screenshots/app-choice-mobile-availability-2026-10-12.webp" alt="Cartões de download dos apps para iPhone e Android usados para escolher o destino de arquivos na nuvem." width="900" height="766" loading="lazy" decoding="async" /></a><figcaption>Use o app atual para celular para acessar o seletor **Move to…** descrito acima, que só mostra pastas. <a href="/screenshots/app-choice-mobile-availability-2026-10-12.webp">Abrir captura de tela em tamanho real</a>.</figcaption></figure>

## Resultado esperado

Após atualizar a tela, o arquivo existente na nuvem aparece uma vez na pasta escolhida e sai da lista de origem. Nenhuma cópia é criada no dispositivo, e o uso de armazenamento do espaço de trabalho não deve aumentar só por mover o arquivo.

Se o erro persistir, resolva a condição indicada de função, restrição à pasta, bloqueio, destino ou nome repetido antes de tentar de novo. Mudar o cabeçalho do espaço de trabalho altera o que Arquivos exibe, mas não permite mover entre espaços de trabalho.

## Guias relacionados

- [Localizar arquivos armazenados pelo celular](/files/mobile-browse-files)
- [Entender os controles de acesso no celular](/account/mobile-permissions)
