---
{
  "articleId": "hc-api-rename-file",
  "locale": "pt-br",
  "revision": 1,
  "title": "Renomeie um arquivo pela API REST",
  "summary": "Renomeie um arquivo por ID com validação exata do nome, preserve a pasta pai e a identidade e resolva bloqueios, permissões ou conflitos na mesma pasta com segurança.",
  "category": "developers",
  "articleSlug": "api-rename-file",
  "status": "published",
  "lastReviewed": "2026-11-01",
  "verification": "Revisado localmente em 2026-10-15 com base em apps/api/src/pages/api/files/[id]/rename.ts, apps/api/src/pages/api/files/[id]/index.ts, apps/api/src/lib/repo/resolve.ts, apps/api/src/lib/db.ts, apps/api/src/middleware.ts e apps/api/src/lib/validation-policy.generated.ts. A produção não foi alterada.",
  "related": [
    "hc-api-folder-operations",
    "hc-rest-api-connect"
  ],
  "keywords": [
    "renomear arquivo pela API",
    "proteções para alterações pela API REST",
    "ajuda do dosya",
    "API de armazenamento na nuvem"
  ],
  "sourceRevision": 5,
  "sourceHash": "a609c8410611a80923f184e347d030da5f943f3887ebc056eb87b335639dc2da"
}
---
`PUT /api/files/:id/rename` altera o nome armazenado e mantém o ID, a pasta pai e o histórico de versões do arquivo. A extensão faz parte de `name`. Mudá-la pode alterar a classificação ou a prévia do arquivo nos clientes.

<figure class="help-screenshot"><a class="workflow-map-link" href="/screenshots/api-rename-file-help-workflow-2026-10-14.webp" data-light-href="/screenshots/api-rename-file-help-workflow-2026-10-14.webp" data-dark-href="/screenshots/api-rename-file-help-workflow-2026-10-14-dark.webp"><picture class="workflow-map"><source data-theme-source="dark" media="not all" srcset="/screenshots/api-rename-file-help-workflow-2026-10-14-dark.webp" type="image/webp" /><img src="/screenshots/api-rename-file-help-workflow-2026-10-14.webp" alt="Quatro painéis: ler o arquivo atual, montar o corpo com nome validado, interpretar a confirmação de renomeação e reler o mesmo ID e a pasta pai." width="1200" height="675" loading="lazy" decoding="async" /></picture></a><figcaption>O diagrama mostra como ler o arquivo atual, montar o corpo com nome validado, interpretar a confirmação de renomeação e reler o mesmo ID e a pasta pai. <a class="workflow-map-full" href="/screenshots/api-rename-file-help-workflow-2026-10-14.webp" data-light-href="/screenshots/api-rename-file-help-workflow-2026-10-14.webp" data-dark-href="/screenshots/api-rename-file-help-workflow-2026-10-14-dark.webp">Abrir captura de tela em tamanho original</a>.</figcaption></figure>

## Antes de começar

- Use uma chave de API com acesso total e uma função no espaço de trabalho com `rename_files`.
- Leia o arquivo atual para saber o ID, a pasta pai, o estado de bloqueio e o nome atual.
- Escolha um nome de 1–255 caracteres após remover espaços do início e do fim. Não pode conter `/`, `\`, caracteres de controle C0 nem ser só `.` ou `..`.

## Etapas

1. Consulte `GET /api/files/file_id` e guarde o ID da pasta pai. Se a extensão for relevante, inclua a extensão desejada no novo nome.
2. Monte o corpo JSON exato, como `{"name":"Q4 forecast.pdf"}`. Aspas e sinais de menor e maior são aceitos. Os clientes ainda precisam escapar o JSON corretamente.
3. Envie `PUT /api/files/file_id/rename` com autorização Bearer e `Content-Type: application/json`. Separe esta chamada de outras operações em lote.
4. Exija HTTP 200 e `{ "ok": true, "name": "Q4 forecast.pdf" }`. Trate 400 como entrada inválida, 403 como recusa de escopo, função ou bloqueio, 404 como indisponibilidade e 409 como colisão de nome na mesma pasta.
5. Leia o mesmo ID de arquivo e confirme que `name` mudou e o ID da pasta pai não. Reutilize `X-D1-Bookmark` retornado nas verificações via D1, sem tomá-lo como garantia de ordenação do conteúdo do objeto do espaço de trabalho.
6. Abra ou baixe o arquivo renomeado se a extensão mudou. Essa verificação detecta automações que mudaram o sufixo sem querer, mesmo com os bytes intactos.

<figure class="help-screenshot"><a href="/screenshots/developer-api-overview-2026-10-13.webp"><img src="/screenshots/developer-api-overview-2026-10-13.webp" alt="Visão geral para desenvolvedores do dosya com acessos à API e aos SDKs para renomear arquivos pela API REST." width="1200" height="630" loading="lazy" decoding="async" /></a><figcaption>A visão geral para desenvolvedores fornece os acessos à API e aos SDKs citados em “Renomeie um arquivo pela API REST”. <a href="/screenshots/developer-api-overview-2026-10-13.webp">Abrir captura de tela em tamanho original</a>.</figcaption></figure>

## Resultado esperado

A confirmação de sucesso repete o nome normalizado. Uma nova leitura dos metadados mostra o mesmo ID e a mesma pasta pai, com o novo nome. As versões continuam vinculadas a esse ID.

## Solução de problemas

**O servidor retorna 400.** Remova os espaços do início e do fim e confira tamanho, barras, barras invertidas, controles, `.` e `..`.

**O servidor retorna 409.** Outro arquivo na pasta já usa o nome solicitado. Escolha outro nome ou resolva o conflito com o arquivo existente antes de requisitar de novo.

**O servidor retorna 403.** Confirme o escopo total da chave, `rename_files` e verifique se o arquivo não está bloqueado para quem faz a chamada.

## Guias relacionados

- [Use operações de pastas](/developers/api-folder-operations)
- [Início rápido da API REST](/developers/rest-api-quickstart)
