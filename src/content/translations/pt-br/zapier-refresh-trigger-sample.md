---
{
  "articleId": "hc-zapier-refresh-trigger-sample",
  "locale": "pt-br",
  "revision": 1,
  "title": "Atualize uma amostra de gatilho do dosya no Zapier",
  "summary": "Crie uma amostra atual de um arquivo do dosya no Zapier, entenda a busca limitada no espaço de trabalho e remapeie campos sem mudar o escopo do gatilho ativo.",
  "category": "integrations",
  "articleSlug": "zapier-refresh-trigger-sample",
  "status": "published",
  "lastReviewed": "2026-11-01",
  "verification": "Código-fonte revisado localmente em 2026-10-14: apps/zapier/src/triggers/new-file.js, apps/zapier/src/lib/file-row.js, apps/zapier/src/lib/samples.js, apps/zapier/test/triggers.new-file.test.js. O comportamento de “Atualize uma amostra de gatilho do dosya no Zapier” não foi exercitado em produção. Esta revisão aguarda publicação.",
  "related": [
    "hc-zapier-connect",
    "hc-zapier-troubleshoot"
  ],
  "keywords": [
    "zapier atualizar amostra de gatilho",
    "confiabilidade dos fluxos de trabalho no Zapier",
    "ajuda do dosya",
    "integração de armazenamento na nuvem"
  ],
  "sourceRevision": 5,
  "sourceHash": "6480726b7314009d8e3d228d5c9781777decc6ec4f24a2a93f7757440776d50a"
}
---
Testar **New File** carrega linhas de arquivos recentes. Não espera uma entrega de webhook nem percorre um espaço de trabalho sem limite. Primeiro confere a raiz, depois um conjunto limitado de pastas, e retorna a mesma estrutura de campos dos eventos reais.

<figure class="help-screenshot"><a class="workflow-map-link" href="/screenshots/zapier-refresh-trigger-sample-help-workflow-2026-10-14.webp" data-light-href="/screenshots/zapier-refresh-trigger-sample-help-workflow-2026-10-14.webp" data-dark-href="/screenshots/zapier-refresh-trigger-sample-help-workflow-2026-10-14-dark.webp"><picture class="workflow-map"><source data-theme-source="dark" media="not all" srcset="/screenshots/zapier-refresh-trigger-sample-help-workflow-2026-10-14-dark.webp" type="image/webp" /><img src="/screenshots/zapier-refresh-trigger-sample-help-workflow-2026-10-14.webp" alt="Quatro painéis: manter o espaço de trabalho do gatilho, criar amostra única na raiz, escolher o arquivo atualizado e conferir File ID na ação mapeada." width="1200" height="675" loading="lazy" decoding="async" /></picture></a><figcaption>Quatro painéis: manter o espaço de trabalho do gatilho, criar amostra única na raiz, escolher o arquivo atualizado e conferir File ID na ação mapeada. <a class="workflow-map-full" href="/screenshots/zapier-refresh-trigger-sample-help-workflow-2026-10-14.webp" data-light-href="/screenshots/zapier-refresh-trigger-sample-help-workflow-2026-10-14.webp" data-dark-href="/screenshots/zapier-refresh-trigger-sample-help-workflow-2026-10-14-dark.webp">Abrir captura de tela em tamanho original</a>.</figcaption></figure>

## Etapas

1. Confirme que o Zap usa **New File** do dosya e o **Workspace** desejado. Atualizar a amostra não altera esse espaço de trabalho salvo nem recria o webhook ativo por si só.
2. Crie um arquivo pequeno de nome único na raiz, se possível. A raiz é conferida primeiro e é o local mais confiável para amostras em espaços de trabalho com muitas pastas.
3. Se precisar usar uma pasta, escolha uma que deva aparecer no início da árvore. A busca consulta até 12 pastas e para ao coletar cerca de 25 linhas.
4. Rode de novo o teste de gatilho do Zapier. Ele pede até 100 arquivos mais recentes por local consultado e mapeia o `current_version` real, sem fixar toda amostra na versão 1.
5. Escolha a amostra com o novo nome e remapeie os campos seguintes se o esquema estiver desatualizado. Confira `file_id`, `folder_id` e `version`. Um arquivo na raiz tem corretamente `folder_id: null`.
6. Publique só depois de testar a etapa seguinte com o File ID atualizado. Exclua o arquivo de teste depois apenas se nenhuma etapa publicada depender dele como entrada fixa.

Se o novo arquivo faltar, a busca limitada pode não ter chegado à pasta. Mova uma amostra descartável para a raiz em vez de criar arquivos repetidamente por todo o espaço de trabalho.

<figure class="help-screenshot"><a href="/screenshots/zapier-integration-overview-2026-10-13.webp"><img src="/screenshots/zapier-integration-overview-2026-10-13.webp" alt="Referência de “Atualize uma amostra de gatilho do dosya no Zapier”: visão geral da integração dosya com Zapier." width="1200" height="630" loading="lazy" decoding="async" /></a><figcaption>Referência de “Atualize uma amostra de gatilho do dosya no Zapier”: visão geral da integração dosya com Zapier. <a href="/screenshots/zapier-integration-overview-2026-10-13.webp">Abrir captura de tela em tamanho original</a>.</figcaption></figure>

## Resultado esperado

O editor mostra uma amostra atual identificável do dosya com as mesmas chaves dos eventos reais. A pasta e a versão estão corretas. O gatilho ativo continua restrito ao espaço de trabalho escolhido antes.

## Guias relacionados

- [Conecte o dosya ao Zapier](/integrations/zapier)
- [Resolva problemas no Zapier](/troubleshooting/zapier)
