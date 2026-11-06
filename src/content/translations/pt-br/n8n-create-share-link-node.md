---
{
  "articleId": "hc-n8n-create-share-link-node",
  "locale": "pt-br",
  "revision": 1,
  "title": "Crie um link de compartilhamento do dosya no n8n",
  "summary": "Configure a operação Share Link Create do dosya para arquivo ou pasta, aplique validade e opções de acesso e confira os campos retornados do link público.",
  "category": "integrations",
  "articleSlug": "n8n-create-share-link-node",
  "status": "published",
  "lastReviewed": "2026-11-01",
  "verification": "Código-fonte revisado localmente em 2026-10-14: apps/n8n/nodes/Dosya/Dosya.node.ts, apps/n8n/nodes/Dosya/actions.ts, apps/n8n/nodes/Dosya/transport.ts, apps/n8n/test/actions.test.mts e apps/api/src/lib/share/create.ts. Nenhum link ou execução n8n de produção criado.",
  "related": [
    "hc-n8n-connect",
    "hc-n8n-workflow"
  ],
  "keywords": [
    "nó n8n criar link de compartilhamento",
    "detalhes de operações do fluxo n8n",
    "ajuda do dosya",
    "integração com armazenamento na nuvem"
  ],
  "sourceRevision": 5,
  "sourceHash": "473211d190316f5661a7d03d856e0a72cdadb75a7e7766e601cc32769d4e43e3"
}
---
Use o nó comunitário **dosya.dev** com **Resource: Share Link** e **Operation: Create**. Cada execução bem-sucedida cria um link público novo. Teste com um item controlado e confira o registro retornado antes de habilitar novas tentativas.


<figure class="help-screenshot"><a class="workflow-map-link" href="/screenshots/n8n-create-share-link-node-help-workflow-2026-10-14.webp" data-light-href="/screenshots/n8n-create-share-link-node-help-workflow-2026-10-14.webp" data-dark-href="/screenshots/n8n-create-share-link-node-help-workflow-2026-10-14-dark.webp"><picture class="workflow-map"><source data-theme-source="dark" media="not all" srcset="/screenshots/n8n-create-share-link-node-help-workflow-2026-10-14-dark.webp" type="image/webp" /><img src="/screenshots/n8n-create-share-link-node-help-workflow-2026-10-14.webp" alt="Fluxo de quatro etapas: adicionar Share Link Create, mapear ID estável do item, definir validade e View Only e testar a URL sem login." width="1200" height="675" loading="lazy" decoding="async" /></picture></a><figcaption>Fluxo de quatro etapas: adicionar Share Link Create, mapear ID estável do item, definir validade e View Only e testar a URL sem login. <a class="workflow-map-full" href="/screenshots/n8n-create-share-link-node-help-workflow-2026-10-14.webp" data-light-href="/screenshots/n8n-create-share-link-node-help-workflow-2026-10-14.webp" data-dark-href="/screenshots/n8n-create-share-link-node-help-workflow-2026-10-14-dark.webp">Abrir captura de tela em tamanho original</a>.</figcaption></figure>

## Etapas

1. Adicione um nó **dosya.dev** para **Share Link → Create** e selecione uma credencial **dosya.dev API** testada.
2. Em **Share**, escolha **File** ou **Folder**. Mapeie um ID `file_…` ou `fld_…` de um nó anterior. **Workspace** é opcional se informar o ID diretamente e só limita os seletores de listas.
3. Abra **Options**. Defina **Access Code** com pelo menos 8 caracteres se necessário. Esse código do destinatário não é a senha da conta no dosya.
4. Defina **Expires In Days**. `0` omite o valor e usa o padrão do espaço de trabalho. O plano grátis limita links a 7 dias. Ative **View Only** para solicitar visualização sem download.
5. Execute o nó uma vez e confira `id`, `url`, `target_type`, `target_id`, `expires_at`, `view_only`, `access_code_required`, `access_mode` e `created_at`.
6. Abra `url` num navegador sem login, informe o código se configurado e confira se é o arquivo ou a pasta que você esperava antes de passar a URL a outro nó.

A função no espaço de trabalho deve permitir criar links de compartilhamento e a chave precisa de acesso total. REST recusa chaves restritas a uma pasta, que só funcionam por WebDAV ou S3. Contas grátis podem ter cinco links ativos. Revogue um ou espere vencer antes de criar outro se a API retornar `share_free_link_limit`.


<figure class="help-screenshot"><a href="/screenshots/n8n-integration-overview-2026-10-13.webp"><img src="/screenshots/n8n-integration-overview-2026-10-13.webp" alt="Referência de “Crie um link de compartilhamento do dosya no n8n”: visão geral da integração n8n do dosya." width="1200" height="630" loading="lazy" decoding="async" /></a><figcaption>Referência de “Crie um link de compartilhamento do dosya no n8n”: visão geral da integração n8n do dosya. <a href="/screenshots/n8n-integration-overview-2026-10-13.webp">Abrir captura de tela em tamanho original</a>.</figcaption></figure>

## Resultado esperado

O nó retorna um registro de link criado no servidor para o alvo desejado, com validade e campos de acesso efetivos. O teste público alcança só esse arquivo ou pasta. O fluxo não expõe a chave de API nem o código de acesso na saída comum.

**The access code is shorter than 8 characters** aparece antes de qualquer requisição. **No folder selected** indica que o alvo Folder foi resolvido como raiz ou valor vazio. Após **Could not reach dosya.dev**, confira primeiro os links existentes: a resposta pode ter sido ambígua após a criação.

## Guias relacionados

- [Conecte o dosya ao n8n](/integrations/n8n-connect)
- [Monte um fluxo de trabalho no n8n](/integrations/n8n-workflow)
