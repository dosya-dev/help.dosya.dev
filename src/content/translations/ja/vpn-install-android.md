---
{
  "articleId": "hc-vpn-install-android",
  "locale": "ja",
  "revision": 1,
  "title": "Androidでdosya VPNを設定する",
  "summary": "Android 8.0以降のデバイスにGoogle Playからdosya VPNをインストールし、サインインして接続リクエストを承認し、最初のロケーションに接続します。",
  "category": "vpn",
  "articleSlug": "install-android",
  "status": "published",
  "lastReviewed": "2026-11-27",
  "verification": "2026-11-27にapps/vpn-android/app/build.gradle.kts、apps/vpn-android/app/src/main/AndroidManifest.xml、apps/vpn-android/app/src/main/res/values/strings.xml、およびapps/vpn-android/app/src/main/kotlin/dev/dosya/vpn内のAuth.kt、Home.kt、MainActivity.kt、MonitorService.ktと照合してローカルで確認しました。このガイドのための物理デバイスでのテストは行っていません。",
  "related": [
    "hc-vpn-connect",
    "hc-vpn-kill-switch",
    "hc-vpn-plans"
  ],
  "keywords": [
    "Android VPN",
    "Google PlayのVPN",
    "接続リクエスト",
    "VPNの通知"
  ],
  "sourceRevision": 1,
  "sourceHash": "a52584b2991b3213c4397cadc1b3af1544d37f073ee49ec169903ba6d275c43a"
}
---
Androidアプリは、Android 8.0以降のスマートフォンとタブレットで動作します。Google Playからインストールしてサインインし、システムの確認メッセージを1回承認します。

## 始める前に

- dosyaアカウントを用意します。アプリ内でGoogleまたはGitHubを使って作成することもできます。
- VPNを使うには、dosyaの有料プランまたはVPNサブスクリプションが必要です。VPNサブスクリプションはアプリ内で購入できます。
- Androidで同時に有効にできるVPNアプリは1つだけです。ほかのVPNは先にオフにしてください。

## 手順：インストールとサインイン

1. Google Playを開いて**dosya VPN**を検索し、**Install**をタップします。[dosya VPNのページ](https://dosya.dev/vpn/)にあるGoogle Playのリンクからも開けます。
2. アプリを開き、紹介画面を進めるか、**Skip**をタップします。
3. **I already have an account**をタップします。**Continue with Google**または**Continue with GitHub**を選ぶとブラウザが開きます。**Sign in with email**をタップして、メールアドレスとパスワードを入力することもできます。
4. アプリから求められた場合は、認証アプリの6桁のコードを入力します。

VPNを利用できないアカウントでは、**Get dosya VPN**が表示されます。期間を選んで**Subscribe**をタップするとGoogle Playで支払えます。または、ブラウザでdosyaのプランをアップグレードしてから、**I've upgraded, check again**をタップします。

## 手順：接続リクエストを承認する

1. アプリの**One permission, then you're set**という画面で、必要な権限の説明が表示されます。**Continue**をタップします。
2. Androidが**Connection request**（接続リクエスト）を表示し、dosya VPNがVPN接続を設定しようとしていることを知らせます。**OK**をタップします。Androidは、どのVPNアプリでも同じ警告を表示します。
3. Android 13以降では、アプリが通知の送信許可も求めることがあります。通知シェードで接続状態を確認したい場合は許可してください。どちらを選んでもVPNは接続されます。
4. **Connect**をタップします。

## 期待される結果

ホーム画面に**You're protected**と表示されます。ステータスバーに鍵のアイコンが表示され、**dosya VPN**というタイトルの通知に、**Connected through**とロケーションのコード（例：DE）が表示されます。通知をタップするとアプリに戻ります。

## 接続中の動作

VPNがオンの間、通知は表示されたままになります。この通知により、アプリを閉じてもAndroidが接続を維持できます。接続中のサーバーが再起動されると、アプリが新しいサーバーへ接続を移し、通知は**Reconnecting**に変わります。

スマートフォンの再起動後に、VPNが自動的に開始されることはありません。Androidに開始させるには、[VPNが切れたときに通信をブロックする](/vpn/block-traffic-if-vpn-drops)の説明に従って**Always-on VPN**（常時接続 VPN）をオンにします。

## Cancelをタップした場合

もう一度**Connect**をタップし、リクエストで**OK**を選びます。その間に別のVPNアプリが接続を引き継いでいた場合は、次にdosya VPNで接続するときに、Androidがもう一度確認を表示します。

## 関連ガイド

- [dosya VPNの接続と切断](/vpn/connect-and-disconnect)
- [VPNが切れたときに通信をブロックする](/vpn/block-traffic-if-vpn-drops)
- [dosya VPNの利用条件と入手方法](/vpn/plans-and-subscriptions)
