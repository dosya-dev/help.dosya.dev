---
{
  "articleId": "hc-vpn-install-linux",
  "locale": "ja",
  "revision": 1,
  "title": "Linuxでdosya VPNを設定する",
  "summary": "Linuxにdosya VPNをdeb、rpm、AppImage、snapのいずれかでインストールし、snapにネットワークの権限を付与し、サインインしてNetworkManager経由で接続します。",
  "category": "vpn",
  "articleSlug": "install-linux",
  "status": "published",
  "lastReviewed": "2026-11-27",
  "verification": "2026-11-27にapps/vpn-linux/Cargo.toml、apps/vpn-linux/build/package.sh、apps/vpn-linux/snap/snapcraft.yaml、apps/vpn-linux/src/tunnel/nm.rs、apps/vpn-linux/src/display.rs、apps/vpn-linux/src/tray.rs、apps/vpn-linux/src/store.rs、apps/vpn-linux/ui/auth.slintと照合してローカルで確認しました。このガイドのために、Linuxコンピューターへのパッケージのインストールは行っていません。",
  "related": [
    "hc-vpn-connect",
    "hc-vpn-locations",
    "hc-vpn-wireguard-profiles"
  ],
  "keywords": [
    "Linux VPN",
    "NetworkManagerのWireGuard対応",
    "snap connectコマンド",
    "deb rpm AppImageパッケージ",
    "UbuntuのVPN"
  ],
  "sourceRevision": 1,
  "sourceHash": "896338d13b86f03e58de47ed313f999be303a209f1c18cd72bc37ecf1316f4d7"
}
---
Linuxアプリは小さなネイティブウィンドウで、WireGuardトンネルの実行をNetworkManagerに依頼します。接続にrootのパスワードは必要ありません。

## 要件

- Ubuntu 22.04、Debian 12、Fedora 38、または同様のディストリビューションのそれ以降のリリース。
- x64またはArm64のコンピューター。
- WireGuardに対応した**NetworkManager**。ほとんどのデスクトップ向けディストリビューションでは、すでに使われています。別の方法でネットワークを管理しているシステムでは、[WireGuardアプリまたはルーターでdosya VPNを使う](/vpn/wireguard-profiles)の方法を代わりに使えます。
- アカウントに、dosyaの有料プランまたはVPNサブスクリプションが必要です。Linuxアプリには購入画面がありません。

## 手順：パッケージをインストールする

[dosya VPNのページ](https://dosya.dev/vpn/)から、お使いのシステム用のファイルをダウンロードします。

- **Debian、Ubuntu、Mint：** ソフトウェアインストーラーで`.deb`ファイルをインストールするか、`sudo apt install ./`に続けてファイル名を指定して実行します。
- **Fedora、openSUSE：** ソフトウェアインストーラーで`.rpm`ファイルをインストールするか、`sudo dnf install ./`に続けてファイル名を指定して実行します。
- **すべてのディストリビューション：** AppImageをダウンロードし、`chmod +x`で実行可能にしてから実行します。

## 手順：snapをインストールする

1. `sudo snap install dosya-vpn`を実行します。
2. snapにネットワーク接続を管理する権限を付与します：

   ```
   sudo snap connect dosya-vpn:network-manager
   ```

手順2が必要なのは1回だけです。行っていない場合、接続は失敗し、このコマンドを示すメッセージが表示されます。

## 手順：サインインして接続する

1. アプリケーションメニューから**dosya VPN**を開きます。
2. **I already have an account**を選び、**Continue with Google**、**Continue with GitHub**、**Sign in with email**のいずれかを選びます。
3. **Connect**をクリックします。先に別の都市を選ぶには、**Location**カードの**Change**を使います。

## 期待される結果

ウィンドウに**You're protected**と、タイマー付きの**Connected**が表示されます。デスクトップのネットワークメニューでは、**dosya VPN**という名前の接続が有効になっています。

## 知っておきたいこと

- トンネルは接続中にのみ存在します。鍵は自分の設定フォルダー（`~/.config/dosya-vpn`）に保存され、本人だけが読み取れます。システムのネットワーク設定に書き込まれることはありません。
- デスクトップにシステムトレイがある場合、ウィンドウを閉じてもVPNは動作し続けます。トレイメニューには**Open dosya VPN**、**Disconnect**、**Quit dosya VPN**があります。トレイがない場合は、ウィンドウを閉じるとアプリが終了します。
- Linuxアプリには、VPNが切れたときに通信をブロックする設定がありません。また、コンピューターへのサインイン時に自動で接続することもありません。

## 接続に失敗する場合

- **dosya VPN needs NetworkManager with WireGuard support:** NetworkManagerがインストールされていないか、停止しているか、バージョン1.20より古い状態です。インストールまたは起動してください。
- **Your system didn't let dosya VPN add a network connection:** SSHなどのリモートセッションで接続している可能性があります。コンピューターに直接サインインした状態で接続してください。

## 関連ガイド

- [dosya VPNの接続と切断](/vpn/connect-and-disconnect)
- [VPNのロケーションを選択または変更する](/vpn/choose-location)
- [WireGuardアプリまたはルーターでdosya VPNを使う](/vpn/wireguard-profiles)
