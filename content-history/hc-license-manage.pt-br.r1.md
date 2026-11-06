---
{
  "articleId": "hc-license-manage",
  "locale": "pt-br",
  "revision": 1,
  "title": "Gerenciar pacotes de armazenamento resgatados",
  "summary": "Confira o provedor, a capacidade e o estado de término ou renovação de cada pacote resgatado. Verifique o efeito exato no limite total de armazenamento da conta.",
  "category": "account",
  "articleSlug": "manage-license-storage",
  "status": "published",
  "lastReviewed": "2026-11-01",
  "verification": "Verificado localmente em apps/web/src/pages/billing.tsx, apps/web/src/lib/license-timeline.ts, apps/api/src/pages/api/billing/status.ts e apps/api/src/lib/billing/provider-entitlement.ts em 2026-10-14. Assinaturas de provedores em produção não foram alteradas.",
  "related": [
    "hc-license-redeem",
    "hc-storage-usage",
    "hc-plan-cancel-downgrade",
    "hc-billing-troubleshoot"
  ],
  "keywords": [
    "pacote resgatado",
    "armazenamento por licença",
    "armazenamento do Gumroad",
    "validade do pacote",
    "concessão de licença de armazenamento",
    "armazenamento na nuvem"
  ],
  "sourceRevision": 6,
  "sourceHash": "11dd01d24a9ad704eeb1c79aaa6a72aed4dbc629cb86b1407949be282392fde0"
}
---
Cobrança lista o armazenamento ativado por licenças do Gumroad e cupons do dosya separadamente da assinatura do Stripe.


<figure class="help-screenshot"><a class="workflow-map-link" href="/screenshots/manage-license-storage-workflow-map-2026-10-14.webp" data-light-href="/screenshots/manage-license-storage-workflow-map-2026-10-14.webp" data-dark-href="/screenshots/manage-license-storage-workflow-map-2026-10-14-dark.webp"><picture class="workflow-map"><source data-theme-source="dark" media="not all" srcset="/screenshots/manage-license-storage-workflow-map-2026-10-14-dark.webp" type="image/webp" /><img src="/screenshots/manage-license-storage-workflow-map-2026-10-14.webp" alt="Fluxo de trabalho de Redeemed packages com provedor, status ao longo do tempo, valor Adds e contribuição de armazenamento em Storage ledger." width="1200" height="675" loading="lazy" decoding="async" /></picture></a><figcaption>Conte as linhas de pacotes ativos, compare Adds com a composição do armazenamento e use Manage on Gumroad para assinaturas externas. <a class="workflow-map-full" href="/screenshots/manage-license-storage-workflow-map-2026-10-14.webp" data-light-href="/screenshots/manage-license-storage-workflow-map-2026-10-14.webp" data-dark-href="/screenshots/manage-license-storage-workflow-map-2026-10-14-dark.webp">Abrir captura de tela em tamanho original</a>.</figcaption></figure>

## Passos

1. Abra **Cobrança → Pacotes resgatados**. Cada linha mostra nome do pacote, provedor, período quando conhecido, data de resgate, status ao longo do tempo e **Adiciona [size]**.
2. Conte só linhas com status ativo. Concessões de licença encerradas ou revogadas ficam no histórico, mas contribuem com zero bytes.
3. Compare a contribuição do pacote ativo com sua linha em **Registro de armazenamento** e o **Limite total** em negrito.
4. Para pacotes do Gumroad, selecione **Gerenciar no Gumroad** para gerenciar a assinatura externa. A próxima renovação exibida é estimada pela data de compra. O Gumroad controla a data exata da cobrança.
5. Para um cupom com prazo, anote a data de término mostrada. Seu armazenamento deixa de contar nessa data, sem excluir arquivos existentes.

A capacidade resgatada se soma ao plano base, aos adicionais do Stripe e aos bônus de indicação. Se a perda de uma concessão de licença deixar o uso acima do novo total, os envios pausam e os arquivos ficam intactos.


<figure class="help-screenshot"><a href="/screenshots/storage-breakdown-2026-10-12.webp"><img src="/screenshots/storage-breakdown-2026-10-12.webp" alt="Distribuição do armazenamento: pacotes ativos somados ao plano base, adicionais, indicações e Total limit." width="1200" height="675" loading="lazy" decoding="async" /></a><figcaption>Só concessões de licença ativas aumentam este total. Pacotes encerrados ou revogados ficam no histórico, contribuindo com zero bytes. <a href="/screenshots/storage-breakdown-2026-10-12.webp">Abrir captura de tela em tamanho original</a>.</figcaption></figure>

## Resultado esperado

Cada pacote mostra claramente se está ativo, com término previsto ou encerrado. Só contribuições ativas entram no limite efetivo de armazenamento da conta.

Se a assinatura do provedor estiver ativa, mas a linha desatualizada, confira no Gumroad e recarregue Cobrança. Não resgate o mesmo código repetidamente. Autorizações de resgate em estado final informam que o link/código foi usado, expirou ou está indisponível.

## Guias relacionados

- [Resgate uma licença de armazenamento](/account/redeem-license)
- [Verifique o espaço após ampliar o armazenamento](/account/plan-verify-storage-upgrade)
