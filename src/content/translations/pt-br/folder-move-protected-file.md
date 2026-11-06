---
{
  "articleId": "hc-folder-move-protected-file",
  "locale": "pt-br",
  "revision": 1,
  "title": "Mover um arquivo protegido entre pastas",
  "summary": "Mova um arquivo protegido só após conferir bloqueios próprios e ancestrais, estado do destino, limite da raiz atribuída, permissões e conflitos de nome.",
  "category": "files",
  "articleSlug": "folder-move-protected-file",
  "status": "published",
  "lastReviewed": "2026-11-01",
  "verification": "Código-fonte revisado localmente em 2026-10-14 em apps/api/src/pages/api/files/[id]/move.ts, apps/web/src/pages/files.tsx e apps/api/src/lib/folder-lock-write-gate.unit.test.ts. O comportamento em produção não foi testado. Esta revisão aguarda publicação.",
  "related": [
    "hc-lock-folder",
    "hc-folder-restriction-inheritance"
  ],
  "keywords": [
    "mover arquivo protegido entre pastas",
    "proteção de pastas e detalhes de acesso",
    "ajuda do dosya",
    "armazenamento na nuvem"
  ],
  "sourceRevision": 5,
  "sourceHash": "49dd1f0cfe1305c23eba2c7322df731052eb3716480767318abaa5cff0bed008"
}
---
Mover um arquivo muda sua pasta superior sem copiar os bytes nem criar uma nova versão. A proteção é avaliada na origem e no destino. Teste o resultado como o membro afetado.

<figure class="help-screenshot"><a class="workflow-map-link" href="/screenshots/folder-move-protected-file-help-workflow-2026-10-14.webp" data-light-href="/screenshots/folder-move-protected-file-help-workflow-2026-10-14.webp" data-dark-href="/screenshots/folder-move-protected-file-help-workflow-2026-10-14-dark.webp"><picture class="workflow-map"><source data-theme-source="dark" media="not all" srcset="/screenshots/folder-move-protected-file-help-workflow-2026-10-14-dark.webp" type="image/webp" /><img src="/screenshots/folder-move-protected-file-help-workflow-2026-10-14.webp" alt="Mapa no tema claro: conferir origem e destino, mover um arquivo, testar acesso herdado e confirmar o resultado." width="1200" height="675" loading="lazy" decoding="async" /></picture></a><figcaption>A sequência registra os estados das duas pastas, move uma vez, testa o acesso ao destino como o membro e confirma que só resta uma cópia. <a class="workflow-map-full" href="/screenshots/folder-move-protected-file-help-workflow-2026-10-14.webp" data-light-href="/screenshots/folder-move-protected-file-help-workflow-2026-10-14.webp" data-dark-href="/screenshots/folder-move-protected-file-help-workflow-2026-10-14-dark.webp">Abrir captura de tela em tamanho real</a>.</figcaption></figure>

**Antes de mover o arquivo**

O membro precisa da permissão necessária para mover arquivos no espaço de trabalho. Se for restrito a uma pasta, deve poder alcançar a pasta atual e a de destino. O arquivo não pode ter bloqueio próprio, os ancestrais da origem não podem continuar com bloqueio completo para aquele usuário e o destino não pode ter bloqueio completo. Se também renomear ao mover, é necessária permissão de renomear.

## Passos

1. Em **Arquivos**, anote o nome do arquivo, a pasta atual, o estado de bloqueio e o caminho do destino. Confirme se já não existe um arquivo de mesmo nome no destino.
2. Se a origem tiver bloqueio por senha, desbloqueie o ancestral relevante na sessão atual do navegador. O desbloqueio dura uma hora para aquele usuário. Não remove a proteção da pasta para mais ninguém.
3. Abra o menu de ações do arquivo, escolha mover, selecione um destino permitido e confirme. Se a web informar **Erro ao mover.** e **Não foi possível mover o arquivo.**, inspecione a causa específica da API abaixo.
4. Atualize as duas pastas. Confira se o arquivo saiu da origem e aparece uma vez no destino, com o mesmo tamanho e versão.
5. Entre como o membro desejado e teste de novo se consegue listar, visualizar, baixar e enviar sob as regras herdadas do destino.

<figure class="help-screenshot"><a href="/screenshots/file-lock-modes-2026-10-12.webp"><img src="/screenshots/file-lock-modes-2026-10-12.webp" alt="Exemplo de bloqueio de arquivo no dosya com Unlocked, View only e Password para Launch review.pdf." width="1440" height="1000" loading="lazy" decoding="async" /></a><figcaption>O diálogo de arquivo da imagem demonstra os três modos usados para identificar a proteção das pastas de origem e destino antes de mover um arquivo. <a href="/screenshots/file-lock-modes-2026-10-12.webp">Abrir captura de tela em tamanho real</a>.</figcaption></figure>

**Motivos exatos de recusa**

O servidor pode retornar **This file is locked and cannot be moved**, **This file is inside a locked folder. Unlock the folder to move it.**, **Target folder is locked**, **File is already in this folder** ou **A file with this name already exists in the target folder**. Limites de acesso podem produzir **This file is outside the folder you're confined to**, **You cannot move a file outside the folder you're confined to**, **You don't have permission to move files** ou **Target folder not found**.

Não remova o bloqueio do destino só para conseguir mover o arquivo, a menos que queira ampliar o acesso de escrita. Mover com sucesso atualiza a relação com a pasta superior e o registro de atividade. Não deixa cópia recuperável na pasta antiga. Mova o arquivo de volta se o resultado estiver errado.

## Resultado esperado

O arquivo existe só no destino escolhido, mantém os bytes e o histórico de versões e passa imediatamente a seguir as regras herdadas do destino sobre bloqueio, itens ocultos, função e raiz atribuída.

## Guias relacionados

- [Bloquear uma pasta](/files/lock-folder)
- [Entender restrições herdadas de pastas](/files/folder-restriction-inheritance)
