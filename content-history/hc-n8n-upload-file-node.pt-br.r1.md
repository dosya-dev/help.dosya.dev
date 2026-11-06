---
{
  "articleId": "hc-n8n-upload-file-node",
  "locale": "pt-br",
  "revision": 1,
  "title": "Envie um arquivo de um fluxo de trabalho n8n",
  "summary": "Configure File → Upload com entrada binária, chave de acesso total e espaço de trabalho. Confira metadados de arquivo retornados, envios em várias partes, novas tentativas e versões.",
  "category": "integrations",
  "articleSlug": "n8n-upload-file-node",
  "status": "published",
  "lastReviewed": "2026-11-01",
  "verification": "Código-fonte revisado em 2026-10-14. Nenhuma conta de produção ou instalação de cliente nativo realizada. Afirmações do produto conferidas em apps/n8n/package.json, apps/n8n/credentials/DosyaApi.credentials.ts, apps/n8n/nodes/Dosya/Dosya.node.ts, apps/n8n/nodes/Dosya/actions.ts, apps/n8n/nodes/Dosya/transport.ts, apps/n8n/nodes/Dosya/methods.ts, apps/api/src/lib/upload/open.ts, apps/api/src/lib/upload/finalize-session.ts, apps/api/src/lib/access/rest-scope.ts, apps/n8n/test/actions.test.mts, apps/n8n/test/transport.test.mts e apps/n8n/test/package.test.mts. Procedimento do cliente externo conferido em https://docs.n8n.io/integrations/builtin/core-nodes/n8n-nodes-base.httpRequest/, https://docs.n8n.io/integrations/community-nodes/installation/gui-install/ e https://docs.n8n.io/code/expressions/. Diagramas claros/escuros representam controles e resultados documentados, não capturas da interface.",
  "related": [
    "hc-n8n-connect",
    "hc-n8n-workflow"
  ],
  "keywords": [
    "n8n enviar arquivo ao armazenamento na nuvem",
    "campo Input Data Field Name",
    "dados binários n8n",
    "envio em várias partes n8n",
    "erro No workspace selected"
  ],
  "sourceRevision": 6,
  "sourceHash": "8f74960593fb848ec08c600341491f0e5ae43a27bac4a59ab8a0d346eb8f8050"
}
---
O nó **dosya.dev** do n8n envia um arquivo binário de uma etapa anterior para o espaço de trabalho do dosya escolhido. Selecione **Resource → File** e **Operation → Upload**. Uma URL em campo JSON não é a entrada binária esperada por essa operação.

## Configure o nó e a credencial

Em uma instância n8n em infraestrutura própria, Owner/Admin pode abrir **Settings → Community Nodes → Install**, informar **n8n-nodes-dosya**, conferir o aceite de código comunitário e selecionar **Install**. A instância deve permitir pacotes comunitários. O pacote atual é **0.1.1** e exige Node.js **20.15 ou mais recente**. Se faltar o nó, confira a instalação e a política do administrador n8n em vez de buscar campo de destino em outro nó.

Crie uma credencial do tipo **dosya.dev API**. O único campo secreto é **API Key**. No dosya, em **Perfil → Chaves API**, crie uma chave com escopo **Acesso total**, **API REST** habilitada e sem restrição de pasta. Você pode restringir a chave ao espaço de trabalho do fluxo. Forneça o segredo completo, não o prefixo exibido. O teste recusa chave só de leitura com **This key is read-only. Uploads, folders and share links need a key with Full access scope.** Chaves só de envio não passam nas operações de conta/listagem usadas pelo nó.

A função do proprietário da chave no espaço de trabalho deve permitir envios. O destino deve estar dentro de qualquer restrição de pasta do membro. Acesso total é escopo de credencial, não função de administrador. Validade, endereços/horários permitidos, cota de armazenamento, política de tipos de arquivo e limites explícitos de tamanho/transferência continuam valendo. O nó não os contorna.

<figure class="help-screenshot"><a class="workflow-map-link" href="/screenshots/n8n-upload-file-node-process-2026-10-14.webp" data-light-href="/screenshots/n8n-upload-file-node-process-2026-10-14.webp" data-dark-href="/screenshots/n8n-upload-file-node-process-2026-10-14-dark.webp"><picture class="workflow-map"><source data-theme-source="dark" media="not all" srcset="/screenshots/n8n-upload-file-node-process-2026-10-14-dark.webp" type="image/webp" /><img src="/screenshots/n8n-upload-file-node-process-2026-10-14.webp" alt="Envio binário no n8n: HTTP Request retorna data, File Upload do dosya aponta a uma pasta e a saída inclui id, tamanho e versão." width="1200" height="675" loading="lazy" decoding="async" /></picture></a><figcaption>O nome da propriedade binária vem da aba Binary do nó anterior. É separado de File Name do envio. <a class="workflow-map-full" href="/screenshots/n8n-upload-file-node-process-2026-10-14.webp" data-light-href="/screenshots/n8n-upload-file-node-process-2026-10-14.webp" data-dark-href="/screenshots/n8n-upload-file-node-process-2026-10-14-dark.webp">Abrir captura de tela em tamanho original</a>.</figcaption></figure>

## Etapas: monte um fluxo para arquivo pequeno

1. Adicione um gatilho manual e um nó **HTTP Request**. Use **GET** para uma URL HTTPS direta de arquivo pequeno de amostra sob seu controle. Em **Options → Response**, defina **Response Format → File** e **Put Output in Field → data**. Execute e abra a aba **Binary** da saída. Confira se `data` tem bytes, nome e tipo esperados. Não inclua segredos na URL.
2. Conecte um nó **dosya.dev** e selecione a credencial **dosya.dev API** salva. Defina **Resource → File** e **Operation → Upload**.
3. Defina **Workspace** por **From List** ou **By ID** (`ws_…`). Defina **Folder** como destino. Deixe vazio ou escolha **Workspace Root** para o nível superior. IDs de pasta começam com `fld_`. Um membro com acesso restrito deve escolher uma pasta gravável sem presumir acesso à raiz.
4. Defina **Input Data Field Name** como `data`. Se o nó anterior usa `attachment_0` ou outro nome, informe essa propriedade exata da aba Binary. É o nome do campo, não do arquivo nem uma expressão JSON que retorna URL.
5. Defina **File Name** com nome de teste exclusivo e extensão, como `n8n-proof-20261014.txt`. Vazio mantém o nome recebido. Se não houver nome, usa `file`. Se o novo nome não tiver extensão, acrescenta a do binário, quando disponível.
6. Execute o nó do dosya uma vez. Compare `id`, `name`, `size`, `workspace_id` e `folder_id` retornados com o alvo desejado antes de ativar execuções agendadas ou por evento.

Para nomes variáveis, mude **File Name** para expressão como `{{ $json.outputName }}` se o JSON recebido realmente tiver `outputName`. Seletores de espaço de trabalho/pasta aceitam valores **By ID** mapeados de etapas anteriores. Parâmetros do nó são resolvidos por item recebido. Expressão vazia não seleciona destino. Resource e Operation são opções fixas, não expressões de dados.

## Confira o resultado

Abra **Arquivos** no dosya, no espaço de trabalho e na pasta escolhidos. Confirme o nome exclusivo, o tamanho e o conteúdo do teste. A saída contém metadados JSON, não os bytes enviados nem uma URL pública de compartilhamento. Inclui `id`, `name`, `size`, `mime_type`, `version`, `is_new_version`, `workspace_id`, `folder_id`, `created_at`, `hash_verified`, `deduplicated` e `upload_method`. Envio à raiz tem `folder_id: null`.

Nome novo cria arquivo. Nome visível já existente na mesma pasta cria nova versão desse arquivo. `is_new_version` indica se a versão retornada é maior que 1. Nome de teste diferente impede que a configuração substitua o conteúdo atual de arquivo existente. Enviar não cria link para destinatários. Use uma etapa **Share Link → Create** deliberada só quando quiser compartilhar.

## Tamanho, tempo e repetições

Arquivos de até **52.428.800 bytes (50 MiB)** usam uma requisição. Binários maiores usam sessão em várias partes, enviadas em sequência com o tamanho informado na resposta do dosya. Binários armazenados no n8n são lidos como fluxo para esse envio. Dados base64 incorporados já estão em memória. Isso remove o limite de uma requisição, mas plano, espaço/chave e capacidade do host n8n ainda limitam o envio.

Requisições de envio/parte/conclusão permitem **10 minutos** cada. Requisições comuns da API usam **60 segundos**. Requisições seguras com falhas transitórias têm no máximo **3 tentativas**. Esperas por limite de requisições acima de **30 segundos** são informadas ao fluxo, sem bloquear o nó indefinidamente. Use um nó Wait ou uma política deliberada de novas tentativas para esperas maiores.

O envio em uma requisição deriva uma chave de idempotência da execução, do nó, do item, do alvo, do nome e do conteúdo. Repetir esse mesmo envio pode retornar um resultado salvo com `deduplicated: true`. Outra execução usa chave diferente. O mesmo nome pode criar nova versão. Partes podem ser repetidas com segurança, mas a inicialização ou a conclusão ambígua não é reenviada automaticamente. Em falha, o nó tenta cancelar a sessão aberta. Confira o dosya antes de repetir uma execução que excedeu o tempo. Não presuma que tempo limite significa que nenhum arquivo foi salvo.

## Corrija o campo ou resposta com falha

| Falha | Ação |
| --- | --- |
| **No workspace selected** | Escolha Workspace ou corrija o ID mapeado. **Workspace IDs start with ws_** indica IDs manuais inválidos. |
| Falta entrada binária | Execute a etapa anterior que gera o arquivo e confira Binary. Copie a propriedade para Input Data Field Name. Itens só JSON não enviam. |
| **dosya.dev did not accept the API key** | Substitua chave digitada errado, vencida ou revogada na credencial. |
| 403 com **anchored at a folder** | Use chave habilitada para API sem restrição de pasta. Essa restrição funciona por WebDAV/S3, não neste nó REST. |
| Outro 403 ou destino invisível | Confira restrição da chave ao espaço, função e acesso à pasta do membro. Mudar File Name não corrige permissão vencida. |
| 413 | Confira o limite por arquivo real do plano, espaço ou chave. Envio em várias partes não o contorna. |
| Recusa por limite de armazenamento | Libere o espaço adequado ou peça ao administrador que aumente o limite. Limite do espaço de trabalho nem sempre exige ampliar plano. |
| **dosya.dev did not open a multi-part upload** | Confira o status do serviço e tente de novo. Se persistir, guarde os detalhes da execução para suporte. |
| 429 | Siga a espera exibida, reduza fluxos simultâneos ou insira Wait entre lotes. |

## Resultado esperado

Cada item bem-sucedido gera metadados de arquivo no destino correto e pode ser comparado ao binário original. Desconectar a credencial n8n ou revogar sua chave interrompe uso futuro da API. Arquivos já enviados ficam no dosya, incluindo versões de execuções anteriores.

## Guias relacionados

- [Conecte o dosya ao n8n](/integrations/n8n-connect)
- [Monte um fluxo de trabalho no n8n](/integrations/n8n-workflow)
