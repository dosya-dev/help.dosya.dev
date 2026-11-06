---
{
  "articleId": "hc-remote-download-source-changed",
  "locale": "pt-br",
  "revision": 1,
  "title": "Tentar de novo quando o arquivo de origem mudou",
  "summary": "Troque a URL mutável da origem após o dosya detectar mudanças no tamanho ou no validador. Crie outra tarefa e verifique o novo arquivo do zero.",
  "category": "integrations",
  "articleSlug": "remote-download-source-changed",
  "status": "published",
  "lastReviewed": "2026-11-01",
  "verification": "Revisão local de “Tentar de novo quando o arquivo de origem mudou” conforme a implementação lançada em 2026-10-14: `apps/web/src/pages/integrations/remote-download.tsx`, `apps/api/src/lib/remote-download/chunks.ts`, `apps/api/src/lib/remote-download/durable-object.ts`. A interface de produção continua nas rotas de `apps/web/src/router.tsx` e nos respectivos controladores da API. Nenhum comportamento ainda não lançado é descrito.",
  "related": [
    "hc-remote-download-errors",
    "hc-remote-download-start"
  ],
  "keywords": [
    "download por URL origem alterada",
    "detalhes de falha no download por URL",
    "ajuda dosya",
    "integração com armazenamento na nuvem"
  ],
  "sourceRevision": 5,
  "sourceHash": "4655b68664fc2589958d315d03eb0868d03d65fe8c8bb493955f2e2d965cd455"
}
---
O dosya verifica a origem antes da transferência e espera que o objeto permaneça o mesmo até o fim. Uma tarefa por intervalos envia o ETag forte em `If-Range`. A resposta `200` em vez de `206` prova que o validador não corresponde mais. O modo de fluxo também compara os bytes recebidos com o tamanho verificado.

<figure class="help-screenshot"><a class="workflow-map-link" href="/screenshots/remote-download-source-changed-help-workflow-2026-10-14.webp" data-light-href="/screenshots/remote-download-source-changed-help-workflow-2026-10-14.webp" data-dark-href="/screenshots/remote-download-source-changed-help-workflow-2026-10-14-dark.webp"><picture class="workflow-map"><source data-theme-source="dark" media="not all" srcset="/screenshots/remote-download-source-changed-help-workflow-2026-10-14-dark.webp" type="image/webp" /><img src="/screenshots/remote-download-source-changed-help-workflow-2026-10-14.webp" alt="Mapa de quatro etapas para tentar de novo quando o arquivo de origem mudou: anote tamanho esperado e progresso atual, mantenha a falha como evidência. Obtenha a URL de uma revisão imutável, evite links mutáveis para a versão mais recente. Inicie outra transferência do byte zero, dados parciais da origem alterada não permitem retomada. Compare o tamanho salvo com a origem final, limpe só após os bytes coincidirem." width="1200" height="675" loading="lazy" decoding="async" /></picture></a><figcaption>Este mapa mostra como tentar de novo quando o arquivo de origem mudou: de “Anote tamanho esperado e progresso atual, mantenha a falha como evidência.”, passa por “Obtenha a URL de uma revisão imutável, evite links mutáveis para a versão mais recente.” e “Inicie outra transferência do byte zero, dados parciais da origem alterada não permitem retomada.” e termina em “Compare o tamanho salvo com a origem final, limpe só após os bytes coincidirem.”. <a class="workflow-map-full" href="/screenshots/remote-download-source-changed-help-workflow-2026-10-14.webp" data-light-href="/screenshots/remote-download-source-changed-help-workflow-2026-10-14.webp" data-dark-href="/screenshots/remote-download-source-changed-help-workflow-2026-10-14-dark.webp">Abrir captura de tela em tamanho original</a>.</figcaption></figure>

## Antes de começar

Trate **O arquivo mudou no servidor de origem** como falha definitiva. O dosya limpa o objeto parcial e não continua misturando bytes de duas revisões.

Uma URL assinada também pode se tornar mutável quando o provedor regenera o conteúdo no mesmo endereço. Prefira a URL de uma versão imutável ou uma nova exportação cujo conteúdo não mude durante toda a transferência.

## Etapas

1. Anote o nome do arquivo, o total esperado e o progresso da linha com falha. Deixe-a visível enquanto confere a origem.
2. Pergunte ao proprietário da origem se o objeto foi substituído, regenerado, truncado ou ainda estava sendo enviado após o início da tarefa no dosya.
3. Termine de produzir o arquivo e obtenha uma nova URL HTTPS pública da versão final, em vez de reutilizar um endereço mutável.
4. Teste a URL em privado e confirme que o total informado é constante em duas requisições. Uma origem com suporte a intervalos deve retornar `206` com um total e um ETag forte.
5. Inicie outra tarefa de download por URL na pasta pretendida. A linha com falha não tem controle para retomar a partir dos dados parciais.
6. Exija **Concluído**, compare o tamanho salvo em bytes com a origem final e só então use o X da linha encerrada para remover a antiga.

<figure class="help-screenshot"><a href="/screenshots/remote-downloads-overview-2026-10-13.webp"><img src="/screenshots/remote-downloads-overview-2026-10-13.webp" alt="Referência para tentar de novo quando o arquivo de origem mudou: visão geral de Remote Downloads do dosya." width="1200" height="630" loading="lazy" decoding="async" /></a><figcaption>Referência para tentar de novo quando o arquivo de origem mudou: visão geral de Remote Downloads do dosya. <a href="/screenshots/remote-downloads-overview-2026-10-13.webp">Abrir captura de tela em tamanho original</a>.</figcaption></figure>

## Resultado esperado

A nova transferência começa no byte zero e termina usando só uma revisão da origem. Nenhum byte parcial da tarefa com origem alterada vira um arquivo no dosya.

Se o provedor reescrever continuamente o conteúdo da mesma URL, baixe o objeto finalizado no dispositivo e envie-o pelo dosya. Outra tarefa de download por URL num endereço instável pode repetir a mesma falha definitiva.

## Guias relacionados

- [Resolver problemas de download por URL](/integrations/remote-download-errors)
- [Iniciar um download por URL](/integrations/remote-download-start)
