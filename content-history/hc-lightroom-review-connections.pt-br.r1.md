---
{
  "articleId": "hc-lightroom-review-connections",
  "locale": "pt-br",
  "revision": 1,
  "title": "Revise os catálogos do Lightroom conectados",
  "summary": "Revise cada conexão de catálogo do Lightroom por computador, tempo de conexão e último uso. Identifique entradas obsoletas antes de revogar a chave do catálogo correspondente.",
  "category": "integrations",
  "articleSlug": "lightroom-review-connections",
  "status": "published",
  "lastReviewed": "2026-11-01",
  "verification": "Revisado localmente no código-fonte em 2026-10-14 em apps/web/src/pages/integrations/lightroom.tsx, apps/api/src/pages/api/me/api-keys/index.ts e apps/api/src/lib/lightroom/connect.ts. A tabela de toda a conta não foi aberta em produção.",
  "related": [
    "hc-api-key",
    "hc-choose-app"
  ],
  "keywords": [
    "revisar conexões do Lightroom",
    "configurar Lightroom Classic",
    "ajuda do dosya",
    "integração de armazenamento na nuvem"
  ],
  "sourceRevision": 5,
  "sourceHash": "d1e765aee5ed6e5d02514c59d39f5a6823dea1c30831ea15c851731e84b4cd8c"
}
---
A página web **Integrações → Lightroom Classic** lista as credenciais de catálogo criadas pela autorização da extensão. A tabela abrange toda a conta. Trocar o espaço de trabalho ativo afeta a tabela de galerias abaixo, não as linhas de conexão do Lightroom exibidas.


<figure class="help-screenshot"><a class="workflow-map-link" href="/screenshots/lightroom-review-connections-help-workflow-2026-10-14.webp" data-light-href="/screenshots/lightroom-review-connections-help-workflow-2026-10-14.webp" data-dark-href="/screenshots/lightroom-review-connections-help-workflow-2026-10-14-dark.webp"><picture class="workflow-map"><source data-theme-source="dark" media="not all" srcset="/screenshots/lightroom-review-connections-help-workflow-2026-10-14-dark.webp" type="image/webp" /><img src="/screenshots/lightroom-review-connections-help-workflow-2026-10-14.webp" alt="Fluxo de trabalho em quatro passos para identificar o computador do Lightroom, ler o tempo de conexão e Last used e registrar a linha exata do catálogo obsoleto." width="1200" height="675" loading="lazy" decoding="async" /></picture></a><figcaption>Fluxo de trabalho em quatro passos para identificar o computador do Lightroom, ler o tempo de conexão e Last used e registrar a linha exata do catálogo obsoleto. <a class="workflow-map-full" href="/screenshots/lightroom-review-connections-help-workflow-2026-10-14.webp" data-light-href="/screenshots/lightroom-review-connections-help-workflow-2026-10-14.webp" data-dark-href="/screenshots/lightroom-review-connections-help-workflow-2026-10-14-dark.webp">Abra a captura de tela em tamanho real</a>.</figcaption></figure>

## Passos

1. Entre na conta do dosya usada na aprovação do Lightroom e abra **Integrações → Lightroom Classic**.
2. Em **Suas conexões do Lightroom**, associe cada nome de **Computador** a uma instalação do Lightroom Classic que você ainda controla. O nome exibido vem do rótulo da chave após `Lightroom Classic:`.
3. Leia o tempo relativo de conexão abaixo do nome do computador e diferencie a criação da chave do uso do catálogo. É a data de criação da chave de API, não a do arquivo de catálogo.
4. Compare **Último uso** com a atividade recente de publicação. **Nunca** significa que essa conexão salva ainda não tem uso autenticado registrado.
5. Se a tabela mostrar **Ainda não há catálogo conectado. Siga as etapas abaixo para conectar um.**, confirme que abriu a conta do dosya correta antes de iniciar outra conexão.
6. Anote a linha exata do computador obsoleto antes de usar o menu de ações. Várias conexões de catálogo podem ter nomes de dispositivo parecidos, e a revogação é imediata.

Uma nova conexão do Lightroom exige participação sem restrição no espaço de trabalho, com `upload_files`, `create_share_links` e `create_folders`. A aprovação também cria uma chave de API e, portanto, continua sujeita ao limite de chaves de API da conta.


<figure class="help-screenshot"><a href="/screenshots/lightroom-integration-overview-2026-10-13.webp"><img src="/screenshots/lightroom-integration-overview-2026-10-13.webp" alt="Referência de “Revise os catálogos do Lightroom conectados”: cartão de título da integração Lightroom Classic com uma ilustração da abertura de uma câmera." width="1200" height="630" loading="lazy" decoding="async" /></a><figcaption>Referência de “Revise os catálogos do Lightroom conectados”: cartão de título da integração Lightroom Classic com uma ilustração da abertura de uma câmera. <a href="/screenshots/lightroom-integration-overview-2026-10-13.webp">Abra a captura de tela em tamanho real</a>.</figcaption></figure>

## Resultado esperado

Cada instalação ativa do Lightroom tem uma linha de computador reconhecível, com tempos de conexão e de último uso plausíveis. Linhas desconhecidas, duplicadas ou obsoletas ficam identificadas para uma revogação intencional, sem confundi-las com galerias do espaço de trabalho ativo.

**Não foi possível carregar suas conexões. Tente novamente.** significa que a requisição da lista de chaves falhou. Isso não comprova que todos os catálogos estão desconectados. Recarregue com a conta conectada e preserve os nomes das linhas antes de alterar algo.

## Guias relacionados

- [Crie e gerencie chaves de API](/developers/api-key)
- [Escolha um aplicativo do dosya](/account/choose-app)
