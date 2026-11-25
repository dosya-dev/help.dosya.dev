---
{
  "articleId": "hc-billing-locate-invoice-period",
  "locale": "ja",
  "revision": 1,
  "title": "請求期間の請求書を探す",
  "summary": "dosyaの請求をStripeの請求期間、金額、ステータスと照合し、最大12件の請求書履歴から正しいPDFを安全にダウンロードします。",
  "category": "account",
  "articleSlug": "billing-locate-invoice-period",
  "status": "published",
  "lastReviewed": "2026-11-08",
  "verification": "apps/web/src/pages/billing.tsxとapps/api/src/pages/api/billing/status.tsを使い、12件の請求書、ステータスのフィルター、PDF、次回の請求書、10秒のタイムアウトの処理を含め、2026-10-14にローカルで確認しました。本番環境のStripe記録は開いていません。",
  "related": [
    "hc-billing-invoices",
    "hc-billing-portal"
  ],
  "keywords": [
    "請求期間 請求書 探す",
    "請求書と支払いの詳細",
    "dosya ヘルプ",
    "安全なクラウドストレージ"
  ],
  "sourceRevision": 5,
  "sourceHash": "d4fcd4b2d14a9d3458feeaaddfb8ed2eef57569454528ffc5103e199337d3806"
}
---
請求画面の**請求書**カードには、Stripeの期間が開始日から終了日**まで**の形式で表示され、その後に金額とステータス、Stripeが提供する場合はPDFの操作が続きます。


<figure class="help-screenshot"><a href="/screenshots/billing-locate-invoice-period-help-workflow-2026-10-14.webp"><img src="/screenshots/billing-locate-invoice-period-help-workflow-2026-10-14.webp" alt="確定したStripe請求書の期間、金額、ステータスとPDFダウンロード操作を示す請求書一覧。" width="1200" height="675" loading="lazy" decoding="async" /></a><figcaption>請求の期間と金額を照合し、該当する確定済み請求書のPDFダウンロードを選択してください。<a href="/screenshots/billing-locate-invoice-period-help-workflow-2026-10-14.webp">スクリーンショットを原寸大で開く</a>。</figcaption></figure>

## 手順

1. サブスクリプションを所有するアカウントで**請求**を開きます。ワークスペースのロールでは、他の人の請求アカウントにアクセスできません。
2. 照合する請求の日付、金額、通貨、カード明細の参照番号を控えます。
3. **請求書**で表示された期間と金額を比較します。APIは最大12件の請求書を取得し、下書きと無効の記録を除外します。
4. 過去の請求を探す際は、**upcoming**と表示された行を選択しないでください。これはPDFのない見積もりで、Stripeによる確定前に変更されることがあります。
5. 一致する確定済みの行で**PDFをダウンロード**を開き、Stripeの書類内で請求書番号と支払い済みまたは未払いのステータスを確認します。

一覧の金額はStripeの`amount_paid`で、これがない場合は`amount_due`です。現在のカタログ価格から再計算されたものではありません。この違いは割引、旧価格、税金、クレジット、日割り計算に関係します。


<figure class="help-screenshot"><a href="/screenshots/free-plan-at-a-glance-2026-10-12.webp"><img src="/screenshots/free-plan-at-a-glance-2026-10-12.webp" alt="サインイン中のアカウントに対象の請求書がないことを確認するためのFreeプランの請求画面。" width="1200" height="675" loading="lazy" decoding="async" /></a><figcaption>想定した履歴の代わりにこのFreeプラン画面が表示された場合は、サブスクリプションのオーナーの請求画面を開いているか確認してください。<a href="/screenshots/free-plan-at-a-glance-2026-10-12.webp">スクリーンショットを原寸大で開く</a>。</figcaption></figure>

## 確認できること

保存したPDFに対象の開始日から終了日までの期間が含まれ、該当するアカウントの請求と一致します。開く操作とダウンロードは読み取り専用です。

対象期間が表示される12件より古い場合は、**Stripeポータルを開く**を選択し、Stripeでより古い履歴を確認してください。**請求書はまだありません。**はAPIが対象の項目を返さなかったことを意味します。請求サポートに問い合わせる前にサインイン中のアカウントを確認してください。

## 関連ガイド

- [請求書の請求先情報を確認する](/account/billing-review-invoice-identity)
- [請求書とプランを照合する](/account/billing-reconcile-invoice-plan)
