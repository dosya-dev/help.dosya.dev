---
{
  "articleId": "hc-plan-prepare-over-quota",
  "locale": "pt-br",
  "revision": 1,
  "title": "Prepare uma conta acima da cota para mudar de plano",
  "summary": "Prepare uma conta acima do limite futuro: calcule o déficit, escolha entre ampliar a capacidade ou liberar espaço e proteja todos os arquivos existentes contra perda de dados.",
  "category": "account",
  "articleSlug": "plan-prepare-over-quota",
  "status": "published",
  "lastReviewed": "2026-11-01",
  "verification": "Verificado localmente com apps/web/src/pages/billing.tsx, apps/web/src/components/billing/cancel-dialog.tsx, apps/api/src/pages/api/billing/status.ts, apps/api/src/pages/api/billing/subscription.ts e apps/api/src/pages/api/billing/cron.ts em 2026-10-14. A cota em produção não foi alterada.",
  "related": [
    "hc-plan-upgrade-storage",
    "hc-checkout-verify"
  ],
  "keywords": [
    "preparar mudança de plano acima da cota",
    "detalhes da mudança de plano e armazenamento",
    "ajuda do dosya",
    "armazenamento seguro na nuvem"
  ],
  "sourceRevision": 5,
  "sourceHash": "0713a3cb32a893b2bad856473413d98aad122e5796da1c726bc82c4e3829f5e3"
}
---
O aviso em **Cobrança** indica que o uso dos espaços de trabalho que você possui supera o limite efetivo de armazenamento da conta. O dosya pausa envios em todos os espaços de trabalho, mas não exclui arquivos armazenados.


<figure class="help-screenshot"><a href="/screenshots/plan-prepare-over-quota-help-workflow-2026-10-14.webp"><img src="/screenshots/plan-prepare-over-quota-help-workflow-2026-10-14.webp" alt="Aviso Over the limit com armazenamento usado, limite atual, déficit e ações Add storage e Free up space." width="1200" height="675" loading="lazy" decoding="async" /></a><figcaption>Elimine o déficit exibido ampliando a capacidade ou reduzindo os arquivos contabilizados. Aguarde o uso de armazenamento ficar dentro de Total limit. <a href="/screenshots/plan-prepare-over-quota-help-workflow-2026-10-14.webp">Abrir captura de tela em tamanho original</a>.</figcaption></figure>

## Passos

1. Leia no aviso o uso, o limite e o valor de **Excesso: [size]**.
2. Escolha entre **Adicionar armazenamento** e **Liberar espaço**. Amplie a capacidade para cobrir o déficit e o próximo envio planejado. A limpeza deve reduzir os bytes contabilizados dos espaços de trabalho que você possui para abaixo do limite.
3. Antes de uma redução de plano ou do vencimento de um pacote, calcule o limite futuro: plano base de destino mais os extras que permanecerão ativos.
4. Conclua ou pare os envios ativos antes de alterar a cobrança. Mantenha os originais locais até confirmar o novo limite.
5. Após liberar espaço ou comprar, recarregue **Cobrança**. Aguarde o uso de armazenamento ficar igual ou inferior ao **Limite total** antes de tentar um pequeno envio de novo.

O cancelamento mantém o armazenamento pago até o fim do período e por mais um período de carência de 14 dias. Uma redução de plano confirmada pode entrar em vigor pela atualização da assinatura e gerar ajustes proporcionais. Não suponha que a carência do cancelamento valha para uma troca deliberada de plano.


<figure class="help-screenshot"><a href="/screenshots/storage-breakdown-2026-10-12.webp"><img src="/screenshots/storage-breakdown-2026-10-12.webp" alt="Distribuição do armazenamento para prever quais planos, adicionais, licenças e indicações permanecem após a mudança planejada." width="1200" height="675" loading="lazy" decoding="async" /></a><figcaption>Calcule o limite futuro com as contribuições que continuarão ativas para os envios não permanecerem pausados após mudar a cobrança. <a href="/screenshots/storage-breakdown-2026-10-12.webp">Abrir captura de tela em tamanho original</a>.</figcaption></figure>

## Resultado esperado

O estado vermelho **Acima do limite** desaparece após ampliar a capacidade ou reduzir os dados contabilizados. Os arquivos existentes na nuvem permanecem durante toda a limitação.

Se os envios continuarem pausados, confira os limites de cada espaço de trabalho e a permissão de enviar da sua função, além do total da conta. Evite duplicar a finalização da compra enquanto o Stripe ainda sincroniza.

## Guias relacionados

- [Cancele ou reduza o plano](/account/cancel-or-downgrade)
- [Confira uma ampliação do armazenamento](/account/plan-verify-storage-upgrade)
