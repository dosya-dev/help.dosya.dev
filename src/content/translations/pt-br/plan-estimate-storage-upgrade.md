---
{
  "articleId": "hc-plan-estimate-storage-upgrade",
  "locale": "pt-br",
  "revision": 2,
  "title": "Estime o espaço necessário antes de ampliar o armazenamento",
  "summary": "Calcule a capacidade com precisão pelo uso dos espaços de trabalho que você possui, plano base, adicionais, licenças e indicações antes de escolher um plano ou quantidade de armazenamento.",
  "category": "account",
  "articleSlug": "plan-estimate-storage-upgrade",
  "status": "published",
  "lastReviewed": "2026-11-02",
  "verification": "Verificado localmente com apps/web/src/pages/billing.tsx, apps/web/src/components/billing/plan-chooser.tsx, apps/api/src/pages/api/billing/status.ts, apps/api/src/lib/plans.ts, apps/api/src/lib/addons.ts e apps/api/migrations/0062_billing_v2_seed.sql em 2026-10-14. A capacidade em produção não foi alterada. Os preços, os tamanhos de plano e o fim da venda de adicionais de armazenamento para novos clientes foram conferidos no código em 2026-11-02 com apps/api/src/lib/plans.ts e apps/api/migrations/0495_pricing_2026_11.sql.",
  "related": [
    "hc-plan-upgrade-storage",
    "hc-checkout-verify"
  ],
  "keywords": [
    "estimar armazenamento antes de ampliar plano",
    "detalhes da mudança de plano e armazenamento",
    "ajuda do dosya",
    "armazenamento seguro na nuvem"
  ],
  "sourceRevision": 6,
  "sourceHash": "fed3c3aedea16ecd361ec8657a4d6af2e9270db5b9b1c2c8a0f215e19f6686ca"
}
---
Estime pelo uso de todos os espaços de trabalho que você possui. O valor de uso em **Cobrança** soma o armazenamento de todos eles.


<figure class="help-screenshot"><a href="/screenshots/plan-estimate-storage-upgrade-help-workflow-2026-10-14.webp"><img src="/screenshots/plan-estimate-storage-upgrade-help-workflow-2026-10-14.webp" alt="Fluxo de trabalho de estimativa com armazenamento usado, Total limit, previsão de crescimento e opções do catálogo Add storage." width="1200" height="675" loading="lazy" decoding="async" /></a><figcaption>Subtraia o limite atual do uso previsto, inclua uma margem de trabalho e compare os tamanhos de plano do catálogo atual. <a href="/screenshots/plan-estimate-storage-upgrade-help-workflow-2026-10-14.webp">Abrir captura de tela em tamanho original</a>.</figcaption></figure>

## Passos

1. Anote **[used] usados** e **Limite total** em **Cobrança**. Subtraia o limite dos bytes usados para calcular um déficit existente.
2. Some os envios previstos e uma margem de trabalho ao uso atual. Espaços compartilhados de outra pessoa contam para o proprietário, não para o total da sua conta.
3. Liste os componentes: plano base, quantidade de cada adicional, pacotes resgatados ativos e bônus de indicação.
4. Compare a previsão com as capacidades do catálogo atual. As bases estáticas são Free com 5 GB, Starter com 100 GB, Plus com 500 GB, Pro com 1 TB, Business com 2 TB e, depois, 4 TB, 6 TB, 8 TB, 10 TB e 20 TB.
5. Se faltar só capacidade, use **Mudar plano** e escolha o menor tamanho que cubra a previsão e a sua margem. Os adicionais de armazenamento não são mais vendidos para novos clientes. Um adicional que você já tem continua na sua conta.

O seletor calcula em gigabytes binários (1 GB = 1.073.741.824 bytes). O catálogo exibido define disponibilidade e preços. Deixe margem para envios ativos e retenção de backup, em vez de escolher um total igual ao valor arredondado exibido hoje.


<figure class="help-screenshot"><a href="/screenshots/storage-breakdown-2026-10-12.webp"><img src="/screenshots/storage-breakdown-2026-10-12.webp" alt="Distribuição do armazenamento por plano base, quantidades de adicionais, pacotes resgatados, indicações e total efetivo." width="1200" height="675" loading="lazy" decoding="async" /></a><figcaption>Liste cada componente antes de calcular a capacidade extra para todos os espaços de trabalho que a conta possui. <a href="/screenshots/storage-breakdown-2026-10-12.webp">Abrir captura de tela em tamanho original</a>.</figcaption></figure>

## Resultado esperado

A capacidade do plano e dos adicionais escolhidos supera o uso atual dos espaços próprios e a previsão, com uma margem documentada para evitar atingir a cota imediatamente.

Se a soma dos componentes visíveis diferir de **Limite total** por um momento, use o total como limite efetivo e recarregue após a sincronização. Confira separadamente todos os limites de cada espaço de trabalho.

## Guias relacionados

- [Escolha um plano](/account/choose-plan)
- [Confira a finalização da compra de ampliação](/account/plan-review-upgrade-checkout)
