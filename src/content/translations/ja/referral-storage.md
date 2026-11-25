---
{
  "articleId": "hc-referrals-earn",
  "locale": "ja",
  "revision": 1,
  "title": "紹介ストレージの獲得と確認",
  "summary": "条件を満たした友達5人まで、各人につき5 GBを獲得できます。7日間と50 MiBの条件、表示される達成状況を確認します。",
  "category": "account",
  "articleSlug": "referral-storage",
  "status": "published",
  "lastReviewed": "2026-11-08",
  "verification": "2026-10-14にapps/web/src/pages/referrals.tsx、apps/api/src/lib/referral-bonus.ts、apps/api/src/lib/referral-rules.ts、apps/api/src/lib/referrals.tsを使ってローカルで検証しました。本番環境での紹介特典の付与は試していません。表示される紹介状況と容量のしきい値の表記は、2026-10-22にapps/web/src/api/referrals.ts、apps/web/src/pages/referrals.tsx、apps/api/src/lib/referral-rules.ts、apps/api/src/lib/constants.ts、packages/i18n/web/en.catalog.jsonを照合しました。ページには現在50 MBと表示されていますが、実際のしきい値は50 MiBです。",
  "related": [
    "hc-referrals-troubleshoot",
    "hc-free-plan",
    "hc-storage-usage",
    "hc-plan-choose"
  ],
  "keywords": [
    "紹介ストレージ",
    "友達を招待",
    "紹介リンク",
    "ボーナスストレージ",
    "紹介状況",
    "クラウドストレージ"
  ],
  "sourceRevision": 7,
  "sourceHash": "21cdcf41f889bd518b1bd65375a8a9847e6f68e3e434dc2d7a40fe0e16a0401a"
}
---
紹介プログラムでは、条件を満たした友達ごとに5 GBが付与されます。対象は最大5人で、アカウントは最大25 GBを獲得できます。


<figure class="help-screenshot"><a class="workflow-map-link" href="/screenshots/referral-storage-workflow-map-2026-10-14.webp" data-light-href="/screenshots/referral-storage-workflow-map-2026-10-14.webp" data-dark-href="/screenshots/referral-storage-workflow-map-2026-10-14-dark.webp"><picture class="workflow-map"><source data-theme-source="dark" media="not all" srcset="/screenshots/referral-storage-workflow-map-2026-10-14-dark.webp" type="image/webp" /><img src="/screenshots/referral-storage-workflow-map-2026-10-14.webp" alt="招待リンク、CopyとCopiedの状態、友達の条件達成状況、獲得ストレージの進捗を表示する紹介ページ。" width="1200" height="675" loading="lazy" decoding="async" /></picture></a><figcaption>一部が伏せられた招待した各友達の状況を確認し、条件を満たして5 GBが付与されたら、友達5人の上限までの進捗を確認してください。<a class="workflow-map-full" href="/screenshots/referral-storage-workflow-map-2026-10-14.webp" data-light-href="/screenshots/referral-storage-workflow-map-2026-10-14.webp" data-dark-href="/screenshots/referral-storage-workflow-map-2026-10-14-dark.webp">スクリーンショットを原寸で開く</a>。</figcaption></figure>

## 手順

1. **友だちを紹介**を開き、**招待リンク**の横にある**コピー**を選択してください。ラベルが2秒間**コピーしました**に変わります。
2. 友達にそのリンクから自分のアカウントを作成し、メールアドレスを確認して、アカウントを7日以上維持し、50 MiB以上の保存データを所有してもらってください。ページには現在50 MBと表示されていますが、実際のしきい値は50 MiBです。
3. **招待した友だち**に戻ってください。dosyaは毎日条件を確認し、一部が伏せられたメールアドレスと、**アクティビティ待ち**、**確認中**、**カウント済み**、**対象外**のいずれかを表示します。内部の状態名は表示されません。
4. 進捗テキストの**[count] of 5 friends counted**と**+[size] earned**を確認してください。
5. Billingを開き、**ストレージ台帳**にある**紹介ボーナス**を確認してください。これは太字の合計に加算されます。

条件を満たさない紹介は30日後に期限切れになります。同じネットワークからの紹介はブロックされる場合があり、1時間以内の3件の新規登録は審査のため保留される場合があります。付与後30日以内に招待された人が利用禁止になるか削除を申請した場合、付与済みのボーナスが取り消されることがあります。


<figure class="help-screenshot"><a href="/screenshots/free-plan-at-a-glance-2026-10-12.webp"><img src="/screenshots/free-plan-at-a-glance-2026-10-12.webp" alt="有料サブスクリプションを作成せずに、付与されたReferral bonusがアカウントの合計容量を増やすFreeプランのストレージ画面。" width="1200" height="675" loading="lazy" decoding="async" /></a><figcaption>条件を満たすと、紹介による容量が明細に独立した行として表示され、基本容量に加算されます。<a href="/screenshots/free-plan-at-a-glance-2026-10-12.webp">スクリーンショットを原寸で開く</a>。</figcaption></figure>

## 確認できる結果

特典の上限である5人に達するまで、条件を満たした友達ごとに5 GBが追加され、Billingの合計に付与されたボーナスが含まれます。

**紹介情報を読み込めませんでした。もう一度お試しください。**は概要の取得ができなかったことを意味します。7日または50 MiBに達する前に**アクティビティ待ち**の行が表示されるのは正常です。**確認中**は紹介が審査待ちであることを示し、**対象外**では非公開の判定理由は明かされません。招待を繰り返しても、どちらの状態も解消しません。

## 関連ガイド

- [ストレージ使用量を確認する](/uploading/storage-usage)
- [プランを選ぶ](/account/choose-plan)
