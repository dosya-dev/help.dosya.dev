---
{
  "articleId": "hc-mobile-share",
  "locale": "ja",
  "revision": 1,
  "title": "スマートフォンからdosyaのファイルを共有",
  "summary": "iPhoneまたはAndroidで保護されたdosyaリンクを作成し、有効な設定を確認してから、システムの共有シートでURLを別のアプリに渡します。",
  "category": "sharing",
  "articleSlug": "mobile-share",
  "status": "published",
  "lastReviewed": "2026-11-08",
  "verification": "2026-10-14にapps/mobile/src/share/CreateShareSheet.tsx、apps/mobile/src/share/expiry.ts、apps/mobile/src/share/api.ts、apps/api/src/lib/share/create.tsをローカルの原文コードで検証しました。本番環境の状態：実際のリンクの作成や送信は行っていません。",
  "related": [
    "hc-create-link",
    "hc-password-link",
    "hc-unavailable-link"
  ],
  "keywords": [
    "スマートフォンから共有",
    "モバイル共有リンク",
    "モバイルでファイル送信",
    "ファイル共有"
  ],
  "sourceRevision": 6,
  "sourceHash": "1200fc541dd8f6361752ca40bd249fb6ea9a04a5560d9ccf671aa2e67d611c02"
}
---
iPhoneとAndroid向けのdosyaアプリは、まずアクセスが制御されたURLを作成します。最後の**共有**ボタンで、そのURLをスマートフォンのシステム共有シートに渡します。メッセージ、メール、または選択した別のアプリに渡されるのはリンクであり、ファイルのコピーではありません。

<figure class="help-screenshot"><a class="workflow-map-link" href="/screenshots/mobile-share-workflow-map-2026-10-14.webp" data-light-href="/screenshots/mobile-share-workflow-map-2026-10-14.webp" data-dark-href="/screenshots/mobile-share-workflow-map-2026-10-14-dark.webp"><picture class="workflow-map"><source data-theme-source="dark" media="not all" srcset="/screenshots/mobile-share-workflow-map-2026-10-14-dark.webp" type="image/webp" /><img src="/screenshots/mobile-share-workflow-map-2026-10-14.webp" alt="dosyaのファイルの共有操作からリンクのポリシー選択、iPhoneまたはAndroidのシステム共有シートまでの流れ。" width="1200" height="675" loading="lazy" decoding="async" /></picture></a><figcaption>リンクを送る会話やアプリを選ぶ前に、dosyaでポリシーが適用されたURLを作成してください。<a class="workflow-map-full" href="/screenshots/mobile-share-workflow-map-2026-10-14.webp" data-light-href="/screenshots/mobile-share-workflow-map-2026-10-14.webp" data-dark-href="/screenshots/mobile-share-workflow-map-2026-10-14-dark.webp">スクリーンショットを原寸で開く</a>。</figcaption></figure>

## 要件と選択肢

ワークスペースのロールには**共有リンクを作成**が必要です。ファイルもそのロールでアクセスできる範囲内にある必要があります。管理者は共有リンクを無効にしたり、8文字以上のパスワードを必須にしたり、有効期間の上限を設けたりできます。無料プランの作成者が同時に有効にできるリンクは5件までです。指定した有効期間が7日を超える場合は7日に短縮されます。

モバイルの**リンクを取得**タブには、**1時間**、**24時間**、**7日**、**30日**、**90日**、**日付を選択**、**無期限**があります。ワークスペースの標準設定がある場合はその期間が選択され、ない場合は7日から始まります。ワークスペースまたは無料プランの上限により、保存される有効期限が指定した期限より早くなることがあります。

任意の設定には**パスワードで保護**、**View only - no downloads**、**写真のメタデータを外す**、**ダウンロード回数の制限**があります。上限には1以上の整数を指定してください。閲覧のみではダウンロード操作が非表示になり、縮小画像のプレビューが表示されますが、画面上の内容はキャプチャーできます。

## 手順

1. dosyaモバイルアプリで対象のファイルまたはフォルダーを開き、**共有**をタップします。
2. **リンクを取得**を選択したままにします。dosyaから受信者に直接メールを送る場合のみ、**メールで送信**を使います。
3. **有効期限**でプリセット、**日付を選択**、または**無期限**を選びます。変更前に表示されているワークスペースの標準設定を確認します。
4. 送付に適した保護を有効にします。**パスワードで保護**がオンの場合は8文字以上を入力し、**ダウンロード回数の制限**を使う場合は1以上の整数を入力します。
5. **リンクを作成**をタップします。有効期限、パスワード、閲覧のみ、メタデータの設定をまとめた**リンクは有効です**の確認画面が表示されるまで待ちます。
6. アドレスを自分で貼り付ける場合は**コピー**を使い、対面で渡す場合は表示されたQRコードをスキャンします。または**共有**をタップしてiOSまたはAndroidの共有シートを開きます。
7. 共有シートで送信先のアプリと受信者を選びます。システムのシートをキャンセルしても、メッセージは送信されませんがdosyaリンクは有効なままです。
8. 送信先アプリがURLを受け取ったら、**完了**をタップします。

<figure class="help-screenshot"><a href="/screenshots/app-choice-mobile-availability-2026-10-12.webp"><img src="/screenshots/app-choice-mobile-availability-2026-10-12.webp" alt="iPhoneとAndroidそれぞれのアプリのダウンロード先を示すdosyaモバイルの提供画面。" width="900" height="766" loading="lazy" decoding="async" /></a><figcaption>公開されているiPhone版とAndroid版のどちらでも、同じアプリ内のリンク作成手順を利用できます。<a href="/screenshots/app-choice-mobile-availability-2026-10-12.webp">スクリーンショットを原寸で開く</a>。</figcaption></figure>

## 作成を拒否された場合

- 保護が有効で値が空の場合は**パスワードを入力するか、パスワード保護をオフにしてください。**が表示されます。短すぎる値の場合は**Password must be at least 8 characters**が返されます。
- **ダウンロード回数の制限には1以上の整数を指定してください。**では、ゼロ、小数、数字以外の文字は受け付けられません。
- **リンクの有効期限の日付を選ぶか、プリセットから選択してください。**は、カレンダーの選択肢に日付が保存されていないことを示します。
- **Share links are disabled for this workspace**が表示された場合は、管理者がワークスペースの共有ポリシーを変更する必要があります。
- **The free plan allows 5 active share links at a time. Revoke one, let one expire, or upgrade for unlimited links.**は、システムの共有シートが開く前にリンクの作成が停止したことを示します。

## 期待される結果

dosyaに**リンクは有効です**が表示され、送信先アプリはQRコードの横に表示されているものと同じURLを受け取ります。受信者には、保存されたリンクの有効期限、パスワード、ダウンロード、メタデータの設定で許可されたアクセスのみが与えられます。

## 関連ガイド

- [共有リンクを作成する](/sharing/create-link)
- [パスワードを追加する](/sharing/password-link)
- [利用できないリンクのトラブルシューティング](/sharing/unavailable-link)
