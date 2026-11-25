---
{
  "articleId": "hc-plan-prepare-over-quota",
  "locale": "ja",
  "revision": 1,
  "title": "容量超過のアカウントでプラン変更に備える",
  "summary": "変更後の上限を超えるアカウントについて不足量を確認し、容量の追加または整理を選び、既存のファイルをデータ損失から守ります。",
  "category": "account",
  "articleSlug": "plan-prepare-over-quota",
  "status": "published",
  "lastReviewed": "2026-11-08",
  "verification": "2026-10-14にapps/web/src/pages/billing.tsx、apps/web/src/components/billing/cancel-dialog.tsx、apps/api/src/pages/api/billing/status.ts、apps/api/src/pages/api/billing/subscription.ts、apps/api/src/pages/api/billing/cron.tsと照合してローカルで確認しました。本番環境の容量制限は変更していません。",
  "related": [
    "hc-plan-upgrade-storage",
    "hc-checkout-verify"
  ],
  "keywords": [
    "プラン変更 容量超過 準備",
    "プランとストレージの変更内容",
    "dosyaヘルプ",
    "安全なクラウドストレージ"
  ],
  "sourceRevision": 5,
  "sourceHash": "0713a3cb32a893b2bad856473413d98aad122e5796da1c726bc82c4e3829f5e3"
}
---
請求画面に上限超過のバナーが表示された場合、オーナーを務めるワークスペースの使用量がアカウントの実効ストレージ上限を超えています。dosyaはすべてのワークスペースでアップロードを一時停止しますが、保存済みファイルは削除しません。


<figure class="help-screenshot"><a href="/screenshots/plan-prepare-over-quota-help-workflow-2026-10-14.webp"><img src="/screenshots/plan-prepare-over-quota-help-workflow-2026-10-14.webp" alt="使用済みストレージ、現在の上限、超過量、容量の追加と空き容量を増やす操作を示す上限超過バナー。" width="1200" height="675" loading="lazy" decoding="async" /></a><figcaption>容量を増やすか計上対象のファイルを減らして表示された超過量を解消し、使用済みストレージがTotal limit以下になるまで待ってください。<a href="/screenshots/plan-prepare-over-quota-help-workflow-2026-10-14.webp">スクリーンショットを原寸大で開く</a>。</figcaption></figure>

## 手順

1. バナーの使用量、上限、**[size] over**の値を確認してください。
2. **ストレージを追加**と**スペースを空ける**のどちらかを選んでください。超過量と次に予定しているアップロードをカバーできる容量を追加するか、オーナーを務めるワークスペースの計上対象データを整理して上限未満に減らしてください。
3. ダウングレードやパッケージの期限切れの前に、変更先の基本プランと有効なまま残る追加容量から変更後の上限を計算してください。
4. 請求内容を変更する前に進行中のアップロードを完了または停止し、新しい上限を確認するまでローカルのオリジナルを保持してください。
5. 整理または購入後、請求画面を再読み込みし、使用済みストレージが**合計の上限**以下になるまで待ってから、小さなファイルのアップロードを再試行してください。

解約すると、有料ストレージは期間終了まで、その後さらに14日間の猶予期間中も維持されます。確定したプランのダウングレードはサブスクリプション更新の手順で適用され、日割り計算が発生する場合があります。意図的なプラン変更に解約時の猶予期間が適用されるとは限りません。


<figure class="help-screenshot"><a href="/screenshots/storage-breakdown-2026-10-12.webp"><img src="/screenshots/storage-breakdown-2026-10-12.webp" alt="変更後も有効なプラン、アドオン、ライセンス、紹介の各項目を予測するためのストレージ内訳。" width="1200" height="675" loading="lazy" decoding="async" /></a><figcaption>請求内容の変更後もアップロードが停止したままにならないよう、有効なまま残る容量から変更後の上限を計算してください。<a href="/screenshots/storage-breakdown-2026-10-12.webp">スクリーンショットを原寸大で開く</a>。</figcaption></figure>

## 結果

容量が増えるか計上対象のデータが減ると、赤い**上限を超過**の表示が消えます。制限中も既存のクラウドファイルは保持されます。

アップロードが停止したままの場合は、アカウント全体の上限に加えて、ワークスペース固有の制限とロールのアップロード権限を確認してください。Stripeの同期中は重複して決済しないでください。

## 関連ガイド

- [解約またはダウングレード](/account/cancel-or-downgrade)
- [ストレージのアップグレードを確認](/account/plan-verify-storage-upgrade)
