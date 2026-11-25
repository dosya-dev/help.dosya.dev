---
{
  "articleId": "hc-billing-invoices",
  "locale": "ja",
  "revision": 1,
  "title": "請求書を確認して支払い情報を更新する",
  "summary": "最近のStripe請求書や次回の請求予定を確認し、利用可能なPDFを安全にダウンロードできます。請求に使われたカードを確認し、お支払い方法を変更するポータルも開けます。",
  "category": "account",
  "articleSlug": "invoices-and-payment",
  "status": "published",
  "lastReviewed": "2026-11-08",
  "verification": "2026-10-14にapps/web/src/pages/billing.tsx、apps/web/src/api/billing.ts、apps/api/src/pages/api/billing/status.ts、apps/api/src/pages/api/billing/portal.ts、apps/api/src/pages/api/billing/receipt.tsをもとにローカルで検証しました。本番環境のStripe記録は開いていません。",
  "related": [
    "hc-plan-upgrade-storage",
    "hc-billing-troubleshoot",
    "hc-profile-settings",
    "hc-contact-support"
  ],
  "keywords": [
    "請求書",
    "請求書のダウンロード",
    "お支払い方法",
    "Stripeポータル",
    "次回の請求書",
    "請求情報",
    "クラウドストレージ"
  ],
  "sourceRevision": 6,
  "sourceHash": "908f13a7f23c41f98bdc6166d585f50e924fb75ec3d8c0a03e5e11daaf35e8e5"
}
---
請求画面には有効なサブスクリプション、標準カードの情報、最近の請求書履歴、保護されたStripeポータルへのリンクがまとまっています。


<figure class="help-screenshot"><a class="workflow-map-link" href="/screenshots/invoices-and-payment-workflow-map-2026-10-14.webp" data-light-href="/screenshots/invoices-and-payment-workflow-map-2026-10-14.webp" data-dark-href="/screenshots/invoices-and-payment-workflow-map-2026-10-14-dark.webp"><picture class="workflow-map"><source data-theme-source="dark" media="not all" srcset="/screenshots/invoices-and-payment-workflow-map-2026-10-14-dark.webp" type="image/webp" /><img src="/screenshots/invoices-and-payment-workflow-map-2026-10-14.webp" alt="Subscription、Next invoice、Invoices、Open Stripe portal、Manage payment methodが表示された英語版の請求画面。" width="1200" height="675" loading="lazy" decoding="async" /></picture></a><figcaption>この画面には現在のサブスクリプションの見積もり、最近確定した請求書、Stripeの請求ツールへの安全なリンクがまとまっています。<a class="workflow-map-full" href="/screenshots/invoices-and-payment-workflow-map-2026-10-14.webp" data-light-href="/screenshots/invoices-and-payment-workflow-map-2026-10-14.webp" data-dark-href="/screenshots/invoices-and-payment-workflow-map-2026-10-14-dark.webp">スクリーンショットを原寸で開く</a>。</figcaption></figure>

## 手順

1. **請求**を開き、**サブスクリプション**の価格、請求間隔、更新日または終了日、状態バッジ、表示される場合は伏せ字のカードを確認します。
2. キャンセル予定のないサブスクリプションでは、**Next invoice [amount] on [date]**を確認します。これはStripeによる次回の見積もりで、変わる場合があります。
3. **請求書**で期間、金額、状態を照合します。dosyaはStripeに12件の請求書をリクエストし、下書きと無効化済みの項目を除外します。**PDFをダウンロード**はStripeがPDFのURLを返した場合にのみ表示されます。
4. Stripe上の請求記録には**Stripeポータルを開く**、標準カードの変更には**お支払い方法を管理**を選択します。
5. 変更後のカード情報や新たに確定した請求書の情報を確かなものとして扱う前に、請求画面に戻って再読み込みしてください。

請求画面へのアクセスはワークスペースのロールではなくサインイン済みアカウントに紐づき、APIキーによる認証では拒否されます。ポータルURLは持っている人が利用できる認証情報です。共有したりサポートへのメッセージに貼り付けたりしないでください。


<figure class="help-screenshot"><a href="/screenshots/free-plan-at-a-glance-2026-10-12.webp"><img src="/screenshots/free-plan-at-a-glance-2026-10-12.webp" alt="サブスクリプション、標準カード、今後の請求、ダウンロード可能な請求書が表示されていない無料プランのアカウント画面。" width="1200" height="675" loading="lazy" decoding="async" /></a><figcaption>支払い済みの請求を調べているときにこの状態が表示される場合、通常は別のアカウントでサインインしています。<a href="/screenshots/free-plan-at-a-glance-2026-10-12.webp">スクリーンショットを原寸で開く</a>。</figcaption></figure>

## 完了後の状態

目的の請求書をStripeからダウンロードできます。次回の請求額は見積もりとして扱い、お支払い方法の変更はカードブランドと下4桁で確認できます。

**請求情報を読み込めませんでした。**は請求情報を取得できなかったことを意味します。請求書だけを取得できなかった場合でも、請求画面の残りが表示され、履歴が空になることがあります。請求書がないと判断する前にStripeポータルを確認してください。

## 関連ガイド

- [請求書の対象期間を確認する](/account/billing-locate-invoice-period)
- [お支払い方法を更新する](/account/billing-update-payment-method)
