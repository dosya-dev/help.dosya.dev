---
{
  "articleId": "hc-zapier-new-file-trigger",
  "locale": "pt-br",
  "revision": 1,
  "title": "Use o gatilho de novos arquivos do dosya no Zapier",
  "summary": "Configure o gatilho New File do dosya no Zapier com a chave e o espaço de trabalho exigidos. Teste uma amostra atual e ignore envios de novas versões de arquivos existentes.",
  "category": "integrations",
  "articleSlug": "zapier-new-file-trigger",
  "status": "published",
  "lastReviewed": "2026-11-01",
  "verification": "Código-fonte revisado localmente em 2026-10-14: apps/zapier/src/authentication.js, apps/zapier/src/triggers/new-file.js, apps/zapier/src/lib/hooks.js, apps/zapier/src/lib/file-row.js, apps/zapier/test/acceptance.dedupe.test.js. O comportamento de “Use o gatilho de novos arquivos do dosya no Zapier” não foi exercitado em produção. Esta revisão aguarda publicação.",
  "related": [
    "hc-zapier-connect",
    "hc-n8n-connect"
  ],
  "keywords": [
    "zapier gatilho de novos arquivos",
    "automação com Zapier e n8n",
    "ajuda do dosya",
    "integração de armazenamento na nuvem"
  ],
  "sourceRevision": 5,
  "sourceHash": "8d1b509642f8e3327b71d72f60230554c72d29506b298bd8d8a972265df4678e"
}
---
**New File** inscreve um webhook do Zap no evento `file.uploaded` para um espaço de trabalho obrigatório. Retorna só registros de arquivos inteiramente novos. Um envio que cria uma nova versão de um arquivo existente é ignorado de propósito.

<figure class="help-screenshot"><a class="workflow-map-link" href="/screenshots/zapier-new-file-trigger-help-workflow-2026-10-14.webp" data-light-href="/screenshots/zapier-new-file-trigger-help-workflow-2026-10-14.webp" data-dark-href="/screenshots/zapier-new-file-trigger-help-workflow-2026-10-14-dark.webp"><picture class="workflow-map"><source data-theme-source="dark" media="not all" srcset="/screenshots/zapier-new-file-trigger-help-workflow-2026-10-14-dark.webp" type="image/webp" /><img src="/screenshots/zapier-new-file-trigger-help-workflow-2026-10-14.webp" alt="Quatro painéis: conectar chave com acesso total sem restrição a pasta, criar webhook no espaço de trabalho, enviar arquivo realmente novo e conferir os campos do gatilho antes de publicar." width="1200" height="675" loading="lazy" decoding="async" /></picture></a><figcaption>Quatro painéis: conectar chave com acesso total sem restrição a pasta, criar webhook no espaço de trabalho, enviar arquivo realmente novo e conferir os campos do gatilho antes de publicar. <a class="workflow-map-full" href="/screenshots/zapier-new-file-trigger-help-workflow-2026-10-14.webp" data-light-href="/screenshots/zapier-new-file-trigger-help-workflow-2026-10-14.webp" data-dark-href="/screenshots/zapier-new-file-trigger-help-workflow-2026-10-14-dark.webp">Abrir captura de tela em tamanho original</a>.</figcaption></figure>

## Etapas

1. Crie uma chave de API do dosya em `https://app.dosya.dev/profile/api` com escopo **full**. Não a restrinja a uma pasta, pois a REST recusa chaves assim. Restrinja a um espaço de trabalho quando precisar limitar o acesso.
2. No Zapier, adicione o gatilho do dosya **New File** e conecte a chave. O teste chama o endpoint do usuário atual e recusa qualquer escopo diferente de `full` antes de ativar o Zap.
3. Escolha **Workspace**. A inscrição cria um endpoint de webhook para este Zap e evento, com rótulo `Zapier (Zap <id>)` quando o Zapier fornece o ID.
4. Envie um arquivo novo sem dados confidenciais ao espaço de trabalho escolhido. Não substitua um arquivo existente neste teste, pois entregas com `is_new_version: true` não retornam um item do gatilho.
5. Use o teste de gatilho do Zapier para carregar uma amostra. Ele lista a raiz e depois até 12 pastas até achar cerca de 25 linhas recentes. Espaços de trabalho muito grandes não são percorridos inteiros de propósito.
6. Confirme **File ID**, **File name**, **Size in bytes**, **Folder ID** e **Version**. Publique o Zap. Desative-o corretamente para que o Zapier exclua o endpoint armazenado.

Se, ao cancelar a inscrição, aparecer **Cannot unsubscribe: no dosya webhook endpoint id was stored for this Zap**, o app não finge que a limpeza funcionou. Resolva a conexão antiga para não deixar um endpoint consumindo o limite de webhooks.

<figure class="help-screenshot"><a href="/screenshots/zapier-integration-overview-2026-10-13.webp"><img src="/screenshots/zapier-integration-overview-2026-10-13.webp" alt="Referência de “Use o gatilho de novos arquivos do dosya no Zapier”: visão geral da integração dosya com Zapier." width="1200" height="630" loading="lazy" decoding="async" /></a><figcaption>Referência de “Use o gatilho de novos arquivos do dosya no Zapier”: visão geral da integração dosya com Zapier. <a href="/screenshots/zapier-integration-overview-2026-10-13.webp">Abrir captura de tela em tamanho original</a>.</figcaption></figure>

## Resultado esperado

Um arquivo recém-criado no espaço de trabalho escolhido gera um item do gatilho com `id` e `file_id` iguais ao ID estável do arquivo. Novas versões são ignoradas. Entregas repetidas do mesmo evento usam o mesmo `id` para o Zapier eliminar duplicatas.

## Guias relacionados

- [Conecte Zapier](/integrations/zapier)
- [Conecte n8n](/integrations/n8n-connect)
