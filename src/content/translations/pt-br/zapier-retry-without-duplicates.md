---
{
  "articleId": "hc-zapier-retry-without-duplicates",
  "locale": "pt-br",
  "revision": 1,
  "title": "Tente um Zap de novo sem duplicar os efeitos",
  "summary": "Confira o dosya após uma falha de resultado incerto no Zapier, identifique novas tentativas idempotentes de envio e evite repetir ações que podem duplicar links.",
  "category": "integrations",
  "articleSlug": "zapier-retry-without-duplicates",
  "status": "published",
  "lastReviewed": "2026-11-01",
  "verification": "Código-fonte revisado localmente em 2026-10-23, incluindo o limite de envio direto de 50 MiB (52.428.800 bytes), com apps/zapier/src/lib/files.js, apps/zapier/src/creates/upload-file.js, apps/zapier/src/creates/create-share-link.js, apps/api/src/pages/api/upload/file.ts, apps/zapier/test/acceptance.dedupe.test.js. O comportamento de “Tente um Zap de novo sem duplicar os efeitos” não foi exercitado em produção. Esta revisão aguarda publicação.",
  "related": [
    "hc-zapier-connect",
    "hc-zapier-troubleshoot"
  ],
  "keywords": [
    "zapier tentar de novo sem duplicatas",
    "confiabilidade dos fluxos de trabalho no Zapier",
    "ajuda do dosya",
    "integração de armazenamento na nuvem"
  ],
  "sourceRevision": 6,
  "sourceHash": "7389457efea6e524489fc92d3ca74412a09edc37ec5a86d98c8b388f00fc3f71"
}
---
Uma tarefa do Zapier com falha nem sempre significa que o dosya recusou a gravação. Se a rede falhou após a aceitação, repetir pode duplicar uma ação não idempotente. A decisão segura depende da operação específica do dosya.

<figure class="help-screenshot"><a class="workflow-map-link" href="/screenshots/zapier-retry-without-duplicates-help-workflow-2026-10-14.webp" data-light-href="/screenshots/zapier-retry-without-duplicates-help-workflow-2026-10-14.webp" data-dark-href="/screenshots/zapier-retry-without-duplicates-help-workflow-2026-10-14-dark.webp"><picture class="workflow-map"><source data-theme-source="dark" media="not all" srcset="/screenshots/zapier-retry-without-duplicates-help-workflow-2026-10-14-dark.webp" type="image/webp" /><img src="/screenshots/zapier-retry-without-duplicates-help-workflow-2026-10-14.webp" alt="Quatro painéis: registrar a execução com falha, buscar um resultado existente, repetir o envio idempotente da mesma execução e evitar links duplicados." width="1200" height="675" loading="lazy" decoding="async" /></picture></a><figcaption>Quatro painéis: registrar a execução com falha, buscar um resultado existente, repetir o envio idempotente da mesma execução e evitar links duplicados. <a class="workflow-map-full" href="/screenshots/zapier-retry-without-duplicates-help-workflow-2026-10-14.webp" data-light-href="/screenshots/zapier-retry-without-duplicates-help-workflow-2026-10-14.webp" data-dark-href="/screenshots/zapier-retry-without-duplicates-help-workflow-2026-10-14-dark.webp">Abrir captura de tela em tamanho original</a>.</figcaption></figure>

## Etapas

1. Abra a execução com falha e registre o ID da execução, a etapa do dosya, arquivo de entrada ou ID do destino, horário, status e erro sem dados sensíveis. Ainda não repita o Zap inteiro.
2. Confira o resultado esperado no espaço de trabalho de destino. Compare ID estável, nome, pasta de destino ou URL de compartilhamento retornada, sem usar só o nome, dentro do intervalo de horário da execução com falha.
3. Para **Upload File**, repetir a mesma execução do Zap usa a proteção de um UUID `Idempotency-Key` determinístico. A rota de envio em uma requisição recupera o mesmo resultado, sem criar outra versão.
4. Não estenda essa promessa a uma nova execução do Zap nem a **Create Share Link**. Criar um compartilhamento não tem proteção equivalente de idempotência por execução. A primeira requisição incerta pode já ter criado um link ativo.
5. Se o resultado existir, continue pelas etapas seguintes com o ID registrado ou a URL registrada, em vez de repetir a criação. Se não existir e o erro provar recusa, tente de novo só a etapa com falha.
6. Após a recuperação, confira um único resultado desejado e procure extras. Revogue links não desejados. Não exclua um arquivo duplicado sem confirmar que nenhuma etapa posterior usa seu ID.

A ação direta **Upload File** tem limite de 50 MiB (52.428.800 bytes). Entradas maiores falham com orientação para **Upload File From URL**. A recusa por tamanho é definitiva e pode ser corrigida com segurança. O resultado de um tempo limite após a gravação continua incerto.

<figure class="help-screenshot"><a href="/screenshots/zapier-integration-overview-2026-10-13.webp"><img src="/screenshots/zapier-integration-overview-2026-10-13.webp" alt="Referência de “Tente um Zap de novo sem duplicar os efeitos”: visão geral da integração dosya com Zapier." width="1200" height="630" loading="lazy" decoding="async" /></a><figcaption>Referência de “Tente um Zap de novo sem duplicar os efeitos”: visão geral da integração dosya com Zapier. <a href="/screenshots/zapier-integration-overview-2026-10-13.webp">Abrir captura de tela em tamanho original</a>.</figcaption></figure>

## Resultado esperado

O fluxo recuperado produz um efeito desejado. Novas tentativas de Upload File na mesma execução reutilizam a chave de idempotência. A criação incerta de compartilhamentos e as gravações de uma nova execução são conferidas no dosya antes de repetir manualmente.

## Guias relacionados

- [Conecte o dosya ao Zapier](/integrations/zapier)
- [Resolva problemas no Zapier](/troubleshooting/zapier)
