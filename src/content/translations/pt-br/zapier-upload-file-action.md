---
{
  "articleId": "hc-zapier-upload-file-action",
  "locale": "pt-br",
  "revision": 1,
  "title": "Envie um arquivo ao dosya pelo Zapier",
  "summary": "Use Upload File do dosya com uma referência de arquivo baixável, nome explícito e destino. Confira o limite de 50 MiB, saídas, novas tentativas e publicação segura do Zap.",
  "category": "integrations",
  "articleSlug": "zapier-upload-file-action",
  "status": "published",
  "lastReviewed": "2026-11-01",
  "verification": "Código-fonte revisado em 2026-10-14, sem usar conta de produção nem instalar cliente nativo. Afirmações do produto conferidas com apps/zapier/package.json, apps/zapier/src/authentication.js, apps/zapier/src/creates/upload-file.js, apps/zapier/src/creates/upload-file-from-url.js, apps/zapier/src/lib/files.js, apps/zapier/src/http.js, apps/zapier/src/lib/samples.js, apps/zapier/test/creates.upload-file.test.js, apps/api/src/lib/upload/open.ts, apps/api/src/lib/upload/finalize-session.ts, apps/api/src/lib/access/rest-scope.ts, apps/zapier/test/authentication.test.js, apps/zapier/test/connect-help.test.js, apps/web/src/lib/integrations.ts, src/lib/zapier-integration.ts, apps/help/src/content/articles/zapier-connect.md. Procedimento do cliente externo conferido com https://help.zapier.com/hc/en-us/articles/8496288813453-Send-files-in-Zap-workflows e https://docs.zapier.com/integrations/build/troubleshoot-action-timeouts. Diagramas claros e escuros representam controles e resultados documentados, sem serem capturas da interface.",
  "related": [
    "hc-zapier-connect",
    "hc-api-key"
  ],
  "keywords": [
    "Zapier enviar arquivo ao armazenamento na nuvem",
    "ação Upload File",
    "limite de envio do Zapier de 50 MB",
    "campo File name no Zapier",
    "tempo limite no Zapier"
  ],
  "sourceRevision": 6,
  "sourceHash": "02da0f69b1d55735f1d8762ba59b38eeacdd8c8717821f9b00c84fc86d339fbd"
}
---
Use **Upload File** do app **dosya** para copiar um arquivo de um gatilho ou ação anterior do Zap ao armazenamento do dosya na nuvem. A entrada **File** é uma referência de arquivo do Zapier ou uma URL baixável. Ela não é um dado binário do n8n nem texto base64 colado.

## Aceite o convite do app privado e conecte a conta

O dosya é um app privado no Zapier e não aparece na busca pública de apps. Entre na conta do Zapier que terá o fluxo de trabalho. No app web do dosya, abra **Integrações → Zapier**, selecione **Abrir o convite do Zapier** e aceite com a mesma conta do Zapier. Se sua organização restringir apps privados, peça aprovação ao administrador antes de criar o Zap. Se o dosya não aparecer no seletor de etapas, volte à página de configuração e confirme que a conta aberta no Zapier aceitou o convite.

Volte ao editor, adicione **dosya → Upload File** e conecte usando **dosya API key**. Crie a chave em [Perfil → Chaves de API](https://app.dosya.dev/profile/api): escolha **Acesso total**, ative **API REST** e deixe a restrição a pasta vazia. Restrinja a chave a um espaço de trabalho se o Zap só deva acessá-lo. Não use sua senha do dosya. A conexão recebe o email do proprietário da chave como rótulo.

O teste de autenticação exige acesso total, pois a integração também se inscreve em eventos de arquivo. O erro de escopo diz **This key has “…” scope. dosya needs a key with full scope to subscribe to file events. Create a full-scope key and reconnect.** Mesmo com uma chave Acesso total, o membro precisa de permissão de envio no destino. Restrição ao espaço de trabalho, validade e limites explícitos da chave são aplicados. Chaves WebDAV/S3 restritas a pasta não servem para esta integração REST.

<figure class="help-screenshot"><a class="workflow-map-link" href="/screenshots/zapier-upload-file-action-process-2026-10-14.webp" data-light-href="/screenshots/zapier-upload-file-action-process-2026-10-14.webp" data-dark-href="/screenshots/zapier-upload-file-action-process-2026-10-14-dark.webp"><picture class="workflow-map"><source data-theme-source="dark" media="not all" srcset="/screenshots/zapier-upload-file-action-process-2026-10-14-dark.webp" type="image/webp" /><img src="/screenshots/zapier-upload-file-action-process-2026-10-14.webp" alt="Fluxo de Upload File no Zapier: escolher File baixável, Workspace e Folder, fornecer File name e conferir File ID retornado." width="1200" height="675" loading="lazy" decoding="async" /></picture></a><figcaption>O Zapier busca a origem primeiro. File name explícito evita o padrão upload. O destino é conferido antes de publicar. <a class="workflow-map-full" href="/screenshots/zapier-upload-file-action-process-2026-10-14.webp" data-light-href="/screenshots/zapier-upload-file-action-process-2026-10-14.webp" data-dark-href="/screenshots/zapier-upload-file-action-process-2026-10-14-dark.webp">Abrir captura de tela em tamanho original</a>.</figcaption></figure>

## Etapas: configure e teste Upload File

1. Teste um gatilho ou uma ação que forneça arquivos com um arquivo novo sem dados confidenciais. Confira uma referência real de arquivo ou URL de download direto na amostra. Páginas de prévia, login ou compartilhamento comum podem retornar HTML em vez do arquivo desejado.
2. Adicione **dosya → Upload File** e selecione a conta conectada. Configure os campos abaixo.

| Campo da ação | O que selecionar |
| --- | --- |
| **Workspace** (obrigatório) | O espaço de trabalho desejado na lista disponível da conta. |
| **Folder** (opcional) | Uma pasta nesse espaço de trabalho. Deixe vazio para usar a raiz. |
| **File** (obrigatório) | A referência de arquivo da etapa anterior ou uma URL que o Zapier consiga baixar sem login interativo. |
| **File name** (opcional) | Um nome explícito com extensão, como `zap-proof-20261014.pdf`. |

3. Use um File name único na primeira conferência. A dica diz que o nome de entrada é mantido, mas a ação atual usa **upload** por padrão se File name ficar vazio. Mapeie o nome da origem ou digite um para preservar a extensão e o tipo.
4. Execute o teste da ação uma vez. Leia **File ID**, **File name**, **Size in bytes** e **Folder ID**. Confira o arquivo no dosya antes de repetir.
5. Confira os filtros do gatilho e ações seguintes do Zap inteiro. Publique ou ative só após confirmar o destino real e o comportamento em execuções repetidas. Um teste de configuração bem-sucedido já grava um arquivo real. Publicar não desfaz isso.

O Zapier converte objetos de arquivo em URLs para a ação. A integração do dosya baixa a origem sem enviar sua chave de API do dosya ao host externo e depois envia os dados recebidos. A URL pública deve retornar conteúdo diretamente e continuar válida quando o Zap for executado. Atualize os dados antigos de teste que usam referências com validade limitada. Evite links que exigem cookies do navegador. Use a saída de arquivo ou download do app de origem. Uma página de login ou prévia com HTTP 200 ainda pode ser salva como arquivo. Confira o conteúdo, além do status de sucesso.

## Confira o resultado e o mapeamento seguinte

O resultado inclui `id`, `file_id`, `name`, `size` e `folder_id`. `file_id` repete `id`. Os campos selecionáveis mostram File ID, File name, Size in bytes e Folder ID. Um envio à raiz tem Folder ID nulo. A ação não retorna `version` nem uma referência `file` carregada sob demanda para outro app baixar. Não mapeie esses campos da amostra. Use File ID em outra ação do dosya para operar no arquivo salvo.

Abra **Arquivos** no espaço de trabalho escolhido, encontre a pasta e confira o nome e o tamanho exatos. Baixe o arquivo de amostra para confirmar o conteúdo. Upload File não cria link de compartilhamento público. Destinatários não recebem nada sem outra etapa que envie ou compartilhe o arquivo de propósito.

## Limites e novas tentativas de envio

A ação aceita até **52.428.800 bytes (50 MiB)**. A mensagem diz **50 MB**. O tamanho declarado da origem é conferido antes de guardar os dados na memória, e o tamanho real baixado também é verificado. Sem Content-Length ou com resposta descomprimida, a medida vem dos bytes reais. Para arquivos maiores, escolha **Upload File From URL**, que importa no dosya sem passar o arquivo por esta ação. Armazenamento do plano e políticas de envio continuam valendo para a importação.

Ações do Zapier têm prazo de **30 segundos**. Mesmo abaixo do limite, um arquivo pode exceder esse prazo se o download e o envio demorarem. Após **The app did not respond in-time. It may or may not have completed successfully.**, confira o dosya e o histórico antes de repetir. Uma chave de idempotência por execução permite reutilizar o resultado salvo ao tentar o mesmo envio de novo. Uma nova execução é distinta. Não presuma que uma repetição intencional reutilize a identidade original. Se já existir o mesmo nome visível na pasta, o dosya grava nova versão em vez de outro arquivo de mesmo nome. Use nomes estáveis para versionar ou específicos do evento para arquivos separados.

Uma chave revogada não autoriza execuções futuras. Remover uma conta conectada não exclui arquivos já salvos. Atualizações com o mesmo nome mudam o conteúdo atual. Teste em uma pasta dedicada antes de mapear nomes de produção.

## Recupere um teste com falha

| Falha | Recuperação |
| --- | --- |
| **Could not fetch the file: the source at … answered with status …** | Corrija a URL ou acesso à origem, ou atualize a referência. Respostas 404/500 são recusadas antes do envio ao dosya. |
| Arquivo contém uma página web | Troque a URL de prévia ou login por uma saída direta de arquivo e confira com um novo nome de teste. HTTP 200 sozinho não comprova conteúdo correto. |
| **This file is larger than 50 MB, which is the limit for the Upload File action.** | Use Upload File From URL. Confirme o acesso à origem pelo serviço de importação e capacidade do plano. |
| Falha de autenticação ou mensagem de acesso total | Reconecte com uma chave de API Acesso total completa e válida, sem restrição a pasta. |
| Workspace/Folder ausente ou 403 | Confira o email, restrição ao espaço de trabalho e permissões do membro. Recarregue as opções. Não escolha pasta de nome parecido em outro espaço de trabalho. |
| Recusa de armazenamento ou política de arquivos | Resolva o limite real da conta, espaço de trabalho ou chave indicado na resposta antes de repetir. |
| Tempo limite | Confira se já houve gravação do arquivo ou da versão. Use uma origem menor ou mais rápida, ou ação assíncrona de URL. |

## Resultado esperado

O teste retorna um File ID real de um arquivo cujos dados correspondem à origem e que está na pasta do dosya escolhida. Após publicar, acompanhe a primeira execução real e os nomes e versões antes de confiar em envios sem supervisão.

## Guias relacionados

- [Conecte o Zapier](/integrations/zapier)
- [Gerencie chaves de API](/developers/api-key)
