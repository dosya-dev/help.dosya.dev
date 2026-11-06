---
{
  "articleId": "hc-n8n-connect",
  "locale": "pt-br",
  "revision": 1,
  "title": "Conecte o dosya ao n8n",
  "summary": "Instale o nó comunitário atual do dosya, associe uma credencial REST exclusiva e confira o acesso ao espaço de trabalho antes de ativar a automação de arquivos.",
  "category": "integrations",
  "articleSlug": "n8n-connect",
  "status": "published",
  "lastReviewed": "2026-11-01",
  "verification": "Código-fonte revisado localmente em 2026-10-14: apps/n8n/package.json, apps/n8n/README.md, apps/n8n/credentials/DosyaApi.credentials.ts, apps/n8n/nodes/Dosya/Dosya.node.ts, apps/n8n/nodes/Dosya/methods.ts, apps/n8n/nodes/Dosya/transport.ts, apps/n8n/test/package.test.mts, apps/n8n/test/actions.test.mts, apps/n8n/test/transport.test.mts, apps/api/src/lib/access/rest-scope.ts, apps/api/src/lib/plans.ts, apps/api/src/lib/kv-cache.ts, apps/api/src/pages/api/me/api-keys/index.ts e apps/api/src/pages/api/me/api-keys/[id].ts. Contratos do pacote, requisições simuladas e invalidação do cache de chaves de API revisados localmente. Disponibilidade no registro público, instância n8n de produção e API do dosya em produção não consultadas.",
  "related": [
    "hc-api-key-scopes",
    "hc-zapier-connect"
  ],
  "keywords": [
    "n8n dosya",
    "credencial n8n",
    "nó n8n",
    "envio de arquivo"
  ],
  "sourceRevision": 6,
  "sourceHash": "e85eed11a23be8f11e4d33ba869d3aedd69500b1683553398ea6da17a44137bf"
}
---
O pacote comunitário `n8n-nodes-dosya` conecta o n8n ao dosya pela API REST. Permite enviar, baixar e listar arquivos, criar ou reutilizar pastas e criar links de compartilhamento de arquivos ou pastas.

<figure class="help-screenshot"><a class="workflow-map-link" href="/screenshots/n8n-connect-workflow-map-2026-10-14.webp" data-light-href="/screenshots/n8n-connect-workflow-map-2026-10-14.webp" data-dark-href="/screenshots/n8n-connect-workflow-map-2026-10-14-dark.webp"><picture class="workflow-map"><source data-theme-source="dark" media="not all" srcset="/screenshots/n8n-connect-workflow-map-2026-10-14-dark.webp" type="image/webp" /><img src="/screenshots/n8n-connect-workflow-map-2026-10-14.webp" alt="Mapa de conexão n8n: instalar nó comunitário, criar chave REST do dosya, validar credencial e testar acesso limitado ao espaço de trabalho." width="1200" height="675" loading="lazy" decoding="async" /></picture></a><figcaption>Instale o pacote no n8n, salve uma credencial exclusiva do dosya e confira o limite exato de acesso ao espaço de trabalho com operação inofensiva. <a class="workflow-map-full" href="/screenshots/n8n-connect-workflow-map-2026-10-14.webp" data-light-href="/screenshots/n8n-connect-workflow-map-2026-10-14.webp" data-dark-href="/screenshots/n8n-connect-workflow-map-2026-10-14-dark.webp">Abrir captura de tela em tamanho original</a>.</figcaption></figure>

## Requisitos e limites

- O pacote no repositório é `n8n-nodes-dosya`, versão **0.1.1**. A compatibilidade visada é n8n **2.42** com Node.js **22**. Instalar nós comunitários ainda depende da política da sua implantação do n8n.
- O nó usa chave de API do dosya, nunca sua senha do dosya. Para as cinco operações atuais, use **Acesso total**, inclua o protocolo **API REST** e deixe **Folder access** sem definir. É possível restringir a um espaço de trabalho.
- A participação e a função do proprietário da chave no espaço de trabalho continuam valendo. Escopo de acesso total não libera ações que o membro não tem permissão para realizar.
- As operações atuais são **File: Upload**, **File: Download**, **File: Get Many**, **Folder: Create** e **Share Link: Create**. Esta versão não tem gatilho do dosya nem operações de excluir, mover, renomear, sincronizar ou solicitar arquivos.
- O dosya aplica os limites do plano e espaço de trabalho. Os padrões do plano grátis no código oferecem **5 GB** de armazenamento e **100 GB** de saída de dados diária, permitem no máximo **5 links de compartilhamento ativos** e limitam a validade a **7 dias**. Limites por espaço de trabalho e arquivo podem ser menores.

## Etapas

1. Em uma instância n8n em infraestrutura própria que permita pacotes comunitários, abra **Settings → Community Nodes → Install**.
2. Informe `n8n-nodes-dosya` e confirme a instalação. Depois, o seletor de nós deve conter **dosya.dev** e o de credenciais, **dosya.dev API**.
3. No dosya, abra **Perfil → Chaves API → Criar chave de API**. Dê à chave um nome para esta instância n8n, escolha **Acesso total**, restrinja **Protocolos** a **API REST** e, se quiser, vincule a chave a um espaço de trabalho.
4. Gere a chave e copie o segredo exibido uma única vez. Não restrinja a chave a uma pasta: a API recusa essas chaves fora de WebDAV e S3.
5. No n8n, crie uma credencial **dosya.dev API** e coloque o token em **API Key**. Salvar testa a credencial em `GET https://api.dosya.dev/api/me`.
6. Crie um fluxo temporário e adicione um nó **dosya.dev**. Escolha a credencial salva, **File** em **Resource** e **Get Many** em **Operation**.
7. Em **Workspace**, use **From List** e selecione o nome desejado. Escolha **Workspace Root** em **Folder**, deixe **Return All** desativado e defina um valor baixo para **Limit**, como `1`.
8. Execute o nó. Compare `workspace_id`, `folder_id`, `id`, `name` e `type` retornados com o item inofensivo esperado antes de incluir qualquer gravação.

<figure class="help-screenshot"><a href="/screenshots/zapier-setup-2026-10-10.webp"><img src="/screenshots/zapier-setup-2026-10-10.webp" alt="Página Zapier do dosya em comparação com a instalação separada do nó comunitário e a credencial do n8n." width="1160" height="800" loading="lazy" decoding="async" /></a><figcaption>O Zapier usa esta página de integração do dosya. O n8n é instalado por Community Nodes e autentica com a credencial **dosya.dev API** descrita acima. <a href="/screenshots/zapier-setup-2026-10-10.webp">Abrir captura de tela em tamanho original</a>.</figcaption></figure>

## Resultado esperado

O teste de credencial é bem-sucedido e a execução de teste **Get Many** retorna itens da raiz selecionada até o limite escolhido. O nó recebe só recursos que o proprietário da chave pode alcançar, dentro da restrição ao espaço de trabalho e das permissões da função.

Os seletores de recursos aceitam **From List** e **By ID**. IDs de espaços de trabalho começam com `ws_`, de pastas com `fld_` e de arquivos com `file_`. Pastas mostram caminhos como `Clients / Acme / Final`. Buscar arquivos sem informar texto lista os mais novos da raiz. Com texto, a busca abrange todo o espaço selecionado, em páginas de **50**.

## Diagnostique falhas de conexão

- **dosya.dev did not accept the API key** indica token talvez incompleto, vencido ou revogado. Substitua a credencial salva no n8n por um segredo válido exibido uma única vez.
- **This key is read-only. Uploads, folders and share links need a key with Full access scope.** é emitido pelo teste para chave só de leitura, mesmo com autenticação em `GET /api/me`.
- Um `403` que mencione **api surface** indica que a chave exclui REST. Gere uma chave que inclua **API REST**.
- Um `403` que diga **anchored at a folder** exige outra chave sem restrição a uma pasta. Selecionar a pasta no nó é a forma aceita de apontar para ela.
- **No workspace selected** é erro de validação do n8n. Escolha um espaço na lista ou informe o identificador `ws_…`.
- Um espaço ausente pode indicar chave restrita a outro ou falta de participação do proprietário. Sucesso da credencial não garante acesso a todos os espaços de trabalho.
- O cliente repete um `429` em no máximo **3 tentativas** quando `Retry-After` é de **30 segundos ou menos**. Uma espera maior é informada na execução, sem deixar a tarefa esperando em silêncio.

Remover o pacote n8n não revoga sua chave do dosya. A revogação é permanente, mas uma validação bem-sucedida já em cache pode continuar aceita por até **5 minutos**. Liste os fluxos afetados antes da rotação e teste de novo após esse intervalo.

## Guias relacionados

- [Escolha a permissão da chave de API](/developers/api-key-scopes)
- [Conecte o Zapier](/integrations/zapier)
