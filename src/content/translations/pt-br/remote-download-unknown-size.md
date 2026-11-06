---
{
  "articleId": "hc-remote-download-unknown-size",
  "locale": "pt-br",
  "revision": 1,
  "title": "Resolver tamanho desconhecido no download por URL",
  "summary": "Escolha uma origem com Content-Length positivo ou total em Content-Range, ou baixe no dispositivo se o dosya não puder reservar uma quantidade desconhecida de bytes.",
  "category": "integrations",
  "articleSlug": "remote-download-unknown-size",
  "status": "published",
  "lastReviewed": "2026-11-01",
  "verification": "Revisão local de “Resolver tamanho desconhecido no download por URL” conforme a implementação lançada em 2026-10-14: `apps/web/src/pages/integrations/remote-download.tsx`, `apps/api/src/lib/remote-download/probe.ts`, `apps/api/src/lib/remote-download/chunks.ts`, `apps/api/src/lib/remote-download/types.ts`. A interface de produção continua nas rotas de `apps/web/src/router.tsx` e nos respectivos controladores da API. Nenhum comportamento ainda não lançado é descrito.",
  "related": [
    "hc-remote-download-errors",
    "hc-remote-download-start"
  ],
  "keywords": [
    "download por URL tamanho desconhecido",
    "detalhes de falha no download por URL",
    "ajuda dosya",
    "integração com armazenamento na nuvem"
  ],
  "sourceRevision": 5,
  "sourceHash": "20a21c43d191fdb75d3431cf213eb070d545124c0008f7991d469fbceb987628"
}
---
O dosya precisa saber o total de bytes antes de escolher uma estratégia de transferência e conferir a cota. A verificação inicial pede `bytes=0-0`. Uma resposta `206` deve ter um total numérico em `Content-Range`. Sem intervalos, a resposta precisa de um valor numérico em `Content-Length`.

<figure class="help-screenshot"><a class="workflow-map-link" href="/screenshots/remote-download-unknown-size-help-workflow-2026-10-14.webp" data-light-href="/screenshots/remote-download-unknown-size-help-workflow-2026-10-14.webp" data-dark-href="/screenshots/remote-download-unknown-size-help-workflow-2026-10-14-dark.webp"><picture class="workflow-map"><source data-theme-source="dark" media="not all" srcset="/screenshots/remote-download-unknown-size-help-workflow-2026-10-14-dark.webp" type="image/webp" /><img src="/screenshots/remote-download-unknown-size-help-workflow-2026-10-14.webp" alt="Mapa de quatro etapas para resolver tamanho desconhecido no download por URL: confira a resposta final após redirecionamentos, anote status e cabeçalhos de tamanho. Para 206, exija total positivo em Content-Range, asterisco indica total desconhecido. Para 200, exija Content-Length positivo, tamanho zero ou ausente é recusado. Envie uma vez e confira a linha Queued, exija um total real de bytes." width="1200" height="675" loading="lazy" decoding="async" /></picture></a><figcaption>Este mapa mostra como resolver tamanho desconhecido no download por URL: de “Confira a resposta final após redirecionamentos, anote status e cabeçalhos de tamanho.”, passa por “Para 206, exija total positivo em Content-Range, asterisco indica total desconhecido.” e “Para 200, exija Content-Length positivo, tamanho zero ou ausente é recusado.” e termina em “Envie uma vez e confira a linha Queued, exija um total real de bytes.”. <a class="workflow-map-full" href="/screenshots/remote-download-unknown-size-help-workflow-2026-10-14.webp" data-light-href="/screenshots/remote-download-unknown-size-help-workflow-2026-10-14.webp" data-dark-href="/screenshots/remote-download-unknown-size-help-workflow-2026-10-14-dark.webp">Abrir captura de tela em tamanho original</a>.</figcaption></figure>

## Antes de começar

O aviso temporário inicial diz **The server didn’t report a file size, so this link can’t be fetched**. A verificação inicial falha antes da inserção. Assim, não há linha de tarefa com falha, e a tentativa não consome uma vaga diária de tarefas.

Totais zero, negativos, ausentes, malformados ou fora da faixa segura do JavaScript são recusados. `Transfer-Encoding: chunked`, por si só, não informa a quantidade de bytes que o dosya precisa reservar.

## Etapas

1. Teste o link HTTPS direto fora da sessão autenticada do navegador e identifique a resposta final após os redirecionamentos.
2. Confira a resposta à verificação inicial por intervalo. Aceite `206` só se `Content-Range` terminar com um total positivo, como `/1048576`.
3. Se o servidor responder `200`, exija um valor decimal positivo em `Content-Length`. Uma estimativa no texto da página não conta.
4. Gere outra exportação do provedor ou outro endpoint de download que informe um desses cabeçalhos exatos e ainda retorne bytes de arquivo, não HTML.
5. Cole a nova URL em **Download remoto**, selecione a pasta de destino e escolha **Baixar arquivo** uma vez.
6. Confirme **Download iniciado** e verifique se a linha na fila mostra um total real em vez de `-` antes de confiar na transferência.

<figure class="help-screenshot"><a href="/screenshots/remote-downloads-overview-2026-10-13.webp"><img src="/screenshots/remote-downloads-overview-2026-10-13.webp" alt="Referência para resolver tamanho desconhecido no download por URL: visão geral de Remote Downloads do dosya." width="1200" height="630" loading="lazy" decoding="async" /></a><figcaption>Referência para resolver tamanho desconhecido no download por URL: visão geral de Remote Downloads do dosya. <a href="/screenshots/remote-downloads-overview-2026-10-13.webp">Abrir captura de tela em tamanho original</a>.</figcaption></figure>

## Resultado esperado

A verificação inicial retorna um tamanho conhecido e positivo. O dosya confere a política e a cota e cria uma tarefa na fila. O modo por intervalos aceita até 1 TB se também houver ETag forte. O fluxo alternativo tem limite de 10 GiB.

Se a origem não puder informar um tamanho estável, baixe o arquivo no dispositivo e faça um envio normal pelo dosya. A API lançada de download por URL não tem modo de fluxo com tamanho desconhecido.

## Guias relacionados

- [Resolver problemas de download por URL](/integrations/remote-download-errors)
- [Iniciar um download por URL](/integrations/remote-download-start)
