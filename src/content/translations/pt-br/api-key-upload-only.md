---
{
  "articleId": "hc-api-key-upload-only",
  "locale": "pt-br",
  "revision": 1,
  "title": "Crie uma chave de API do dosya só para envio",
  "summary": "Crie uma chave REST Somente envio, conclua a transferência de arquivos sem acesso à listagem e confira o resultado pela resposta ou por outra visualização confiável.",
  "category": "developers",
  "articleSlug": "api-key-upload-only",
  "status": "published",
  "lastReviewed": "2026-11-01",
  "verification": "Revisado localmente em 2026-10-15 com base em apps/api/src/lib/access/rest-scope.ts, apps/api/src/lib/upload/init-gates.ts, apps/api/src/lib/upload/upload-page-gate.unit.test.ts, apps/api/src/pages/api/upload/init.ts, apps/api/src/pages/api/upload/[sessionId]/status.ts, apps/api/src/pages/api/upload/[sessionId]/complete.ts, apps/api/src/pages/api/folders/index.ts e apps/web/src/lib/api-keys.ts. Status em produção: os testes de transação e recusa de Somente envio ainda não foram repetidos ao vivo.",
  "related": [
    "hc-api-key",
    "hc-api-key-scopes"
  ],
  "keywords": [
    "chave de API só para envio",
    "operações com chaves de API",
    "ajuda do dosya",
    "API de armazenamento na nuvem"
  ],
  "sourceRevision": 5,
  "sourceHash": "044a824191533f00ef2040c21cec6d811b506e99344750ca3350f931bcd722be"
}
---
Uma credencial REST **Somente envio** permite criar pastas e executar uma transação de envio, incluindo a requisição de status. A mesma chave não permite listar o arquivo depois.

<figure class="help-screenshot"><a class="workflow-map-link" href="/screenshots/api-key-upload-only-help-workflow-2026-10-14.webp" data-light-href="/screenshots/api-key-upload-only-help-workflow-2026-10-14.webp" data-dark-href="/screenshots/api-key-upload-only-help-workflow-2026-10-14-dark.webp"><picture class="workflow-map"><source data-theme-source="dark" media="not all" srcset="/screenshots/api-key-upload-only-help-workflow-2026-10-14-dark.webp" type="image/webp" /><img src="/screenshots/api-key-upload-only-help-workflow-2026-10-14.webp" alt="Quatro painéis: criar chave REST Somente envio, iniciar transferência com nome único, salvar o comprovante de conclusão e confirmar a recusa de GET files." width="1200" height="675" loading="lazy" decoding="async" /></picture></a><figcaption>Quatro painéis: criar chave REST Somente envio, iniciar transferência com nome único, salvar o comprovante de conclusão e confirmar a recusa de GET files. <a class="workflow-map-full" href="/screenshots/api-key-upload-only-help-workflow-2026-10-14.webp" data-light-href="/screenshots/api-key-upload-only-help-workflow-2026-10-14.webp" data-dark-href="/screenshots/api-key-upload-only-help-workflow-2026-10-14-dark.webp">Abrir captura de tela em tamanho original</a>.</figcaption></figure>

## Configuração compatível

O cartão de permissão diz **Permite adicionar novos arquivos, mas não ler nem excluir os que já existem.** Selecione a interface **API REST** e fixe um espaço de trabalho quando possível. Definir uma pasta de acesso restrito bloqueia REST por completo. Escolha o destino com `folder_id` no corpo de cada requisição de início de envio.

Um envio REST comum exige tanto `upload_files` quanto `access_upload` na função do espaço de trabalho. Só SFTP dispensa `access_upload`, pois `access_sftp` controla esse gateway. Criar uma pasta de destino também exige `create_folders`.

## Etapas

1. Abra **Perfil → Chaves de API**, pressione **Criar chave de API**, dê à chave um nome que identifique a tarefa de entrada de arquivos e escolha **Somente envio**.
2. Em **Restrições e validade**, ative **API REST**, fixe o espaço de trabalho de destino e não defina uma pasta de acesso restrito.
3. Gere a chave, cujo segredo é exibido uma única vez. Inicie um teste pequeno com nome único usando `POST /api/upload/init` e o `folder_id` desejado.
4. Envie os bytes pelas URLs retornadas para PUT único ou envio em várias partes, e guarde o `file.id` e o `size_bytes` real da resposta de conclusão.
5. Tente `GET /api/files?workspace_id=wks_…` com a credencial de envio e confirme que recebe a recusa por escopo, em vez de uma listagem.
6. Confira o novo arquivo pelo comprovante de conclusão, pela interface do dosya ou por outra credencial confiável de leitura. Revogue a chave de teste se ela for descartável.

## Operações permitidas e recusadas

Todas as rotas sob o prefixo `/api/upload` exigem capacidade de gravação, inclusive a rota GET de status. Assim, a chave que criou a sessão pode retomá-la. `POST /api/folders` também exige gravação. Leituras comuns, movimentações, exclusões e alterações de gerenciamento não fazem parte de Somente envio.

A listagem recusada informa `This credential's scope is 'upload' and cannot perform GET /api/files`. Regras de interface, espaço de trabalho fixado, função, tamanho, cota, extensão, bloqueio e simultaneidade podem recusar o envio antes, com mensagens próprias.

Um arquivo ativo com o mesmo nome pode receber uma nova versão na conclusão. Use um nome de destino único para criar apenas arquivos novos. A conclusão efetiva o armazenamento e os metadados do arquivo. Para remover o resultado depois, use o fluxo de trabalho normal da lixeira.

## Resultado esperado

O comprovante do envio identifica o arquivo armazenado, o destino é conferido por uma visualização independente e a mesma chave recebe 403 ao tentar listar os arquivos do espaço de trabalho.

<figure class="help-screenshot"><a href="/screenshots/developer-api-overview-2026-10-13.webp"><img src="/screenshots/developer-api-overview-2026-10-13.webp" alt="Referência para criar chave de API só de envio: visão geral da API REST do dosya com links Get API Key e View SDKs." width="1200" height="630" loading="lazy" decoding="async" /></a><figcaption>Referência para criar chave de API só de envio: visão geral da API REST do dosya com links Get API Key e View SDKs. <a href="/screenshots/developer-api-overview-2026-10-13.webp">Abrir captura de tela em tamanho original</a>.</figcaption></figure>

## Guias relacionados

- [Crie uma chave de API](/developers/api-key)
- [Escolha escopos da chave](/developers/api-key-scopes)
