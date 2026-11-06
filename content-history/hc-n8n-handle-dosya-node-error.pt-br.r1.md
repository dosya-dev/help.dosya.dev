---
{
  "articleId": "hc-n8n-handle-dosya-node-error",
  "locale": "pt-br",
  "revision": 1,
  "title": "Resolva falhas de um nó do dosya no n8n",
  "summary": "Entenda mensagens de status do nó do dosya, tentativas limitadas, saída Continue On Fail e recusas por plano ou permissão antes de executar um item do fluxo de novo.",
  "category": "integrations",
  "articleSlug": "n8n-handle-dosya-node-error",
  "status": "published",
  "lastReviewed": "2026-11-01",
  "verification": "Código-fonte revisado localmente em 2026-10-14: apps/n8n/nodes/Dosya/Dosya.node.ts, apps/n8n/nodes/Dosya/transport.ts, apps/n8n/test/transport.test.mts e apps/n8n/test/actions.test.mts. O comportamento de “Resolva falhas de um nó do dosya no n8n” não foi exercitado em produção. Esta revisão aguarda publicação.",
  "related": [
    "hc-n8n-connect",
    "hc-n8n-workflow"
  ],
  "keywords": [
    "resolver erro do nó do dosya no n8n",
    "detalhes de operações do fluxo n8n",
    "ajuda do dosya",
    "integração com armazenamento na nuvem"
  ],
  "sourceRevision": 5,
  "sourceHash": "c0139bd98e7b3981c7480891bd78f91304a97d46b1d63c20519460333e78abd8"
}
---
Leia a mensagem de erro e a descrição do nó antes de executar um item de novo. O transporte mantém, quando possível, a recusa legível do dosya, acrescenta orientação de recuperação e limita novas tentativas automáticas a requisições seguras de repetir.


<figure class="help-screenshot"><a class="workflow-map-link" href="/screenshots/n8n-handle-dosya-node-error-help-workflow-2026-10-14.webp" data-light-href="/screenshots/n8n-handle-dosya-node-error-help-workflow-2026-10-14.webp" data-dark-href="/screenshots/n8n-handle-dosya-node-error-help-workflow-2026-10-14-dark.webp"><picture class="workflow-map"><source data-theme-source="dark" media="not all" srcset="/screenshots/n8n-handle-dosya-node-error-help-workflow-2026-10-14-dark.webp" type="image/webp" /><img src="/screenshots/n8n-handle-dosya-node-error-help-workflow-2026-10-14.webp" alt="Fluxo de quatro etapas: registrar erro do nó, resolver recusa 403, seguir Retry-After e decidir se é seguro repetir." width="1200" height="675" loading="lazy" decoding="async" /></picture></a><figcaption>Fluxo de quatro etapas: registrar erro do nó, resolver recusa 403, seguir Retry-After e decidir se é seguro repetir. <a class="workflow-map-full" href="/screenshots/n8n-handle-dosya-node-error-help-workflow-2026-10-14.webp" data-light-href="/screenshots/n8n-handle-dosya-node-error-help-workflow-2026-10-14.webp" data-dark-href="/screenshots/n8n-handle-dosya-node-error-help-workflow-2026-10-14-dark.webp">Abrir captura de tela em tamanho original</a>.</figcaption></figure>

## Etapas

1. Abra a execução com falha e anote o nome do nó, índice do item, código HTTP, mensagem, descrição e horário da execução. Oculte a chave de API e URLs públicas antes de compartilhar o diagnóstico.
2. Em **dosya.dev did not accept the API key** (`401`), substitua a chave digitada errado, vencida ou revogada. Executar de novo com a mesma credencial não a restaura.
3. Em `403`, siga a recusa exata: gravar exige acesso total. Uma chave restrita a uma pasta não usa REST. Permissões de membro e restrição a um espaço de trabalho continuam valendo.
4. Em `404`, confira o ID mapeado e se o alvo foi à lixeira ou ficou oculto para a chave. Em `413`, compare o arquivo com os limites por arquivo do plano, espaço de trabalho e chave.
5. Em `429`, siga o Retry-After exibido. O nó faz no máximo três tentativas e só aguarda se a espera for de 30 segundos ou menos. Esperas maiores são informadas para um nó Wait ou execução posterior.
6. Decida se deve repetir. Leituras, operações idempotentes de criação de pastas e envios com chave de idempotência podem ser repetidos após erros transitórios de transporte e 502/503/504. A criação de compartilhamentos não pode ser repetida nesses casos.

Com **Continue On Fail**, cada entrada com falha vira item no formato `{ "error": "…" }`, associado ao índice da entrada, e as seguintes continuam. Sem isso, o nó lança o erro e para. Um item anterior bem-sucedido não é desfeito se outro falhar depois.


<figure class="help-screenshot"><a href="/screenshots/n8n-integration-overview-2026-10-13.webp"><img src="/screenshots/n8n-integration-overview-2026-10-13.webp" alt="Referência de “Resolva falhas de um nó do dosya no n8n”: visão geral da integração n8n do dosya." width="1200" height="630" loading="lazy" decoding="async" /></a><figcaption>Referência de “Resolva falhas de um nó do dosya no n8n”: visão geral da integração n8n do dosya. <a href="/screenshots/n8n-integration-overview-2026-10-13.webp">Abrir captura de tela em tamanho original</a>.</figcaption></figure>

## Resultado esperado

A execução corrigida é concluída ou emite intencionalmente um item de erro para cada entrada com falha. As tentativas continuam limitadas, esperas longas do servidor são respeitadas e ações não idempotentes que podem ter sido concluídas são conferidas antes de outra requisição.

**Could not reach dosya.dev** em uma etapa não idempotente avisa que o trabalho talvez já exista. Mensagens de armazenamento iniciadas por **You’ve used …** exigem liberar espaço do plano ou ampliar o armazenamento. Uma mensagem de limite do espaço de trabalho exige que seu administrador aumente esse limite separado.

## Guias relacionados

- [Conecte o dosya ao n8n](/integrations/n8n-connect)
- [Monte um fluxo de trabalho no n8n](/integrations/n8n-workflow)
