---
{
  "articleId": "hc-mobile-imessage-share-link",
  "locale": "ja",
  "revision": 1,
  "title": "メッセージアプリからdosyaのリンクを送る",
  "summary": "iPhoneのメッセージのAppドロワーにあるdosyaのアプリでワークスペースのファイルを選び、有効期限と任意のパスワードを付けた共有リンクを会話に入れます。",
  "category": "sharing",
  "articleSlug": "mobile-imessage-share-link",
  "status": "published",
  "lastReviewed": "2026-12-18",
  "verification": "2026-12-18にapps/mobile/targets/imessage/{MessagesViewController,MessagesRootView,ShareLinkService,expo-target.config}.swift/js、apps/mobile/targets/_ui/{BrowserView,BrowserModel}.swift、apps/mobile/targets/_core/{APIClient,AppLock}.swift、apps/mobile/app.config.ts、apps/api/src/lib/share/create.tsと照合してローカルで確認しました。実際のiPhoneではテストしていません。メッセージのAppボタンの名前と位置はiOSによるもので、iOSのバージョンによって異なります。受信者に表示される共有ページのプレビューは確認していません。",
  "related": [
    "hc-mobile-share",
    "hc-revoke-link",
    "hc-link-expiry",
    "hc-password-link",
    "hc-mobile-biometric-lock"
  ],
  "keywords": [
    "dosya iMessage",
    "メッセージでdosyaのリンクを送る",
    "iMessage App dosya",
    "iPhone メッセージ ファイルの共有リンク",
    "dosya メッセージ Appドロワー",
    "dosya.dev ロックを解除 メッセージ",
    "iMessage リンク 有効期限 パスワード"
  ],
  "sourceRevision": 1,
  "sourceHash": "e6bba68d4e837a480d30a1824648ae37dde0334ff19874de81339f26e2cfbbe4"
}
---
iPhone版のdosyaのアプリには、メッセージ用の小さなアプリが含まれています。会話の中でワークスペースを閲覧し、ファイルをタップすると、そのファイルの共有リンクがメッセージ入力欄に入力されます。ファイルそのものは添付されません。受信者にはリンクが届くため、iMessageでもSMSでも、ほかのスマートフォンを使っている人にも同じように使えます。

<figure class="help-screenshot"><a class="workflow-map-link" href="/screenshots/mobile-imessage-share-link-help-workflow-2026-12-18.webp" data-light-href="/screenshots/mobile-imessage-share-link-help-workflow-2026-12-18.webp" data-dark-href="/screenshots/mobile-imessage-share-link-help-workflow-2026-12-18-dark.webp"><picture class="workflow-map"><source data-theme-source="dark" media="not all" srcset="/screenshots/mobile-imessage-share-link-help-workflow-2026-12-18-dark.webp" type="image/webp" /><img src="/screenshots/mobile-imessage-share-link-help-workflow-2026-12-18.webp" alt="4つのパネルで、メッセージのAppドロワーからdosyaを開く、ファイルを選ぶ、リンクのオプションを設定する、リンクを送信する様子を示しています。" width="1200" height="675" loading="lazy" decoding="async" /></picture></a><figcaption>ファイルをタップすると新しい共有リンクが作成され、すぐに送信できる状態でメッセージに入ります。<a class="workflow-map-full" href="/screenshots/mobile-imessage-share-link-help-workflow-2026-12-18.webp" data-light-href="/screenshots/mobile-imessage-share-link-help-workflow-2026-12-18.webp" data-dark-href="/screenshots/mobile-imessage-share-link-help-workflow-2026-12-18-dark.webp">スクリーンショットを原寸大で開く</a>。</figcaption></figure>

## 始める前に

同じiPhoneでdosyaのアプリにサインインしてください。メッセージのアプリは、そのサインインを使います。サインアウトしている場合は「ここで使うには、「dosya」にサインインしてください。」と表示され、**「dosya」を開く**ボタンが表示されます。

ワークスペースのロールに共有リンクを作成する権限が必要です。管理者がリンクに設定したルールも引き続き適用されます。Vaultのワークスペースと、フォルダーロックの対象になっているフォルダーは表示されません。

## ファイルを探す

複数のワークスペースに参加している場合、上部のワークスペース名がメニューになります。ワークスペースの最上位には、新しいファイルが並ぶ**最近の項目**が表示され、その下にフォルダーと**このフォルダー内**が続きます。ドロワーを上にドラッグして全画面表示にすると、**検索**欄が表示されます。メッセージは、最後に送信したワークスペースを覚えています。

## リンクの設定

一覧の下のバーには、次のリンクに使われる設定が「有効期限 · デフォルト」のように表示されます。**オプション**をタップすると**リンクの設定**が開きます。

- **有効期限：** **デフォルト**（ワークスペース自体の設定）、**24時間**、**7日**、**30日**、**90日**、**無期限**から選べます。無料プランのリンクは、何を選んでも有効期限が最長7日です。
- **パスワード（任意）：** 8文字以上です。次のリンクにだけ適用され、その後は消去されます。有効期限の選択はそのまま残ります。

送信後、バーにはリンクに実際に設定された有効期限の日付が表示されます。

## 手順

1. メッセージで会話を開き、メッセージ入力欄の横にあるAppボタンをタップします。
2. アプリの一覧から**dosya**を選びます。
3. 上部のメニューからワークスペースを選び、ファイルがあるフォルダーを開きます。
4. 有効期限を変えたい場合やパスワードを付けたい場合は**オプション**をタップし、設定したら**完了**をタップします。
5. ファイルをタップします。リンクの作成中はその行にスピナーが表示され、その後メッセージ入力欄にリンクが入ります。
6. メッセージで送信ボタンを押し、バーに想定どおりの有効期限が表示されていることを確認します。

タップするたびに別のリンクが作成されます。あとでリンクを使えなくするには、ほかの共有リンクと同じように無効化してください。

## アプリロックがオンの場合

dosyaで**アプリロック**を設定していてアプリがロックされている場合、メッセージのドロワーにはワークスペースやフォルダー名の代わりに鍵のマークと**「dosya.dev」のロックを解除**が表示されます。**「dosya」を開く**をタップしてロックを解除し、会話に戻ってください。ロックがかかっている間は、リンクは作成されません。

## 期待される結果

メッセージ入力欄にdosyaのリンクが入り、送信すると相手に届きます。一覧の下のバーには、リンクの実際の有効期限が表示されます。

## 関連ガイド

- [スマートフォンからdosyaのファイルを共有](/sharing/mobile-share)
- [共有リンクの無効化](/sharing/revoke-link)
- [リンクの有効期限を設定し、実際の期限を確認する](/sharing/link-expiry)
- [ファイル共有リンクをパスワードで保護する](/sharing/password-link)
- [モバイルアプリのPINを設定して生体認証でのロック解除を有効にする](/account/mobile-biometric-lock)
