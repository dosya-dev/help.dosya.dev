---
{
  "articleId": "hc-billing-update-payment-method",
  "locale": "ja",
  "revision": 1,
  "title": "請求ポータルでお支払い方法を更新する",
  "summary": "dosyaの請求画面からStripeの安全なポータルを開き、サブスクリプションのお支払い方法を変更します。dosyaに戻った後、伏せ字のカード情報を確認します。",
  "category": "account",
  "articleSlug": "billing-update-payment-method",
  "status": "published",
  "lastReviewed": "2026-11-08",
  "verification": "2026-10-14にapps/web/src/pages/billing.tsx、apps/web/src/api/billing.ts、apps/api/src/pages/api/billing/portal.ts、apps/api/src/pages/api/billing/receipt.tsをもとにローカルで検証しました。本番環境のStripeポータルの動作は検証していません。",
  "related": [
    "hc-billing-invoices",
    "hc-billing-portal"
  ],
  "keywords": [
    "お支払い方法を更新",
    "請求書と支払いの詳細",
    "dosyaヘルプ",
    "安全なクラウドストレージ"
  ],
  "sourceRevision": 5,
  "sourceHash": "8df5b2aa3595271ad3faa50607c1ff290ea8af93ad2984c120963c79e94bb76b"
}
---
支払い情報はStripeのカスタマーポータルで管理します。dosyaは、Stripeの顧客情報がすでにあるサインイン済みのアカウントに対してのみ、ポータルセッションを作成します。


<figure class="help-screenshot"><a href="/screenshots/billing-update-payment-method-help-workflow-2026-10-14.webp"><img src="/screenshots/billing-update-payment-method-help-workflow-2026-10-14.webp" alt="Manage payment method、Stripeポータルの認証、更新後の伏せ字のカード情報を示す英語版の請求画面。" width="1200" height="675" loading="lazy" decoding="async" /></a><figcaption>Manage payment methodを選択し、Stripeで変更を完了して、戻った後に新しいカードブランドと下4桁を確認します。<a href="/screenshots/billing-update-payment-method-help-workflow-2026-10-14.webp">スクリーンショットを原寸で開く</a>。</figcaption></figure>

## 手順

1. **請求**を開き、サブスクリプションのプランと更新日、表示されているカードブランドと下4桁を確認します。
2. **お支払い方法を管理**を選択します。dosyaが短時間有効なポータルURLをリクエストしている間、ボタンは**開いています…**に変わります。
3. Stripeでお支払い方法を追加または変更し、求められた場合はサブスクリプションの標準のお支払い方法に設定します。銀行が認証を求める場合は、Stripeの認証手順に従ってください。
4. ポータルの戻る操作でdosyaの請求画面に戻り、再読み込みして伏せ字のカード情報を確認します。

請求書の上にある**Stripeポータルを開く**からも同じポータルを開けます。dosyaでのセルフサービスによるプラン変更とキャンセルは、それぞれ専用の安全な手順で行います。これらの操作には請求画面の**プランを変更**または**サブスクリプションを解約**を使ってください。


<figure class="help-screenshot"><a href="/screenshots/free-plan-at-a-glance-2026-10-12.webp"><img src="/screenshots/free-plan-at-a-glance-2026-10-12.webp" alt="Stripeの顧客情報や管理できるサブスクリプションのお支払い方法がない場合に表示される無料プランの画面。" width="1200" height="675" loading="lazy" decoding="async" /></a><figcaption>この状態のアカウントでは、Stripeの顧客請求情報が作成されるまでお支払い方法の管理画面を開けません。<a href="/screenshots/free-plan-at-a-glance-2026-10-12.webp">スクリーンショットを原寸で開く</a>。</figcaption></figure>

## 完了後の状態

変更したお支払い方法はStripeに保存され、その後dosyaにカードブランドと下4桁が表示されます。dosyaの画面にはカード番号は表示されません。

**No billing account found. Subscribe to a plan first.**は、管理対象のStripe顧客情報がアカウントにないことを意味します。**Failed to create portal session**は、使用できるポータルURLが返されなかったことを意味します。再試行する前に請求画面を再読み込みしてください。サブスクリプションが存在しても、Stripeから標準のカード情報が返されなかった場合は、カード情報が表示されないこともあります。

## 関連ガイド

- [請求書と支払い情報を確認する](/account/invoices-and-payment)
- [請求先の情報を確認する](/account/billing-review-invoice-identity)
