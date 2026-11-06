---
{
  "articleId": "hc-api-move-file",
  "locale": "pt-br",
  "revision": 1,
  "title": "Mova um arquivo pela API REST com segurança",
  "summary": "Mova um arquivo atomicamente pela API REST, trate conflitos de escopo, bloqueio e nome e verifique o ID estável e a pasta pai com leituras das rotas correspondentes.",
  "category": "developers",
  "articleSlug": "api-move-file",
  "status": "published",
  "lastReviewed": "2026-11-01",
  "verification": "Revisado localmente em 2026-10-15 com base em apps/api/src/pages/api/files/[id]/move.ts, apps/api/src/pages/api/files/[id]/index.ts, apps/api/src/pages/api/files/index.ts, apps/api/src/lib/repo/resolve.ts, apps/api/src/lib/db.ts e apps/api/src/middleware.ts. A produção não foi alterada nem exercitada.",
  "related": [
    "hc-api-folder-operations",
    "hc-rest-api-connect"
  ],
  "keywords": [
    "mover arquivo pela API",
    "proteções para alterações pela API REST",
    "ajuda do dosya",
    "API de armazenamento na nuvem"
  ],
  "sourceRevision": 5,
  "sourceHash": "1d8ce1789748e20f356d4711bd1da0c897ba89f2bf61225ae28b8aabdc882882"
}
---
`PUT /api/files/:id/move` muda a pasta pai do arquivo sem alterar o ID nem as versões. Envie `folder_id` com o ID de destino ou `null` para a raiz do espaço de trabalho. Inclua `name` só se a mesma requisição atômica também for renomear o arquivo.

<figure class="help-screenshot"><a class="workflow-map-link" href="/screenshots/api-move-file-help-workflow-2026-10-14.webp" data-light-href="/screenshots/api-move-file-help-workflow-2026-10-14.webp" data-dark-href="/screenshots/api-move-file-help-workflow-2026-10-14-dark.webp"><picture class="workflow-map"><source data-theme-source="dark" media="not all" srcset="/screenshots/api-move-file-help-workflow-2026-10-14-dark.webp" type="image/webp" /><img src="/screenshots/api-move-file-help-workflow-2026-10-14.webp" alt="Quatro painéis: registrar IDs do arquivo e destino, montar o corpo da movimentação, interpretar o 200 ou a recusa e verificar a pasta pai retornada." width="1200" height="675" loading="lazy" decoding="async" /></picture></a><figcaption>O diagrama mostra como registrar IDs do arquivo e destino, montar o corpo da movimentação, interpretar o 200 ou a recusa e verificar o mesmo ID sob a pasta pai retornada. <a class="workflow-map-full" href="/screenshots/api-move-file-help-workflow-2026-10-14.webp" data-light-href="/screenshots/api-move-file-help-workflow-2026-10-14.webp" data-dark-href="/screenshots/api-move-file-help-workflow-2026-10-14-dark.webp">Abrir captura de tela em tamanho original</a>.</figcaption></figure>

## Antes de começar

- Use uma chave da API REST com acesso total. Chaves só de leitura ou só de envio não movem arquivos.
- Sua função no espaço de trabalho deve incluir `upload_files`. Requisições que também fornecem `name` exigem `rename_files`.
- Registre o ID do arquivo, a pasta atual e a pasta de destino. Use um arquivo descartável ao testar a automação.
- O destino deve ser do mesmo espaço de trabalho e visível para quem faz a chamada.

## Etapas

1. Leia antes os dados do arquivo e do destino. Registre o ID do arquivo, a pasta pai atual e o ID exato de destino antes de enviar a alteração.
2. Prepare o JSON com o destino: `{"folder_id":"folder_destination"}`. Use `{"folder_id":null}` para a raiz ou inclua `"name":"renamed.pdf"` para mover e renomear na mesma operação.
3. Envie `PUT /api/files/file_id/move` com `Authorization: Bearer $DOSYA_API_KEY` e `Content-Type: application/json`. Não repita às cegas se a resposta se perder.
4. Exija HTTP 200 e leia `{ "ok": true, "name": "…" }`. Um 400 pode indicar que o arquivo já está na pasta. O 403 cobre recusas de permissão ou bloqueio, 404 oculta recurso indisponível e 409 indica conflito de nome na mesma pasta.
5. Envie `GET /api/files/file_id` e confirme que o mesmo ID informa `folder_id` pretendido e o novo nome opcional. Reutilize `X-D1-Bookmark` se retornado pela alteração, mas só como ordenação para leituras via D1. Os metadados do conteúdo podem vir do repositório do espaço de trabalho.
6. Liste as pastas pai antiga e de destino se as próximas operações dependerem desse vínculo. Continue só quando o ID não constar na antiga e estiver no destino.

<figure class="help-screenshot"><a href="/screenshots/developer-api-overview-2026-10-13.webp"><img src="/screenshots/developer-api-overview-2026-10-13.webp" alt="Visão geral para desenvolvedores do dosya com acessos à API e aos SDKs para mover arquivos pela API REST com segurança." width="1200" height="630" loading="lazy" decoding="async" /></a><figcaption>A visão geral para desenvolvedores fornece os acessos à API e aos SDKs citados em “Mova um arquivo pela API REST com segurança”. <a href="/screenshots/developer-api-overview-2026-10-13.webp">Abrir captura de tela em tamanho original</a>.</figcaption></figure>

## Resultado esperado

A API retorna 200 com `ok: true`. Uma leitura dos metadados pela rota correspondente mostra o ID original sob a pasta pai escolhida. Uma renomeação conjunta exibe o nome fornecido nesse resultado verificado.

## Solução de problemas

**A requisição retorna 409.** Escolha outro `name` ou resolva o conflito com o item existente no destino antes de tentar de novo.

**A requisição retorna 403.** Confira `upload_files`, inclua `rename_files` se também for renomear e confira o bloqueio. Mudar o escopo da chave de API não contorna as permissões das funções do espaço de trabalho nem bloqueios.

**A resposta se perdeu.** Leia o arquivo antes de enviar outra alteração. A rota de movimentação não tem chave de idempotência. O destino verificado indica que a primeira requisição já foi efetivada.

## Guias relacionados

- [Use operações de pastas](/developers/api-folder-operations)
- [Início rápido da API REST](/developers/rest-api-quickstart)
