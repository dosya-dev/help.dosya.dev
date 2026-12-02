---
{
  "articleId": "hc-vpn-install-mac",
  "locale": "ja",
  "revision": 1,
  "title": "Macでdosya VPNを設定する",
  "summary": "Mac App Storeまたは直接ダウンロードでmacOSにdosya VPNをインストールし、システムの確認メッセージを承認して、ウィンドウまたはメニューバーから接続します。",
  "category": "vpn",
  "articleSlug": "install-mac",
  "status": "published",
  "lastReviewed": "2026-11-27",
  "verification": "2026-11-27にapps/vpn-apple/project.yml、apps/vpn-apple/App/MacDirect/SystemExtensionInstaller.swift、apps/vpn-apple/App/macOS/DosyaVPNMacApp.swift、apps/vpn-apple/scripts/direct-dmg.sh、apps/vpn-apple/App/Shared/PermissionView.swift、apps/vpn-apple/App/Shared/SignInView.swift、apps/vpn-apple/App/Shared/AppModel.swiftと照合してローカルで確認しました。このガイドのために、Macでシステム機能拡張の承認フローは実行していません。",
  "related": [
    "hc-vpn-connect",
    "hc-vpn-kill-switch",
    "hc-vpn-cannot-connect"
  ],
  "keywords": [
    "Mac VPN",
    "macOSのVPN",
    "システム機能拡張",
    "ネットワーク機能拡張",
    "メニューバーのVPN"
  ],
  "sourceRevision": 1,
  "sourceHash": "3671c7020788f3db086acbf13655fdaab1a1ee295980ba4113db6cf73f77ba3a"
}
---
dosya VPNは、macOS 13以降を搭載したAppleシリコンMacとIntel Macで動作します。アプリは2種類あります。接続の方法はどちらも同じで、インストール方法と支払い方法が異なります。

| | Mac App Store | 直接ダウンロード |
| --- | --- | --- |
| 入手先 | Mac App Store | [dosya.dev/vpn](https://dosya.dev/vpn/)、`.dmg`形式 |
| サインイン | Google、Apple、GitHub、メール | Google、GitHub、メール |
| アプリ内でのサブスクリプション登録 | 可 | 不可。dosyaの有料プランを使用 |
| 追加の承認 | なし | システム機能拡張を1回許可 |

## 手順：Mac App Store版

1. Mac App Storeから**dosya VPN**をインストールして開きます。
2. dosyaアカウントでサインインします。
3. **One permission, then you're set**という画面で、**Continue**をクリックします。
4. macOSにVPN構成の追加を許可するか確認されたら、**Allow**をクリックし、Macのパスワードを入力します。
5. **Connect**をクリックします。

## 手順：直接ダウンロード版

1. dosya VPNのページから`.dmg`をダウンロードして開き、**dosya VPN**を**Applications**（アプリケーション）にドラッグします。ダウンロードファイルはAppleの公証を受けています。
2. **Applications**からアプリを開きます。別の場所から開くと、**Move to Applications**が表示されます。macOSは、このフォルダーにあるアプリでのみVPNをオンにします。
3. サインインし、権限の画面で**Continue**をクリックしてから、**Connect**をクリックします。
4. macOSが**System Settings**（システム設定）を開き、dosya VPNの機能拡張を許可できるようになります。
   - **macOS 15以降：** **General → Login Items & Extensions → Network Extensions**（ネットワーク機能拡張）に進み、**dosya VPN**をオンにします。
   - **macOS 13または14：** **Privacy & Security**（プライバシーとセキュリティ）に進み、dosya VPNの横にある**Allow**をクリックします。
5. アプリに戻ります。VPNの確認が表示されたら、**Allow**をクリックします。アプリが自動で先に進まない場合は、もう一度**Connect**をクリックします。

機能拡張の承認は1回だけです。次回以降の接続では、この手順は省略されます。

## メニューバーを使う

アプリの実行中は、メニューバーに電源アイコンが表示されます。接続中はアイコンが塗りつぶされます。クリックすると小さなパネルが開き、接続ボタン、現在の状態、Webサイトから見えるアドレス、今月の使用量が表示されます。**Open dosya VPN**でメインウィンドウに戻り、**Quit**でアプリを終了します。

## 期待される結果

ウィンドウに**You're protected**と、タイマー付きの**Connected**が表示され、メニューバーのパネルには**Connected**と国名が表示されます。

## 知っておきたいこと

- 直接ダウンロード版でサインアウトするとVPN構成も削除されるため、次回はmacOSがもう一度許可を求めます。
- 機能拡張を承認しても何も起こらない場合は、Macを再起動してもう一度接続してください。
- アンインストールするには、アプリを終了し、**Applications**（アプリケーション）からゴミ箱に移動します。

## 関連ガイド

- [dosya VPNの接続と切断](/vpn/connect-and-disconnect)
- [VPNが切れたときに通信をブロックする](/vpn/block-traffic-if-vpn-drops)
- [dosya VPNの接続が始まらないときの対処方法](/vpn/cannot-connect)
