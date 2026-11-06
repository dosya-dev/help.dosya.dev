---
{
  "articleId": "hc-plan-choose",
  "locale": "pt-br",
  "revision": 2,
  "title": "Escolher um plano para seu armazenamento",
  "summary": "Compare capacidades, preços e limites operacionais atuais dos planos dosya. Escolha o período de cobrança no catálogo atual antes da finalização da compra.",
  "category": "account",
  "articleSlug": "choose-plan",
  "status": "published",
  "lastReviewed": "2026-11-02",
  "verification": "Verificado localmente em apps/web/src/components/billing/plan-chooser.tsx, apps/api/src/pages/api/billing/catalog.ts, apps/api/src/lib/plans.ts e apps/api/src/lib/addons.ts em 2026-10-14. O catálogo e a finalização da compra em produção não foram testados. Os preços, os tamanhos de plano e o fim da venda de adicionais de armazenamento para novos clientes foram conferidos no código em 2026-11-02 com apps/api/src/lib/plans.ts e apps/api/migrations/0495_pricing_2026_11.sql.",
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
  "sourceRevision": 7,
  "sourceHash": "2836559e07d09b06f7d4a382bcd7966d0510060b0a9e357664598e39129f1c6f"
}
---
Use o seletor de planos atual: o dosya carrega os planos e preços ativos do catálogo de cobrança. As capacidades fixas usadas como alternativa são Free 5 GB, Starter 100 GB, Plus 500 GB, Pro 1 TB, Business 2 TB e, depois, 4 TB, 6 TB, 8 TB, 10 TB e 20 TB.


<figure class="help-screenshot"><a class="workflow-map-link" href="/screenshots/choose-plan-workflow-map-2026-10-14.webp" data-light-href="/screenshots/choose-plan-workflow-map-2026-10-14.webp" data-dark-href="/screenshots/choose-plan-workflow-map-2026-10-14-dark.webp"><picture class="workflow-map"><source data-theme-source="dark" media="not all" srcset="/screenshots/choose-plan-workflow-map-2026-10-14-dark.webp" type="image/webp" /><img src="/screenshots/choose-plan-workflow-map-2026-10-14.webp" alt="Seletor de planos com cartões ativos, período mensal ou anual, armazenamento incluído e caminho para revisar o carrinho." width="1200" height="675" loading="lazy" decoding="async" /></picture></a><figcaption>Compare os cartões atuais e os limites operacionais. Confira o período e o valor escolhidos antes da autorização no Stripe. <a class="workflow-map-full" href="/screenshots/choose-plan-workflow-map-2026-10-14.webp" data-light-href="/screenshots/choose-plan-workflow-map-2026-10-14.webp" data-dark-href="/screenshots/choose-plan-workflow-map-2026-10-14-dark.webp">Abrir captura de tela em tamanho original</a>.</figcaption></figure>

## Passos

1. Abra **Cobrança** e confira o uso dos espaços de trabalho de sua propriedade e o **Limite total**.
2. Sem assinatura, selecione **Escolher um plano**; com assinatura, **Mudar plano**. Compare os cartões e o armazenamento incluído.
3. Alterne entre mensal e anual só se o item do catálogo escolhido oferecer esse período. O carrinho usa o período exibido para o plano e os adicionais.
4. Considere também os limites operacionais de cada plano. Os valores predefinidos usados como alternativa permitem 1/3/10/25/ilimitados sites WordPress, de Free a Business, com retenção máxima de backups de 7/30/90/180/365 dias. Os tamanhos de 4 TB a 20 TB têm os mesmos limites do Business.
5. Revise o carrinho, o resultado da promoção e o valor atual antes de seguir para o Stripe ou aplicar uma atualização à assinatura existente.

Os preços mensais predefinidos usados como alternativa são US$ 1,49 para Starter, US$ 2,49 para Plus, US$ 4,49 para Pro, US$ 6,99 para Business, US$ 12,99 para 4 TB, US$ 19,49 para 6 TB, US$ 25,99 para 8 TB, US$ 32,49 para 10 TB e US$ 64,99 para 20 TB. Os anuais são US$ 14,99, US$ 24,99, US$ 44,99, US$ 64,99, US$ 129,99, US$ 194,99, US$ 259,99, US$ 324,99 e US$ 649,99. Na UE, a cobrança é em euros: € 1,49, € 2,49, € 3,99, € 6,49, € 11,99, € 17,99, € 23,99, € 29,99 e € 59,99 por mês, ou € 14,99, € 24,99, € 39,99, € 59,99, € 119,99, € 179,99, € 239,99, € 299,99 e € 599,99 por ano. O plano anual economiza 16% em relação ao pagamento mensal, e 22% no Business. As assinaturas existentes passam para o novo preço, mais baixo, na próxima renovação, sem ajuste proporcional. O seletor é a referência, pois administradores podem alterar os valores ativos do catálogo.


<figure class="help-screenshot"><a href="/screenshots/storage-breakdown-2026-10-12.webp"><img src="/screenshots/storage-breakdown-2026-10-12.webp" alt="Distribuição do armazenamento com plano base, extras, crédito de indicação e Total limit para planejar a capacidade." width="1200" height="675" loading="lazy" decoding="async" /></a><figcaption>Use a composição do armazenamento para calcular a capacidade base que o novo plano precisa oferecer após contar todas as contribuições separadas. <a href="/screenshots/storage-breakdown-2026-10-12.webp">Abrir captura de tela em tamanho original</a>.</figcaption></figure>

## Resultado esperado

O plano escolhido cobre o uso atual e o crescimento previsto. A finalização da compra informa o período e a cobrança antes da autorização do pagamento.

Um plano abaixo do uso atual não remove dados, mas a conta acima do limite não aceita novos envios. Os adicionais de armazenamento não são mais vendidos para novos clientes, então escolha um tamanho maior quando precisar de mais espaço.

## Guias relacionados

- [Estime o espaço antes de ampliar o armazenamento](/account/plan-estimate-storage-upgrade)
- [Aumente o plano ou adicione armazenamento](/account/upgrade-storage)
