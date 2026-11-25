---
{
  "articleId": "hc-plan-estimate-storage-upgrade",
  "locale": "ja",
  "revision": 1,
  "title": "アップグレード前に必要な容量を見積もる",
  "summary": "プランやストレージ容量を選ぶ前に、所有するワークスペースの使用量、基本プラン、アドオン、ライセンス、紹介特典から必要な容量を正確に計算します。",
  "category": "account",
  "articleSlug": "plan-estimate-storage-upgrade",
  "status": "published",
  "lastReviewed": "2026-11-08",
  "verification": "2026-10-14にapps/web/src/pages/billing.tsx、apps/web/src/components/billing/plan-chooser.tsx、apps/api/src/pages/api/billing/status.ts、apps/api/src/lib/plans.ts、apps/api/src/lib/addons.ts、apps/api/migrations/0062_billing_v2_seed.sqlを照合してローカルで検証しました。本番環境の容量は変更していません。料金、プラン容量、新規購入者へのストレージアドオン販売終了は、2026-11-02にapps/api/src/lib/plans.tsとapps/api/migrations/0495_pricing_2026_11.sqlのコードを確認しました。",
  "related": [
    "hc-plan-upgrade-storage",
    "hc-checkout-verify"
  ],
  "keywords": [
    "アップグレード前の容量見積もり",
    "プランとストレージの変更内容",
    "dosyaヘルプ",
    "安全なクラウドストレージ"
  ],
  "sourceRevision": 6,
  "sourceHash": "fed3c3aedea16ecd361ec8657a4d6af2e9270db5b9b1c2c8a0f215e19f6686ca"
}
---
Billingの使用量の分子は所有するすべてのワークスペースのストレージを合算するため、アカウント全体の所有ワークスペースの使用量を基に見積もってください。


<figure class="help-screenshot"><a href="/screenshots/plan-estimate-storage-upgrade-help-workflow-2026-10-14.webp"><img src="/screenshots/plan-estimate-storage-upgrade-help-workflow-2026-10-14.webp" alt="使用済みストレージ、上限合計、予測される増加量、ストレージ追加のカタログ選択肢を使った容量見積もりの手順図。" width="1200" height="675" loading="lazy" decoding="async" /></a><figcaption>予測使用量から現在の上限を引き、作業に必要な余裕を含めてから、最新のカタログのプラン容量を比較してください。<a href="/screenshots/plan-estimate-storage-upgrade-help-workflow-2026-10-14.webp">スクリーンショットを原寸大で開く</a>。</figcaption></figure>

## 手順

1. Billingの**[used] used**と**合計の上限**を記録してください。使用済みバイト数から上限を引き、現在不足している容量を求めます。
2. 現在の使用量に予定しているアップロード量と作業用の余裕を加えてください。他の人が所有する共有ワークスペースはそのオーナーの使用量に計上され、自分のアカウントの合計には含まれません。
3. 基本プラン、各アドオンの数量、有効な引き換え済みパッケージ、紹介ボーナスの内訳を確認してください。
4. 予測値を最新のカタログの容量と比較してください。固定の基準容量はFreeが5 GB、Starterが100 GB、Plusが500 GB、Proが1 TB、Businessが2 TBで、それより大きい容量は4 TB、6 TB、8 TB、10 TB、20 TBです。
5. 容量だけが不足している場合は**プランを変更**を使い、予測値と余裕をカバーする最小の容量を選んでください。ストレージアドオンは新規購入者には販売されなくなりました。すでに持っているアドオンはアカウントに残ります。

選択画面ではバイナリのギガバイト（1 GB = 1,073,741,824バイト）で計算し、表示されたカタログが利用可能な項目と料金を決めます。現在の丸められた表示値と同じ合計を選ぶのではなく、進行中のアップロードとバックアップ保持のための余裕を残してください。


<figure class="help-screenshot"><a href="/screenshots/storage-breakdown-2026-10-12.webp"><img src="/screenshots/storage-breakdown-2026-10-12.webp" alt="基本プラン、アドオンの数量、引き換え済みパッケージ、紹介特典、実効合計を示すストレージ内訳。" width="1200" height="675" loading="lazy" decoding="async" /></a><figcaption>アカウントが所有するすべてのワークスペースに必要な追加容量を計算する前に、内訳の各項目を確認してください。<a href="/screenshots/storage-breakdown-2026-10-12.webp">スクリーンショットを原寸大で開く</a>。</figcaption></figure>

## 期待される結果

選択したプランと追加分の合計が、現在の所有ワークスペースの使用量と予測値を上回り、すぐに容量上限に達しないよう余裕を確保したことが記録されています。

表示された内訳の行の合計が一時的に**合計の上限**と異なる場合は、合計を実際の上限として使い、同期後に再読み込みしてください。ワークスペース固有の上限もそれぞれ確認してください。

## 関連ガイド

- [プランを選ぶ](/account/choose-plan)
- [アップグレードの購入手続きを確認する](/account/plan-review-upgrade-checkout)
