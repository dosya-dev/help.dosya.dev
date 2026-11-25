---
{
  "articleId": "hc-billing-reconcile-invoice-plan",
  "locale": "ja",
  "revision": 1,
  "title": "請求書と有効なプランを照合する",
  "summary": "請求されたサブスクリプション項目、請求間隔、ストレージ台帳、日割り額を、同じ請求期間の請求書と比較します。",
  "category": "account",
  "articleSlug": "billing-reconcile-invoice-plan",
  "status": "published",
  "lastReviewed": "2026-11-08",
  "verification": "2026-10-14にapps/web/src/pages/billing.tsx、apps/web/src/pages/checkout-success.tsx、apps/api/src/pages/api/billing/status.ts、apps/api/src/pages/api/billing/receipt.tsをもとにローカルで検証しました。本番環境のStripe記録は開いていません。",
  "related": [
    "hc-billing-invoices",
    "hc-billing-portal"
  ],
  "keywords": [
    "請求書 プラン 照合",
    "請求書と支払いの詳細",
    "dosyaヘルプ",
    "安全なクラウドストレージ"
  ],
  "sourceRevision": 5,
  "sourceHash": "73337a0d33d10f0d7e7badaa07e3cfae53c9629880019f40a28aeefddf9f9f77"
}
---
現在公開されているカタログは、旧プラン、プロモーション、日割りの請求と異なる場合があります。請求書は、その発行元となったサブスクリプションの状態と照合してください。


<figure class="help-screenshot"><a href="/screenshots/billing-reconcile-invoice-plan-help-workflow-2026-10-14.webp"><img src="/screenshots/billing-reconcile-invoice-plan-help-workflow-2026-10-14.webp" alt="サブスクリプションとストレージ台帳の値から、対応する請求期間と日割り額を照合する経路。" width="1200" height="675" loading="lazy" decoding="async" /></a><figcaption>サブスクリプションの請求間隔と台帳の項目を、その期間の請求書の各明細、割引、税、クレジット、日割り額と比較してください。<a href="/screenshots/billing-reconcile-invoice-plan-help-workflow-2026-10-14.webp">スクリーンショットを原寸で開く</a>。</figcaption></figure>

## 手順

1. 請求画面を開き、**サブスクリプション**の価格、`/mo`または`/yr`の請求間隔、プラン名、更新日、マスクされたカード情報を記録します。
2. **ストレージ台帳**で、基本プランの行と、すべてのアドオン、有効化済みパッケージ、**紹介ボーナス**を記録します。太字の**合計の上限**がアカウントの実際の上限です。
3. 表示期間に対象の請求が含まれる請求書を選びます。PDFをダウンロードし、明細の説明、数量、割引、税、クレジット、最終合計を比較します。
4. プラン変更の場合は、決済の領収書にある**次回の請求書**と**請求書の日付**の行を確認します。既存のサブスクリプションの変更にはStripeの日割り計算が使われ、決済時にすぐ請求されず、次の請求書に載る場合があります。
5. プラン項目に反映されたStripeの単価がカタログの現在の定価と異なる場合は、Stripeの単価を正とします。

オーナーであるワークスペースの使用量はアカウント全体で合算されます。アドオン、有効なライセンス付与、紹介クレジットは基本プランに加算されるため、請求書の明細だけでは**合計の上限**の全容量を説明できません。


<figure class="help-screenshot"><a href="/screenshots/free-plan-at-a-glance-2026-10-12.webp"><img src="/screenshots/free-plan-at-a-glance-2026-10-12.webp" alt="有料プランと請求書を比較する前に、サブスクリプションがない基準を示すFreeプランの概要。" width="1200" height="675" loading="lazy" decoding="async" /></a><figcaption>この基準には有料サブスクリプション項目がないため、ここでの請求は別のアカウントまたは対応付けられていないStripe記録を示します。<a href="/screenshots/free-plan-at-a-glance-2026-10-12.webp">スクリーンショットを原寸で開く</a>。</figcaption></figure>

## 操作後の状態

請求された各明細に対応するサブスクリプション項目、日割り額、税、割引の説明があり、請求画面の台帳で変更後のストレージ容量を確認できます。

台帳と合計が一時的に一致しない場合は、数秒後に再読み込みしてください。画面では**合計の上限**を正としています。説明のつかない差異を報告する前に、請求書番号と決済の参照番号を控えてください。

## 関連ガイド

- [請求書の対象期間を確認する](/account/billing-locate-invoice-period)
- [プラン変更を確認する](/account/verify-plan-change)
