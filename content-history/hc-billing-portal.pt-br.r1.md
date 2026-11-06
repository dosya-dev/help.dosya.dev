---
{
  "articleId": "hc-billing-portal",
  "locale": "pt-br",
  "revision": 1,
  "title": "Abrir o portal de gerenciamento de cobrança",
  "summary": "Abra o portal do cliente Stripe pelo dosya para gerenciar a forma de pagamento salva ou o histórico de faturas do provedor. Depois, volte a Cobrança sem mudar de plano.",
  "category": "account",
  "articleSlug": "billing-portal",
  "status": "published",
  "lastReviewed": "2026-11-01",
  "verification": "Revisado em apps/web/src/pages/billing.tsx, apps/web/src/api/billing.ts, apps/api/src/pages/api/billing/portal.ts e apps/api/src/lib/stripe.ts. Nenhuma sessão do portal ou cliente Stripe de produção foi aberto durante a verificação.",
  "related": [
    "hc-billing-invoices",
    "hc-plan-choose"
  ],
  "keywords": [
    "portal de cobrança do Stripe",
    "gerenciar forma de pagamento",
    "faturas do dosya",
    "cobrança de armazenamento na nuvem"
  ],
  "sourceRevision": 6,
  "sourceHash": "ea1138b8afae486f3a871af2a0d427f81aa89a98152e34dbeee1aaafb2a1a333"
}
---
O dosya abre o portal do Stripe para o cliente de cobrança vinculado à conta conectada. Use-o para gerenciar a forma de pagamento salva e consultar o histórico de faturas do provedor. A troca de plano e o cancelamento da assinatura são feitos na página **Cobrança** do dosya, para executar as verificações de armazenamento, adicionais e redução de plano.

Dois controles do dosya criam o mesmo tipo de sessão do portal: **Gerenciar forma de pagamento** no cartão Assinatura e **Abrir portal do Stripe** no cabeçalho de Faturas. A sessão do portal é temporária. Ao sair, você volta a `/billing`.

<figure class="help-screenshot"><a class="workflow-map-link" href="/screenshots/billing-portal-workflow-map-2026-10-14.webp" data-light-href="/screenshots/billing-portal-workflow-map-2026-10-14.webp" data-dark-href="/screenshots/billing-portal-workflow-map-2026-10-14-dark.webp"><picture class="workflow-map"><source data-theme-source="dark" media="not all" srcset="/screenshots/billing-portal-workflow-map-2026-10-14-dark.webp" type="image/webp" /><img src="/screenshots/billing-portal-workflow-map-2026-10-14.webp" alt="Fluxo de trabalho de Billing no dosya: abrir o portal Stripe para gerenciar forma de pagamento ou faturas e voltar a Billing." width="1200" height="675" loading="lazy" decoding="async" /></picture></a><figcaption>Abra o portal pela página Billing da conta, confira os dados do cliente lá e volte ao dosya ao terminar. <a class="workflow-map-full" href="/screenshots/billing-portal-workflow-map-2026-10-14.webp" data-light-href="/screenshots/billing-portal-workflow-map-2026-10-14.webp" data-dark-href="/screenshots/billing-portal-workflow-map-2026-10-14-dark.webp">Abrir captura de tela em tamanho original</a>.</figcaption></figure>

## Passos

1. Entre na conta dosya cuja assinatura quer gerenciar e abra **Cobrança**. Alternar o espaço de trabalho não muda o cliente de cobrança.
2. No cartão Assinatura, confira o plano, o status, a data de renovação ou término e, se disponíveis, a bandeira e os quatro últimos dígitos do cartão.
3. Para gerenciar a forma de pagamento, selecione **Gerenciar forma de pagamento**. Para o histórico de faturas do provedor, selecione **Abrir portal do Stripe** acima de **Faturas**.
4. Aguarde enquanto o botão mostrar **Abrindo…**. O dosya solicita uma URL do portal do cliente e redireciona o navegador.
5. No Stripe, confirme o cliente ou e-mail de cobrança e o contexto da assinatura antes de alterar dados de pagamento ou baixar um documento.
6. Conclua a ação no provedor e use o controle de retorno dele para voltar a Cobrança no dosya.
7. Recarregue Cobrança e confira o resumo do cartão salvo ou a lista de faturas. As mudanças no provedor podem levar um pouco para aparecer no status espelhado do dosya.

<figure class="help-screenshot"><a href="/screenshots/free-plan-at-a-glance-2026-10-12.webp"><img src="/screenshots/free-plan-at-a-glance-2026-10-12.webp" alt="Resumo da assinatura dosya para conferir a conta e o plano antes de abrir o portal externo de cobrança." width="704" height="657" loading="lazy" decoding="async" /></a><figcaption>Use o resumo do plano e do pagamento no dosya como referência antes de entrar no portal externo do cliente. <a href="/screenshots/free-plan-at-a-glance-2026-10-12.webp">Abrir captura de tela em tamanho original</a>.</figcaption></figure>

## Acesso e abrangência

O acesso ao portal exige uma sessão autenticada da conta e um ID de cliente Stripe existente. Chaves de API são credenciais de acesso a arquivos e não podem criar sessões do portal de cobrança. Funções no espaço de trabalho não dão acesso ao cliente de cobrança de outro usuário.

Se a conta nunca teve assinatura, o servidor retorna **No billing account found. Subscribe to a plan first.** Use **Escolher um plano** para iniciar uma assinatura.

A URL do portal é uma credencial que dá acesso a quem a possui. Não a cole em mensagens ao suporte, capturas de tela ou documentos compartilhados. Abra uma nova sessão do portal em Cobrança se um link antigo expirar.

## Solução de problemas

Se o dosya informar um erro do portal, permaneça em Cobrança e atualize a página antes de tentar de novo. **Failed to create portal session** indica que o provedor não retornou uma URL utilizável. Se o Stripe mostrar o cliente errado, feche o portal sem alterar nada, saia da conta dosya incorreta e recomece pela conta certa.

Para mudar o plano, os adicionais ou cancelar a assinatura, volte ao dosya. Essas ações usam **Mudar plano**, **Adicionar armazenamento** ou **Cancelar assinatura**, em vez do fluxo de trabalho da forma de pagamento.

## Resultado esperado

O portal abre para o cliente de cobrança correto do dosya, a ação desejada relacionada ao pagamento ou à fatura é concluída e o navegador volta à página Cobrança.

## Guias relacionados

- [Revisar faturas e pagamentos](/account/invoices-and-payment)
- [Escolher ou mudar um plano](/account/choose-plan)
