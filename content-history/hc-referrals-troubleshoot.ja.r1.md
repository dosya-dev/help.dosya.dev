---
{
  "articleId": "hc-referrals-troubleshoot",
  "locale": "ja",
  "revision": 1,
  "title": "紹介特典が付与されない場合",
  "summary": "表示される状況、7日間と50 MiBの条件、毎日の付与処理、25 GBの特典上限を確認し、紹介特典が付与されない原因を調べます。",
  "category": "troubleshooting",
  "articleSlug": "referral-rewards",
  "status": "published",
  "lastReviewed": "2026-11-08",
  "verification": "2026-10-14にapps/web/src/pages/referrals.tsx、apps/web/src/api/referrals.ts、apps/api/src/pages/api/referrals.ts、apps/api/src/lib/referrals.ts、apps/api/src/lib/referral-rules.ts、apps/api/src/lib/referral-bonus.ts、apps/cron/src/index.tsをローカルで照合しました。「紹介特典が付与されない場合」の本番環境での動作は試していません。この改訂版は公開待ちです。",
  "related": [
    "hc-referrals-earn",
    "hc-free-plan",
    "hc-billing-troubleshoot",
    "hc-contact-support"
  ],
  "keywords": [
    "紹介特典が付与されない",
    "紹介が保留中",
    "ボーナスが付与されない",
    "紹介のトラブルシューティング",
    "クラウドストレージ"
  ],
  "sourceRevision": 6,
  "sourceHash": "b06320d4f0cc1013e3b03fedc6f20a3097f0478ad6dce00852fe462fbb7f4499"
}
---
紹介特典は、新規登録と紹介の紐付け、アカウントの経過日数、メールアドレスの確認、所有するストレージ、毎日の付与処理、不正利用の審査に左右されます。表示される行には非公開のルールの詳細は意図的に表示されません。

<figure class="help-screenshot"><a class="workflow-map-link" href="/screenshots/referral-rewards-workflow-map-2026-10-14.webp" data-light-href="/screenshots/referral-rewards-workflow-map-2026-10-14.webp" data-dark-href="/screenshots/referral-rewards-workflow-map-2026-10-14-dark.webp"><picture class="workflow-map"><source data-theme-source="dark" media="not all" srcset="/screenshots/referral-rewards-workflow-map-2026-10-14-dark.webp" type="image/webp" /><img src="/screenshots/referral-rewards-workflow-map-2026-10-14.webp" alt="4つの画面で、一部が伏せられた招待先の検索、表示状況の確認、毎日の処理待ち、CountedとReferral bonusの確認を示しています。" width="1200" height="675" loading="lazy" decoding="async" /></picture></a><figcaption>特典ストレージを照合するか非公開で問い合わせる前に、新規登録と紹介の紐付けと公開されている条件達成の時期を確認してください。<a class="workflow-map-full" href="/screenshots/referral-rewards-workflow-map-2026-10-14.webp" data-light-href="/screenshots/referral-rewards-workflow-map-2026-10-14.webp" data-dark-href="/screenshots/referral-rewards-workflow-map-2026-10-14-dark.webp">スクリーンショットを原寸で開く</a>。</figcaption></figure>

## 手順

1. **友だちを紹介**を開き、**招待した友だち**で一部が伏せられた招待先のメールアドレスを探してください。行がない場合は、最初の新規登録時に招待URL全体を使用したか非公開で確認してください。
2. 表示される**アクティビティ待ち**、**確認中**、**カウント済み**、**対象外**のいずれかを確認してください。内部の保留中や付与済みの状態名は招待者には表示されません。
3. **アクティビティ待ち**の場合、招待された人に自分のメールアドレスを確認し、アカウント作成から7日が経過するまで待ち、50 MiB以上の保存ファイルを所有してもらってください。パスワードや非公開ファイルのリンクを求めないでください。
4. 1日1回の条件確認処理が実行されるまで待ってください。紹介の応答は最大30秒間プライベートキャッシュに残ることもあるため、すぐに何度も再読み込みしても付与処理は早まりません。
5. 行が**カウント済み**になったら、進捗をBillingの明細の**紹介ボーナス**と照合してください。条件を満たした友達1人につき5 GBが付与され、最大5人、合計25 GBです。
6. 結果が合わない場合は、一部が伏せられたメールアドレス、おおよその登録時刻、使用した招待URL、表示されている状態を添えて非公開のサポートに連絡してください。スタッフが審査できる場合でも、不正利用に関する理由は非公開です。

<figure class="help-screenshot"><a href="/screenshots/free-plan-at-a-glance-2026-10-12.webp"><img src="/screenshots/free-plan-at-a-glance-2026-10-12.webp" alt="紹介の行がCountedになった後に使うdosyaのアカウント容量の画面。" width="704" height="657" loading="lazy" decoding="async" /></a><figcaption>表示される紹介状況がCountedになり、毎日の付与処理が実行されてから容量を確認してください。<a href="/screenshots/free-plan-at-a-glance-2026-10-12.webp">スクリーンショットを原寸で開く</a>。</figcaption></figure>

## 確認できる結果

特典が付与されない原因として、新規登録と紹介の紐付けがないこと、**アクティビティ待ち**、**確認中**、**対象外**、毎日の処理時刻、特典の上限、明細の不一致が考えられます。付与された特典は**紹介ボーナス**として表示されます。

条件を満たさない紹介は30日後に期限切れになります。招待されたアカウントが利用禁止になるか削除を申請した場合、付与済みの特典は30日間の取り消し期間中に取り消されることがあります。

不明なコード、自己紹介、重複した招待アカウントは、新規登録時に通知なく無視されます。アカウント作成後にリンクを開いても、過去の新規登録に紹介を紐付けることはできません。

## 関連ガイド

- [紹介ストレージを獲得する](/account/referral-storage)
- [Freeプランの容量を確認する](/account/free-plan-allowances)
- [請求の問題を解決する](/troubleshooting/billing)
- [サポートに連絡する](/troubleshooting/contact-support)
