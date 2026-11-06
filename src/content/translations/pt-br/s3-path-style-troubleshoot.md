---
{
  "articleId": "hc-s3-path-style-troubleshoot",
  "locale": "pt-br",
  "revision": 1,
  "title": "Resolver erros de endpoint e endereçamento por caminho S3",
  "summary": "Mantenha o ID do espaço de trabalho no caminho da requisição sob o endpoint /s3, corrija os padrões de host virtual e teste de novo com segurança usando uma credencial S3 permitida.",
  "category": "integrations",
  "articleSlug": "s3-path-style-troubleshoot",
  "status": "published",
  "lastReviewed": "2026-11-01",
  "verification": "Revisão local de “Resolver erros de endpoint e endereçamento por caminho S3” conforme a implementação lançada em 2026-10-14: `apps/web/src/lib/integrations.ts`, `apps/api/src/pages/s3/[...path].ts`, `packages/prod-smoke/src/rclone-config.ts`, `packages/prod-smoke/src/lanes/s3.ts`. A interface de produção continua nas rotas de `apps/web/src/router.tsx` e nos respectivos controladores da API. Nenhum comportamento ainda não lançado é descrito.",
  "related": [
    "hc-s3-connect",
    "hc-s3-permissions"
  ],
  "keywords": [
    "resolver endereçamento por caminho S3",
    "operações de cliente compatível com S3",
    "ajuda dosya",
    "integração com armazenamento na nuvem"
  ],
  "sourceRevision": 5,
  "sourceHash": "0f5fc57a45d5cb7fdece13aacdc83a241fd2eb9fbcc8fba8587c5df5cf605164"
}
---
O gateway do dosya está em `https://api.dosya.dev/s3`, então os clientes devem manter o bucket do espaço de trabalho no caminho da URL. O estilo de host virtual muda o host e omite o segmento do bucket esperado pela rota do gateway.

<figure class="help-screenshot"><a class="workflow-map-link" href="/screenshots/s3-path-style-troubleshoot-help-workflow-2026-10-14.webp" data-light-href="/screenshots/s3-path-style-troubleshoot-help-workflow-2026-10-14.webp" data-dark-href="/screenshots/s3-path-style-troubleshoot-help-workflow-2026-10-14-dark.webp"><picture class="workflow-map"><source data-theme-source="dark" media="not all" srcset="/screenshots/s3-path-style-troubleshoot-help-workflow-2026-10-14-dark.webp" type="image/webp" /><img src="/screenshots/s3-path-style-troubleshoot-help-workflow-2026-10-14.webp" alt="Mapa de quatro etapas para resolver erros de endpoint e endereçamento por caminho S3: inspecione /s3 e o ID do espaço de trabalho no caminho, preserve ambos. Troque o endpoint AWS ou da raiz da API por https://api.dosya.dev/s3. Ative o endereçamento por caminho no cliente, mantenha o bucket no caminho da requisição. Repita uma listagem de pouca profundidade, registre o status S3 e o código de erro exatos." width="1200" height="675" loading="lazy" decoding="async" /></picture></a><figcaption>Este mapa mostra como resolver erros de endpoint e endereçamento por caminho S3: de “Inspecione /s3 e o ID do espaço de trabalho no caminho, preserve ambos.”, passa por “Troque o endpoint AWS ou da raiz da API por https://api.dosya.dev/s3.” e “Ative o endereçamento por caminho no cliente, mantenha o bucket no caminho da requisição.” e termina em “Repita uma listagem de pouca profundidade, registre o status S3 e o código de erro exatos.”. <a class="workflow-map-full" href="/screenshots/s3-path-style-troubleshoot-help-workflow-2026-10-14.webp" data-light-href="/screenshots/s3-path-style-troubleshoot-help-workflow-2026-10-14.webp" data-dark-href="/screenshots/s3-path-style-troubleshoot-help-workflow-2026-10-14-dark.webp">Abrir captura de tela em tamanho original</a>.</figcaption></figure>

## Antes de começar

Não inclua o segredo S3 em capturas de tela ou logs. Antes de mudar configurações de rede, confirme que a chave de API de origem permite S3 e não expirou.

No módulo S3 do rclone, a configuração funcional lançada usa `provider = Other`, `endpoint = https://api.dosya.dev/s3`, `force_path_style = true` e `region = us-east-1`. O ponto de corte testado para envios grandes é `64Mi`.

## Etapas

1. Inspecione a URL da requisição que falhou e confira se deveria ser `/s3/{workspace-id}/{object-key}` no host `api.dosya.dev`.
2. Troque qualquer endpoint padrão da AWS ou valor `https://api.dosya.dev` sem caminho por `https://api.dosya.dev/s3`.
3. Ative o endereçamento por caminho no cliente: `forcePathStyle`, `s3ForcePathStyle` ou `force_path_style`, conforme a ferramenta.
4. Defina a região como `us-east-1` e o bucket como o ID literal do espaço de trabalho do dosya.
5. Repita um `HEAD` no bucket ou uma listagem de pouca profundidade. Se só o rclone retornar **SignatureDoesNotMatch**, defina `sign_accept_encoding = false` para não assinar um cabeçalho reescrito antes de chegar ao servidor.
6. Confirme que a requisição bem-sucedida chega ao bucket pretendido. Execute então uma operação de objeto com escopo restrito e inspecione sua chave exata.

<figure class="help-screenshot"><a href="/screenshots/developer-s3-overview-2026-10-13.webp"><img src="/screenshots/developer-s3-overview-2026-10-13.webp" alt="Referência para resolver erros de endpoint e endereçamento por caminho S3: visão geral do acesso compatível com S3 do dosya." width="1200" height="630" loading="lazy" decoding="async" /></a><figcaption>Referência para resolver erros de endpoint e endereçamento por caminho S3: visão geral do acesso compatível com S3 do dosya. <a href="/screenshots/developer-s3-overview-2026-10-13.webp">Abrir captura de tela em tamanho original</a>.</figcaption></figure>

## Resultado esperado

O cliente envia e assina o caminho real do gateway. O dosya interpreta o espaço de trabalho como bucket, e a requisição chega ao roteamento S3, em vez de chegar a uma rota de API sem relação ou a um host virtual.

Se a autenticação ainda falhar, distinga **InvalidAccessKeyId** de **SignatureDoesNotMatch**. O primeiro exige um ID de acesso atual. O segundo exige conferir o segredo, o caminho base, os cabeçalhos assinados, o relógio e a canonicalização do cliente.

## Guias relacionados

- [Conectar um cliente S3](/integrations/s3-connect)
- [Restringir permissões S3](/developers/s3-permissions)
