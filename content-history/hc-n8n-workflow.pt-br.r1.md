---
{
  "articleId": "hc-n8n-workflow",
  "locale": "pt-br",
  "revision": 1,
  "title": "Monte um fluxo seguro de arquivos no n8n",
  "summary": "Mapeie uma operação do dosya com os rótulos reais do nó, teste os dados de arquivo retornados e considere versões de envios, tempo entre tentativas e links duplicados.",
  "category": "integrations",
  "articleSlug": "n8n-workflow",
  "status": "published",
  "lastReviewed": "2026-11-01",
  "verification": "Código-fonte revisado localmente em 2026-10-14: apps/n8n/nodes/Dosya/Dosya.node.ts, apps/n8n/nodes/Dosya/actions.ts, apps/n8n/nodes/Dosya/methods.ts, apps/n8n/nodes/Dosya/transport.ts, apps/n8n/test/actions.test.mts, apps/n8n/test/transport.test.mts, apps/n8n/examples/01-archive-gmail-attachments.json, apps/n8n/examples/02-store-and-share-pdf.json, apps/n8n/examples/03-create-client-folder.json e apps/n8n/README.md. Comportamento do nó e testes HTTP simulados conferidos localmente. Nenhum fluxo ativado nem arquivo ou link de compartilhamento de produção criado.",
  "related": [
    "hc-n8n-connect",
    "hc-webhook-events",
    "hc-upload-files"
  ],
  "keywords": [
    "fluxo de trabalho n8n",
    "automação de arquivos",
    "envio com n8n",
    "envio de arquivo"
  ],
  "sourceRevision": 6,
  "sourceHash": "54985d53004fb4f869e195055a9099d5ec502b6080774bd1f1d51e7a120b8f31"
}
---
Monte um fluxo do dosya com uma operação explícita e confira uma execução manual antes de ativar. O nó comunitário tem ações, mas não tem um gatilho do dosya. O fluxo começa com um gatilho do n8n ou um aplicativo anterior.

<figure class="help-screenshot"><a class="workflow-map-link" href="/screenshots/n8n-workflow-workflow-map-2026-10-14.webp" data-light-href="/screenshots/n8n-workflow-workflow-map-2026-10-14.webp" data-dark-href="/screenshots/n8n-workflow-workflow-map-2026-10-14-dark.webp"><picture class="workflow-map"><source data-theme-source="dark" media="not all" srcset="/screenshots/n8n-workflow-workflow-map-2026-10-14-dark.webp" type="image/webp" /><img src="/screenshots/n8n-workflow-workflow-map-2026-10-14.webp" alt="Mapa seguro de automação de arquivos n8n: saída do gatilho, seleção do alvo dosya, execução manual, conferência da saída e ativação." width="1200" height="675" loading="lazy" decoding="async" /></picture></a><figcaption>Use uma entrada descartável para comprovar mapeamento do campo binário, destino e efeito antes de deixar o gatilho rodar sem supervisão. <a class="workflow-map-full" href="/screenshots/n8n-workflow-workflow-map-2026-10-14.webp" data-light-href="/screenshots/n8n-workflow-workflow-map-2026-10-14.webp" data-dark-href="/screenshots/n8n-workflow-workflow-map-2026-10-14-dark.webp">Abrir captura de tela em tamanho original</a>.</figcaption></figure>

## Escolha a operação com cuidado

| Recurso e operação | Entrada e efeito |
| --- | --- |
| **File → Upload** | Lê um campo binário recebido, usa `data` por padrão e armazena em **Workspace** e **Folder** selecionados. Arquivo de mesmo nome nessa pasta recebe nova versão. |
| **File → Download** | Usa um ID de arquivo selecionado ou mapeado e grava os bytes em **Output Data Field Name** para os próximos nós. |
| **File → Get Many** | Lista uma pasta ou **Workspace Root**. **Return All** percorre páginas. Sem ele, **Limit** usa `50` por padrão. |
| **Folder → Create** | Cria a pasta com o nome informado dentro de **Parent Folder** ou retorna a existente. Substituição opcional de barras mantém nomes como `A/B` em uma só pasta. |
| **Share Link → Create** | Cria link público novo de arquivo ou pasta, opcionalmente com validade, código de acesso de pelo menos **8 caracteres** e **View Only**. Cada chamada bem-sucedida cria outro link. |

Use **From List** para configurar um destino fixo. Use **By ID** ou uma expressão quando um nó anterior fornecer um ID. O identificador é mais estável que o nome exibido.

## Etapas

1. Crie um fluxo n8n e adicione um gatilho manual ou específico de aplicativo. Busque um item descartável para tornar seus campos JSON e binários visíveis.
2. Adicione **dosya.dev**, escolha **Resource** e **Operation** desejados e selecione a credencial exclusiva **dosya.dev API**.
3. Defina o destino em **Workspace** e **Folder**. A seleção vazia de pasta ou **Workspace Root** aponta ao nível superior. Para baixar e compartilhar, basta um ID de alvo mapeado. **Workspace** serve só para navegar nos seletores dessas ações.
4. Para **Upload**, confira a aba **Binary** do nó anterior e informe seu campo em **Input Data Field Name**. Valores comuns são `data` e nomes de anexos Gmail, como `attachment_0`. Deixe **File Name** vazio para manter o nome recebido ou mapeie uma substituição intencional.
5. Execute só o nó do dosya. Confira a saída antes de conectar etapas posteriores. Upload retorna `id`, `name`, `size`, `mime_type`, `version`, `is_new_version`, `workspace_id`, `folder_id`, `created_at`, `hash_verified`, `deduplicated` e `upload_method`.
6. Adicione ramificações ou um fluxo de erro para operações recusadas. Não inclua credenciais ou conteúdo de arquivos nas mensagens. Guarde o status HTTP, a mensagem do dosya e o ID de execução n8n.
7. Teste a mesma entrada de novo só após conferir as regras de efeitos abaixo. Confirme o resultado na pasta desejada do dosya e ative o fluxo.

<figure class="help-screenshot"><a href="/screenshots/zapier-setup-2026-10-10.webp"><img src="/screenshots/zapier-setup-2026-10-10.webp" alt="Tela de configuração Zapier do dosya em comparação com os controles Resource e Operation do nó do dosya no n8n." width="1160" height="800" loading="lazy" decoding="async" /></a><figcaption>Esta captura é do Zapier. Monte o fluxo n8n no editor dele com um nó **dosya.dev** e confira a saída do nó no registro da execução. <a href="/screenshots/zapier-setup-2026-10-10.webp">Abrir captura de tela em tamanho original</a>.</figcaption></figure>

## Resultado esperado

A execução manual muda só o destino selecionado e retorna identificadores para mapear nas etapas seguintes. Num envio, `hash_verified: true` confirma que o SHA-256 dos bytes corresponde ao fornecido. `is_new_version: true` identifica uma versão de mesmo nome e `deduplicated: true` identifica repetição de requisição idempotente nessa execução.

A criação de uma pasta retorna `created: false` se reutilizou uma existente de mesmo nome. A criação de um compartilhamento retorna `url`, `target_type`, `target_id`, `expires_at`, `view_only`, `access_code_required`, `access_mode` e `created_at`. Envie o link retornado só após conferir o alvo e as restrições.

## Tempo, tentativas e efeitos de repetição

- Arquivos de até **50 MiB** (**52.428.800 bytes**) usam uma requisição de envio com soma de verificação e tempo limite de **10 minutos**. Arquivos maiores usam partes de **10 MiB** (**10.485.760 bytes**) e são finalizados após o sucesso de todas as partes.
- Requisições comuns usam tempo limite de **60 segundos**. Em `429`, o nó respeita `Retry-After` de até **30 segundos** e para após **3 tentativas no total**.
- Leituras autenticadas, incluindo o pedido de URL assinada de download de curta duração, criação de pastas e partes de envio podem ser repetidas após uma conexão interrompida ou respostas `502`, `503` ou `504`. A busca separada de bytes dessa URL tem tempo limite de **10 minutos** e nenhuma repetição interna. Confira a falha e execute o nó de novo. Criar pasta é seguro de repetir, pois o servidor reutiliza nome existente.
- Um envio em uma requisição tem chave de idempotência derivada de execução, nó, destino, nome e conteúdo. **Retry On Fail** do n8n nessa execução pode receber o envio concluído em vez de gravar duas vezes.
- **Create Share Link** não é repetido após falha de rede ambígua. Confira o dosya antes de executar de novo: outra tentativa pode gerar um segundo link ativo.
- Executar todo o fluxo de novo cria outra execução. Envio repetido de mesmo nome vira nova versão, e a etapa de compartilhar repetida cria outra URL.

Ativar faz eventos futuros do gatilho terem efeitos externos. Enviar ou criar pasta pode mudar o estado compartilhado do espaço de trabalho. Destinatários podem abrir a URL até vencer ou ser revogada. Desativar o fluxo interrompe novas execuções n8n, mas não remove arquivos, versões, pastas ou links já criados.

## Falhas comuns

- **No workspace selected**, **No file selected** ou **No folder selected** indica seletor obrigatório resolvido como vazio. Confira a expressão com o item que falhou.
- **The folder name is empty** indica que o nome ou expressão não tinha segmento utilizável.
- **The access code is shorter than 8 characters** aparece antes da requisição de compartilhar. Aumente o código do destinatário.
- Um `401` vira **dosya.dev did not accept the API key**. Substitua credencial vencida, revogada ou digitada errado.
- Um `403` pode indicar escopo da chave, permissão do membro, restrição a um espaço de trabalho ou restrição incompatível a uma pasta. Siga a mensagem específica do servidor em vez de ampliar todas as restrições.
- Um `404` pode indicar ID errado, item excluído ou na lixeira, ou invisível para a chave.
- Um `413` indica arquivo acima do limite por arquivo do plano, espaço de trabalho ou chave de API. Erros de capacidade direcionam o proprietário à cobrança ou o administrador ao limite configurado do espaço.

## Guias relacionados

- [Conecte o n8n](/integrations/n8n-connect)
- [Escolha eventos de webhook](/developers/webhook-events)
- [Envie arquivos](/uploading/files-and-folders)
