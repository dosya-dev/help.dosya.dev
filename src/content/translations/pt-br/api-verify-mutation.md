---
{
  "articleId": "hc-api-verify-mutation",
  "locale": "pt-br",
  "revision": 1,
  "title": "Verifique uma alteração da API antes da próxima etapa",
  "summary": "Verifique cada gravação da API pelo comprovante da rota e leitura da pós-condição. Use marcadores de sessão D1 só para ordenar as partes da requisição que usam D1.",
  "category": "developers",
  "articleSlug": "api-verify-mutation",
  "status": "published",
  "lastReviewed": "2026-11-01",
  "verification": "Revisado localmente em 2026-10-15 com base em apps/api/src/lib/db.ts, apps/api/src/middleware.ts, apps/api/src/pages/api/files/[id]/move.ts, apps/api/src/pages/api/files/[id]/rename.ts, apps/api/src/pages/api/files/[id]/index.ts, apps/api/src/pages/api/files/index.ts, apps/api/src/pages/api/upload/file.ts e apps/cli/src/client.ts. Nenhuma alteração foi executada em produção.",
  "related": [
    "hc-api-folder-operations",
    "hc-rest-api-connect"
  ],
  "keywords": [
    "verificar alteração da API",
    "proteções de alterações da API REST",
    "ajuda do dosya",
    "API de armazenamento na nuvem"
  ],
  "sourceRevision": 5,
  "sourceHash": "25e730b0585cbfaec42f9625f1750a922a6812103ad09b22ffc364c7ec7dbaf3"
}
---
Uma resposta 2xx comprova que a rota cumpriu seu próprio contrato. Uma leitura específica da rota comprova que a próxima etapa pode observar o estado desejado. O `X-D1-Bookmark` do dosya ordena leituras da sessão D1, mas o conteúdo de arquivos pode estar em um objeto do espaço de trabalho fora dessa ordenação.

<figure class="help-screenshot"><a class="workflow-map-link" href="/screenshots/api-verify-mutation-help-workflow-2026-10-14.webp" data-light-href="/screenshots/api-verify-mutation-help-workflow-2026-10-14.webp" data-dark-href="/screenshots/api-verify-mutation-help-workflow-2026-10-14-dark.webp"><picture class="workflow-map"><source data-theme-source="dark" media="not all" srcset="/screenshots/api-verify-mutation-help-workflow-2026-10-14-dark.webp" type="image/webp" /><img src="/screenshots/api-verify-mutation-help-workflow-2026-10-14.webp" alt="Quatro painéis do fluxo de trabalho: definir pós-condição, guardar comprovante da rota, limitar marcadores à ordenação no D1 e comparar a leitura de verificação específica da rota." width="1200" height="675" loading="lazy" decoding="async" /></picture></a><figcaption>O diagrama mostra definir uma pós-condição, guardar o comprovante da rota, limitar `X-D1-Bookmark` à ordenação de dados no D1 e comparar a leitura de verificação específica da rota. <a class="workflow-map-full" href="/screenshots/api-verify-mutation-help-workflow-2026-10-14.webp" data-light-href="/screenshots/api-verify-mutation-help-workflow-2026-10-14.webp" data-dark-href="/screenshots/api-verify-mutation-help-workflow-2026-10-14-dark.webp">Abrir captura de tela em tamanho original</a>.</figcaption></figure>

## Antes de começar

- Defina a pós-condição antes de enviar a alteração: ID, pasta pai, nome, estado de exclusão, versão ou tamanho em bytes exatos.
- Saiba como a rota se comporta ao repetir. O envio em uma só requisição tem chave de idempotência. Um DELETE simples de arquivo pode excluí-lo permanentemente na segunda chamada.
- Guarde o status e o corpo da resposta como comprovante. Se houver `X-D1-Bookmark`, salve-o para leituras posteriores que usam D1.

## Etapas

1. Leia o recurso e registre o ID e o estado atuais. Rejeite uma suposição local desatualizada antes que vire uma requisição de gravação.
2. Envie uma alteração de alcance restrito. Confirme o status e os campos documentados, como `{ "ok": true, "name": "…" }` ao mover ou renomear, ou o comprovante do arquivo enviado.
3. Capture `X-D1-Bookmark` se a resposta o fornecer. Envie-o na próxima requisição para ordenar sua sessão D1. Isso não cria ordenação entre armazenamentos para um objeto do espaço de trabalho.
4. Faça a leitura de verificação própria da alteração: busque o mesmo ID após mover ou renomear, consulte a listagem de excluídos após mover à lixeira ou busque o ID retornado pelo envio.
5. Compare a leitura com a pós-condição definida antes. Uma listagem antiga vazia não comprova que o item existe no novo estado desejado.
6. Salve o comprovante da alteração e o estado verificado antes da próxima ação dependente. Se a verificação for inconclusiva, pare e inspecione em vez de repetir uma gravação insegura.

<figure class="help-screenshot"><a href="/screenshots/developer-api-overview-2026-10-13.webp"><img src="/screenshots/developer-api-overview-2026-10-13.webp" alt="Visão geral para desenvolvedores do dosya com acessos à API e aos SDKs para verificar alterações antes da próxima etapa." width="1200" height="630" loading="lazy" decoding="async" /></a><figcaption>A visão geral para desenvolvedores fornece os acessos à API e aos SDKs citados em “Verifique uma alteração da API antes da próxima etapa”. <a href="/screenshots/developer-api-overview-2026-10-13.webp">Abrir captura de tela em tamanho original</a>.</figcaption></figure>

## Resultado esperado

O comprovante e a leitura específica da rota indicam o mesmo recurso e o mesmo estado efetivado. A automação seguinte só começa após a pós-condição da operação ficar visível. Um marcador de sessão D1 só ajuda onde a leitura usa D1.

## Solução de problemas

**A alteração funcionou, mas a leitura parece desatualizada.** Confirme que a próxima leitura usa o mesmo ID e espaço de trabalho. Use o marcador de sessão D1 da resposta para o estado no D1, mas avalie o conteúdo do objeto do espaço de trabalho pela própria resposta da rota.

**A resposta se perdeu.** Leia primeiro. Só repita se a rota tiver idempotência documentada ou se a pré-condição observada comprovar que a requisição original não foi efetivada.

**O local antigo está vazio.** Confira o destino ou a listagem de excluídos pelo ID. Ausência não é uma pós-condição completa.

## Guias relacionados

- [Use operações de pastas](/developers/api-folder-operations)
- [Início rápido da API REST](/developers/rest-api-quickstart)
