---
{
  "articleId": "hc-lightroom-revoke-connection",
  "locale": "pt-br",
  "revision": 2,
  "title": "Revogue uma conexão de catálogo do Lightroom",
  "summary": "Revogue uma chave de catálogo do Lightroom, confirme que a sessão do computador foi encerrada imediatamente e entenda por que suas galerias já publicadas continuam online.",
  "category": "integrations",
  "articleSlug": "lightroom-revoke-connection",
  "status": "published",
  "lastReviewed": "2026-12-03",
  "verification": "Revisado localmente no código-fonte em 2026-10-14 em apps/web/src/pages/integrations/lightroom.tsx, apps/api/src/pages/api/me/api-keys/[id].ts, apps/api/src/pages/api/lightroom/connection.ts e apps/api/src/lib/lightroom/connect.ts. O comportamento em produção de “Revogue uma conexão de catálogo do Lightroom” não foi testado. Esta revisão aguarda publicação.",
  "related": [
    "hc-api-key",
    "hc-choose-app"
  ],
  "keywords": [
    "revogar conexão do Lightroom",
    "configurar Lightroom Classic",
    "ajuda do dosya",
    "integração de armazenamento na nuvem"
  ],
  "sourceRevision": 5,
  "sourceHash": "1c713ec390378722bf50a4eaa7a188ff2c9c5fb976375519621bf347e31d1b97"
}
---
Revogar uma conexão do Lightroom exclui a chave de API criada para esse computador. A sessão do catálogo é encerrada imediatamente após a invalidação do cache, mas os links das galerias não são revogados nem os arquivos já publicados são removidos.


<figure class="help-screenshot"><a class="workflow-map-link" href="/screenshots/lightroom-revoke-connection-help-workflow-2026-10-14.webp" data-light-href="/screenshots/lightroom-revoke-connection-help-workflow-2026-10-14.webp" data-dark-href="/screenshots/lightroom-revoke-connection-help-workflow-2026-10-14-dark.webp"><picture class="workflow-map"><source data-theme-source="dark" media="not all" srcset="/screenshots/lightroom-revoke-connection-help-workflow-2026-10-14-dark.webp" type="image/webp" /><img src="/screenshots/lightroom-revoke-connection-help-workflow-2026-10-14.webp" alt="Fluxo de trabalho em quatro passos para identificar a linha do catálogo do Lightroom, escolher Revoke, ler o aviso e confirmar Connection revoked." width="1200" height="675" loading="lazy" decoding="async" /></picture></a><figcaption>Fluxo de trabalho em quatro passos para identificar a linha do catálogo do Lightroom, escolher Revoke, ler o aviso e confirmar Connection revoked. <a class="workflow-map-full" href="/screenshots/lightroom-revoke-connection-help-workflow-2026-10-14.webp" data-light-href="/screenshots/lightroom-revoke-connection-help-workflow-2026-10-14.webp" data-dark-href="/screenshots/lightroom-revoke-connection-help-workflow-2026-10-14-dark.webp">Abra a captura de tela em tamanho real</a>.</figcaption></figure>

## Passos

1. Abra **Integrações → Lightroom Classic** na conta do dosya que aprovou o catálogo.
2. Em **Suas conexões do Lightroom**, associe os valores de **Computador**, **Conectado em** e **Último uso** à instalação que deve parar de publicar.
3. Abra o menu de ações dessa linha e escolha **Revogar**.
4. Leia **Revogar _computer_?** e o aviso: **A sessão do Lightroom Classic nesse computador será encerrada e não será mais possível publicar por ele. As galerias já publicadas continuam on-line.**
5. Clique uma vez no botão destrutivo **Revogar** e aguarde **Conexão revogada — A sessão desse catálogo no dosya foi encerrada.** A linha deve desaparecer sem recarregar a página.
6. No computador afetado, faça uma atualização de status que não altere dados. Se o catálogo precisar publicar de novo, reconecte pela aprovação no navegador. A chave revogada não pode ser restaurada.

Esta ação remove uma chave de API, não o catálogo do Lightroom, a coleção, a galeria, a URL de compartilhamento nem a foto salva. Reconectar cria uma credencial nova e ainda exige as permissões do espaço de trabalho para envios, pastas e links de compartilhamento.


<figure class="help-screenshot"><a href="/screenshots/lightroom-integration-overview-2026-10-13.webp"><img src="/screenshots/lightroom-integration-overview-2026-10-13.webp" alt="Referência de “Revogue uma conexão de catálogo do Lightroom”: cartão de título da integração Lightroom Classic com uma ilustração da abertura de uma câmera." width="1200" height="630" loading="lazy" decoding="async" /></a><figcaption>Referência de “Revogue uma conexão de catálogo do Lightroom”: cartão de título da integração Lightroom Classic com uma ilustração da abertura de uma câmera. <a href="/screenshots/lightroom-integration-overview-2026-10-13.webp">Abra a captura de tela em tamanho real</a>.</figcaption></figure>

## Resultado esperado

A linha da conexão escolhida desaparece, e essa instalação do Lightroom não consegue mais se autenticar. As galerias já publicadas continuam acessíveis conforme as próprias configurações de validade, senha e revogação dos links.

**Erro ao revogar.** mantém a linha e inclui a mensagem do servidor. Não presuma que o acesso terminou até aparecer o aviso temporário de sucesso ou a chave não constar em **Perfil → Chaves de API**.

## Guias relacionados

- [Crie e gerencie chaves de API](/developers/api-key)
- [Escolha um aplicativo do dosya](/account/choose-app)
