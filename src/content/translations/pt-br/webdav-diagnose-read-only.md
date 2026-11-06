---
{
  "articleId": "hc-webdav-diagnose-read-only",
  "locale": "pt-br",
  "revision": 1,
  "title": "Diagnostique uma montagem WebDAV só de leitura",
  "summary": "Confira escopo da chave de API, função do espaço de trabalho, visualização inteligente, pasta de acesso restrito e bloqueios para descobrir por que a montagem WebDAV é só de leitura.",
  "category": "integrations",
  "articleSlug": "webdav-diagnose-read-only",
  "status": "published",
  "lastReviewed": "2026-11-01",
  "verification": "Código-fonte revisado localmente em 2026-10-14: apps/web/src/pages/integrations/webdav.tsx, apps/api/src/pages/webdav/[...path].ts, apps/api/src/lib/webdav/views.ts, apps/api/src/lib/webdav/methods/put.ts, apps/api/src/lib/webdav/methods/mkcol.ts, apps/api/src/lib/webdav/methods/move.ts e apps/api/src/lib/webdav/methods/get.ts. Nenhuma gravação em produção tentada.",
  "related": [
    "hc-webdav-connect",
    "hc-webdav-lock-permission-errors"
  ],
  "keywords": [
    "diagnosticar WebDAV só de leitura",
    "detalhes de confiabilidade da conexão WebDAV",
    "ajuda do dosya",
    "integração com armazenamento na nuvem"
  ],
  "sourceRevision": 5,
  "sourceHash": "dd612265dc96de3ed79fcbd4b911c1b882ab604bce8cb60989a85be75bc8da31"
}
---
Uma montagem pode listar arquivos e recusar mudanças por motivos independentes. A chave de API pode ser **Somente leitura**. A função do espaço de trabalho pode não permitir envio, criação, renomeação, movimento ou exclusão. O destino pode ser uma visualização inteligente só de leitura ou ter bloqueio de arquivo, pasta ancestral, Vault ou backup WordPress.

<figure class="help-screenshot"><a class="workflow-map-link" href="/screenshots/webdav-diagnose-read-only-help-workflow-2026-10-14.webp" data-light-href="/screenshots/webdav-diagnose-read-only-help-workflow-2026-10-14.webp" data-dark-href="/screenshots/webdav-diagnose-read-only-help-workflow-2026-10-14-dark.webp"><picture class="workflow-map"><source data-theme-source="dark" media="not all" srcset="/screenshots/webdav-diagnose-read-only-help-workflow-2026-10-14-dark.webp" type="image/webp" /><img src="/screenshots/webdav-diagnose-read-only-help-workflow-2026-10-14.webp" alt="Fluxo de quatro etapas: registrar a ação WebDAV recusada, conferir escopo para o verbo, testar em All ou na árvore restrita e conferir bloqueios do produto." width="1200" height="675" loading="lazy" decoding="async" /></picture></a><figcaption>Fluxo de quatro etapas: registre a ação WebDAV recusada, confira o escopo para o verbo, teste em All ou na árvore restrita e confira bloqueios do produto. <a class="workflow-map-full" href="/screenshots/webdav-diagnose-read-only-help-workflow-2026-10-14.webp" data-light-href="/screenshots/webdav-diagnose-read-only-help-workflow-2026-10-14.webp" data-dark-href="/screenshots/webdav-diagnose-read-only-help-workflow-2026-10-14-dark.webp">Abrir captura de tela em tamanho original</a>.</figcaption></figure>

Sem restrição a uma pasta, **All** é a árvore real gravável. **Documents**, **Videos**, **Images**, **Shared** e **Deleted** são visualizações planas só de leitura, mesmo se o mesmo arquivo puder ser alterado por **All**. Uma montagem restrita a uma pasta não reserva nomes para visualizações inteligentes. Uma pasta real chamada Documents continua comum.

## Etapas

1. Reproduza uma operação inofensiva com uma pasta vazia de nome exclusivo ou um arquivo pequeno. Registre o status HTTP ou texto do cliente. Anote qual ação falhou: listagem, download, envio, criação de pasta, renomeação, movimento ou exclusão.
2. Em **Perfil → Chaves de API**, confira **Permissão** da credencial. **Somente leitura** não permite PUT, MKCOL, MOVE, DELETE nem LOCK. **Somente envio** envia, mas não baixa. MOVE/renomeação e DELETE exigem **Acesso total**.
3. Confira se a chave inclui WebDAV, alcança esse espaço de trabalho ou pasta restrita e cumpre condições de IP, horário, uso, tamanho e simultaneidade. Confirme que a função permite WebDAV e a ação exata no arquivo.
4. Se o caminho começa com nome de visualização inteligente, repita em **All**, na pasta real do arquivo. Ler **Documents** ou **Shared** com sucesso não comprova que a visualização aceita gravações.
5. Confira bloqueios do alvo e da pasta pai. O dosya retorna 423 para arquivo bloqueado, pasta ancestral selada, backup protegido ou destino que não aceita conteúdo novo. Desbloqueie pelo fluxo do produto correspondente, não por token WebDAV LOCK.
6. Tente uma vez após corrigir a causa. Atualize o cliente e a página de arquivos do dosya. Remova o item descartável só após confirmar que o item foi criado ou enviado.

<figure class="help-screenshot"><a href="/screenshots/developer-webdav-overview-2026-10-13.webp"><img src="/screenshots/developer-webdav-overview-2026-10-13.webp" alt="Página WebDAV do dosya cuja etapa Browse diz Open, edit, save files após conectar a montagem." width="1200" height="630" loading="lazy" decoding="async" /></a><figcaption>Página WebDAV do dosya cuja etapa Browse diz Open, edit, save files após conectar a montagem. <a href="/screenshots/developer-webdav-overview-2026-10-13.webp">Abrir captura de tela em tamanho original</a>.</figcaption></figure>

Mensagens comuns do servidor são exatas: **API key scope 'read' cannot upload files**, **Upload not allowed**, **Folder creation not allowed**, **API key scope must be 'full' to move/rename**, **Delete not allowed**, **This is a read-only smart view** e **This role is not permitted to use WebDAV**. Um 412 é uma pré-condição de estado alterado, não acesso só de leitura. Um 429 é limite de uso ou requisições. Respeite `Retry-After`.

Ampliar o escopo da chave não contorna uma função restritiva do espaço de trabalho nem bloqueio de conteúdo. Prefira uma chave dedicada só com as operações de que o cliente precisa.

## Resultado esperado

É identificada a causa exata da recusa: chave, função, caminho, condição ou bloqueio. Após correção autorizada, uma gravação descartável funciona em **All** ou na árvore restrita e aparece na página de arquivos do dosya. Caso contrário, a montagem permanece só de leitura de propósito.

## Guias relacionados

- [Conecte-se por WebDAV](/integrations/webdav)
- [Resolva erros de bloqueio e permissão do WebDAV](/integrations/webdav-lock-permission-errors)
