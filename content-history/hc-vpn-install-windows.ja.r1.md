---
{
  "articleId": "hc-vpn-install-windows",
  "locale": "ja",
  "revision": 1,
  "title": "Windowsでdosya VPNを設定する",
  "summary": "MSIインストーラーでWindows 10または11にdosya VPNをインストールし、ブラウザでサインインして接続し、トレイアイコンからVPNを操作します。",
  "category": "vpn",
  "articleSlug": "install-windows",
  "status": "published",
  "lastReviewed": "2026-11-27",
  "verification": "2026-11-27にapps/vpn-windows/src/DosyaVpn.App/Strings/en-US/Resources.resw、apps/vpn-windows/installer/Package.wxs、apps/vpn-windows/src/DosyaVpn.App/DosyaVpn.App.csproj、apps/vpn-windows/src/DosyaVpn.App/Tray.cs、apps/vpn-windows/src/DosyaVpn.Service/Cleanup.csと照合してローカルで確認しました。このガイドのために、Windows PCでインストーラーは実行していません。",
  "related": [
    "hc-vpn-connect",
    "hc-vpn-kill-switch",
    "hc-vpn-cannot-connect"
  ],
  "keywords": [
    "Windows VPN",
    "Windows 11のVPN",
    "MSIインストーラー",
    "トレイアイコン",
    "Arm64"
  ],
  "sourceRevision": 1,
  "sourceHash": "f1bed708b3826aed1f9be8256a239c065506c00c39b6453736cba3bf2cba69ab"
}
---
Windows版のdosya VPNは、Windows 10バージョン1809以降とWindows 11で動作します。x64 PC用とArm64 PC用のインストーラーがあります。

## 始める前に

- PCの管理者権限が必要です。インストーラーは、トンネルを実行するバックグラウンドサービスを追加します。
- Windowsアプリでは、**Google**または**GitHub**でサインインします。メールアドレスとパスワードの入力フォームはありません。dosyaにメールアドレスとパスワードでサインインしている場合は、[WireGuardアプリまたはルーターでdosya VPNを使う](/vpn/wireguard-profiles)の説明に従って、代わりにWireGuardアプリを使ってください。
- Windowsアプリには購入画面がありません。アカウントに、dosyaの有料プラン、またはスマートフォンかMacで購入したVPNサブスクリプションが必要です。

## 手順：インストールする

1. [dosya VPNのページ](https://dosya.dev/vpn/)を開き、お使いのPCに合ったWindows用の`.msi`をダウンロードします。ほとんどのPCでは**x64**を、Snapdragon搭載デバイスでは**Arm64**を選びます。
2. ファイルを実行し、Windowsの管理者権限の確認画面で許可します。Windowsが発行元について警告した場合は、ファイルがdosya.devから入手したものであることを確認してから続行します。
3. スタートメニューから**dosya VPN**を開きます。

インストーラーは、PCのすべてのユーザー向けにアプリをProgram Filesに配置し、Windowsの起動と同時にトレイで起動するよう設定します。

## 手順：サインインして接続する

1. 紹介画面をスキップするか読み進めてから、**I already have an account**を選びます。
2. **Continue with Google**または**Continue with GitHub**を選びます。ブラウザが開きます。そこでサインインを完了すると、アプリのウィンドウが自動で更新されます。
3. アプリから求められた場合は、認証アプリの6桁のコードを入力します。
4. **Location**カードを確認してから、**Connect**をクリックします。サーバーの起動中は、ボタンにタイマーと**Click to cancel**が表示されます。

## 期待される結果

ウィンドウに**You're protected**と、タイマー付きの**Connected**が表示されます。Webサイトから見えるアドレス、通信が出ていく場所、今月の使用量も表示されます。トレイアイコンの点が緑に変わります。

## トレイアイコンを使う

ウィンドウを閉じても切断されません。アプリは、時計の横にあるトレイで動作し続けます。アイコンを右クリックすると、**Open dosya VPN**、**Connect**または**Disconnect**、**Quit dosya VPN**が表示されます。

## 共用のPC

トンネルを使えるのは一度に1人だけです。同じPCにサインインしている別の人が接続していると、**Someone else signed in to this computer is using dosya VPN right now**と表示されます。その人が切断すると接続できます。

## アンインストール

**Settings → Apps → Installed apps**を開き、**dosya VPN**を見つけて**Uninstall**を選びます。これによりサービスが停止して削除され、アプリのデータがPCから削除され、このPCがVPNデバイスのリストから削除されます。

## 関連ガイド

- [dosya VPNの接続と切断](/vpn/connect-and-disconnect)
- [VPNが切れたときに通信をブロックする](/vpn/block-traffic-if-vpn-drops)
- [dosya VPNの接続が始まらないときの対処方法](/vpn/cannot-connect)
