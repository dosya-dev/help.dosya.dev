---
{
  "articleId": "hc-billing-download-receipt",
  "locale": "pt-br",
  "revision": 1,
  "title": "Baixar um recibo de pagamento",
  "summary": "Baixe o PDF da fatura do Stripe de um pagamento concluído e confira período de cobrança, valor e status com a linha correspondente no dosya antes de arquivar.",
  "category": "account",
  "articleSlug": "billing-download-receipt",
  "status": "published",
  "lastReviewed": "2026-11-01",
  "verification": "Revisado e conferido localmente em apps/web/src/pages/billing.tsx, apps/api/src/pages/api/billing/status.ts, apps/api/src/pages/api/billing/receipt.ts e apps/web/src/pages/checkout-success.tsx. Nenhuma fatura foi buscada no Stripe ou em uma conta de produção.",
  "related": [
    "hc-billing-invoices",
    "hc-plan-choose"
  ],
  "keywords": [
    "baixar recibo de pagamento",
    "PDF da fatura do Stripe",
    "fatura de cobrança do dosya",
    "recibo de armazenamento na nuvem"
  ],
  "sourceRevision": 6,
  "sourceHash": "97dfe2b1bb491d6fea248fea1d2257a33e73938101bdfa34cbc3699ccda8c11e"
}
---
O cartão **Faturas** busca as **12** faturas mais recentes do Stripe da conta conectada e omite rascunhos e registros anulados. Cada linha restante mostra início e fim do período de cobrança, valor, status e um ícone para baixar o PDF, se o Stripe forneceu a URL do PDF da fatura.

Uma linha **upcoming** é uma previsão e não tem link de PDF. Para obter um documento de pagamento, use uma linha concluída, normalmente marcada como **paid**. O arquivo baixado é o PDF da fatura do provedor. O dosya não gera nem reescreve seu conteúdo.

<figure class="help-screenshot"><a class="workflow-map-link" href="/screenshots/billing-download-receipt-workflow-map-2026-10-14.webp" data-light-href="/screenshots/billing-download-receipt-workflow-map-2026-10-14.webp" data-dark-href="/screenshots/billing-download-receipt-workflow-map-2026-10-14-dark.webp"><picture class="workflow-map"><source data-theme-source="dark" media="not all" srcset="/screenshots/billing-download-receipt-workflow-map-2026-10-14-dark.webp" type="image/webp" /><img src="/screenshots/billing-download-receipt-workflow-map-2026-10-14.webp" alt="Fluxo de trabalho do cartão Invoices para selecionar um período de cobrança pago e abrir o download do PDF do Stripe disponível." width="1200" height="675" loading="lazy" decoding="async" /></picture></a><figcaption>Escolha uma linha de fatura concluída com ícone de download. Uma estimativa <strong>upcoming</strong> não gera PDF de recibo. <a class="workflow-map-full" href="/screenshots/billing-download-receipt-workflow-map-2026-10-14.webp" data-light-href="/screenshots/billing-download-receipt-workflow-map-2026-10-14.webp" data-dark-href="/screenshots/billing-download-receipt-workflow-map-2026-10-14-dark.webp">Abrir captura de tela em tamanho original</a>.</figcaption></figure>

## Passos

1. Abra **Cobrança** na conta que fez o pagamento.
2. Role até **Faturas** e encontre a linha cujo período e valor correspondam à cobrança.
3. Confira o status. Não use a linha **upcoming** como comprovante de pagamento.
4. Em uma linha com URL de PDF, selecione o ícone de download com a dica **Baixar PDF**. O documento abre em uma nova aba ou segue a preferência de download de PDF do navegador.
5. Salve o PDF em um local aprovado se ele contiver dados de cobrança.
6. Compare o PDF com a linha do dosya: datas do período de cobrança, valor cobrado, moeda no documento, status da fatura e dados do cliente cobrado devem corresponder ao pagamento desejado.

<figure class="help-screenshot"><a href="/screenshots/free-plan-at-a-glance-2026-10-12.webp"><img src="/screenshots/free-plan-at-a-glance-2026-10-12.webp" alt="Referência do plano de cobrança do dosya para identificar a conta e a assinatura antes de escolher uma fatura concluída." width="704" height="657" loading="lazy" decoding="async" /></a><figcaption>Confirme a assinatura em Billing antes de conferir uma fatura concluída. O acesso às faturas pertence à conta conectada, não a uma função no espaço de trabalho. <a href="/screenshots/free-plan-at-a-glance-2026-10-12.webp">Abrir captura de tela em tamanho original</a>.</figcaption></figure>

## Se o ícone de PDF não aparecer

O dosya deixa o espaço do ícone vazio quando o Stripe não fornece uma URL `invoice_pdf`. Isso é esperado na estimativa sintética **upcoming**. Faturas em rascunho ou anuladas ficam totalmente fora da lista.

Selecione **Abrir portal do Stripe** no cabeçalho de **Faturas** para revisar o histórico de faturas do provedor. O portal também é a alternativa indicada quando o pagamento concluído existe, mas a linha do dosya não tem link de PDF.

Após a finalização da compra, a página de confirmação pode mostrar valor pago, moeda, número da fatura, horário do pagamento, e-mail de cobrança e bandeira do cartão com os quatro últimos dígitos, se o Stripe os retornar. São detalhes de confirmação. O documento para baixar e arquivar continua sendo o PDF da fatura ou a fatura hospedada disponível no Stripe.

## Solução de problemas

Se Cobrança mostrar **Não foi possível carregar as informações de cobrança.**, confirme o e-mail da conta conectada e recarregue. A requisição ao provedor para buscar faturas tem um limite de 10 segundos. Uma falha temporária do provedor pode deixar a lista vazia sem alterar a assinatura.

Se aparecer o cliente ou o valor errado, pare e volte ao dosya em vez de editar dados do provedor. Confira de novo qual conta dosya está conectada: Cobrança não muda junto com o espaço de trabalho ativo.

## Resultado esperado

Você tem o PDF do pagamento concluído que procurava. Período, valor, status, moeda e dados do cliente conferem com o registro de cobrança.

## Guias relacionados

- [Revisar faturas e pagamentos](/account/invoices-and-payment)
- [Escolher ou mudar um plano](/account/choose-plan)
