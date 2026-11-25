---
{
  "articleId": "hc-billing-review-invoice-identity",
  "locale": "ja",
  "revision": 1,
  "title": "請求書の請求先情報を確認する",
  "summary": "経理処理や経費精算用に保存する前に、Stripeの請求書の顧客、請求先住所、税情報、通貨、請求書番号を確認します。",
  "category": "account",
  "articleSlug": "billing-review-invoice-identity",
  "status": "published",
  "lastReviewed": "2026-11-08",
  "verification": "2026-10-14にapps/web/src/pages/billing.tsx、apps/web/src/pages/checkout-success.tsx、apps/api/src/pages/api/billing/status.ts、apps/api/src/pages/api/billing/receipt.ts、apps/api/src/pages/api/billing/portal.tsをもとにローカルで検証しました。本番環境の請求書は開いていません。",
  "related": [
    "hc-billing-invoices",
    "hc-billing-portal"
  ],
  "keywords": [
    "請求書 請求先情報 確認",
    "請求書と支払いの詳細",
    "dosyaヘルプ",
    "安全なクラウドストレージ"
  ],
  "sourceRevision": 5,
  "sourceHash": "2f5d6389f6b5f2f83efc38e6c71a3dcb3f55fa4cc1f1193dea20eaace40487e7"
}
---
dosyaの請求書一覧には期間、金額、状態が表示されますが、顧客の住所や税情報は表示されません。請求先情報はStripeの請求書で確認してください。


<figure class="help-screenshot"><a href="/screenshots/billing-review-invoice-identity-help-workflow-2026-10-14.webp"><img src="/screenshots/billing-review-invoice-identity-help-workflow-2026-10-14.webp" alt="請求画面のPDFダウンロードからStripeの顧客、住所、税、通貨、請求書番号を確認する手順。" width="1200" height="675" loading="lazy" decoding="async" /></a><figcaption>確定したStripeの書類を開き、経理用に保管する前に顧客情報と税情報を確認してください。<a href="/screenshots/billing-review-invoice-identity-help-workflow-2026-10-14.webp">スクリーンショットを原寸で開く</a>。</figcaption></figure>

## 手順

1. **請求 → 請求書**を開いて正しい期間のPDFをダウンロードするか、完了した決済から**請求書を表示**を開きます。
2. 請求書番号、発行日または支払日、通貨、顧客名、メールアドレス、請求先住所、Stripeに表示される税番号を確認します。
3. プランまたはアドオンの説明と数量をdosyaの**ストレージ台帳**と照合します。請求書の金額を請求画面の行と照合します。
4. マスクされたカード情報は補助的な手がかりとして確認します。Stripeが標準カードを返す場合、dosyaにはブランドと下4桁が表示されます。
5. 請求先情報が誤っている場合は、請求書番号を控え、次の請求書が発行される前に請求サポートに連絡してください。この手順ではdosyaから支払い方法と請求書にアクセスできますが、請求先情報を編集する画面はありません。

ポータルの情報を変更しても、確定済みの請求書は自動的に書き換わりません。経理手続きに必要な元の記録と訂正後の記録を保管し、過去の請求書の訂正について請求サポートに問い合わせてください。


<figure class="help-screenshot"><a href="/screenshots/free-plan-at-a-glance-2026-10-12.webp"><img src="/screenshots/free-plan-at-a-glance-2026-10-12.webp" alt="dosyaの画面に顧客の住所や税情報が表示されていないFreeプランの請求画面。" width="1200" height="675" loading="lazy" decoding="async" /></a><figcaption>dosyaのこのページには請求書の請求先情報が表示されません。Stripe上の請求書またはダウンロードした請求書で確認してください。<a href="/screenshots/free-plan-at-a-glance-2026-10-12.webp">スクリーンショットを原寸で開く</a>。</figcaption></figure>

## 操作後の状態

請求書に目的の顧客と取引が示され、dosyaのサブスクリプション期間と明確に照合したうえで保管できます。確認によってアカウントは変更されません。

PDFアイコンが表示されない場合、その行が**upcoming**であるか、Stripeから`invoice_pdf`が提供されていない可能性があります。ポータルで表示される請求書を開くか、見積もりが確定するまで待ってください。

## 関連ガイド

- [領収書と請求書の違いを確認する](/account/billing-distinguish-receipt-invoice)
- [支払い方法を更新する](/account/billing-update-payment-method)
