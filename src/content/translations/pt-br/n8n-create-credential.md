---
{
  "articleId": "hc-n8n-create-credential",
  "locale": "pt-br",
  "revision": 1,
  "title": "Crie uma credencial do dosya no n8n",
  "summary": "Crie uma chave REST de acesso total exclusiva, salve no n8n o segredo exibido uma única vez e resolva falhas exatas do teste de credencial sem expor sua senha.",
  "category": "integrations",
  "articleSlug": "n8n-create-credential",
  "status": "published",
  "lastReviewed": "2026-11-01",
  "verification": "Código-fonte revisado localmente em 2026-10-14: apps/n8n/credentials/DosyaApi.credentials.ts, apps/n8n/nodes/Dosya/transport.ts, apps/n8n/test/package.test.mts, apps/n8n/test/transport.test.mts, apps/n8n/README.md, apps/web/src/components/api-keys/create-key-dialog.tsx, apps/web/src/components/api-keys/api-keys-section.tsx, apps/api/src/pages/api/me/api-keys/index.ts, apps/api/src/pages/api/me/api-keys/[id].ts, apps/api/src/pages/api/me/api-keys/index.refusal.unit.test.ts, apps/api/src/lib/api-key-limits.ts e apps/api/src/lib/kv-cache.ts. Conferidos testes do pacote com requisições simuladas, contratos das credenciais e comportamento do cache após revogação. Nenhuma chave criada e nenhuma chamada à API de produção.",
  "related": [
    "hc-zapier-connect",
    "hc-n8n-connect"
  ],
  "keywords": [
    "criar credencial n8n",
    "automação com Zapier e n8n",
    "ajuda do dosya",
    "integração com armazenamento na nuvem"
  ],
  "sourceRevision": 5,
  "sourceHash": "2fc96c4d0239d32c1e9e72775f082d00afc00e288f48fc955a0f0368c60c4bef"
}
---
O nó comunitário do dosya tem um único campo obrigatório de credencial: **API Key**. Ele armazena um token `dos_…` do dosya como valor de senha, o envia como `Authorization: Bearer` somente para `https://api.dosya.dev` e testa com `GET /api/me`.

<figure class="help-screenshot"><a href="/screenshots/n8n-create-credential-help-workflow-2026-10-14.webp"><img src="/screenshots/n8n-create-credential-help-workflow-2026-10-14.webp" alt="Fluxo da credencial: gerar chave REST exclusiva no dosya, salvar e testar como credencial dosya.dev API no n8n." width="1200" height="675" loading="lazy" decoding="async" /></a><figcaption>Crie a chave no dosya, guarde o valor exibido uma única vez e cole no único campo secreto da credencial n8n. <a href="/screenshots/n8n-create-credential-help-workflow-2026-10-14.webp">Abrir captura de tela em tamanho original</a>.</figcaption></figure>

## Antes de criar a credencial

- Instale ou selecione antes o nó comunitário `n8n-nodes-dosya`. A versão do pacote no repositório é **0.1.1**, compilada e testada com n8n **2.42** (`n8n-workflow` 2.42.4) e Node.js **22**.
- Use uma chave separada com nome que identifique o n8n para a rotação não interromper outra ferramenta. O plano grátis permite **3** chaves de API por usuário. Todas as contas têm limite máximo de **20**, e chaves vencidas contam até serem revogadas.
- Prepare o armazenamento criptografado de credenciais do n8n antes de gerar o token. O dosya só exibe a chave de API completa uma vez.
- O nó atual exige **Acesso total** para o conjunto completo de operações. Uma chave só de leitura se autentica, mas não atende à regra da credencial. Uma chave só de envio não passa no teste da conta nem realiza leituras.

## Etapas

1. No dosya, abra o menu da conta, selecione **Perfil**, escolha **Chaves API** e selecione **Criar chave de API**.
2. Em **Para que serve?**, informe um nome para identificar a chave, como `n8n production uploads`. O máximo é **64 caracteres**.
3. Em **O que ela pode fazer?**, escolha **Acesso total**. Em **Restrições e validade**, defina **Protocolos** como **Somente os que eu escolher** e marque **API REST**.
4. Se quiser limitar a credencial, selecione um **Espaço de trabalho**. Deixe a restrição a uma pasta vazia: chaves restritas a uma pasta só são aceitas por WebDAV e S3, por isso o nó REST do n8n as recusa.
5. Defina a validade e os controles de IP, horário ou uso que o host do n8n consiga cumprir. Restringir a um espaço de trabalho limita a chave, sem ampliar as permissões da função do proprietário nesse espaço.
6. Selecione **Gerar chave**, copie o token completo do diálogo **is ready** e guarde em local privado antes de selecionar **Fechar**.
7. No n8n, crie uma credencial do tipo **dosya.dev API**. Cole o token em **API Key**. Nunca informe sua senha da conta no dosya nesse campo.
8. Salve a credencial e execute o teste de credencial do n8n. O teste chama `https://api.dosya.dev/api/me` imediatamente e envia a versão do nó em `User-Agent`.

<figure class="help-screenshot"><a href="/screenshots/zapier-integration-overview-2026-10-13.webp"><img src="/screenshots/zapier-integration-overview-2026-10-13.webp" alt="Visão geral do Zapier no dosya que distingue sua configuração da credencial dosya.dev API exigida pelo nó comunitário do n8n." width="1200" height="630" loading="lazy" decoding="async" /></a><figcaption>Esta tela do Zapier não cria um segredo para n8n. Gere a chave REST em Perfil e salve em uma credencial **dosya.dev API**. <a href="/screenshots/zapier-integration-overview-2026-10-13.webp">Abrir captura de tela em tamanho original</a>.</figcaption></figure>

## Resultado esperado

O n8n informa que a verificação foi bem-sucedida e a credencial salva fica disponível para os nós do dosya. O teste comprova a aceitação da chave e o acesso total. Não comprova que todo espaço de trabalho, pasta, limite do plano ou função de membro permita uma ação posterior.

No dosya, a linha da chave mostra nome, **Acesso total**, **API REST**, alcance, validade e último uso. O n8n armazena o segredo. O dosya guarda só um identificador parcial e não pode exibir o token completo de novo.

## Falhas exatas e recuperação

| Resultado | O que mudar |
| --- | --- |
| **This key is read-only. Uploads, folders and share links need a key with Full access scope.** | Crie outra chave com acesso total. Mudar o n8n não amplia a chave existente. |
| **dosya.dev did not accept the API key** | Confira se o token foi cortado, revogado ou venceu. Gere outro se perdeu o valor exibido uma única vez. |
| **This API key is anchored at a folder and can only be used over WebDAV or the S3 gateway** | Recrie sem restrição a uma pasta. Restringir a um espaço de trabalho é compatível com este nó. |
| **The free plan allows 3 API keys. Delete one or upgrade for more.** | Revogue uma chave sem uso ou vencida antes de gerar outra. |
| **Maximum of 20 API keys reached** | Remova uma credencial obsoleta da lista da conta. |
| **Name must be 64 characters or less** | Encurte **Para que serve?** e envie de novo. |

Revogar a chave é irreversível. Uma consulta bem-sucedida da chave de API pode ficar em cache por até **5 minutos**, incluindo **30 segundos** na memória da instância isolada. Crie e valide a substituta, atualize os fluxos afetados, revogue a antiga e teste de novo após cinco minutos. Se um token aparecer em registros, capturas de tela ou dados do fluxo, faça a rotação em vez de só excluir a cópia exposta.

## Guias relacionados

- [Conecte o Zapier](/integrations/zapier)
- [Conecte o n8n](/integrations/n8n-connect)
