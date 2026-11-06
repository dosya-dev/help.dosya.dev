---
{
  "articleId": "hc-plan-choose",
  "locale": "pt-br",
  "revision": 1,
  "title": "Escolher um plano para seu armazenamento",
  "summary": "Compare capacidades, preços e limites operacionais atuais dos planos dosya. Escolha o período de cobrança no catálogo atual antes da finalização da compra.",
  "category": "account",
  "articleSlug": "choose-plan",
  "status": "published",
  "lastReviewed": "2026-11-01",
  "verification": "Verificado localmente em apps/web/src/components/billing/plan-chooser.tsx, apps/api/src/pages/api/billing/catalog.ts, apps/api/src/lib/plans.ts e apps/api/src/lib/addons.ts em 2026-10-14. O catálogo e a finalização da compra em produção não foram testados.",
  "related": [
    "hc-free-plan",
    "hc-storage-usage",
    "hc-plan-upgrade-storage",
    "hc-plan-cancel-downgrade"
  ],
  "keywords": [
    "escolher plano",
    "plano de armazenamento",
    "plano de cobrança",
    "margem de armazenamento",
    "comparação de planos",
    "armazenamento na nuvem"
  ],
  "sourceRevision": 6,
  "sourceHash": "4d68ecc389eb481623b34ab46dbb4e0328229ad767a8c39f18d36582fea52960"
}
---
Use o seletor de planos atual: o dosya carrega os planos e preços ativos do catálogo de cobrança. As capacidades fixas usadas como alternativa são Free 5 GB, Starter 100 GB, Plus 500 GB, Pro 1 TB e Business 2 TB.


<figure class="help-screenshot"><a class="workflow-map-link" href="/screenshots/choose-plan-workflow-map-2026-10-14.webp" data-light-href="/screenshots/choose-plan-workflow-map-2026-10-14.webp" data-dark-href="/screenshots/choose-plan-workflow-map-2026-10-14-dark.webp"><picture class="workflow-map"><source data-theme-source="dark" media="not all" srcset="/screenshots/choose-plan-workflow-map-2026-10-14-dark.webp" type="image/webp" /><img src="/screenshots/choose-plan-workflow-map-2026-10-14.webp" alt="Seletor de planos com cartões ativos, período mensal ou anual, armazenamento incluído e caminho para revisar o carrinho." width="1200" height="675" loading="lazy" decoding="async" /></picture></a><figcaption>Compare os cartões atuais e os limites operacionais. Confira o período e o valor escolhidos antes da autorização no Stripe. <a class="workflow-map-full" href="/screenshots/choose-plan-workflow-map-2026-10-14.webp" data-light-href="/screenshots/choose-plan-workflow-map-2026-10-14.webp" data-dark-href="/screenshots/choose-plan-workflow-map-2026-10-14-dark.webp">Abrir captura de tela em tamanho original</a>.</figcaption></figure>

## Passos

1. Abra **Cobrança** e confira o uso dos espaços de trabalho de sua propriedade e o **Limite total**.
2. Sem assinatura, selecione **Escolher um plano**; com assinatura, **Mudar plano**. Compare os cartões e o armazenamento incluído.
3. Alterne entre mensal e anual só se o item do catálogo escolhido oferecer esse período. O carrinho usa o período exibido para o plano e os adicionais.
4. Considere também os limites operacionais de cada plano. Os valores predefinidos usados como alternativa permitem 1/3/10/25/ilimitados sites WordPress, de Free a Business, com retenção máxima de backups de 7/30/90/180/365 dias.
5. Revise o carrinho, o resultado da promoção e o valor atual antes de seguir para o Stripe ou aplicar uma atualização à assinatura existente.

Os preços mensais predefinidos usados como alternativa são US$ 3,99 para Starter, US$ 9,99 para Plus, US$ 19,99 para Pro e US$ 39,99 para Business. Os anuais são US$ 39,90, US$ 99,90, US$ 199,90 e US$ 399,90. O seletor é a referência, pois administradores podem alterar os valores ativos do catálogo.


<figure class="help-screenshot"><a href="/screenshots/storage-breakdown-2026-10-12.webp"><img src="/screenshots/storage-breakdown-2026-10-12.webp" alt="Distribuição do armazenamento com plano base, extras, crédito de indicação e Total limit para planejar a capacidade." width="1200" height="675" loading="lazy" decoding="async" /></a><figcaption>Use a composição do armazenamento para calcular a capacidade base que o novo plano precisa oferecer após contar todas as contribuições separadas. <a href="/screenshots/storage-breakdown-2026-10-12.webp">Abrir captura de tela em tamanho original</a>.</figcaption></figure>

## Resultado esperado

O plano escolhido cobre o uso atual e o crescimento previsto. A finalização da compra informa o período e a cobrança antes da autorização do pagamento.

Um plano abaixo do uso atual não remove dados, mas a conta acima do limite não aceita novos envios. Use **Adicionar armazenamento** para manter os recursos base.

## Guias relacionados

- [Estime o espaço antes de ampliar o armazenamento](/account/plan-estimate-storage-upgrade)
- [Aumente o plano ou adicione armazenamento](/account/upgrade-storage)
