---
{
  "articleId": "hc-plan-review-upgrade-checkout",
  "locale": "ja",
  "revision": 1,
  "title": "決済前にストレージのアップグレードを確認する",
  "summary": "ストレージのアップグレードを承認して支払う前に、選択したプラン、請求間隔、アドオンの数量、プロモーション、Stripeの最新の合計額を確認します。",
  "category": "account",
  "articleSlug": "plan-review-upgrade-checkout",
  "status": "published",
  "lastReviewed": "2026-11-08",
  "verification": "2026-10-14にapps/web/src/components/billing/plan-chooser.tsx、apps/api/src/pages/api/billing/catalog.ts、apps/api/src/pages/api/billing/preview.ts、apps/api/src/pages/api/billing/checkout.ts、apps/api/src/pages/api/billing/subscription.tsと照合してローカルで確認しました。本番環境の決済は実行していません。価格、プラン容量、新規購入者へのストレージアドオン販売終了については、2026-11-02にapps/api/src/lib/plans.tsとapps/api/migrations/0495_pricing_2026_11.sqlの実装を確認しました。",
  "related": [
    "hc-plan-upgrade-storage",
    "hc-checkout-verify"
  ],
  "keywords": [
    "プラン アップグレード 決済前 確認",
    "プランとストレージの変更内容",
    "dosyaヘルプ",
    "安全なクラウドストレージ"
  ],
  "sourceRevision": 6,
  "sourceHash": "290e15be94901d721d0151b2e67788e506f1e811418f05b3f7f49593502b0699"
}
---
dosyaからStripeに移動する前にカートを確認してください。特にプランの容量、請求間隔、アドオンの各項目を確認してください。


<figure class="help-screenshot"><a href="/screenshots/plan-review-upgrade-checkout-help-workflow-2026-10-14.webp"><img src="/screenshots/plan-review-upgrade-checkout-help-workflow-2026-10-14.webp" alt="選択したプラン、請求間隔、100 GBアドオンの数量、プロモーションの結果、Stripeの最新の合計額を示すアップグレードのカート。" width="1200" height="675" loading="lazy" decoding="async" /></a><figcaption>ストレージ購入を承認するためにdosyaを離れる前に、カートの各数量と日割り額または決済額を確認してください。<a href="/screenshots/plan-review-upgrade-checkout-help-workflow-2026-10-14.webp">スクリーンショットを原寸大で開く</a>。</figcaption></figure>

## 手順

1. 請求画面を開き、**プランを変更**を選択してください。ストレージアドオンは新規購入者への販売を終了したため、容量を増やすにはより大きなプランを選びます。
2. 選択したプラン、月払いまたは年払いの請求間隔、各アドオンの数量を確認してください。容量は最大20 TBです。
3. プロモーションは、金額または割引率、期間、請求間隔の制限、利用可否を確認してから適用してください。サーバーでも再検証されます。
4. 最新の決済額と変更後の容量を現在の使用量と比較してください。既存のサブスクリプションでは、新たな決済を想定せず、日割り計算のプレビューを確認してください。
5. 続行操作は1回だけ行ってください。認証とdosyaへのリダイレクトが終わるまでStripeのタブを開いたままにしてください。

選択画面に読み込まれたカタログが正しい情報です。現在のフォールバック用プラン容量は100 GBのStarterから20 TBまでですが、有効な価格と提供状況はサーバー側で変更できます。


<figure class="help-screenshot"><a href="/screenshots/storage-breakdown-2026-10-12.webp"><img src="/screenshots/storage-breakdown-2026-10-12.webp" alt="現在の容量と確認済みの決済で見込まれる合計容量を比較するためのストレージ内訳。" width="1200" height="675" loading="lazy" decoding="async" /></a><figcaption>Stripeでの処理が完了しdosyaの同期が終わると、予定した基本プランとアドオンの数量がこの内訳と一致するはずです。<a href="/screenshots/storage-breakdown-2026-10-12.webp">スクリーンショットを原寸大で開く</a>。</figcaption></figure>

## 結果

承認した購入に目的のプラン、請求間隔、ストレージ容量が含まれ、2回目の決済を行わずにブラウザがdosyaの成功画面に戻ります。

変更前後のプラン名を示すサーバーの拒否メッセージは、ダウングレードを防ぐためのもので、アップグレードの失敗ではありません。プロモーションが無効な場合は、コードを削除するか対象の請求間隔を選んでから再送信してください。

## 関連ガイド

- [必要なストレージを見積もる](/account/plan-estimate-storage-upgrade)
- [完了した変更を確認](/account/verify-plan-change)
