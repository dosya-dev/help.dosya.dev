---
{
  "articleId": "hc-plan-choose",
  "locale": "ja",
  "revision": 1,
  "title": "ストレージに合ったプランを選ぶ",
  "summary": "現在のプランの容量、料金、運用上の制限を比較し、購入手続きの前に最新のカタログで請求間隔を選びます。",
  "category": "account",
  "articleSlug": "choose-plan",
  "status": "published",
  "lastReviewed": "2026-11-08",
  "verification": "2026-10-14にapps/web/src/components/billing/plan-chooser.tsx、apps/api/src/pages/api/billing/catalog.ts、apps/api/src/lib/plans.ts、apps/api/src/lib/addons.tsを照合してローカルで検証しました。本番のカタログと購入手続きは実行していません。料金、プラン容量、新規購入者へのストレージアドオン販売終了は、2026-11-02にapps/api/src/lib/plans.tsとapps/api/migrations/0495_pricing_2026_11.sqlのコードを確認しました。",
  "related": [
    "hc-free-plan",
    "hc-storage-usage",
    "hc-plan-upgrade-storage",
    "hc-plan-cancel-downgrade"
  ],
  "keywords": [
    "プラン選択",
    "ストレージプラン",
    "請求プラン",
    "ストレージの余裕",
    "プラン比較",
    "クラウドストレージ"
  ],
  "sourceRevision": 7,
  "sourceHash": "e8874c33cafacf0f33ddd6f60e57b3b260b9594ddb5d28a10a244d6eea68885d"
}
---
dosyaは請求カタログから有効なプランと料金を読み込むため、最新のプラン選択画面を使ってください。固定のフォールバック容量はFreeが5 GB、Starterが100 GB、Plusが500 GB、Proが1 TB、Businessが2 TBで、それより大きい容量は4 TB、6 TB、8 TB、10 TB、20 TBです。


<figure class="help-screenshot"><a class="workflow-map-link" href="/screenshots/choose-plan-workflow-map-2026-10-14.webp" data-light-href="/screenshots/choose-plan-workflow-map-2026-10-14.webp" data-dark-href="/screenshots/choose-plan-workflow-map-2026-10-14-dark.webp"><picture class="workflow-map"><source data-theme-source="dark" media="not all" srcset="/screenshots/choose-plan-workflow-map-2026-10-14-dark.webp" type="image/webp" /><img src="/screenshots/choose-plan-workflow-map-2026-10-14.webp" alt="有効なプランカード、月払いまたは年払い、付属ストレージ、カートの確認への経路を示すプラン選択画面。" width="1200" height="675" loading="lazy" decoding="async" /></picture></a><figcaption>最新のプランカードと運用上の制限を比較し、Stripeでの承認前に選択した請求間隔と金額を確認してください。<a class="workflow-map-full" href="/screenshots/choose-plan-workflow-map-2026-10-14.webp" data-light-href="/screenshots/choose-plan-workflow-map-2026-10-14.webp" data-dark-href="/screenshots/choose-plan-workflow-map-2026-10-14-dark.webp">スクリーンショットを原寸大で開く</a>。</figcaption></figure>

## 手順

1. **請求**を開き、所有するワークスペースの使用量と**合計の上限**を確認してください。
2. サブスクリプションがない場合は**プランを選択**、ある場合は**プランを変更**を選択してください。カードと付属ストレージを比較します。
3. 選択したカタログ項目が対応する場合に限り、月払いと年払いを切り替えてください。カートではプランとアドオンの両方に表示された請求間隔が使われます。
4. ストレージに加えてプラン固有の運用上の制限も考慮してください。現在のフォールバックでは、FreeからBusinessまで順にWordPressサイトを1/3/10/25/無制限、バックアップの保持期間を最大7/30/90/180/365日としています。4 TBから20 TBの容量はBusinessと同じ制限です。
5. Stripeに進むか既存のサブスクリプションの変更を適用する前に、カート、プロモーションの適用結果、最新の金額を確認してください。

現在のフォールバック月額料金はStarterが$1.49、Plusが$2.49、Proが$4.49、Businessが$6.99、4 TBが$12.99、6 TBが$19.49、8 TBが$25.99、10 TBが$32.49、20 TBが$64.99です。年額は順に$14.99、$24.99、$44.99、$64.99、$129.99、$194.99、$259.99、$324.99、$649.99です。EUではユーロで請求され、月額は順に€1.49、€2.49、€3.99、€6.49、€11.99、€17.99、€23.99、€29.99、€59.99、年額は€14.99、€24.99、€39.99、€59.99、€119.99、€179.99、€239.99、€299.99、€599.99です。年払いは月払いに比べて16%、Businessでは22%安くなります。既存のサブスクリプションには次回更新時から新しい低い料金が適用され、日割り計算はありません。管理者は有効なカタログの値を変更できるため、プラン選択画面の表示を正として扱ってください。


<figure class="help-screenshot"><a href="/screenshots/storage-breakdown-2026-10-12.webp"><img src="/screenshots/storage-breakdown-2026-10-12.webp" alt="容量の見積もりに使う基本プラン、追加分、紹介特典、上限合計のストレージ内訳。" width="1200" height="675" loading="lazy" decoding="async" /></a><figcaption>内訳を使い、別途加算される容量をすべて考慮したうえで、新しいプランに必要な基本容量を計算してください。<a href="/screenshots/storage-breakdown-2026-10-12.webp">スクリーンショットを原寸大で開く</a>。</figcaption></figure>

## 期待される結果

選択したプランが現在の使用量と今後の増加をカバーし、支払い承認前に請求間隔と金額が購入画面に明示されます。

現在の使用量を下回るプランにしてもデータは削除されませんが、上限を超えたアカウントでは新たにアップロードできません。ストレージアドオンは新規購入者には販売されなくなったため、容量が必要な場合はより大きなプランを選んでください。

## 関連ガイド

- [アップグレード前に必要な容量を見積もる](/account/plan-estimate-storage-upgrade)
- [プランをアップグレードする、またはストレージを追加する](/account/upgrade-storage)
