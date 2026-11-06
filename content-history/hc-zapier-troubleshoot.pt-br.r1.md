---
{
  "articleId": "hc-zapier-troubleshoot",
  "locale": "pt-br",
  "revision": 1,
  "title": "Resolva problemas de automação do dosya no Zapier",
  "summary": "Investigue erros em convite, conta conectada, restrições da chave, assinatura do gatilho, amostras, mapeamento de campos, envio e repetição de uma execução do Zap.",
  "category": "troubleshooting",
  "articleSlug": "zapier",
  "status": "published",
  "lastReviewed": "2026-11-01",
  "verification": "Código-fonte revisado em 2026-10-14 com base em apps/web/src/pages/integrations/zapier.tsx; apps/web/src/lib/integrations.ts; apps/zapier/src/authentication.js; apps/zapier/src/middleware.js; apps/zapier/src/lib/hooks.js; apps/zapier/src/lib/file-row.js; apps/zapier/src/triggers/new-file.js; apps/zapier/src/triggers/new-file-in-folder.js; apps/zapier/src/creates/upload-file.js; apps/zapier/src/creates/upload-file-from-url.js; apps/zapier/src/lib/files.js; apps/zapier/src/creates/create-share-link.js. Nenhum Zap ao vivo foi publicado ou repetido. Só evidências do repositório local, sem requisição em produção.",
  "related": [
    "hc-zapier-connect",
    "hc-api-key-scopes",
    "hc-api-key-revoke"
  ],
  "keywords": [
    "erro do dosya no Zapier",
    "erro de autenticação no Zapier",
    "New File do Zapier não dispara",
    "tempo limite em Upload File do Zapier"
  ],
  "sourceRevision": 6,
  "sourceHash": "bff738a742f115f1ed783e85515130708fd3f4a02cd29d1143a1ba893d361dc6"
}
---
Abra a execução com falha no histórico do Zap e identifique a primeira etapa do dosya sem a saída esperada. Registre horário, identificação da conta conectada, campos de entrada, status e resposta sem dados sensíveis. Gatilho ausente, ação com falha e ação concluída com mapeamento errado exigem correções diferentes.

<figure class="help-screenshot"><a class="workflow-map-link" href="/screenshots/zapier-workflow-map-2026-10-14.webp" data-light-href="/screenshots/zapier-workflow-map-2026-10-14.webp" data-dark-href="/screenshots/zapier-workflow-map-2026-10-14-dark.webp"><picture class="workflow-map"><source data-theme-source="dark" media="not all" srcset="/screenshots/zapier-workflow-map-2026-10-14-dark.webp" type="image/webp" /><img src="/screenshots/zapier-workflow-map-2026-10-14.webp" alt="Diagnóstico no Zapier: conferir convite do app privado e conta conectada, abrir primeira tarefa com falha, corrigir escopo ou dados mapeados e testar uma amostra antes de publicar." width="1200" height="675" loading="lazy" decoding="async" /></picture></a><figcaption>Use o histórico do Zap para saber se o dosya não disparou, recusou autenticação, recebeu um valor mapeado errado ou concluiu antes de um tempo limite com resultado incerto. <a class="workflow-map-full" href="/screenshots/zapier-workflow-map-2026-10-14.webp" data-light-href="/screenshots/zapier-workflow-map-2026-10-14.webp" data-dark-href="/screenshots/zapier-workflow-map-2026-10-14-dark.webp">Abrir captura de tela em tamanho original</a>.</figcaption></figure>

## Etapas

O dosya é um app privado do Zapier. Entre na conta do Zapier dona do Zap, abra **Integrações → Zapier** no dosya, selecione **Abrir o convite do Zapier** e aceite o convite nessa mesma conta. A integração privada não aparece no diretório público de apps. A organização pode exigir aprovação administrativa para apps privados.

A conta conectada usa uma chave de API `dos_…` completa de **Perfil → Chaves de API**. Ela precisa de **Acesso total**, permitir **API REST** e não ter pasta de acesso restrito. Pode ser fixada em um espaço de trabalho. A identificação da conta no Zapier é o e-mail do proprietário da chave. Compare antes de substituir algo.

Use a mensagem recebida:

- Um 401 pede que o Zapier renove a autenticação. Substitua a chave vencida, revogada ou incorreta e teste a conexão.
- **This key has “…” scope. dosya needs a key with full scope to subscribe to file events. Create a full-scope key and reconnect.** indica que Read only/Upload only não cria a assinatura do gatilho.
- **This dosya API key is anchored to a folder, which cannot be used over the REST API. Create a key with no folder anchor and full scope, then reconnect.** indica uma restrição de pasta do tipo WebDAV/S3 incompatível.
- Outro 403 pode vir de protocolo, espaço de trabalho fixado, horários ativos, política de IP, participação ou função. Corrija o limite indicado, sem reconectar repetidamente.
- Um 429 aparece como erro de limitação no Zapier e usa `Retry-After` da resposta ou 60 segundos. Aguarde, sem repetir várias execuções.

Crie uma chave dedicada substituta antes de revogar a antiga se o Zap precisar continuar disponível. Remover a conexão do Zapier ou revogar a chave interrompe requisições futuras, mas não exclui arquivos ou links de compartilhamento já criados.

## Se New File não disparar

Ao ativar um Zap, o dosya cria um endpoint de webhook para esse Zap e evento. A assinatura exige acesso total e **manage_settings** no espaço de trabalho. Por isso, limites de endpoints ou recusa da função podem aparecer ao ativar o gatilho, mesmo com teste de conexão bem-sucedido.

Confirme **Workspace** do gatilho. Para **New File in Folder**, confira também **Folder**. Deixar o campo vazio faz o gatilho monitorar só a raiz do espaço de trabalho. Envie um arquivo realmente novo, com nome único, e aguarde o envio ao dosya terminar.

`New File` e `New File in Folder` ignoram de propósito substituições/novas versões (`is_new_version: true`). Reenviar para um caminho existente não é teste válido de gatilho. Amostras podem trazer arquivos recentes que já existiam. Publicar não repete essas amostras antigas.

Se **Test trigger** não trouxer um registro útil, adicione um arquivo novo inofensivo ao escopo escolhido e peça amostras de novo. A amostragem do espaço de trabalho reúne até 25 arquivos recentes, consultando raiz e até 12 pastas. Um item antigo pode não aparecer mesmo se futuros eventos ao vivo funcionarem.

## Se uma ação atingir o item errado

Confira **Data in** da etapa com falha. Mapeie **File ID** (`file_id`/`id`) ou **Folder ID** da saída do gatilho/busca, não o nome visível. Nomes podem se repetir entre pastas. Um item na raiz tem Folder ID nulo: é um local real, não dado ausente.

Em **Create Share Link**, escolha **Share a → File** ou **Folder** e mapeie o ID correspondente. **Choose a file to share.** ou **Choose a folder to share.** indica que o ID obrigatório está vazio no mapeamento. O teste cria um link de compartilhamento público real. Confira destino e validade no dosya e revogue links de teste indesejados. **Access code** é opcional, protege o acesso dos destinatários e não é a senha da conta do dosya.

## Se Upload File falhar ou exceder o tempo limite

**File** deve ser um objeto de arquivo do Zapier ou uma URL de download direto. Página de prévia/login pode responder HTTP 200 e ser enviada como HTML. Confira os bytes salvos. Informe **File name** explicitamente. Se vazio, o nome usado atualmente é `upload`.

A ação **Upload File** aceita até 52.428.800 bytes (50 MiB) e tem prazo de 30 segundos do Zapier. Use o resultado exato:

| Erro | Como resolver |
| --- | --- |
| **Could not fetch the file: the source at … answered with status …** | Atualize ou autorize a referência do arquivo de origem. Credenciais do dosya não são enviadas a esse host externo. |
| **This file is larger than 50 MB…** | Use **Upload File From URL** com origem HTTPS pública. O dosya faz essa importação de forma assíncrona. |
| **The app did not respond in-time. It may or may not have completed successfully.** | Confira pasta de destino e histórico do Zap antes de repetir. O primeiro envio pode ter sido concluído. |
| Arquivo salvo como página web | Troque a URL de prévia/login pela saída de download direto do arquivo e use outro nome de teste. |
| Recusa de armazenamento, extensão ou permissão | Corrija a política real do espaço de trabalho/chave/função e teste um item pequeno. |

A mesma execução do Zap gera uma chave de idempotência estável para Upload File. Repeti-la pode recuperar o resultado salvo. Uma nova execução tem outra identidade. Enviar o mesmo nome visível à mesma pasta cria uma versão no dosya. Use nomes específicos do evento se quiser arquivos separados.

**Upload File From URL** fica em pausa até o dosya enviar o retorno ao Zapier. Um erro no retorno assíncrono aparece como **dosya could not import that file: …**. Registre o ID da tarefa e o código de erro. Testar enquanto o Zapier carrega campos de amostra retorna uma amostra sem iniciar um download longo real. Confira separadamente uma execução publicada/ao vivo.

## Repita sem duplicar efeitos

Antes de repetir uma tarefa, busque no dosya por ID do arquivo (File ID), Share ID, ID da solicitação ou nome exato específico do evento retornado. Se o recurso existir, continue a partir da próxima etapa com falha quando o Zapier permitir. Repetir uma ação de criação pode adicionar versão, link, pasta ou solicitação.

Após corrigir, teste só a etapa do dosya com um item sem dados confidenciais. Confirme IDs de saída, confira o recurso real no dosya, ative o Zap e gere um novo evento ao vivo. Mantenha-o desligado ao corrigir mapeamento que possa afetar arquivos ou destinatários de produção.

<figure class="help-screenshot"><a href="/screenshots/zapier-setup-2026-10-10.webp"><img src="/screenshots/zapier-setup-2026-10-10.webp" alt="Configuração do Zapier em Integrações no dosya, com orientação sobre chave de API e ação de abrir o convite para restaurar uma conexão ausente do app privado." width="1160" height="800" loading="lazy" decoding="async" /></a><figcaption>Volte ao convite atual se o dosya não aparecer no seletor do Zapier. Após adicionar o app, investigue erros de conexão e tarefas no Zapier. <a href="/screenshots/zapier-setup-2026-10-10.webp">Abrir captura de tela em tamanho original</a>.</figcaption></figure>

Se o erro persistir, envie ao suporte privado nome da etapa do Zap, operação, horário/fuso, identificação da conta, ID do espaço de trabalho, nomes dos campos mapeados, status/erro e IDs de recurso/tarefa sem segredos. Oculte chaves de API, URLs privadas de compartilhamento, códigos de acesso, URLs assinadas externas e conteúdo do arquivo.

## Resultado esperado

O Zap corrigido usa conta e espaço de trabalho do dosya desejados, processa um item de teste controlado e deixa um único resultado correspondente no histórico de tarefas e no dosya.

## Guias relacionados

- [Conecte o Zapier](/integrations/zapier)
- [Escolha a permissão da chave](/developers/api-key-scopes)
- [Revogue uma chave](/developers/revoke-api-key)
