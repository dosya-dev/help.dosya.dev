---
{
  "articleId": "hc-api-rate-limit-handling",
  "locale": "pt-br",
  "revision": 1,
  "title": "Trate limites de requisições da API do dosya",
  "summary": "Leia cabeçalhos de limite de requisições, respeite Retry-After, adicione variação aleatória limitada e repita com segurança, sem transformar um 429 temporário em tentativas contínuas.",
  "category": "developers",
  "articleSlug": "api-rate-limit-handling",
  "status": "published",
  "lastReviewed": "2026-11-01",
  "verification": "Revisado localmente em 2026-10-15 com base em apps/api/src/middleware.ts, apps/api/src/lib/rate-limit.ts, apps/api/src/lib/usage/enforce.ts e apps/cli/src/client.ts. Não houve teste de carga em produção.",
  "related": [
    "hc-rest-api-connect",
    "hc-webhook-deliveries"
  ],
  "keywords": [
    "tratar limite de requisições da API",
    "operações para desenvolvedores",
    "ajuda do dosya",
    "API de armazenamento na nuvem"
  ],
  "sourceRevision": 5,
  "sourceHash": "fe4cb1bca8462b684624914506b35e7d00ba6208b9437aff247f3da7f0daf2d3"
}
---
O dosya aplica mais de um limite. Tráfego autenticado geral e de envio tem limite de 300 requisições por minuto por usuário. Listagem tem 600 por minuto, e tráfego autenticado por IP tem 600 por minuto fora da exceção de sincronização do app para computador. Uma chave de API também pode ter sua própria cota por minuto.

<figure class="help-screenshot"><a class="workflow-map-link" href="/screenshots/api-rate-limit-handling-help-workflow-2026-10-14.webp" data-light-href="/screenshots/api-rate-limit-handling-help-workflow-2026-10-14.webp" data-dark-href="/screenshots/api-rate-limit-handling-help-workflow-2026-10-14-dark.webp"><picture class="workflow-map"><source data-theme-source="dark" media="not all" srcset="/screenshots/api-rate-limit-handling-help-workflow-2026-10-14-dark.webp" type="image/webp" /><img src="/screenshots/api-rate-limit-handling-help-workflow-2026-10-14.webp" alt="Quatro painéis do fluxo de trabalho mostram conferir cabeçalhos de limite de requisições, ler Retry-After, repetir só uma operação segura e limitar três esperas a 60 segundos." width="1200" height="675" loading="lazy" decoding="async" /></picture></a><figcaption>O diagrama mostra conferir cabeçalhos de limite de requisições, ler Retry-After, repetir só uma operação segura e limitar três esperas a 60 segundos. <a class="workflow-map-full" href="/screenshots/api-rate-limit-handling-help-workflow-2026-10-14.webp" data-light-href="/screenshots/api-rate-limit-handling-help-workflow-2026-10-14.webp" data-dark-href="/screenshots/api-rate-limit-handling-help-workflow-2026-10-14-dark.webp">Abrir captura de tela em tamanho original</a>.</figcaption></figure>

## Antes de começar

- Configure o cliente para preservar o status e os cabeçalhos. Analisar apenas o JSON faz você perder a indicação de nova tentativa.
- Decida se repetir a requisição é seguro. Leituras geralmente são seguras. Alterações precisam de um comprovante específico da rota ou de um contrato de idempotência.
- Mantenha a simultaneidade abaixo do limite documentado, em vez de depender de novas tentativas para controlar o fluxo.

## Etapas

1. Confira `X-RateLimit-Limit`, `X-RateLimit-Remaining` e `X-RateLimit-Reset` em toda resposta. O limitador geral também inclui esses cabeçalhos em requisições bem-sucedidas.
2. Se o status for 429, leia `Retry-After` antes de analisar o corpo. Uma recusa por chave pode dizer `This API key has exceeded its requests-per-minute limit`. Nessa resposta, só a inclusão de `Retry-After` é garantida.
3. Aguarde o prazo do servidor e acrescente uma pequena variação aleatória para os workers paralelos não retomarem juntos. Limite uma espera malformada ou excessiva conforme o prazo da tarefa.
4. Após esperar, repita uma leitura ou um envio idempotente. Para movimentação, renomeação, envio à lixeira ou outra alteração com resultado incerto, confira o estado remoto em vez de repetir automaticamente.
5. Limite o número de tentativas. A CLI do dosya faz no máximo três novas tentativas, usa esperas alternativas de 1, 3 e 8 segundos e limita um valor válido de `Retry-After` a 60 segundos.
6. Registre a rota, o status, o número da tentativa e a espera sem registrar credenciais. Reduza a simultaneidade se os 429 voltarem após um intervalo completo de reinício do limite.

<figure class="help-screenshot"><a href="/screenshots/developer-api-overview-2026-10-13.webp"><img src="/screenshots/developer-api-overview-2026-10-13.webp" alt="Visão geral para desenvolvedores do dosya com acessos à API e aos SDKs para tratar limites de requisições." width="1200" height="630" loading="lazy" decoding="async" /></a><figcaption>A visão geral para desenvolvedores fornece os acessos à API e aos SDKs citados em “Trate limites de requisições da API do dosya”. <a href="/screenshots/developer-api-overview-2026-10-13.webp">Abrir captura de tela em tamanho original</a>.</figcaption></figure>

## Resultado esperado

O cliente espera em vez de tentar continuamente, funciona quando a capacidade volta e para ao atingir seu limite de tentativas. A automação diferencia a cota por chave dos limites gerais por usuário ou IP, sem presumir cabeçalhos idênticos.

## Solução de problemas

**`Retry-After` ausente.** Use uma espera exponencial conservadora com variação aleatória. A alternativa da CLI é 1, 3 e depois 8 segundos.

**Uma alteração atingiu o tempo limite antes de receber o status.** Consulte o recurso ou o endpoint de comprovante. Só repita se a operação tiver idempotência documentada.

**O 429 continua após o reinício do limite.** Reduza a simultaneidade e confira a cota de requisições por minuto configurada na chave de API. Uma chave nova não remove proteções por usuário ou IP.

## Guias relacionados

- [Início rápido da API REST](/developers/rest-api-quickstart)
- [Confira as entregas de webhook](/developers/webhook-deliveries)
