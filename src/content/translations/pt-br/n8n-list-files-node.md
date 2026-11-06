---
{
  "articleId": "hc-n8n-list-files-node",
  "locale": "pt-br",
  "revision": 1,
  "title": "Liste arquivos do dosya no n8n",
  "summary": "Liste arquivos de um espaço de trabalho ou pasta do dosya com ordem, limite e opções de subpastas exatos. Confira IDs e campos de saída derivados da paginação.",
  "category": "integrations",
  "articleSlug": "n8n-list-files-node",
  "status": "published",
  "lastReviewed": "2026-11-01",
  "verification": "Código-fonte revisado localmente em 2026-10-14: apps/n8n/nodes/Dosya/Dosya.node.ts, apps/n8n/nodes/Dosya/actions.ts, apps/n8n/nodes/Dosya/methods.ts e apps/n8n/test/actions.test.mts. Nenhuma listagem de arquivos de produção consultada.",
  "related": [
    "hc-n8n-connect",
    "hc-n8n-workflow"
  ],
  "keywords": [
    "nó n8n listar arquivos",
    "detalhes de operações do fluxo n8n",
    "ajuda do dosya",
    "integração com armazenamento na nuvem"
  ],
  "sourceRevision": 5,
  "sourceHash": "f37d61294622b5e5b235a1f7759375f48391c0f13411636d8657e11c790c216b"
}
---
A operação **File → Get Many** do nó do dosya lista a raiz de um espaço de trabalho ou uma pasta. Retorna um fluxo simples de itens de arquivo. Subpastas opcionais aparecem como registros de pasta, sem listar seu conteúdo recursivamente.


<figure class="help-screenshot"><a class="workflow-map-link" href="/screenshots/n8n-list-files-node-help-workflow-2026-10-14.webp" data-light-href="/screenshots/n8n-list-files-node-help-workflow-2026-10-14.webp" data-dark-href="/screenshots/n8n-list-files-node-help-workflow-2026-10-14-dark.webp"><picture class="workflow-map"><source data-theme-source="dark" media="not all" srcset="/screenshots/n8n-list-files-node-help-workflow-2026-10-14-dark.webp" type="image/webp" /><img src="/screenshots/n8n-list-files-node-help-workflow-2026-10-14.webp" alt="Fluxo de quatro etapas: escolher File Get Many, limitar itens retornados, decidir se inclui subpastas e conferir campos representativos da saída." width="1200" height="675" loading="lazy" decoding="async" /></picture></a><figcaption>Fluxo de quatro etapas: escolher File Get Many, limitar itens retornados, decidir se inclui subpastas e conferir campos representativos da saída. <a class="workflow-map-full" href="/screenshots/n8n-list-files-node-help-workflow-2026-10-14.webp" data-light-href="/screenshots/n8n-list-files-node-help-workflow-2026-10-14.webp" data-dark-href="/screenshots/n8n-list-files-node-help-workflow-2026-10-14-dark.webp">Abrir captura de tela em tamanho original</a>.</figcaption></figure>

## Etapas

1. Adicione **dosya.dev**, escolha **Resource: File** e **Operation: Get Many** e selecione o **Workspace** desejado.
2. Escolha uma pasta em **Folder** ou deixe **Workspace Root**. O seletor de pastas exibe caminhos completos, como `Clients / Acme / Final`, para distinguir nomes finais iguais.
3. Deixe **Return All** desativado para um teste limitado e defina **Limit** como pelo menos 1. O padrão é 50. O nó busca páginas da API de até 500 entradas, parando no seu limite.
4. Em **Options**, escolha **Sort By**: **Newest First**, **Oldest First**, **Name**, **Largest First** ou **Smallest First**.
5. Ative **Include Subfolders in Output** só quando a lógica posterior esperar registros com `type: folder`. A opção não percorre o conteúdo das subpastas.
6. Execute uma vez e compare com o dosya valores representativos de `id`, `name`, `size`, `mime_type`, `extension`, `version`, `workspace_id`, `folder_id`, `created_at` e `updated_at`.

Com **Return All** ativado, o nó acompanha a paginação de arquivos até a API informar a última página. As subpastas vêm só da primeira resposta, pois a API repete a lista completa delas em cada página de arquivos.


<figure class="help-screenshot"><a href="/screenshots/n8n-integration-overview-2026-10-13.webp"><img src="/screenshots/n8n-integration-overview-2026-10-13.webp" alt="Referência de “Liste arquivos do dosya no n8n”: visão geral da integração n8n do dosya." width="1200" height="630" loading="lazy" decoding="async" /></a><figcaption>Referência de “Liste arquivos do dosya no n8n”: visão geral da integração n8n do dosya. <a href="/screenshots/n8n-integration-overview-2026-10-13.webp">Abrir captura de tela em tamanho original</a>.</figcaption></figure>

## Resultado esperado

A saída contém arquivos exatamente da raiz do espaço de trabalho ou da pasta escolhida, na ordem selecionada. O nó para no limite solicitado, salvo com Return All ativado, e só inclui registros de subpastas imediatas quando solicitado.

Uma saída vazia é válida se não houver arquivos visíveis no alcance selecionado. A falta de espaço de trabalho causa uma recusa antes da requisição. Em falhas de acesso, confira a restrição da credencial ao espaço, o escopo Full/Read e a permissão do proprietário para ver arquivos.

## Guias relacionados

- [Conecte o dosya ao n8n](/integrations/n8n-connect)
- [Monte um fluxo de trabalho no n8n](/integrations/n8n-workflow)
