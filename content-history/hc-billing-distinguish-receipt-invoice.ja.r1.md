---
{
  "articleId": "hc-billing-distinguish-receipt-invoice",
  "locale": "ja",
  "revision": 1,
  "title": "領収書と請求書の違いを確認する",
  "summary": "dosyaのチェックアウト領収書で支払いを確認し、Stripeの請求書PDFで税務に必要な請求情報、日付、ステータス、合計を確認してから保管します。",
  "category": "account",
  "articleSlug": "billing-distinguish-receipt-invoice",
  "status": "published",
  "lastReviewed": "2026-11-08",
  "verification": "apps/web/src/pages/checkout-success.tsx、apps/web/src/pages/billing.tsx、apps/api/src/pages/api/billing/receipt.ts、apps/api/src/pages/api/billing/status.tsを使って2026-10-14にローカルで確認しました。本番環境のStripe記録は開いていません。",
  "related": [
    "hc-billing-invoices",
    "hc-billing-portal"
  ],
  "keywords": [
    "領収書 請求書 違い",
    "請求書と支払いの詳細",
    "dosya ヘルプ",
    "安全なクラウドストレージ"
  ],
  "sourceRevision": 5,
  "sourceHash": "06e76308029297cdfc3abad46f285ccb43d46fa14e29e5923eee69383fa90ad5"
}
---
Stripeでのチェックアウト後、dosyaには関連する2つの記録が表示されます。**注文の領収書・Stripe**パネルは完了した取引を確認するもので、リンク先のStripe請求書は保存用の請求書類です。


<figure class="help-screenshot"><a href="/screenshots/billing-distinguish-receipt-invoice-help-workflow-2026-10-14.webp"><img src="/screenshots/billing-distinguish-receipt-invoice-help-workflow-2026-10-14.webp" alt="Stripeの取引詳細とともに支払い完了と請求書へのリンクを示すチェックアウト領収書。" width="1200" height="675" loading="lazy" decoding="async" /></a><figcaption>領収書でチェックアウトを確認し、リンク先のStripe請求書を開いて番号、請求元と請求先、税金、通貨、確定した合計を確認してください。<a href="/screenshots/billing-distinguish-receipt-invoice-help-workflow-2026-10-14.webp">スクリーンショットを原寸大で開く</a>。</figcaption></figure>

## 手順

1. 購入完了画面で**注文の領収書・Stripe**を確認します。請求書、日付、プラン、金額、カード、メール、ストレージが表示される場合があります。
2. ステータスが**お支払い受領済み**であることを確認します。**お支払いを処理中**はStripeがまだ支払い済みとして処理していないことを示し、容量は決済後に反映されます。
3. 請求書のURLがある場合は**請求書を表示**を選択します。経理に請求書番号、請求元と請求先の情報、税情報、通貨、明細、正式な支払いステータスが必要な場合は、このオンラインの書類またはPDFを使用します。
4. 過去の取引は**請求 → 請求書**を開き、期間と金額を照合してから**PDFをダウンロード**というタイトルのアイコンを使用します。

完了画面の領収書は画面上で確認できる概要で、Stripeから返されなかった項目は省略されることがあります。請求一覧には下書きと無効の請求書は含まれず、最大12件のStripe請求書が表示されます。PDFのない**upcoming**の見積もりが先頭に追加される場合もあります。


<figure class="help-screenshot"><a href="/screenshots/free-plan-at-a-glance-2026-10-12.webp"><img src="/screenshots/free-plan-at-a-glance-2026-10-12.webp" alt="有料の請求書履歴やStripe領収書がないFreeプランの請求画面。" width="1200" height="675" loading="lazy" decoding="async" /></a><figcaption>Stripeの請求記録がないFreeアカウントでは、経理に必要な有料請求書のPDFは取得できません。<a href="/screenshots/free-plan-at-a-glance-2026-10-12.webp">スクリーンショットを原寸大で開く</a>。</figcaption></figure>

## 確認できること

経理用に請求書PDFを保管し、領収書パネルでその請求書に対応するチェックアウトを確認できます。どちらをダウンロードしてもサブスクリプションや利用可能なストレージ容量は変わりません。

領収書の詳細を読み込めなかったと表示された場合は、請求画面を開き、請求書一覧または**Stripeポータルを開く**を使用してください。次回の見積もりは支払いの証明ではありません。完了した期間の支払い済み請求書を待ってください。

## 関連ガイド

- [請求書と支払いの詳細を探す](/account/invoices-and-payment)
- [請求期間の請求書を探す](/account/billing-locate-invoice-period)
