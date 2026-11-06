---
{
  "articleId": "hc-api-key-expiry-rotation",
  "locale": "pt-br",
  "revision": 1,
  "title": "Substitua uma chave de API perto de vencer",
  "summary": "Duplique as configurações disponíveis de uma chave perto de vencer, reponha limites e validade omitidos, valide a substituta e revogue o segredo antigo sem interrupção.",
  "category": "developers",
  "articleSlug": "api-key-expiry-rotation",
  "status": "published",
  "lastReviewed": "2026-11-01",
  "verification": "Revisado localmente em 2026-10-15 com base em apps/web/src/components/api-keys/api-keys-section.tsx, apps/web/src/lib/api-keys.ts, apps/api/src/pages/api/me/api-keys/[id].ts, apps/api/src/lib/api-key-auth.ts, apps/api/src/lib/kv-cache.ts, apps/api/src/lib/kv-defer.ts, apps/api/src/lib/api-key-limits.ts e apps/api/src/lib/api-key-limits.unit.test.ts. Status em produção: essa sequência de substituição e revogação ainda não foi repetida ao vivo.",
  "related": [
    "hc-rest-api-connect",
    "hc-webhook-deliveries"
  ],
  "keywords": [
    "validade e substituição de chave de API",
    "operações para desenvolvedores",
    "ajuda do dosya",
    "API de armazenamento na nuvem"
  ],
  "sourceRevision": 5,
  "sourceHash": "80059b088ef1cd2eb98391e645608c5b0d9887e9cf244a4b9cb94dd942a41135"
}
---
A substituição exige sobreposição: crie e valide a nova chave enquanto a atual ainda funciona. Revogue a credencial antiga depois de migrar todos os clientes.

<figure class="help-screenshot"><a class="workflow-map-link" href="/screenshots/api-key-expiry-rotation-help-workflow-2026-10-14.webp" data-light-href="/screenshots/api-key-expiry-rotation-help-workflow-2026-10-14.webp" data-dark-href="/screenshots/api-key-expiry-rotation-help-workflow-2026-10-14-dark.webp"><picture class="workflow-map"><source data-theme-source="dark" media="not all" srcset="/screenshots/api-key-expiry-rotation-help-workflow-2026-10-14-dark.webp" type="image/webp" /><img src="/screenshots/api-key-expiry-rotation-help-workflow-2026-10-14.webp" alt="Quatro painéis: duplicar configurações, repor limites e validade, colocar o segredo substituto em uso e esperar cinco minutos antes de conferir a falha da chave revogada." width="1200" height="675" loading="lazy" decoding="async" /></picture></a><figcaption>Quatro painéis: duplicar configurações, repor limites e validade, colocar o segredo substituto em uso e esperar cinco minutos antes de conferir a falha da chave revogada. <a class="workflow-map-full" href="/screenshots/api-key-expiry-rotation-help-workflow-2026-10-14.webp" data-light-href="/screenshots/api-key-expiry-rotation-help-workflow-2026-10-14.webp" data-dark-href="/screenshots/api-key-expiry-rotation-help-workflow-2026-10-14-dark.webp">Abrir captura de tela em tamanho original</a>.</figcaption></figure>

## Antes de substituir

Abra **Perfil → Chaves de API** em `/profile/api` e expanda a chave perto de vencer. A interface mostra datas futuras como **Expires _date_** e destaca chaves que vencem em até 30 dias. Chaves vencidas ainda contam para o limite de 3 do plano gratuito e para o limite absoluto de 20.

Não é possível editar chaves. **Duplicar configurações** abre um rascunho de substituição, mas a validade vem definida como **Nunca expira** e os limites de uso salvos ficam em branco, pois o endpoint de listagem não os retorna. O segredo S3 não é copiado.

## Etapas

1. Liste todos os clientes que usam a chave antiga, incluindo protocolo, espaço de trabalho, alcance em pastas, controles de IP ou horário e limites de uso registrados fora do dosya.
2. Selecione **Duplicar configurações**, mude o nome para identificar a substituição e confira **Restrições e validade**. Não presuma que todos os campos foram copiados.
3. Reponha os limites de requisições por minuto, download por dia, tamanho máximo de arquivo e transferências simultâneas. Escolha explicitamente **Expira em 30 dias**, **Expira em 90 dias** ou **Nunca expira**.
4. Pressione **Gerar chave**, copie o segredo `dos_…` do diálogo **is ready**, exibido uma só vez, e crie novas credenciais S3 separadas se o cliente usar esse gateway.
5. Coloque a substituta em uso em um cliente por vez. Confirme o sucesso de uma requisição real permitida e o alcance esperado antes de remover o segredo anterior.
6. Expanda a linha antiga, escolha **Revogar**, leia o aviso de irreversibilidade e confirme. Verifique se a credencial retirada de uso é recusada enquanto a substituta continua funcionando.

## Prazos e recuperação

A autenticação verifica a validade ao carregar a chave, e seu cache dura 300 segundos. Trate o prazo exibido como o fim do acesso e substitua com antecedência. Não dependa de um cache ativo para prolongar o acesso. Revogar exclui a linha de forma irreversível e agenda a exclusão dos caches REST e S3. Pare o cliente antigo, aguarde até cinco minutos para a autenticação em cache expirar e confira a recusa antes de considerar o segredo antigo inutilizável em todos os lugares.

Se uma conta gratuita tiver 3 chaves, excluir uma sem uso ou mudar para um plano superior pode abrir espaço. O limite absoluto é de 20 chaves em qualquer plano. Ao chegar a 20, é preciso excluir uma credencial confirmada como sem uso. Um plano superior não aumenta esse limite. Não revogue a chave ativa só para abrir espaço antes de haver um caminho seguro de substituição.

## Resultado esperado

A integração funciona com o segredo recém-gerado e as restrições repostas. A chave antiga não está mais em uso ativo e retorna falha de autenticação após a revogação irreversível.

<figure class="help-screenshot"><a href="/screenshots/developer-api-overview-2026-10-13.webp"><img src="/screenshots/developer-api-overview-2026-10-13.webp" alt="Referência para substituir chave de API perto de vencer: visão geral da API REST do dosya com links Get API Key e View SDKs." width="1200" height="630" loading="lazy" decoding="async" /></a><figcaption>Referência para substituir chave de API perto de vencer: visão geral da API REST do dosya com links Get API Key e View SDKs. <a href="/screenshots/developer-api-overview-2026-10-13.webp">Abrir captura de tela em tamanho original</a>.</figcaption></figure>

## Guias relacionados

- [Início rápido da API REST](/developers/rest-api-quickstart)
- [Confira as entregas de webhook](/developers/webhook-deliveries)
