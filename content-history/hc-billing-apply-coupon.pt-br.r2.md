---
{
  "articleId": "hc-billing-apply-coupon",
  "locale": "pt-br",
  "revision": 2,
  "title": "Aplicar uma promoção ou um cupom",
  "summary": "Valide o Código promocional conforme o período de cobrança escolhido e a disponibilidade de resgates. Confira a duração, a linha Desconto e o total final antes da compra.",
  "category": "account",
  "articleSlug": "billing-apply-coupon",
  "status": "published",
  "lastReviewed": "2026-12-02",
  "verification": "Revisado em apps/web/src/components/billing/plan-chooser.tsx, apps/api/src/pages/api/billing/coupon/validate.ts, apps/api/src/lib/billing/promo-interval.ts e apps/api/src/lib/billing/promo-seats.ts. Nenhum código real foi resgatado e nenhuma consulta à produção ou ao Stripe foi feita.",
  "related": [
    "hc-billing-invoices",
    "hc-plan-choose"
  ],
  "keywords": [
    "aplicar código promocional do dosya",
    "cupom de armazenamento na nuvem",
    "desconto na cobrança",
    "código promocional anual"
  ],
  "sourceRevision": 7,
  "sourceHash": "a92a1437342e368bce0badbac3e060a8976732c66c8616d7093bae4b113dcf5d"
}
---
O código promocional é validado para o carrinho **Mensal** ou **Anual** ativo antes de pagar ou atualizar a assinatura. Se válido, aparece **Código [CODE] aplicado**, uma linha de **Desconto** é adicionada e o **Total** é recalculado. A validação, por si só, não gera cobrança nem consome o código.

Os códigos podem ter restrições de período de cobrança, validade, ativação, total de resgates, duração do desconto, moeda ou produtos elegíveis. O servidor valida de novo quando você solicita a finalização da compra ou a atualização de uma assinatura existente. Não confie em um desconto calculado manualmente.

<figure class="help-screenshot"><a class="workflow-map-link" href="/screenshots/billing-apply-coupon-workflow-map-2026-10-14.webp" data-light-href="/screenshots/billing-apply-coupon-workflow-map-2026-10-14.webp" data-dark-href="/screenshots/billing-apply-coupon-workflow-map-2026-10-14-dark.webp"><picture class="workflow-map"><source data-theme-source="dark" media="not all" srcset="/screenshots/billing-apply-coupon-workflow-map-2026-10-14-dark.webp" type="image/webp" /><img src="/screenshots/billing-apply-coupon-workflow-map-2026-10-14.webp" alt="Fluxo de trabalho do seletor de planos para escolher o período de cobrança, aplicar Promo code e conferir Discount e Total." width="1200" height="675" loading="lazy" decoding="async" /></picture></a><figcaption>Escolha o período de cobrança antes de aplicar o código. Depois, confira a duração e o total recalculado do carrinho. <a class="workflow-map-full" href="/screenshots/billing-apply-coupon-workflow-map-2026-10-14.webp" data-light-href="/screenshots/billing-apply-coupon-workflow-map-2026-10-14.webp" data-dark-href="/screenshots/billing-apply-coupon-workflow-map-2026-10-14-dark.webp">Abrir captura de tela em tamanho original</a>.</figcaption></figure>

## Passos

1. Abra **Cobrança** e escolha **Escolher um plano** ou **Mudar plano**.
2. Selecione **Mensal** ou **Anual** primeiro. Códigos restritos a um período são avaliados conforme essa escolha.
3. Escolha o plano e os adicionais para que o carrinho corresponda à compra desejada.
4. Digite o código em **Código promocional** e selecione **Aplicar**.
5. Leia a confirmação. Um desconto de uso único informa **desconto apenas no primeiro pagamento**. Uma promoção recorrente informa por quantos meses vale.
6. Confira se aparece uma linha verde de **Desconto** e se **Total** mostra o período esperado, `/mo` ou `/yr`.
7. Se você já tem uma assinatura, confira também a linha do ajuste proporcional: **A pagar hoje (proporcional)** quando a mudança sai mais cara, ou **Próxima fatura estimada (com ajuste proporcional)** quando sai mais barata. O desconto da promoção e o ajuste proporcional são calculados separadamente.
8. Só continue se o resumo da finalização da compra ou atualização ainda mostrar o plano, o período, o armazenamento e o valor com desconto desejados.

<figure class="help-screenshot"><a href="/screenshots/free-plan-at-a-glance-2026-10-12.webp"><img src="/screenshots/free-plan-at-a-glance-2026-10-12.webp" alt="Visão geral dos planos para escolher a assinatura de armazenamento desejada antes de aplicar uma promoção de cobrança." width="704" height="657" loading="lazy" decoding="async" /></a><figcaption>Identifique primeiro o plano de destino. Um cupom altera as condições de preço, sem mudar silenciosamente o plano de armazenamento selecionado. <a href="/screenshots/free-plan-at-a-glance-2026-10-12.webp">Abrir captura de tela em tamanho original</a>.</figcaption></figure>

## Erros e limites

- **Enter a promo code** indica que o campo enviado ficou vazio após remover espaços nas pontas.
- **That promo code is invalid or expired** indica código desconhecido ou indisponível.
- **This code is for yearly billing only.**, ou o equivalente mensal, indica período incorreto no carrinho.
- **This code cannot be used with this billing period.** indica que a lista de períodos configurada não permite essa escolha.
- **This code has no seats left.** indica que os resgates no Stripe e os manuais registrados atingiram o limite da campanha.
- **Too many promo code attempts. Try again in [n] minutes.** indica bloqueio da conta após repetidas tentativas com códigos desconhecidos. O limite por IP também permite no máximo 30 tentativas de consulta por minuto.

Ao mudar de Anual para Mensal ou vice-versa, o app remove automaticamente um código restrito ao outro período e explica o motivo. Aplique outro código elegível ou volte ao período aceito.

## Resultado esperado

O código continua associado ao período escolhido, sua duração está clara e os valores das linhas Desconto e Total conferem antes de qualquer pagamento ou atualização da assinatura.

## Guias relacionados

- [Revisar faturas e pagamentos](/account/invoices-and-payment)
- [Escolher ou mudar um plano](/account/choose-plan)
