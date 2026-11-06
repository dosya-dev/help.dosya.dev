---
{
  "articleId": "hc-webdav-correct-workspace-endpoint",
  "locale": "pt-br",
  "revision": 1,
  "title": "Corrija o endpoint WebDAV de um espaço de trabalho",
  "summary": "Troque uma URL WebDAV incorreta pelo endpoint com rótulo do dosya, confira o ID do espaço de trabalho e evite montagens ambíguas por nome de exibição.",
  "category": "integrations",
  "articleSlug": "webdav-correct-workspace-endpoint",
  "status": "published",
  "lastReviewed": "2026-11-01",
  "verification": "Código-fonte revisado localmente em 2026-10-14: apps/web/src/pages/integrations/webdav.tsx, apps/web/src/lib/integrations.ts, apps/api/src/lib/webdav/mount-token.ts, apps/api/src/lib/webdav/utils.ts, apps/api/src/pages/webdav/[...path].ts e apps/web/src/lib/integrations.test.ts. Nenhuma montagem em produção alterada. Verificação restrita em 2026-10-23: interpretPath em apps/api/src/lib/webdav/views.ts e apps/api/src/lib/webdav/methods/propfind.ts conferidos. Uma montagem restrita a uma pasta expõe a pasta permitida diretamente, sem a coleção virtual All. Etapa de verificação de item conhecido qualificada para cada tipo de raiz. Data da revisão completa original mantida. Nenhuma montagem em produção.",
  "related": [
    "hc-webdav-connect",
    "hc-webdav-lock-permission-errors"
  ],
  "keywords": [
    "corrigir endpoint do espaço de trabalho WebDAV",
    "detalhes de confiabilidade da conexão WebDAV",
    "ajuda do dosya",
    "integração com armazenamento na nuvem"
  ],
  "sourceRevision": 6,
  "sourceHash": "9a7de4b63d9765a3b31752fd9ebabbe2a629d6d64449f226306570cd6627c6bc"
}
---
O endereço WebDAV preferencial do dosya é `https://api.dosya.dev/webdav/mount/{workspace_id}/{label}/`. O ID `ws_…` escolhe o espaço de trabalho. O rótulo final é texto decorativo usado pelo Finder e pelo Explorer para nomear o volume. Renomear o espaço de trabalho ou editar esse rótulo não redireciona a montagem a outro espaço de trabalho.

<figure class="help-screenshot"><a class="workflow-map-link" href="/screenshots/webdav-correct-workspace-endpoint-help-workflow-2026-10-14.webp" data-light-href="/screenshots/webdav-correct-workspace-endpoint-help-workflow-2026-10-14.webp" data-dark-href="/screenshots/webdav-correct-workspace-endpoint-help-workflow-2026-10-14-dark.webp"><picture class="workflow-map"><source data-theme-source="dark" media="not all" srcset="/screenshots/webdav-correct-workspace-endpoint-help-workflow-2026-10-14-dark.webp" type="image/webp" /><img src="/screenshots/webdav-correct-workspace-endpoint-help-workflow-2026-10-14.webp" alt="Fluxo de quatro etapas: copiar a URL WebDAV com rótulo, conferir o ID do espaço de trabalho, trocar o endpoint salvo e verificar a raiz real ou restrita correta." width="1200" height="675" loading="lazy" decoding="async" /></picture></a><figcaption>Fluxo de quatro etapas: copie a URL WebDAV com rótulo, confira o ID do espaço de trabalho, troque o endpoint salvo e verifique a raiz real ou restrita correta. <a class="workflow-map-full" href="/screenshots/webdav-correct-workspace-endpoint-help-workflow-2026-10-14.webp" data-light-href="/screenshots/webdav-correct-workspace-endpoint-help-workflow-2026-10-14.webp" data-dark-href="/screenshots/webdav-correct-workspace-endpoint-help-workflow-2026-10-14-dark.webp">Abrir captura de tela em tamanho original</a>.</figcaption></figure>

URLs antigas podem usar ID, nome exato ou slug do espaço de trabalho como primeiro token. Nomes exatos ficam ambíguos se dois espaços de trabalho acessíveis tiverem o mesmo nome. O dosya responde 409 e lista alternativas com rótulo baseadas em ID. Copiar a URL do espaço de trabalho ativo evita essa coincidência.

## Etapas

1. No app web, mude para o espaço de trabalho desejado e abra **Integrações → WebDAV**. Copie a URL completa de **Endpoint e credenciais**, incluindo `https://`, `/webdav/mount/`, o ID `ws_…`, o rótulo e a barra final.
2. Compare o segmento `ws_…` com o espaço de trabalho desejado. O rótulo pode estar desatualizado ou personalizado. Não o use como limite de segurança nem substitua o ID por um nome de exibição.
3. Termine gravações pendentes, desconecte a montagem antiga e edite ou recrie o perfil de conexão com a URL copiada. Mantenha o email do proprietário da chave e a chave de API separados do endpoint.
4. Confirme que a chave de API inclui WebDAV e não está fixada a nenhum espaço de trabalho ou está fixada ao espaço desejado. Uma fixação diferente retorna **This API key is pinned to a different workspace**.
5. Reconecte e confira a raiz. Uma montagem sem restrição a uma pasta mostra **All**, **Documents**, **Videos**, **Images**, **Shared** e **Deleted**. Uma chave restrita a uma pasta abre diretamente nessa pasta, sem espaço de nomes de visualizações inteligentes.
6. Sem restrição a uma pasta, abra **All**. Com restrição, use a raiz que abre diretamente na pasta permitida. Localize um item conhecido e compare com **Arquivos** do dosya no mesmo espaço de trabalho. Remova a montagem obsoleta após o volume correto passar nessa verificação.

<figure class="help-screenshot"><a href="/screenshots/developer-webdav-overview-2026-10-13.webp"><img src="/screenshots/developer-webdav-overview-2026-10-13.webp" alt="Visão geral do WebDAV do dosya com o padrão de conexão com rótulo `/webdav/mount/[workspace_id]/[name]/`." width="1200" height="630" loading="lazy" decoding="async" /></a><figcaption>Visão geral do WebDAV do dosya com o padrão de conexão com rótulo `/webdav/mount/[workspace_id]/[name]/`. <a href="/screenshots/developer-webdav-overview-2026-10-13.webp">Abrir captura de tela em tamanho original</a>.</figcaption></figure>

O texto do erro indica problemas de endpoint: **Workspace ID is required** significa que a URL parou antes de um token de montagem válido. **A labelled mount needs a name segment** indica rótulo ausente. **Unknown workspace** indica que o ID, nome ou slug não foi resolvido. **Multiple of your workspaces are named…** fornece URLs utilizáveis baseadas em ID. Um 403 após resolver corretamente indica participação, fixação da chave, pasta de acesso restrito, função ou condição, não sintaxe da URL.

Mudar o endpoint só cria ou altera uma montagem no cliente. Não move arquivos, renomeia o espaço de trabalho nem modifica dados armazenados.

## Resultado esperado

A conexão salva usa a URL com rótulo para o ID `ws_…` desejado, abre o espaço de trabalho ou a pasta restrita correspondente e mostra um item conhecido desse local. Qualquer montagem antiga na raiz errada fica desconectada sem mudar conteúdo na nuvem.

## Guias relacionados

- [Conecte-se por WebDAV](/integrations/webdav)
- [Resolva erros de bloqueio e permissão do WebDAV](/integrations/webdav-lock-permission-errors)
