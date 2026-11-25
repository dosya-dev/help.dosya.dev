---
{
  "articleId": "hc-plan-cancel-downgrade",
  "locale": "ja",
  "revision": 1,
  "title": "ファイルを確認して解約またはダウングレードする",
  "summary": "解約を予約するか容量の小さいプランを確定し、日割り計算とストレージへの影響を理解して、アップロードが再び一時停止する前に安全に対処します。",
  "category": "account",
  "articleSlug": "cancel-or-downgrade",
  "status": "published",
  "lastReviewed": "2026-11-08",
  "verification": "2026-10-14にapps/web/src/components/billing/cancel-dialog.tsx、apps/web/src/components/billing/plan-chooser.tsx、apps/api/src/pages/api/billing/cancel.ts、apps/api/src/pages/api/billing/subscription.ts、apps/api/src/pages/api/billing/cron.tsをもとにローカルで検証しました。本番環境の請求は変更していません。",
  "related": [
    "hc-plan-choose",
    "hc-storage-usage",
    "hc-download-files",
    "hc-account-deletion"
  ],
  "keywords": [
    "サブスクリプション解約",
    "プラン ダウングレード",
    "請求終了日",
    "ストレージ上限超過",
    "サブスクリプション再開",
    "クラウドストレージ"
  ],
  "sourceRevision": 6,
  "sourceHash": "962e14e231a155be0772ac8f64f875acc4038b1ca7759e45e8b6850e9f670170"
}
---
解約と容量の小さいプランへの変更は別の操作です。**サブスクリプションを解約**はすべてのサブスクリプション項目の終了を予約し、**プランを変更**はStripeの日割り計算を伴う新しい項目セットを直ちに送信します。


<figure class="help-screenshot"><a class="workflow-map-link" href="/screenshots/cancel-or-downgrade-workflow-map-2026-10-14.webp" data-light-href="/screenshots/cancel-or-downgrade-workflow-map-2026-10-14.webp" data-dark-href="/screenshots/cancel-or-downgrade-workflow-map-2026-10-14-dark.webp"><picture class="workflow-map"><source data-theme-source="dark" media="not all" srcset="/screenshots/cancel-or-downgrade-workflow-map-2026-10-14-dark.webp" type="image/webp" /><img src="/screenshots/cancel-or-downgrade-workflow-map-2026-10-14.webp" alt="サブスクリプションの解約とプラン変更を分け、期間終了時と即時更新の結果を示す請求画面の判断図。" width="1200" height="675" loading="lazy" decoding="async" /></picture></a><figcaption>解約時には解約中の状態と終了日が表示されます。容量の小さいプランを確定すると、サブスクリプション更新の手順で現在のプランが置き換わります。<a class="workflow-map-full" href="/screenshots/cancel-or-downgrade-workflow-map-2026-10-14.webp" data-light-href="/screenshots/cancel-or-downgrade-workflow-map-2026-10-14.webp" data-dark-href="/screenshots/cancel-or-downgrade-workflow-map-2026-10-14-dark.webp">スクリーンショットを原寸で開く</a>。</figcaption></figure>

## 手順

1. 請求画面で、オーナーであるワークスペースの使用量を**合計の上限**と変更先プランの容量に照らして確認します。
2. 更新を止めるには、**サブスクリプションを解約**を選択し、**サブスクリプションを解約しますか？**を読んでから確定します。**サブスクリプションを継続**を選ぶと、請求を変更せずにダイアログが閉じます。
3. プランとすべてのアドオンは表示された終了日まで有効です。その後の14日間の猶予期間は従来の上限が続き、猶予期間の終了後にFreeの5 GBが適用されます。
4. 代わりに容量の小さい有料プランを選ぶには、**プランを変更**を選択します。dosyaでは、現在のどのプランと容量を新しいどのプランと容量に置き換えるかを明示した2回目の確認が必要です。
5. どちらの操作後も請求画面を再読み込みします。解約の場合は**解約予定**、**終了：[日付]**、**サブスクリプションを再開**が表示されます。プラン変更の場合は完了ページと領収書が開きます。

解約や容量超過を理由にファイルが自動削除されることはありません。使用量が実際の上限を超えると、空き容量を増やすか容量を回復するまで、オーナーであるすべてのワークスペースでアップロードが一時停止します。


<figure class="help-screenshot"><a href="/screenshots/storage-breakdown-2026-10-12.webp"><img src="/screenshots/storage-breakdown-2026-10-12.webp" alt="解約またはダウングレード後に残る容量とオーナーの使用量を比較するためのストレージ台帳と合計上限。" width="1200" height="675" loading="lazy" decoding="async" /></a><figcaption>今後のアップロードが一時停止する可能性のある小さい利用枠を選ぶ前に、各容量の内訳と太字の合計を記録してください。<a href="/screenshots/storage-breakdown-2026-10-12.webp">スクリーンショットを原寸で開く</a>。</figcaption></figure>

## 操作後の状態

サブスクリプションには取り消し可能な期間末の解約が設定されるか、確定した容量の小さいプランが反映されます。既存のファイルは通常の権限に従って引き続き閲覧できます。

終了日より前に**サブスクリプションを再開**を使うと解約を取り消せます。誤って容量の小さいプランを選んだ場合は、**プランを変更**を再度開き、目的のプランを選択してください。修正によりStripeで再び日割り計算が発生する場合があります。

## 関連ガイド

- [容量を超過したアカウントに備える](/account/plan-prepare-over-quota)
- [保留中のダウングレードを確認する](/account/plan-review-pending-downgrade)
