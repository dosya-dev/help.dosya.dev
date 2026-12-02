---
{
  "articleId": "hc-account-inactivity-ended-plan",
  "locale": "ja",
  "revision": 2,
  "title": "使っていないアカウントや終了したプランの扱い",
  "summary": "サインインしなくてもアカウントは削除されません。有料プランの終了時や支払いの失敗時に起きることと、ファイルのコピーを手元に残す方法を説明します。",
  "category": "account",
  "articleSlug": "inactive-account-ended-plan",
  "status": "published",
  "lastReviewed": "2026-11-27",
  "verification": "2026-11-27にsrc/pages/terms-of-service.astro（5.2、5.3、5.4、16.4節）、src/pages/privacy-policy.astro（6節）、src/lib/faq-data.ts、src/pages/lifetime.astro、apps/api/src/lib/plans.ts（getEffectivePlan）、apps/api/src/pages/api/billing/webhook.ts、apps/api/src/pages/api/billing/cron.ts、apps/api/src/lib/account/preview.tsと照合してローカルで確認しました。このガイドのために実際の解約、支払いの失敗、返金、ダウングレードは行っておらず、App StoreまたはGoogle Playでのプランの終了は確認していません。",
  "related": [
    "hc-plan-cancel-downgrade",
    "hc-account-data-export",
    "hc-account-deletion"
  ],
  "keywords": [
    "使っていないアカウント",
    "サインインしないとアカウントは削除される？",
    "支払いをやめる",
    "プランの終了",
    "支払いの失敗",
    "買い切りプラン",
    "データの保持"
  ],
  "sourceRevision": 2,
  "sourceHash": "d07b3850a7a62a97c09fcfbf2d511ec8c5c54a25511062b31fb0ef04d9d07869"
}
---
サインインしなくなっても、アカウントの有効期限が切れることはありません。有料プランが終了すると、アカウントは無料プランの上限に戻りますが、ファイルはそのまま残ります。

<figure class="help-screenshot"><a class="workflow-map-link" href="/screenshots/account-inactivity-ended-plan-help-workflow-2026-11-27.webp" data-light-href="/screenshots/account-inactivity-ended-plan-help-workflow-2026-11-27.webp" data-dark-href="/screenshots/account-inactivity-ended-plan-help-workflow-2026-11-27-dark.webp"><picture class="workflow-map"><source data-theme-source="dark" media="not all" srcset="/screenshots/account-inactivity-ended-plan-help-workflow-2026-11-27-dark.webp" type="image/webp" /><img src="/screenshots/account-inactivity-ended-plan-help-workflow-2026-11-27.webp" alt="操作がなくてもアカウントは削除されないこと、終了したプランは無料プランに戻ること、上限を超えるとアップロードが一時停止すること、データをエクスポートする方法を4つのパネルで示した手順図です。" width="1200" height="675" loading="lazy" decoding="async" /></picture></a><figcaption>プランが終了しても何も削除されません。コピーはいつでも<strong>プライバシー</strong>からエクスポートできます。<a class="workflow-map-full" href="/screenshots/account-inactivity-ended-plan-help-workflow-2026-11-27.webp" data-light-href="/screenshots/account-inactivity-ended-plan-help-workflow-2026-11-27.webp" data-dark-href="/screenshots/account-inactivity-ended-plan-help-workflow-2026-11-27-dark.webp">スクリーンショットを原寸で開く</a>。</figcaption></figure>

## 長期間サインインしない場合

サインインがないことを理由に、アカウントやファイルを削除することはありません。これは無料のアカウントでも有料のアカウントでも同じです。この方針を変更する場合は、少なくとも30日前までにメールでお知らせすることを利用規約で約束しています。

無料プランに終了日はありません。アカウントを持っている限り、5 GBをいつまでも利用できます。

## 有料プランを解約した場合

1. **請求**を開いて**サブスクリプションを解約**を選択し、確定します。
2. プランとそのストレージは、**請求**に表示される終了日まで引き続き使えます。
3. 終了日の後も、14日間はそれまでのストレージ上限が維持されます。
4. その14日間が過ぎると、アカウントは無料プランの上限に移行します。

考え直した場合は、終了日より前に**サブスクリプションを再開**を選択すれば、これまでどおり利用できます。

返金の場合は扱いが異なります。支払いが返金されると、その支払いの対象だったプランはすぐに終了し、アカウントは無料プランの上限に移行します。ファイルはその後も保持されます。

## 支払いに失敗した場合

更新時の請求に失敗すると、**請求**でサブスクリプションが支払い期限超過と表示されます。**お支払い方法を管理**を選択し、使えるカードを追加してください。プランを買い直そうとしないでください。未払いの請求書がある間は、購入手続きができません。

請求が最後まで支払われない場合、サブスクリプションは終了します。その後、同じように14日間はそれまでの上限が維持され、それ以降は無料プランの上限になります。

例外が1つあります。無料トライアル後の最初の請求に失敗した場合、プランはすぐに終了します。料金は引き落とされていないため、14日間の猶予期間はありません。

## 無料プランの上限を超えたファイル

使用量が無料プランの上限を超えても、何も削除されません。すべてのファイルを引き続き開いたりダウンロードしたりできます。止まるのはアップロードです。オーナーであるすべてのワークスペースで新しいアップロードが一時停止し、**請求**に**上限を超過**と表示されます。

空き容量を増やすか、ストレージを追加すると、アップロードを再開できます。どちらの方法も[容量超過のガイド](/account/plan-prepare-over-quota)で説明しています。

## ファイルが削除される場合

ファイルが削除されるのは、次の場合だけです。

- **ご自身で削除した場合。**ファイルはまずゴミ箱に入ります。保持期間は無料プランで7日間、有料プランで30日間です。その後は完全に削除されます。[ゴミ箱の保持期間](/files/trash-retention)を参照してください。
- **アカウントを削除した場合。**アカウントのファイルは30日以内に削除します。この待機期間中は削除を取り消せます。[アカウントの削除](/account/delete-account)を参照してください。
- **利用規約違反によりdosyaがアカウントを閉鎖した場合。**データはまず14日間保持されます。その間に、メールでコピーを請求したり、異議を申し立てたりできます。

ファイルの古いバージョンの保持期間は、プランの履歴保持期間に従います。現在のバージョンはこの影響を受けません。

## 手順：自分用のコピーを残す

ファイルが失われる心配はありませんが、ご自身のディスクにもコピーを保存しておくことをおすすめします。

1. 少数のファイルなら、Webアプリからダウンロードします。[ファイルのダウンロード](/uploading/download-files)を参照してください。
2. すべてのファイルが必要な場合は、**プロフィール**を開いて**プライバシー**に移動します。
3. **データのコピーを取得**を選び、**リクエスト**を選択します。
4. メールで届いたコードを入力します。その後、レポートとファイルのZIPアーカイブが作成されます。
5. すべてのパートをダウンロードします。リンクの有効期間は7日間です。詳しくは[データのエクスポートのガイド](/account/account-data-export)を参照してください。

## 結果

サインインするかどうかに関係なく、アカウントはそのまま維持されます。プランが終了しても、すべてのファイルは残り、引き続きダウンロードできます。無料プランの上限を超えている間、一時停止するのはアップロードだけです。

## 買い切りプランはありますか？

現在はありません。dosyaのプランは月払いまたは年払いです。1回払いのプランを求める人がどれくらいいるかを調べてから判断する予定です。購入したい場合は、[dosya.dev/lifetime](https://dosya.dev/lifetime/)に名前を登録してください。登録は無料でアカウントも不要です。登録しても購入したことにはなりません。

## 関連ガイド

- [解約またはダウングレード](/account/cancel-or-downgrade)
- [アカウントデータのエクスポートをリクエストする](/account/account-data-export)
- [アカウントを削除する](/account/delete-account)