---
{
  "articleId": "hc-vpn-connect",
  "locale": "ja",
  "revision": 1,
  "title": "dosya VPNの接続と切断",
  "summary": "dosya VPNのオンとオフの切り替え方、Connected、Starting、Reconnectingの各状態の意味、通信がVPNを通っていることを確かめる方法を説明します。",
  "category": "vpn",
  "articleSlug": "connect-and-disconnect",
  "status": "published",
  "lastReviewed": "2026-11-27",
  "verification": "2026-11-27にapps/vpn-apple/App/Shared/HomeView.swift、apps/vpn-apple/App/Shared/Components.swift、apps/vpn-apple/Tunnel/PacketTunnelProvider.swift、apps/vpn-android/app/src/main/kotlin/dev/dosya/vpn/Home.kt、apps/vpn-android/app/src/main/kotlin/dev/dosya/vpn/MonitorService.kt、apps/vpn-android/app/src/main/res/values/strings.xml、apps/vpn-windows/src/DosyaVpn.App/Strings/en-US/Resources.resw、apps/vpn-linux/src/display.rsと照合してローカルで確認しました。このガイドのためのデバイステストは行っていません。",
  "related": [
    "hc-vpn-locations",
    "hc-vpn-server-start",
    "hc-vpn-cannot-connect"
  ],
  "keywords": [
    "VPNに接続",
    "VPNを切断",
    "You're protectedの意味",
    "Reconnectingの表示",
    "VPNの動作確認"
  ],
  "sourceRevision": 1,
  "sourceHash": "0233890b0f5f6d706e713be16e3b8af1fd543c8d8b82002cc5925b2c36f6e287"
}
---
ホーム画面の構成は、どのプラットフォームでも同じです。大きなボタンが1つあり、その上にステータス行があります。このガイドでは、各状態の意味を説明します。

## 手順：接続する

1. dosya VPNを開きます。
2. **Location**カードを確認します。接続先の国と都市が表示されています。別のロケーションを選ぶには、カードをタップまたはクリックします。
3. **Connect**を押します。

ロケーションがすでに稼働している場合は、数秒で接続されます。停止中の場合は、アプリが先にサーバーを起動し、進行状況を表示します。

## 各状態の意味

| ステータス行 | 見出し | 状況 |
| --- | --- | --- |
| **Not connected** | **Your connection is open** | 通信は、通常どおりお使いのインターネットプロバイダーを経由します。 |
| **Starting** | **Starting your server** | 選択したロケーションでサーバーを起動しています。ボタンにタイマーが表示されます。もう一度押すとキャンセルできます。 |
| **Connected** | **You're protected** | デバイスのすべての通信がトンネルを通ります。タイマーは接続している時間を示します。 |
| **Reconnecting** | **Moving you to a new server** | ロケーションのサーバーが再起動されました。アプリが新しいサーバーへ接続を移します。通常は1分以内に完了し、操作は必要ありません。 |

## 手順：切断する

大きなボタンをもう一度押します。接続中は、ボタンに**Disconnect**と表示されています。WindowsとLinuxでは、トレイアイコンを右クリックして**Disconnect**を選ぶこともできます。

接続中にアプリを閉じてもかまいません。切断するか、サインアウトするか、システム設定でVPNをオフにするまで、トンネルは有効なままです。

## 期待される結果

接続すると、ステータス行にタイマー付きで**Connected**と表示され、見出しは**You're protected**になります。切断すると、**Not connected**に戻ります。

## 接続中にカードに表示される内容

- **Websites see:** dosyaサーバーのパブリックアドレスです。Webサイトには、自分のアドレスの代わりにこのアドレスが記録されます。
- **Traffic leaves from:** そのサーバーがある都市と国です。
- **This month:** 月間データ容量のうち、これまでに使ったデータ量です。[月間のVPNデータ容量](/vpn/monthly-data-allowance)を参照してください。

## 動作を確認する

1. 接続する前に、Webで「IPアドレス 確認」と検索し、表示されたアドレスを控えます。
2. 接続してページを再読み込みし、アドレスを比べます。

新しいアドレスは、アプリの**Websites see**と一致するはずです。サイトによっては、代わりにIPv6アドレスが表示されます。これはアプリに表示されるIPv4アドレスとは異なりますが、同じくdosyaサーバーのアドレスです。

## VPNが自動的にオフになる場合

- 別のデバイスまたはWebアプリで、このデバイスがアカウントから削除されたとき。
- プランまたはVPNサブスクリプションが終了したとき。
- 別のVPNアプリがオンになったとき、またはシステム設定でVPNがオフにされたとき。アプリはこの操作に従い、自動では再接続しません。
- 数分間に十数回試しても、正常に動作するサーバーに接続できなかったとき。

いずれの場合もホーム画面は**Not connected**に戻り、通常は理由を説明する短いメッセージが表示されます。

## 関連ガイド

- [VPNのロケーションを選択または変更する](/vpn/choose-location)
- [ロケーションの起動に1、2分かかる理由](/vpn/first-connection-wait)
- [dosya VPNの接続が始まらないときの対処方法](/vpn/cannot-connect)
