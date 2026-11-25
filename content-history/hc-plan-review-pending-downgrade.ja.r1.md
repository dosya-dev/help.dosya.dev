---
{
  "articleId": "hc-plan-review-pending-downgrade",
  "locale": "ja",
  "revision": 1,
  "title": "保留中のプランダウングレードを確認する",
  "summary": "確定した下位プランへの変更と、直後のストレージへの影響および日割り計算を確認し、容量制限で再びアップロードが止まる前に修正します。",
  "category": "account",
  "articleSlug": "plan-review-pending-downgrade",
  "status": "published",
  "lastReviewed": "2026-11-08",
  "verification": "2026-10-14にapps/web/src/components/billing/plan-chooser.tsx、apps/web/src/pages/billing.tsx、apps/api/src/pages/api/billing/subscription.ts、apps/api/src/pages/api/billing/cancel.tsと照合してローカルで確認しました。本番環境のサブスクリプションは変更していません。",
  "related": [
    "hc-plan-upgrade-storage",
    "hc-checkout-verify"
  ],
  "keywords": [
    "プラン ダウングレード 保留 確認",
    "プランとストレージの変更内容",
    "dosyaヘルプ",
    "安全なクラウドストレージ"
  ],
  "sourceRevision": 5,
  "sourceHash": "30a56a0c9176cff0cf6a1649e596d3035e0fc04ee0384412939f4dfeed213467"
}
---
dosyaにはプランのダウングレードを後日に予約する機能はありません。**プランを変更**から送信した下位プランへの変更は既存のサブスクリプションの更新です。期間末に予約されるのはサブスクリプション全体の解約です。


<figure class="help-screenshot"><a href="/screenshots/plan-review-pending-downgrade-help-workflow-2026-10-14.webp"><img src="/screenshots/plan-review-pending-downgrade-help-workflow-2026-10-14.webp" alt="適用済みのプラン変更と、解約中のサブスクリプションおよび終了日を対比した請求画面。" width="1200" height="675" loading="lazy" decoding="async" /></a><figcaption>プランを下げるとPlan updatedが表示され、サブスクリプション全体を解約するとCancelling、Ends、Resume subscriptionが表示されます。<a href="/screenshots/plan-review-pending-downgrade-help-workflow-2026-10-14.webp">スクリーンショットを原寸大で開く</a>。</figcaption></figure>

## 手順

1. 請求画面を開き、新しいプランが表示されているか、黄色の解約状態が表示されているかを確認してください。
2. プランを下げる場合は、必須の警告**This replaces your [current] plan ([capacity]) with [new] ([capacity]).**を確認してください。明示的に確認した後にのみ送信してください。
3. 成功したら、**プラン更新済み**、新しいプランと請求間隔、**次回の請求書**、**合計の上限**を確認してください。Stripeは項目の変更に伴う日割り計算を行います。
4. 解約の場合は、代わりに**解約予定**、**Ends [date]**、**サブスクリプションを再開**を確認してください。有料ストレージは終了日まで維持され、その後14日間の猶予期間があります。
5. 現在の使用量を変更後の実効上限と比較し、容量を超えている場合はすぐにプランを修正してください。

管理者が付与したカスタムのサブスクリプション項目は、セルフサービスでのプラン変更時にも維持されます。アドオンの数量は送信したカートに従い、基本プランとは別に変更される場合があります。


<figure class="help-screenshot"><a href="/screenshots/storage-breakdown-2026-10-12.webp"><img src="/screenshots/storage-breakdown-2026-10-12.webp" alt="下位プラン適用後の新しい基本プランの項目と合計上限を示すストレージ内訳。" width="1200" height="675" loading="lazy" decoding="async" /></a><figcaption>現在の使用量をこの変更後の実効上限と比較し、容量を超えた場合は速やかに容量を回復してください。<a href="/screenshots/storage-breakdown-2026-10-12.webp">スクリーンショットを原寸大で開く</a>。</figcaption></figure>

## 結果

画面には、適用済みのプラン変更か、予約されたサブスクリプション全体の解約かが明確に表示されます。曖昧な「ダウングレード保留中」の状態はありません。

意図しないプランが有効になった場合は、**プランを変更**を再度開き、目的のプランに戻してください。この操作で2回目の日割り計算が発生する場合があるため、照合用に両方の領収情報を保管してください。

## 関連ガイド

- [解約またはダウングレード](/account/cancel-or-downgrade)
- [プラン変更を確認](/account/verify-plan-change)
