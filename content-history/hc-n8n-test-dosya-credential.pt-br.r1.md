---
{
  "articleId": "hc-n8n-test-dosya-credential",
  "locale": "pt-br",
  "revision": 1,
  "title": "Teste uma credencial do dosya no n8n",
  "summary": "Crie e teste no n8n uma credencial de API do dosya com acesso total, sem restrição a uma pasta. Distinga falhas de escopo e confirme o proprietário e o alcance nos espaços de trabalho.",
  "category": "integrations",
  "articleSlug": "n8n-test-dosya-credential",
  "status": "published",
  "lastReviewed": "2026-11-01",
  "verification": "Código-fonte revisado localmente em 2026-10-14: apps/n8n/credentials/DosyaApi.credentials.ts, apps/n8n/nodes/Dosya/transport.ts, apps/n8n/test/package.test.mts, apps/n8n/test/transport.test.mts e apps/web/src/components/api-keys/create-key-dialog.tsx. O comportamento de “Teste uma credencial do dosya no n8n” não foi exercitado em produção. Esta revisão aguarda publicação.",
  "related": [
    "hc-n8n-connect",
    "hc-n8n-workflow"
  ],
  "keywords": [
    "testar credencial do dosya no n8n",
    "detalhes de operações do fluxo n8n",
    "ajuda do dosya",
    "integração com armazenamento na nuvem"
  ],
  "sourceRevision": 5,
  "sourceHash": "9644675e69bb8f452ebd21b4924e1754f8e9d01be59e287f12d5b2580d4626ef"
}
---
A credencial do n8n armazena um único campo secreto, **API Key**, e o envia como token Bearer a `https://api.dosya.dev`. O teste chama `GET /api/me`. Mesmo com uma resposta HTTP bem-sucedida, o teste ainda pode falhar se a chave for só de leitura.


<figure class="help-screenshot"><a class="workflow-map-link" href="/screenshots/n8n-test-dosya-credential-help-workflow-2026-10-14.webp" data-light-href="/screenshots/n8n-test-dosya-credential-help-workflow-2026-10-14.webp" data-dark-href="/screenshots/n8n-test-dosya-credential-help-workflow-2026-10-14-dark.webp"><picture class="workflow-map"><source data-theme-source="dark" media="not all" srcset="/screenshots/n8n-test-dosya-credential-help-workflow-2026-10-14-dark.webp" type="image/webp" /><img src="/screenshots/n8n-test-dosya-credential-help-workflow-2026-10-14.webp" alt="Fluxo de quatro etapas: criar chave de API para n8n, copiar segredo exibido uma vez, testar credencial dosya.dev API e conferir a lista Workspace." width="1200" height="675" loading="lazy" decoding="async" /></picture></a><figcaption>Fluxo de quatro etapas: criar chave de API para n8n, copiar segredo exibido uma vez, testar credencial dosya.dev API e conferir a lista Workspace. <a class="workflow-map-full" href="/screenshots/n8n-test-dosya-credential-help-workflow-2026-10-14.webp" data-light-href="/screenshots/n8n-test-dosya-credential-help-workflow-2026-10-14.webp" data-dark-href="/screenshots/n8n-test-dosya-credential-help-workflow-2026-10-14-dark.webp">Abrir captura de tela em tamanho original</a>.</figcaption></figure>

## Etapas

1. No dosya, abra **Perfil → Chaves API** e escolha **Criar chave de API**. Dê à chave um nome que identifique esta instância do n8n.
2. Escolha **Acesso total**, habilite REST/API e deixe vazia a restrição a uma pasta. Restrinja a um espaço de trabalho caso o fluxo não deva alcançar os outros espaços de que o proprietário é membro.
3. Gere a chave e copie o segredo completo uma única vez. Não informe sua senha do dosya no n8n.
4. Em Credentials, no n8n, crie **dosya.dev API**, cole o segredo em **API Key** e execute **Test connection**.
5. Trate **This key is read-only. Uploads, folders and share links need a key with Full access scope.** como falha de credencial neste pacote, mesmo que `/api/me` tenha sido legível.
6. Adicione um nó do dosya, selecione a credencial e abra uma lista Workspace. Confirme que o espaço esperado aparece antes de salvar o fluxo de produção.

Uma chave só de envio não passa no teste autenticado de `/api/me`. Uma chave restrita a uma pasta é inadequada para este nó REST e retorna 403 com uma explicação para criar uma chave sem essa restrição. Revogação ou vencimento invalida requisições posteriores, mesmo que o n8n ainda armazene a credencial.


<figure class="help-screenshot"><a href="/screenshots/n8n-integration-overview-2026-10-13.webp"><img src="/screenshots/n8n-integration-overview-2026-10-13.webp" alt="Referência de “Teste uma credencial do dosya no n8n”: visão geral da integração n8n do dosya." width="1200" height="630" loading="lazy" decoding="async" /></a><figcaption>Referência de “Teste uma credencial do dosya no n8n”: visão geral da integração n8n do dosya. <a href="/screenshots/n8n-integration-overview-2026-10-13.webp">Abrir captura de tela em tamanho original</a>.</figcaption></figure>

## Resultado esperado

O n8n aceita a credencial e o nó do dosya carrega o espaço de trabalho desejado. As gravações ficam limitadas pela restrição da chave a esse espaço e pelas permissões do membro. O segredo continua oculto na interface da credencial.

**dosya.dev did not accept the API key** indica valor digitado errado, vencido ou revogado. Uma mensagem de escopo exige gerar outra chave com acesso total. Mudar só o nome da credencial no n8n não muda as permissões.

## Guias relacionados

- [Conecte o dosya ao n8n](/integrations/n8n-connect)
- [Monte um fluxo de trabalho no n8n](/integrations/n8n-workflow)
