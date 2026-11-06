---
{
  "articleId": "hc-api-usage-analytics",
  "locale": "pt-br",
  "revision": 1,
  "title": "Confira as estatísticas de uso da API do dosya",
  "summary": "Filtre estatísticas da API da conta por chave e período, confira totais de requisições e erros e percorra registros REST e S3 de 50 linhas por página.",
  "category": "developers",
  "articleSlug": "api-usage-analytics",
  "status": "published",
  "lastReviewed": "2026-11-01",
  "verification": "Revisado localmente em 2026-10-15 com base em apps/web/src/pages/api-analytics.tsx, apps/api/src/pages/api/me/api-analytics/series.ts, apps/api/src/pages/api/me/api-analytics/logs.ts e apps/api/src/lib/api-analytics.ts. As estatísticas de produção não foram abertas.",
  "related": [
    "hc-rest-api-connect",
    "hc-webhook-deliveries"
  ],
  "keywords": [
    "estatísticas de uso da API",
    "operações para desenvolvedores",
    "ajuda do dosya",
    "API de armazenamento na nuvem"
  ],
  "sourceRevision": 5,
  "sourceHash": "339b2dfc32758b730c5c8875a7410c25cfb5a295e33b5d8beeb4e2081eca1898"
}
---
As estatísticas da API abrangem a conta, não só o espaço de trabalho ativo. Selecione a ação **Estatísticas** no cartão de uma chave de API em **Perfil**. Escolha todas as chaves da conta ou uma delas.

<figure class="help-screenshot"><a class="workflow-map-link" href="/screenshots/api-usage-analytics-help-workflow-2026-10-14.webp" data-light-href="/screenshots/api-usage-analytics-help-workflow-2026-10-14.webp" data-dark-href="/screenshots/api-usage-analytics-help-workflow-2026-10-14-dark.webp"><picture class="workflow-map"><source data-theme-source="dark" media="not all" srcset="/screenshots/api-usage-analytics-help-workflow-2026-10-14-dark.webp" type="image/webp" /><img src="/screenshots/api-usage-analytics-help-workflow-2026-10-14.webp" alt="Quatro painéis do fluxo de trabalho: abrir Estatísticas da API, escolher chave da conta, selecionar período e totais e percorrer requisições recentes." width="1200" height="675" loading="lazy" decoding="async" /></picture></a><figcaption>O diagrama mostra abrir Estatísticas da API, escolher chave da conta, selecionar período e totais e percorrer requisições recentes. <a class="workflow-map-full" href="/screenshots/api-usage-analytics-help-workflow-2026-10-14.webp" data-light-href="/screenshots/api-usage-analytics-help-workflow-2026-10-14.webp" data-dark-href="/screenshots/api-usage-analytics-help-workflow-2026-10-14-dark.webp">Abrir captura de tela em tamanho original</a>.</figcaption></figure>

## Antes de começar

- Entre pelo navegador. A página usa a sessão web, não uma chave de API na requisição.
- Aguarde de um a dois minutos para a atividade recente aparecer.
- Escolha o período de investigação: o de 24 horas usa intervalos de uma hora, o de 7 dias usa intervalos de seis horas e o de 30 dias usa intervalos de um dia.

## Etapas

1. Abra **Perfil**, encontre o cartão da chave de API relevante e selecione **Estatísticas**. A rota inclui `?key=` ao abrir para uma chave.
2. Escolha **Todas as chaves** para ver a conta toda ou selecione uma chave dela. Trocar de espaço de trabalho não muda esse filtro de chaves da conta.
3. Defina **24h**, **7d** ou **30d** e leia **Requisições** e **Erros**. Erros contam respostas com status 400 ou maior.
4. Confira **Requisições ao longo do tempo** nos intervalos usados nesse período. Compare um pico com o horário de implantação antes de atribuí-lo a uma rota.
5. Confira **Requisições recentes**. As linhas mostram Horário, Chave opcional, Ação, Origem, Status, Endereço IP, País e Cliente. Evite copiar detalhes de IP em chamados públicos.
6. Use **Carregar mais** para buscar mais 50 linhas. Guarde a chave, o período, as datas e horas, o status e as ações escolhidos como comprovante da investigação.

<figure class="help-screenshot"><a href="/screenshots/developer-api-overview-2026-10-13.webp"><img src="/screenshots/developer-api-overview-2026-10-13.webp" alt="Visão geral para desenvolvedores do dosya com acessos à API e aos SDKs para conferir estatísticas de uso." width="1200" height="630" loading="lazy" decoding="async" /></a><figcaption>A visão geral para desenvolvedores fornece os acessos à API e aos SDKs citados em “Confira as estatísticas de uso da API do dosya”. <a href="/screenshots/developer-api-overview-2026-10-13.webp">Abrir captura de tela em tamanho original</a>.</figcaption></figure>

## Resultado esperado

Totais, séries temporais e linhas paginadas de requisições refletem o filtro de chaves da conta e o período escolhidos. Uma chamada recente pode aparecer após o atraso normal de entrada de um a dois minutos.

## Solução de problemas

**A página mostra `Analytics temporarily unavailable`.** A requisição que fornece os dados retornou 502. Tente depois, sem substituir uma chave que funciona.

**Uma requisição não aparece.** Aguarde dois minutos, confirme que a chave selecionada pertence à conta, amplie o período e carregue mais linhas.

**As contagens diferem de um espaço de trabalho.** O painel acompanha chaves da conta em vários espaços de trabalho. Filtre pela chave usada naquele espaço.

## Guias relacionados

- [Início rápido da API REST](/developers/rest-api-quickstart)
- [Confira as entregas de webhook](/developers/webhook-deliveries)
