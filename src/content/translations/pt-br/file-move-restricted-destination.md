---
{
  "articleId": "hc-file-move-restricted-destination",
  "locale": "pt-br",
  "revision": 1,
  "title": "Conferir o acesso antes de mover para uma pasta restrita",
  "summary": "Resolva uma movimentação de arquivo bloqueada: confira permissão de envio, acesso restrito a pastas, visibilidade do destino, bloqueios, proteção de backup e conflitos de nome.",
  "category": "files",
  "articleSlug": "file-move-restricted-destination",
  "status": "published",
  "lastReviewed": "2026-11-01",
  "verification": "Revisado com base em apps/api/src/pages/api/files/[id]/move.ts, apps/api/src/lib/repo/file-move.ts e apps/web/src/pages/files.tsx em 2026-10-14. As permissões em produção não foram alteradas.",
  "related": [
    "hc-move-rename",
    "hc-copy-file"
  ],
  "keywords": [
    "mover arquivo para destino restrito",
    "cuidados ao mover e copiar arquivos",
    "ajuda do dosya",
    "armazenamento na nuvem"
  ],
  "sourceRevision": 5,
  "sourceHash": "56034ee2efadb9c7022f6e1dd04940a1a72279f369b6927edb2deb7743e7fbcc"
}
---
Um destino pode aparecer no seletor de pastas e ainda falhar nas verificações finais de autorização do servidor. Identifique a regra exata antes de pedir acesso mais amplo ao espaço de trabalho.

<figure class="help-screenshot"><a href="/screenshots/file-move-restricted-destination-help-workflow-2026-10-14.webp"><img src="/screenshots/file-move-restricted-destination-help-workflow-2026-10-14.webp" alt="Mapa em quatro etapas: abrir o seletor de mover, conferir função e regras de acesso, tentar um destino permitido e atualizar a listagem." width="1200" height="675" loading="lazy" decoding="async" /></a><figcaption>O mapa mostra a revisão das permissões que precede a movimentação para um destino restrito. <a href="/screenshots/file-move-restricted-destination-help-workflow-2026-10-14.webp">Abrir captura de tela em tamanho real</a>.</figcaption></figure>

**Capacidade necessária.** Mover arquivos exige `upload_files`. A página web normalmente oculta **Mover para...** se essa capacidade não estiver disponível. Uma requisição direta pode retornar `You don't have permission to move files`.

## Etapas

1. Confirme que a origem está visível e destravada. Um bloqueio direto no arquivo retorna `This file is locked and cannot be moved`. Um bloqueio em pasta ancestral retorna `This file is inside a locked folder. Unlock the folder to move it.`
2. Abra **Mover para...** e selecione um destino no mesmo espaço de trabalho. A presença dele no seletor não é autorização final.
3. Para um membro com acesso restrito a uma pasta, confira se a origem e o destino estão dentro da pasta de acesso restrito. A API pode retornar `This file is outside the folder you're confined to` ou `You cannot move a file outside the folder you're confined to`.
4. Confirme que o destino ainda existe, está visível e destravado. As respostas exatas da API incluem `Target folder not found` e `Target folder is locked`.
5. Confira se já existe um arquivo de mesmo nome. Um conflito retorna `A file with this name already exists in the target folder`. O dosya não o substituirá.
6. Tente novamente com um destino permitido. Confira se o mesmo ID de arquivo aparece ali e desaparece da pasta de origem.

<figure class="help-screenshot"><a href="/screenshots/move-file-picker-2026-10-12.webp"><img src="/screenshots/move-file-picker-2026-10-12.webp" alt="Seletor Move to folder listando Root, Projects, Brand assets e Client contracts, com ações Cancel e Move." width="1160" height="900" loading="lazy" decoding="async" /></a><figcaption>A captura mostra a árvore de possíveis destinos. A API ainda aplica as regras de acesso restrito a pastas, visibilidade e bloqueio após a seleção. <a href="/screenshots/move-file-picker-2026-10-12.webp">Abrir captura de tela em tamanho real</a>.</figcaption></figure>

**Pastas de backup protegidas.** Um backup ativo do WordPress não pode ser origem nem destino de uma movimentação enquanto a proteção de backup estiver ativa. Escolha uma pasta comum do espaço de trabalho ou siga o ciclo de vida previsto para o backup, em vez de tentar contornar a proteção.

**O que uma falha muda.** Uma movimentação recusada mantém a referência de pasta, os bytes, as versões e a alocação de armazenamento inalterados. O aviso atual da web é **Erro ao mover. — Não foi possível mover o arquivo.** Confira função, acesso restrito a pastas, bloqueio, destino e conflitos, mesmo sem a mensagem detalhada da API.

**Ao pedir ajuda.** Informe o ID do arquivo, o ID da pasta de origem, o ID do destino desejado, o espaço de trabalho ativo e a resposta exata da API, se disponível. Evite compartilhar credenciais de bloqueio ou segredos de recuperação.

## Resultado esperado

O arquivo é movido para um destino autorizado com seu ID existente, e a pasta antiga deixa de listá-lo. Uma requisição recusada não cria cópia parcial e mantém o arquivo no caminho original.

## Guias relacionados

- [Conferir permissões para mover e o que muda no local do arquivo](/files/move-and-rename)
- [Usar Copiar só se quiser um segundo objeto](/files/copy-file)
