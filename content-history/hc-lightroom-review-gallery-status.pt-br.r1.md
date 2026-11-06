---
{
  "articleId": "hc-lightroom-review-gallery-status",
  "locale": "pt-br",
  "revision": 1,
  "title": "Confira o status de galerias do Lightroom no dosya",
  "summary": "Leia a linha da galeria do espaço de trabalho ativo, com fotos, clientes, seleções e estado do link. Abra o link para conferir a coleção publicada.",
  "category": "integrations",
  "articleSlug": "lightroom-review-gallery-status",
  "status": "published",
  "lastReviewed": "2026-11-01",
  "verification": "Revisado localmente no código-fonte em 2026-10-14 em apps/web/src/pages/integrations/lightroom.tsx, apps/api/src/pages/api/galleries/index.ts, apps/api/src/lib/galleries/store.ts, apps/api/src/lib/galleries/limits.ts e apps/api/src/lib/galleries/access.ts. Não foram solicitados dados de galerias em produção.",
  "related": [
    "hc-lightroom-publish-gallery",
    "hc-lightroom-edit-gallery-options"
  ],
  "keywords": [
    "conferir status de galeria do Lightroom",
    "ciclo de vida de galeria do Lightroom",
    "ajuda do dosya",
    "integração de armazenamento na nuvem"
  ],
  "sourceRevision": 5,
  "sourceHash": "d16d27b08133cfb73b042ff76a4ddfd7e54b3e5f84d039436064527cb9669ddd"
}
---
A tabela **Galerias** em **Integrações → Lightroom Classic** se limita ao espaço de trabalho ativo no dosya. É uma visualização de status somente para leitura. A publicação e as edições da galeria continuam no Lightroom Classic.


<figure class="help-screenshot"><a class="workflow-map-link" href="/screenshots/lightroom-review-gallery-status-help-workflow-2026-10-14.webp" data-light-href="/screenshots/lightroom-review-gallery-status-help-workflow-2026-10-14.webp" data-dark-href="/screenshots/lightroom-review-gallery-status-help-workflow-2026-10-14-dark.webp"><picture class="workflow-map"><source data-theme-source="dark" media="not all" srcset="/screenshots/lightroom-review-gallery-status-help-workflow-2026-10-14-dark.webp" type="image/webp" /><img src="/screenshots/lightroom-review-gallery-status-help-workflow-2026-10-14.webp" alt="Fluxo de trabalho em quatro passos para escolher o espaço ativo, conferir a contagem de fotos da galeria, interpretar o status do link e testar a galeria sem login." width="1200" height="675" loading="lazy" decoding="async" /></picture></a><figcaption>Fluxo de trabalho em quatro passos para escolher o espaço ativo, conferir a contagem de fotos da galeria, interpretar o status do link e testar a galeria sem login. <a class="workflow-map-full" href="/screenshots/lightroom-review-gallery-status-help-workflow-2026-10-14.webp" data-light-href="/screenshots/lightroom-review-gallery-status-help-workflow-2026-10-14.webp" data-dark-href="/screenshots/lightroom-review-gallery-status-help-workflow-2026-10-14-dark.webp">Abra a captura de tela em tamanho real</a>.</figcaption></figure>

## Passos

1. No dosya, mude para o espaço de trabalho que recebeu a coleção publicada e abra **Integrações → Lightroom Classic**.
2. Localize o título da galeria e leia a contagem de fotos abaixo. O servidor permite até 10.000 itens registrados por galeria.
3. Revise a coluna **Clientes**. Com favoritos ativos, ela mostra os totais de clientes identificados por nome e de seleções. Caso contrário, mostra **Seleções desativadas**.
4. Interprete **Link** exatamente: **Publicada**, **Protegido por senha**, **Link expirado**, **Link revogado** ou **Link removido**. Links revogados ou expirados não podem ser usados só porque uma URL continua salva.
5. Use **Copiar** só se houver link, ou escolha o ícone de abrir. Se o acesso à área de transferência falhar, o dosya informa **Não foi possível copiar o link** e orienta você a copiar pela barra de endereços.
6. Abra o link num navegador sem login e compare o título e as fotos visíveis com a coleção do Lightroom pretendida antes de enviá-lo a um cliente.

A página carrega as páginas da API de galerias da mais recente para a mais antiga, até 20 páginas na interface atual. Cada página do servidor tem 50 linhas por padrão, com limite de 100. Uma galeria de outro membro só aparece se sua função puder ver todos os compartilhamentos e a pasta estiver no seu alcance permitido.


<figure class="help-screenshot"><a href="/screenshots/lightroom-integration-overview-2026-10-13.webp"><img src="/screenshots/lightroom-integration-overview-2026-10-13.webp" alt="Referência de “Confira o status de galerias do Lightroom no dosya”: cartão de título da integração Lightroom Classic com uma ilustração da abertura de uma câmera." width="1200" height="630" loading="lazy" decoding="async" /></a><figcaption>Referência de “Confira o status de galerias do Lightroom no dosya”: cartão de título da integração Lightroom Classic com uma ilustração da abertura de uma câmera. <a href="/screenshots/lightroom-integration-overview-2026-10-13.webp">Abra a captura de tela em tamanho real</a>.</figcaption></figure>

## Resultado esperado

A linha do espaço de trabalho ativo mostra o título esperado, a contagem de fotos registradas, o estado de clientes e seleções e a condição atual do link. A galeria pública aberta corresponde à coleção publicada, não a uma linha de nome parecido em outro lugar.

Se o cartão mostrar **Ainda não há galerias. Publique uma coleção pelo Lightroom Classic e ela aparece aqui.**, confira o espaço de trabalho e a conta. **Não foi possível carregar suas galerias. Tente novamente.** é uma falha ao obter os dados, não um resultado de galeria vazia.

## Guias relacionados

- [Publique uma galeria](/integrations/lightroom-publish-gallery)
- [Edite opções da galeria](/integrations/lightroom-edit-gallery-options)
