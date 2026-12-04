---
{
  "articleId": "hc-billing-intervals",
  "locale": "pt-br",
  "revision": 4,
  "title": "Comparar cobrança mensal e anual",
  "summary": "Compare os carrinhos Mensal e Anual: total exato, disponibilidade de planos e adicionais, regras de promoção e prévia do ajuste proporcional da assinatura existente.",
  "category": "account",
  "articleSlug": "billing-intervals",
  "status": "published",
  "lastReviewed": "2026-12-02",
  "verification": "Revisados apps/web/src/components/billing/plan-chooser.tsx, apps/web/src/components/billing/plan-selector.tsx, apps/web/src/lib/billing/cart-math.ts e apps/api/src/lib/billing/cart.ts. A comparação usou apenas dados do repositório, sem enviar nada à produção ou ao Stripe. A dica do plano anual foi conferida no código em 2026-11-02 com apps/web/src/components/billing/plan-chooser.tsx e apps/api/migrations/0495_pricing_2026_11.sql.",
  "related": [
    "hc-billing-invoices",
    "hc-plan-choose"
  ],
  "keywords": [
    "cobrança mensal ou anual",
    "plano anual do dosya",
    "preço do plano de armazenamento na nuvem",
    "período de cobrança"
  ],
  "sourceRevision": 8,
  "sourceHash": "9f93dfed1bfc5be5d71ff17494f923d84666c923252439d79c66845cf014a6dc"
}
---
Os botões **Mensal** e **Anual** controlam todo o carrinho da troca de plano: plano básico, adicionais, elegibilidade de promoções e total. Se houver preços anuais, **Anual** mostra em porcentagem quanto um ano custa a menos para o tamanho escolhido: 16% na maioria dos tamanhos e 22% no Business. Mesmo assim, compare o total exato do carrinho.

Um plano ou adicional pode ser vendido em apenas um período. Trocar o período pode remover adicionais indisponíveis, invalidar um código promocional restrito a outro período ou tornar o plano escolhido indisponível. Leia todas as mensagens antes de confirmar a mudança.

<figure class="help-screenshot"><a class="workflow-map-link" href="/screenshots/billing-intervals-workflow-map-2026-10-14.webp" data-light-href="/screenshots/billing-intervals-workflow-map-2026-10-14.webp" data-dark-href="/screenshots/billing-intervals-workflow-map-2026-10-14-dark.webp"><picture class="workflow-map"><source data-theme-source="dark" media="not all" srcset="/screenshots/billing-intervals-workflow-map-2026-10-14-dark.webp" type="image/webp" /><img src="/screenshots/billing-intervals-workflow-map-2026-10-14.webp" alt="Seletor de planos comparando totais Monthly e Annual, armazenamento, disponibilidade de adicionais e ajuste proporcional estimado." width="1200" height="675" loading="lazy" decoding="async" /></picture></a><figcaption>Alterne o período mantendo o mesmo plano selecionado. Compare <strong>Total</strong>, <strong>New storage</strong> e os avisos sobre adicionais ou promoções. <a class="workflow-map-full" href="/screenshots/billing-intervals-workflow-map-2026-10-14.webp" data-light-href="/screenshots/billing-intervals-workflow-map-2026-10-14.webp" data-dark-href="/screenshots/billing-intervals-workflow-map-2026-10-14-dark.webp">Abrir captura de tela em tamanho original</a>.</figcaption></figure>

## Passos

1. Abra **Cobrança** e selecione **Escolher um plano** ou **Mudar plano**.
2. Selecione **Mensal** e escolha o plano que está considerando.
3. Anote o preço de cada item, o **Desconto**, se houver, o **Total …/mês**, o **Novo armazenamento** e, se você já tem uma assinatura, a linha do ajuste proporcional: **A pagar hoje (proporcional)** quando a mudança sai mais cara ou quando você troca entre Mensal e Anual, ou **Próxima fatura estimada (com ajuste proporcional)** quando sai mais barata.
4. Selecione **Anual** sem mudar o plano. Anote **Total …/ano** e os mesmos dados das outras linhas.
5. Confira cada adicional. Se ele estiver indisponível, o seletor informa **não está disponível na modalidade anual de cobrança** ou **não está disponível na modalidade mensal de cobrança** e o exclui.
6. Reaplique ou reavalie um código promocional se o seletor o remover ao mudar o período.
7. Se você já tem uma assinatura, compare o valor do ajuste proporcional com o que você paga a cada período. Ao trocar entre Mensal e Anual, você paga hoje o preço do novo período menos um crédito pela parte não usada do período atual. Por isso, esse valor não é o preço normal anual ou mensal.
8. Só confirme a mudança quando o período escolhido, o armazenamento total e o carrinho final corresponderem à sua escolha.

<figure class="help-screenshot"><a href="/screenshots/free-plan-at-a-glance-2026-10-12.webp"><img src="/screenshots/free-plan-at-a-glance-2026-10-12.webp" alt="Visão geral dos planos antes de abrir o carrinho para comparar os preços mensais e anuais da assinatura." width="704" height="657" loading="lazy" decoding="async" /></a><figcaption>Parta do plano atual exibido em Billing e compare os preços dos períodos disponíveis dentro do seletor. <a href="/screenshots/free-plan-at-a-glance-2026-10-12.webp">Abrir captura de tela em tamanho original</a>.</figcaption></figure>

## Como comparar em bases equivalentes

Preços anuais são cobrados por ano e mensais, por mês. Para comparar na mesma base, divida o total anual por 12 para obter o custo médio mensal, ou multiplique o total mensal por 12 para projetar um ano. Impostos e ajustes calculados pelo provedor podem mudar o valor cobrado. Considere o carrinho e o resumo da finalização da compra como referência definitiva.

Escolher um plano básico menor substitui o atual mesmo que os adicionais mantenham o armazenamento total alto. Para uma redução de plano básico, o dosya exige marcar **Sim, mudar para [plan]**. Adicionais e pacotes resgatados permanecem, salvo se o seletor informar expressamente que um adicional está indisponível no novo período.

## Solução de problemas

Se o plano informar **não está disponível com cobrança anual** ou mensal, volte ao período anterior ou escolha outro plano. Se a troca remover um código, a mensagem identifica o código e o período restrito. A resposta do servidor **Invalid billing interval** indica que o período enviado não era month nem year.

## Resultado esperado

Você entende o total recorrente exato, o direito ao armazenamento, os adicionais incluídos, o status da promoção e o ajuste proporcional imediato do período escolhido.

## Guias relacionados

- [Revisar faturas e pagamentos](/account/invoices-and-payment)
- [Escolher ou mudar um plano](/account/choose-plan)
