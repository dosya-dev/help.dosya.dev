---
{
  "articleId": "hc-n8n-create-share-link",
  "locale": "pt-br",
  "revision": 1,
  "title": "Monte um fluxo n8n que cria um link de compartilhamento do dosya",
  "summary": "Monte um fluxo n8n de compartilhamento a partir do ID de um item do dosya de uma etapa anterior. Teste uma entrada controlada e evite links duplicados após um resultado de rede ambíguo.",
  "category": "integrations",
  "articleSlug": "n8n-create-share-link",
  "status": "published",
  "lastReviewed": "2026-11-01",
  "verification": "Código-fonte revisado localmente em 2026-10-14: apps/n8n/examples/02-store-and-share-pdf.json, apps/n8n/nodes/Dosya/actions.ts, apps/n8n/nodes/Dosya/transport.ts, apps/n8n/test/actions.test.mts e apps/api/src/lib/share/create.ts. O comportamento de “Monte um fluxo n8n que cria um link de compartilhamento do dosya” não foi exercitado em produção. Esta revisão aguarda publicação.",
  "related": [
    "hc-n8n-create-share-link-node",
    "hc-n8n-connect"
  ],
  "keywords": [
    "n8n criar link de compartilhamento",
    "fluxo n8n de link de compartilhamento",
    "integração n8n do dosya",
    "n8n compartilhar arquivos na nuvem"
  ],
  "sourceRevision": 5,
  "sourceHash": "d1c6c329f9f8f6a7873ad0fca204977cc98acf0675272dbc9acf83887f58b32d"
}
---
Um fluxo n8n completo de compartilhamento deve receber ou criar um item do dosya, passar seu ID estável a **Share Link → Create** e usar a URL retornada. A etapa de compartilhamento cria acesso. Não envia bytes nem avisa um destinatário por conta própria.


<figure class="help-screenshot"><a class="workflow-map-link" href="/screenshots/n8n-create-share-link-help-workflow-2026-10-14.webp" data-light-href="/screenshots/n8n-create-share-link-help-workflow-2026-10-14.webp" data-dark-href="/screenshots/n8n-create-share-link-help-workflow-2026-10-14-dark.webp"><picture class="workflow-map"><source data-theme-source="dark" media="not all" srcset="/screenshots/n8n-create-share-link-help-workflow-2026-10-14-dark.webp" type="image/webp" /><img src="/screenshots/n8n-create-share-link-help-workflow-2026-10-14.webp" alt="Fluxo de quatro etapas: mapear ID anterior do dosya, configurar opções do link, executar um teste manual e conferir o resultado sem login." width="1200" height="675" loading="lazy" decoding="async" /></picture></a><figcaption>Fluxo de quatro etapas: mapear ID anterior do dosya, configurar opções do link, executar um teste manual e conferir o resultado sem login. <a class="workflow-map-full" href="/screenshots/n8n-create-share-link-help-workflow-2026-10-14.webp" data-light-href="/screenshots/n8n-create-share-link-help-workflow-2026-10-14.webp" data-dark-href="/screenshots/n8n-create-share-link-help-workflow-2026-10-14-dark.webp">Abrir captura de tela em tamanho original</a>.</figcaption></figure>

## Etapas

1. Comece com um item sem dados confidenciais. Para um arquivo enviado, use `id` do nó anterior do dosya. Para uma pasta, guarde a saída `fld_…`.
2. Adicione **Create Share Link**, escolha **Share Link → Create** e mapeie o alvo por ID em vez de selecionar uma amostra desatualizada do editor.
3. Configure **Access Code**, **Expires In Days** e **View Only** para o destinatário real. Use um código de acesso com 8 ou mais caracteres e trate `0` dias como padrão do espaço de trabalho.
4. Conecte a entrega posterior só à `url` retornada. Guarde `id` para gerenciar o link depois e mantenha `expires_at` se os destinatários precisarem de prazo.
5. Execute um teste manual. Um teste bem-sucedido cria um link ativo real. Não teste repetidamente nem presuma que desativar o fluxo o remove.
6. Confira o link sem login e ative o fluxo. Monitore a primeira execução real e confirme que uma entrada gerou um link esperado antes de aumentar o volume.

O exemplo incluído **Store and share a PDF** retorna `file_id`, `name`, `share_url` e `expires_at` de um nó Upload seguido por Create Share Link. Adicione separadamente um email ou uma resposta de webhook se alguém precisar receber a URL.


## Resultado esperado

Cada entrada aceita é mapeada ao recurso correto do dosya e gera uma URL pública verificada com o acesso efetivo configurado. A etapa de entrega do fluxo recebe essa URL só após a criação ter sucesso.

O nó repete automaticamente um 429 em no máximo três tentativas no total se a espera for de 30 segundos ou menos. Não repete a criação de links após tempo limite, 502, 503 ou 504, pois a primeira requisição pode já ter criado o link. Confira o dosya antes de tentar de novo manualmente.

## Guias relacionados

- [Configure o nó de link de compartilhamento n8n](/integrations/n8n-create-share-link-node)
- [Conecte o n8n](/integrations/n8n-connect)
