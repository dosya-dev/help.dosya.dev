---
{
  "articleId": "hc-webdav-clear-stale-credentials",
  "locale": "pt-br",
  "revision": 1,
  "title": "Limpe credenciais desatualizadas do WebDAV",
  "summary": "Remova um login WebDAV antigo do dosya do armazenamento de credenciais do cliente ou sistema operacional e reconecte com o email e a chave de API corretos, com segurança.",
  "category": "integrations",
  "articleSlug": "webdav-clear-stale-credentials",
  "status": "published",
  "lastReviewed": "2026-11-01",
  "verification": "Código-fonte revisado localmente em 2026-10-14: apps/web/src/pages/integrations/webdav.tsx, apps/web/src/lib/integrations.ts, apps/api/src/lib/webdav/auth.ts, apps/api/src/pages/webdav/[...path].ts e apps/web/src/components/api-keys/api-keys-section.tsx. Diálogos de credenciais do sistema e autenticação em produção não foram testados. Verificação restrita em 2026-10-23: interpretPath em apps/api/src/lib/webdav/views.ts e apps/api/src/lib/webdav/methods/propfind.ts conferidos. Uma montagem restrita a pasta expõe a pasta permitida diretamente, sem a coleção virtual All. Etapa de verificação de item conhecido qualificada para cada tipo de raiz. Data da revisão completa original mantida. Nenhuma montagem em produção.",
  "related": [
    "hc-webdav-connect",
    "hc-webdav-lock-permission-errors"
  ],
  "keywords": [
    "limpar credenciais antigas do WebDAV",
    "detalhes de confiabilidade da conexão WebDAV",
    "ajuda do dosya",
    "integração com armazenamento na nuvem"
  ],
  "sourceRevision": 6,
  "sourceHash": "4849289e95a3ebd7fc85318d8983833daceb5ad343c77d87cfd2aa59df826841"
}
---
Um cliente WebDAV pode continuar enviando uma senha antiga após você atualizar a montagem visível. O dosya usa autenticação HTTP Basic: o usuário deve ser o email do proprietário da chave de API, sem diferenciar maiúsculas de minúsculas, e a senha deve ser uma chave `dos_…` completa e válida. Senha da conta, prefixo mascarado, chave revogada ou de outro email recebem **401 Unauthorized**.

<figure class="help-screenshot"><a class="workflow-map-link" href="/screenshots/webdav-clear-stale-credentials-help-workflow-2026-10-14.webp" data-light-href="/screenshots/webdav-clear-stale-credentials-help-workflow-2026-10-14.webp" data-dark-href="/screenshots/webdav-clear-stale-credentials-help-workflow-2026-10-14-dark.webp"><picture class="workflow-map"><source data-theme-source="dark" media="not all" srcset="/screenshots/webdav-clear-stale-credentials-help-workflow-2026-10-14-dark.webp" type="image/webp" /><img src="/screenshots/webdav-clear-stale-credentials-help-workflow-2026-10-14.webp" alt="Fluxo de quatro etapas: desconectar a montagem WebDAV, remover só o login antigo do dosya, conferir a chave substituta e reconectar com o endpoint com rótulo." width="1200" height="675" loading="lazy" decoding="async" /></picture></a><figcaption>Fluxo de quatro etapas: desconecte a montagem WebDAV, remova só o login antigo do dosya, confira a chave substituta e reconecte com o endpoint com rótulo. <a class="workflow-map-full" href="/screenshots/webdav-clear-stale-credentials-help-workflow-2026-10-14.webp" data-light-href="/screenshots/webdav-clear-stale-credentials-help-workflow-2026-10-14.webp" data-dark-href="/screenshots/webdav-clear-stale-credentials-help-workflow-2026-10-14-dark.webp">Abrir captura de tela em tamanho original</a>.</figcaption></figure>

Antes de excluir credenciais, copie o endpoint atual de **Integrações → WebDAV** e anote o ID do espaço de trabalho desejado. Limpar uma credencial de todo o host pode afetar outras montagens que usam de propósito o mesmo login `api.dosya.dev`. Remova a entrada correspondente mais específica e prepare-se para reconectar essas montagens.

## Etapas

1. Termine transferências ativas, feche arquivos abertos pela montagem e desconecte ou desmonte o volume dosya afetado. O cliente pode manter uma conexão autenticada até a montagem fechar.
2. Abra o armazenamento de credenciais usado pelo cliente. No macOS, pode ser Keychain Access. No Windows, Credential Manager. Alguns apps WebDAV guardam senhas no próprio perfil de conexão.
3. Procure `api.dosya.dev`, o endpoint WebDAV ou o email salvo. Exclua só a credencial de Internet/rede antiga ou limpe a senha do perfil específico do cliente. Não remova logins não relacionados do navegador ou sistema.
4. Em **Perfil → Chaves de API** do dosya, confirme que a chave substituta está ativa, inclui **WebDAV**, alcança o espaço de trabalho do endpoint e pertence ao email que vai digitar. Gere uma chave nova dedicada se o segredo antigo completo não estiver mais disponível.
5. Reconecte com a URL com rótulo copiada da integração. Use o email do proprietário da chave como usuário e a chave de API completa como senha. Recuse qualquer pedido da senha normal da conta no dosya.
6. Sem restrição a uma pasta, abra **All**. Com restrição, use a pasta permitida que abre como raiz. Liste uma pasta conhecida dessa árvore disponível. Baixe um arquivo inofensivo e só faça uma gravação descartável se o escopo da chave e a função permitirem. Isso distingue autenticação bem-sucedida de recusa posterior de permissão.

<figure class="help-screenshot"><a href="/screenshots/developer-webdav-overview-2026-10-13.webp"><img src="/screenshots/developer-webdav-overview-2026-10-13.webp" alt="Visão geral do WebDAV do dosya com Get API Key, a URL de montagem com rótulo e as etapas Browse usadas após limpar um login salvo." width="1200" height="630" loading="lazy" decoding="async" /></a><figcaption>Visão geral do WebDAV do dosya com Get API Key, a URL de montagem com rótulo e as etapas Browse usadas após limpar um login salvo. <a href="/screenshots/developer-webdav-overview-2026-10-13.webp">Abrir captura de tela em tamanho original</a>.</figcaption></figure>

Um 401 após limpar o armazenamento ainda indica um problema nos dados de autenticação Basic: cabeçalho malformado, senha `dos_` ausente, chave inválida ou revogada, email errado do proprietário ou chave de site WordPress. Um 403 indica autenticação bem-sucedida com recusa por protocolo, condição de horário/IP, fixação a espaço de trabalho, participação ou função. Falha na consulta de autenticação do servidor retorna 500 em vez de pedir outra senha.

Revogar a chave de API antiga no dosya impede uso posterior, mas não remove cópias salvas nos dispositivos. Excluir uma credencial local não revoga a chave em outros lugares. Use as duas ações quando o acesso precisar terminar por completo.

## Resultado esperado

O cliente pede e salva o par email/chave de API desejado, a montagem do espaço de trabalho correto abre e uma operação de leitura conhecida funciona. Qualquer recusa restante identifica escopo WebDAV, espaço de trabalho, função, condição ou regra de conteúdo, em vez de uma senha antiga oculta.

## Guias relacionados

- [Conecte-se por WebDAV](/integrations/webdav)
- [Resolva erros de bloqueio e permissão do WebDAV](/integrations/webdav-lock-permission-errors)
