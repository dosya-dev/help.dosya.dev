---
{
  "articleId": "hc-billing-pending-downgrade",
  "locale": "ja",
  "revision": 1,
  "title": "予定されているダウングレードを確認する",
  "summary": "解約手続き中の請求状態を確認し、有料期間の終了日と14日間のストレージ猶予期間、Freeプランの上限が適用されるタイミングを把握します。",
  "category": "account",
  "articleSlug": "billing-pending-downgrade",
  "status": "published",
  "lastReviewed": "2026-11-08",
  "verification": "apps/web/src/pages/billing.tsx、apps/web/src/components/billing/cancel-dialog.tsx、apps/api/src/pages/api/billing/cancel.ts、apps/api/src/pages/api/billing/status.tsを使って確認しました。Stripeセッション、本番環境のサブスクリプション、外部リクエストは作成していません。",
  "related": [
    "hc-billing-invoices",
    "hc-plan-choose"
  ],
  "keywords": [
    "ダウングレード 予定",
    "dosya サブスクリプション 解約中",
    "Freeプラン ストレージ上限",
    "クラウドストレージ 請求"
  ],
  "sourceRevision": 6,
  "sourceHash": "95481dab64a8b1c664e820199f31731ba52dece08cf551acd147488a5dcaefb5"
}
---
dosyaの請求画面でダウングレードが予定されている状態は、現在の有料期間の終了時にサブスクリプションが終了する予定であることを示します。画面にはサブスクリプションの状態として**解約予定**と**終了：[日付]**が表示されます。プランとすべてのサブスクリプションのアドオンはその日まで有効で、すぐにプランが縮小されるわけではありません。

有料期間の終了後、dosyaは以前のストレージ上限を**14日間の猶予期間**中維持します。猶予期間が終わると、Freeプランの**5 GB**の上限が適用されます。ファイルは自動的に削除されません。使用量の合計が利用可能な上限を超える場合、ストレージを減らすか有料容量を復元するまで、新しいアップロードはブロックされます。

<figure class="help-screenshot"><a class="workflow-map-link" href="/screenshots/billing-pending-downgrade-workflow-map-2026-10-14.webp" data-light-href="/screenshots/billing-pending-downgrade-workflow-map-2026-10-14.webp" data-dark-href="/screenshots/billing-pending-downgrade-workflow-map-2026-10-14-dark.webp"><picture class="workflow-map"><source data-theme-source="dark" media="not all" srcset="/screenshots/billing-pending-downgrade-workflow-map-2026-10-14-dark.webp" type="image/webp" /><img src="/screenshots/billing-pending-downgrade-workflow-map-2026-10-14.webp" alt="有料プランの終了日から14日間のストレージ猶予期間を経てFreeプランの上限が適用されるまでの解約スケジュール。" width="1200" height="675" loading="lazy" decoding="async" /></picture></a><figcaption>まず<strong>終了</strong>日を確認し、Freeの上限が適用されるまでの、別途設けられた14日間のストレージ猶予期間に備えてください。<a class="workflow-map-full" href="/screenshots/billing-pending-downgrade-workflow-map-2026-10-14.webp" data-light-href="/screenshots/billing-pending-downgrade-workflow-map-2026-10-14.webp" data-dark-href="/screenshots/billing-pending-downgrade-workflow-map-2026-10-14-dark.webp">スクリーンショットを原寸大で開く</a>。</figcaption></figure>

## 手順

1. サブスクリプションを所有するアカウントにサインインして**請求**を開きます。請求はアカウント単位です。アクティブなワークスペースを変更しても別の請求先には切り替わりません。
2. 黄色の状態パネルを探します。**終了：[日付]**と表示され、サブスクリプションのバッジが**解約予定**であることを確認します。
3. 終了日の下にある現在のストレージ容量を確認し、**ストレージ台帳 → 合計の上限**と使用量を比較します。
4. 有料期間の終了日を控えます。それまでは現在のプラン、アドオン、利用可能なストレージ容量が有効です。
5. この日から14日間がストレージの猶予期間です。請求間隔と更新日はアカウントごとに異なるため、表示された日付を基準にしてください。
6. サブスクリプションを継続する場合は、終了日前に**サブスクリプションを再開**を選択します。請求画面が**有効**に戻り、更新日が表示されます。
7. Freeに移行する場合は、猶予期間の終了前に使用量を5 GBに近づけ、必要に応じてゴミ箱を空にします。

<figure class="help-screenshot"><a href="/screenshots/free-plan-at-a-glance-2026-10-12.webp"><img src="/screenshots/free-plan-at-a-glance-2026-10-12.webp" alt="現在のアカウント使用量と今後の5 GBの容量を比較するためのFreeプランのストレージ画面。" width="704" height="657" loading="lazy" decoding="async" /></a><figcaption>今後のFreeの容量は<strong>5 GB</strong>です。予定されたサブスクリプションの終了前に、アカウント全体の現在の使用量と比較してください。<a href="/screenshots/free-plan-at-a-glance-2026-10-12.webp">スクリーンショットを原寸大で開く</a>。</figcaption></figure>

## 維持されるものと変更されるもの

解約の予約はプラン、サブスクリプションのアドオン、同じサブスクリプションに含まれるカスタムパッケージに適用されます。保存されたファイルは削除されません。引き換え済みの外部パッケージやその他の容量の提供元はストレージ台帳に別途表示され、それぞれの状態に応じて継続する場合があります。

**次回の請求書**は、次回の請求書が存在し、解約が予定されていない場合にのみ表示されます。**解約予定**の間に表示されないのは正常です。

## トラブルシューティング

**サブスクリプションを再開**を実行できなかった場合、返された請求エラーが表示されます。再試行する前に請求画面を更新し、画面の状態を決済事業者の記録と一致させてください。アカウントに**サブスクリプションなし**と表示される場合、期間終了時の解約予定はなく、再開できません。

使用量が後に適用される上限を超える場合、ファイルをダウンロードするだけではクラウドストレージの空きは増えません。不要なクラウド上の項目を削除してゴミ箱を空にするか、有料ストレージを復元してから新しいアップロードを試してください。

## 確認できること

有料プランの最終日、その後の14日間のストレージ猶予期間、今後の5 GBの容量、再開がまだ可能かどうかを確認できます。

## 関連ガイド

- [請求書と支払いを確認する](/account/invoices-and-payment)
- [プランを選択または変更する](/account/choose-plan)
