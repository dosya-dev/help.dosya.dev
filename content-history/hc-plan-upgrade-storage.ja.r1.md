---
{
  "articleId": "hc-plan-upgrade-storage",
  "locale": "ja",
  "revision": 1,
  "title": "プランのアップグレードまたはストレージの追加",
  "summary": "最大20 TBまでの容量が大きいプランを選び、現在の料金を確認します。Stripeで決済が完了した後に新しいアカウント容量を確認します。ストレージアドオンは現在販売されていません。",
  "category": "account",
  "articleSlug": "upgrade-storage",
  "status": "published",
  "lastReviewed": "2026-11-08",
  "verification": "2026-10-14にapps/web/src/components/billing/plan-chooser.tsx、apps/web/src/pages/checkout-success.tsx、apps/api/src/lib/addons.ts、apps/api/migrations/0062_billing_v2_seed.sql、apps/api/src/pages/api/billing/checkout.ts、apps/api/src/pages/api/billing/subscription.tsをローカルで確認しました。本番環境での購入手続きは行っていません。料金、プラン容量、新規購入者へのストレージアドオン販売終了については、2026-11-02にapps/api/src/lib/plans.tsとapps/api/migrations/0495_pricing_2026_11.sqlのコードで確認しました。",
  "related": [
    "hc-plan-choose",
    "hc-storage-usage",
    "hc-billing-invoices",
    "hc-billing-troubleshoot"
  ],
  "keywords": [
    "プランをアップグレード",
    "ストレージを増やす",
    "ストレージの追加",
    "請求 購入手続き",
    "利用枠を増やす",
    "クラウドストレージ"
  ],
  "sourceRevision": 7,
  "sourceHash": "a3fb3d0842e6f2aaaf225e091521d998361152a76925be8b6f7ad2b90bd69de3"
}
---
容量を増やすには**プランを変更**を使い、最大20 TBまでの、より容量の大きいプランを選んでください。ストレージアドオンは新規購入者への販売を終了しています。すでに支払っているアドオンはアカウントに残り、従来どおり請求されます。


<figure class="help-screenshot"><a class="workflow-map-link" href="/screenshots/upgrade-storage-workflow-map-2026-10-14.webp" data-light-href="/screenshots/upgrade-storage-workflow-map-2026-10-14.webp" data-dark-href="/screenshots/upgrade-storage-workflow-map-2026-10-14-dark.webp"><picture class="workflow-map"><source data-theme-source="dark" media="not all" srcset="/screenshots/upgrade-storage-workflow-map-2026-10-14-dark.webp" type="image/webp" /><img src="/screenshots/upgrade-storage-workflow-map-2026-10-14.webp" alt="プラン変更、ストレージ追加、現在のカタログの数量、Stripeでの確認、同期された合計上限を示す請求手続きの流れ。" width="1200" height="675" loading="lazy" decoding="async" /></picture></a><figcaption>容量の大きいプランを選び、1回承認して、結果が台帳に記録されるのを待ちます。<a class="workflow-map-full" href="/screenshots/upgrade-storage-workflow-map-2026-10-14.webp" data-light-href="/screenshots/upgrade-storage-workflow-map-2026-10-14.webp" data-dark-href="/screenshots/upgrade-storage-workflow-map-2026-10-14-dark.webp">スクリーンショットを原寸大で開く</a>。</figcaption></figure>

## 手順

1. 請求画面に表示される使用量、基本プランの行、追加分、**合計の上限**を記録してください。
2. 基本容量または機能の上限を変更するには**プランを変更**を選択してください。**ストレージを追加**にはストレージアドオンが表示されなくなっています。
3. 現在のカタログから請求間隔と容量を選んでください。容量は100 GB、500 GB、1 TB、2 TBから、4 TB、6 TB、8 TB、10 TB、20 TBまであります。
4. Stripeの金額または既存のサブスクリプションの日割り計算を確認し、操作を1回送信してください。
5. **購入完了**または**プラン更新済み**を待ち、大きいアップロードを再開する前に、反映された台帳行と合計を確認してください。

選択画面には現在のプランカタログと料金が表示されます。プランを変更しても有効なカスタムパッケージは保持されます。現在より容量の小さいプランを選んだ場合、dosyaでは別途ダウングレードの確認が必要です。


<figure class="help-screenshot"><a href="/screenshots/storage-quota-error-2026-10-12.webp"><img src="/screenshots/storage-quota-error-2026-10-12.webp" alt="要求したアップロードが現在利用できるアカウントまたはワークスペースの容量を超えた場合に表示されるストレージ容量のエラー。" width="1200" height="675" loading="lazy" decoding="async" /></a><figcaption>アップグレード後は、請求画面にアップロードに十分な合計上限が表示され、ワークスペース固有の上限も満たしている場合にのみ再試行してください。<a href="/screenshots/storage-quota-error-2026-10-12.webp">スクリーンショットを原寸大で開く</a>。</figcaption></figure>

## 確認できる結果

請求画面に目的の基本プランが表示され、有効なストレージ上限が想定どおり増えます。

成功画面にまだ**ストレージを追加中**と表示される場合は、2.5秒ごとに8回行われる状態の再確認が終わるまで待ち、再試行が表示されたら使ってください。カード決済が完了しているのに請求データが更新されない場合は、再購入せずに請求書の参照情報を添えて報告してください。

## 関連ガイド

- [プランを選ぶ](/account/choose-plan)
- [プラン変更を確認する](/account/verify-plan-change)
