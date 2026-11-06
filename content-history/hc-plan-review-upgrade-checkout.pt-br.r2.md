---
{
  "articleId": "hc-plan-review-upgrade-checkout",
  "locale": "pt-br",
  "revision": 2,
  "title": "Confira a ampliação do armazenamento antes da finalização da compra",
  "summary": "Confira plano, período de cobrança, quantidades de adicionais, promoção e total atual do Stripe antes de autorizar e pagar pela ampliação do armazenamento com segurança.",
  "category": "account",
  "articleSlug": "plan-review-upgrade-checkout",
  "status": "published",
  "lastReviewed": "2026-11-02",
  "verification": "Verificado localmente com apps/web/src/components/billing/plan-chooser.tsx, apps/api/src/pages/api/billing/catalog.ts, apps/api/src/pages/api/billing/preview.ts, apps/api/src/pages/api/billing/checkout.ts e apps/api/src/pages/api/billing/subscription.ts em 2026-10-14. A finalização da compra em produção não foi testada. Os preços, os tamanhos de plano e o fim da venda de adicionais de armazenamento para novos clientes foram conferidos no código em 2026-11-02 com apps/api/src/lib/plans.ts e apps/api/migrations/0495_pricing_2026_11.sql.",
  "related": [
    "hc-plan-upgrade-storage",
    "hc-checkout-verify"
  ],
  "keywords": [
    "conferir ampliação antes da finalização da compra",
    "detalhes da mudança de plano e armazenamento",
    "ajuda do dosya",
    "armazenamento seguro na nuvem"
  ],
  "sourceRevision": 6,
  "sourceHash": "290e15be94901d721d0151b2e67788e506f1e811418f05b3f7f49593502b0699"
}
---
Confira o carrinho antes de sair do dosya para o Stripe, sobretudo o tamanho do plano, o período e as linhas de adicionais.


<figure class="help-screenshot"><a href="/screenshots/plan-review-upgrade-checkout-help-workflow-2026-10-14.webp"><img src="/screenshots/plan-review-upgrade-checkout-help-workflow-2026-10-14.webp" alt="Carrinho de ampliação com plano, período, quantidade do adicional de 100 GB, resultado da promoção e total atual do Stripe." width="1200" height="675" loading="lazy" decoding="async" /></a><figcaption>Confira as quantidades do carrinho e o ajuste proporcional ou valor da finalização da compra antes de sair do dosya para autorizar a compra de armazenamento. <a href="/screenshots/plan-review-upgrade-checkout-help-workflow-2026-10-14.webp">Abrir captura de tela em tamanho original</a>.</figcaption></figure>

## Passos

1. Abra **Cobrança** e selecione **Mudar plano**. Agora, mais espaço vem de um tamanho de plano maior, porque os adicionais de armazenamento não são mais vendidos para novos clientes.
2. Confirme o plano, o período mensal ou anual e a quantidade de cada adicional. Os tamanhos vão até 20 TB.
3. Só aplique uma promoção após conferir o valor ou porcentagem, duração, restrição de período e disponibilidade. O servidor valida de novo.
4. Compare o valor atual da finalização da compra e a capacidade resultante com o uso atual. Para uma assinatura existente, confira a prévia do ajuste proporcional em vez de esperar um novo pagamento na finalização da compra.
5. Continue uma só vez. Mantenha a aba do Stripe aberta durante a autenticação e o retorno ao dosya.

O catálogo carregado pelo seletor é o que vale. As capacidades fixas usadas como alternativa vão de 100 GB no Starter a 20 TB. Os preços e a disponibilidade dos planos ativos podem ser alterados no servidor.


<figure class="help-screenshot"><a href="/screenshots/storage-breakdown-2026-10-12.webp"><img src="/screenshots/storage-breakdown-2026-10-12.webp" alt="Distribuição do armazenamento para comparar a capacidade atual com o total previsto na finalização da compra conferida." width="1200" height="675" loading="lazy" decoding="async" /></a><figcaption>O plano base e as quantidades de adicionais planejados devem corresponder a este registro após a conclusão no Stripe e a sincronização do dosya. <a href="/screenshots/storage-breakdown-2026-10-12.webp">Abrir captura de tela em tamanho original</a>.</figcaption></figure>

## Resultado esperado

A compra autorizada contém o plano, o período e a quantidade de armazenamento desejados. O navegador volta a uma confirmação no dosya sem uma segunda finalização da compra.

Uma recusa do servidor que cita o plano antigo e o novo é causada pela proteção contra redução de plano, não uma falha de ampliação. Para promoções inválidas, remova o código ou escolha um período de cobrança elegível antes de reenviar.

## Guias relacionados

- [Estime o armazenamento necessário](/account/plan-estimate-storage-upgrade)
- [Confira a mudança concluída](/account/verify-plan-change)
