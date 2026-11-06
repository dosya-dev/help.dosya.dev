---
{
  "articleId": "hc-file-choose-move-or-copy",
  "locale": "pt-br",
  "revision": 1,
  "title": "Escolher entre mover e copiar um arquivo",
  "summary": "Escolha Mover para mudar a pasta de um arquivo ou Copiar para criar um item armazenado separado. Confira permissões, cota e identidade antes.",
  "category": "files",
  "articleSlug": "file-choose-move-or-copy",
  "status": "published",
  "lastReviewed": "2026-11-01",
  "verification": "Revisado com base em apps/web/src/pages/files.tsx, apps/api/src/pages/api/files/[id]/move.ts, apps/api/src/pages/api/files/[id]/copy.ts e apps/api/src/lib/repo/file-copy.ts em 2026-10-14. Nenhuma alteração em produção foi executada.",
  "related": [
    "hc-move-rename",
    "hc-copy-file"
  ],
  "keywords": [
    "escolher entre mover e copiar arquivo",
    "cuidados ao mover e copiar arquivos",
    "ajuda do dosya",
    "armazenamento na nuvem"
  ],
  "sourceRevision": 5,
  "sourceHash": "64857593ac1bc76630062cb380f9a95619549760ee1efbe361103c906c636b16"
}
---
Escolha **Mover para...** quando o mesmo arquivo deve ficar em outra pasta. Escolha **Copiar** se precisar de um segundo item independente e tiver armazenamento para outro objeto completo.

<figure class="help-screenshot"><a href="/screenshots/file-choose-move-or-copy-help-workflow-2026-10-14.webp"><img src="/screenshots/file-choose-move-or-copy-help-workflow-2026-10-14.webp" alt="Mapa de decisão em quatro etapas: Move para mudar de pasta ou Copy para um segundo item separado, seguido da conferência da contagem de resultados." width="1200" height="675" loading="lazy" decoding="async" /></a><figcaption>O mapa destaca a diferença de identidade e contagem de itens entre mover e copiar. <a href="/screenshots/file-choose-move-or-copy-help-workflow-2026-10-14.webp">Abrir captura de tela em tamanho real</a>.</figcaption></figure>

**Como mover funciona.** Mover mantém o ID, os bytes, as versões e o uso de armazenamento do arquivo, mas muda a referência de pasta. O caminho antigo deixa de listá-lo. Na web, a ação abre **Mover para a pasta**, onde você pode buscar pastas, expandir a árvore, escolher **Raiz**, criar uma pasta, **Cancelar** ou **Mover**.

**Como copiar funciona.** Na web, **Copiar** age imediatamente na pasta atual e dá ao resultado o nome `Copy of {filename}`. Cria um novo ID de arquivo e um novo objeto de armazenamento, registra o usuário atual como quem enviou a cópia e o cliente atual como sua origem e reserva o tamanho total em bytes. A origem fica inalterada.

## Etapas

1. Decida se links, comentários, versões e identidade devem continuar se referindo a um único arquivo. Se sim, use **Mover para...**. Se os dois itens precisarem ser renomeados, movidos ou excluídos de forma independente, use **Copiar**.
2. Confirme que você tem `upload_files`. Confira se o destino está no mesmo espaço de trabalho, visível, destravado e dentro de qualquer limite de acesso restrito.
3. Para mover, abra o menu de contexto, escolha **Mover para...**, selecione a pasta em **Mover para a pasta** e escolha **Mover**. O sucesso informa **Movidos — O arquivo foi movido.**
4. Para copiar, fique na pasta de origem desejada e escolha **Copiar**. O sucesso informa **Copiado — Uma cópia foi adicionada a esta pasta.**
5. Ao mover, confira se há um item com o mesmo ID no novo caminho. Ao copiar, confira se há dois itens identificados separadamente e se o uso de armazenamento aumentou.

<figure class="help-screenshot"><a href="/screenshots/move-file-picker-2026-10-12.webp"><img src="/screenshots/move-file-picker-2026-10-12.webp" alt="Janela Move to folder sobre Files, com Search folders, Root, Projects, Brand assets, Client contracts, Cancel e Move." width="1160" height="900" loading="lazy" decoding="async" /></a><figcaption>A captura mostra o seletor de destino usado ao mover. A ação Copiar na web não abre essa janela. <a href="/screenshots/move-file-picker-2026-10-12.webp">Abrir captura de tela em tamanho real</a>.</figcaption></figure>

**Restrições.** Arquivos e pastas ancestrais bloqueados impedem as duas operações. Mover para um destino bloqueado informa `Target folder is locked`. Uma cópia pode sair de um backup protegido do WordPress, mas não pode ser criada dentro dele. Mover é recusado tanto para dentro quanto para fora de um backup ativo protegido. Nenhuma das operações substitui um destino de mesmo nome.

**Live Photos.** A cópia na web processa a foto e o vídeo pareado separadamente. Se a cópia da foto der certo, mas o vídeo falhar, informa **Copiado — A foto foi copiada, mas não foi possível copiar o vídeo.** Confira os dois componentes antes de considerar o par completo.

## Resultado esperado

Mover deixa um arquivo com a identidade existente em outra pasta, sem uso adicional de armazenamento. Copiar mantém a origem e cria um item independente, que ocupa armazenamento adicional equivalente ao tamanho do arquivo.

## Guias relacionados

- [Mover ou renomear um item existente](/files/move-and-rename)
- [Criar uma cópia independente de um arquivo](/files/copy-file)
