---
{
  "articleId": "hc-api-trash-file",
  "locale": "pt-br",
  "revision": 1,
  "title": "Mova um arquivo para os itens excluídos pela API",
  "summary": "Envie um arquivo à lixeira de forma idempotente com trash_only, confira a listagem de excluídos e evite outro DELETE simples, que apaga permanentemente todas as versões.",
  "category": "developers",
  "articleSlug": "api-trash-file",
  "status": "published",
  "lastReviewed": "2026-11-01",
  "verification": "Revisado localmente em 2026-10-15 com base em apps/api/src/pages/api/files/[id]/index.ts, apps/api/src/lib/files/delete-mode.ts, apps/api/src/pages/api/files/index.ts e apps/api/src/lib/access/rest-scope.ts. Nenhum dado de produção foi excluído.",
  "related": [
    "hc-api-folder-operations",
    "hc-rest-api-connect"
  ],
  "keywords": [
    "enviar arquivo à lixeira pela API",
    "proteções para alterações pela API REST",
    "ajuda do dosya",
    "API de armazenamento na nuvem"
  ],
  "sourceRevision": 5,
  "sourceHash": "1ba14ae01cd0765e32799d982d1bdb1708684da9ba013e1bed867c77eafb6ecb"
}
---
Use `DELETE /api/files/:id?trash_only=1` quando a automação quiser uma exclusão recuperável. Essa proteção evita que repetições apaguem o arquivo permanentemente. Um DELETE simples depende do estado: envia um arquivo ativo à lixeira, mas apaga permanentemente um arquivo já excluído.

<figure class="help-screenshot"><a class="workflow-map-link" href="/screenshots/api-trash-file-help-workflow-2026-10-14.webp" data-light-href="/screenshots/api-trash-file-help-workflow-2026-10-14.webp" data-dark-href="/screenshots/api-trash-file-help-workflow-2026-10-14-dark.webp"><picture class="workflow-map"><source data-theme-source="dark" media="not all" srcset="/screenshots/api-trash-file-help-workflow-2026-10-14-dark.webp" type="image/webp" /><img src="/screenshots/api-trash-file-help-workflow-2026-10-14.webp" alt="Quatro painéis: ler o alvo ativo, enviar exclusão recuperável, aceitar a confirmação segura e achar o mesmo ID em Deleted items." width="1200" height="675" loading="lazy" decoding="async" /></picture></a><figcaption>O diagrama mostra como ler o alvo ativo, enviar uma exclusão recuperável, aceitar a confirmação segura e achar o mesmo ID em Deleted items. <a class="workflow-map-full" href="/screenshots/api-trash-file-help-workflow-2026-10-14.webp" data-light-href="/screenshots/api-trash-file-help-workflow-2026-10-14.webp" data-dark-href="/screenshots/api-trash-file-help-workflow-2026-10-14-dark.webp">Abrir captura de tela em tamanho original</a>.</figcaption></figure>

## Antes de começar

- Use uma chave de API com acesso total. A função no espaço de trabalho precisa de `delete_own_files` para arquivos de quem faz a chamada ou `delete_any_file` para arquivos de outros proprietários.
- Registre o ID, o nome, a quantidade de versões e a pasta pai atual antes de excluir.
- Itens excluídos continuam ocupando armazenamento até a exclusão permanente, que é irreversível.

## Etapas

1. Leia os metadados do alvo e confirme que o ID é do espaço de trabalho pretendido. Pare se já estiver excluído, a menos que a tarefa trate esse estado explicitamente.
2. Envie `DELETE /api/files/file_id?trash_only=1` com a chave Bearer. Não inclua `permanent=1`. As duas opções não podem ser combinadas.
3. Aceite `{ "ok": true, "permanent": false }` na primeira ação de envio à lixeira. Repetir a requisição segura pode retornar `{ "ok": true, "already_trashed": true }`.
4. Consulte `GET /api/files?deleted=1` e encontre o mesmo ID. Só a ausência na listagem normal não comprova o resultado, pois filtros e paginação também podem ocultar um item.
5. Guarde a confirmação de envio à lixeira no registro da tarefa. Não use outro DELETE sem opções como repetição genérica, pois o servidor interpretaria o estado excluído como permissão para apagar permanentemente.
6. Se houver aprovação explícita para remover permanentemente, envie `DELETE /api/files/file_id?permanent=1` e verifique a ausência na listagem de excluídos. Trate a ação como irreversível e todas as versões como irrecuperáveis.

<figure class="help-screenshot"><a href="/screenshots/developer-api-overview-2026-10-13.webp"><img src="/screenshots/developer-api-overview-2026-10-13.webp" alt="Visão geral para desenvolvedores do dosya com acessos à API e aos SDKs para enviar um arquivo aos itens excluídos pela API." width="1200" height="630" loading="lazy" decoding="async" /></a><figcaption>A visão geral para desenvolvedores fornece os acessos à API e aos SDKs citados em “Mova um arquivo para os itens excluídos pela API”. <a href="/screenshots/developer-api-overview-2026-10-13.webp">Abrir captura de tela em tamanho original</a>.</figcaption></figure>

## Resultado esperado

A requisição segura envia um arquivo ativo aos itens excluídos. Repeti-la informa `already_trashed`, sem apagá-lo permanentemente. O uso de armazenamento só diminui após uma exclusão permanente solicitada separadamente.

## Solução de problemas

**O arquivo não aparece na listagem de excluídos.** Confira a paginação, o espaço de trabalho e o status da resposta antes de repetir.

**A requisição retorna 403.** Confirme o escopo total da chave, a permissão por propriedade e as regras de bloqueio.

**A resposta de um DELETE simples se perdeu.** Confira as listagens normal e de excluídos antes de chamar de novo. Nunca repita sem opções para um item que talvez já esteja na lixeira.

## Guias relacionados

- [Use operações de pastas](/developers/api-folder-operations)
- [Início rápido da API REST](/developers/rest-api-quickstart)
