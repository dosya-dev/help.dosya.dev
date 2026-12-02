---
{
  "articleId": "hc-vpn-wireguard-profiles",
  "locale": "ja",
  "revision": 1,
  "title": "WireGuardアプリまたはルーターでdosya VPNを使う",
  "summary": "Webアプリでdosya VPN用のWireGuardプロファイルを作成し、QRコードをスキャンするかファイルをダウンロードして、ロケーションを起動し、トンネルをオンにします。",
  "category": "vpn",
  "articleSlug": "wireguard-profiles",
  "status": "published",
  "lastReviewed": "2026-11-27",
  "verification": "2026-11-27にapps/web/src/pages/vpn.tsx、apps/web/src/components/vpn/vpn-profiles.tsx、apps/web/src/components/vpn/vpn-dialogs.tsx、apps/web/src/lib/vpn-config.ts、apps/web/src/lib/vpn-guide.ts、apps/web/src/i18n/messages/en.json、apps/api/src/pages/api/vpn/index.tsと照合してローカルで確認しました。このガイドのために、WireGuardクライアントやルーターへのプロファイルのインポートは行っていません。",
  "related": [
    "hc-vpn-devices",
    "hc-vpn-server-start",
    "hc-vpn-install-linux"
  ],
  "keywords": [
    "WireGuardプロファイル",
    "confファイル",
    "QRコード",
    "ルーター VPN",
    "WireGuardアプリ"
  ],
  "sourceRevision": 1,
  "sourceHash": "3d9518b5e1d6c70f0af84a8c99d8b56d2bddccdd343e1839978d86302774c6c6"
}
---
dosyaのアプリを使う必要はありません。Webアプリで作成したプロファイルがあれば、どのWireGuardクライアントからでもdosya VPNに接続できます。ルーター、dosyaのアプリがないデバイス、すでにWireGuardを使っている人に適した方法です。

dosyaのアプリとの違いは、WireGuardクライアントが自分でサーバーを起動できない点です。先にWebでロケーションを起動してから、トンネルをオンにします。

## 手順：デバイスとプロファイルを作成する

1. [app.dosya.dev](https://app.dosya.dev)でサインインし、サイドバーの**VPN**を開きます。
2. **Add a device**を選択します。
3. **Device name**に自分で見分けやすい名前を入力し、デバイスの種類を選んで、**Create**を選択します。
4. プロファイルをデバイスに取り込みます：
   - **スマートフォンまたはタブレット：** WireGuardアプリを開き、**+** をタップして**Scan from QR code**を選び、画面のQRコードをスキャンします。別のロケーションのコードに切り替えるには、**Profile for**を使います。
   - **コンピューターまたはルーター：** **Download all 20 locations**を選択します。`dosya-vpn-profiles.zip`がダウンロードされ、中にはロケーションごとに1つの`.conf`ファイルが`dosya-de.conf`のような名前で入っています。
5. 終わったら**I've scanned it**を選択します。

ダウンロードしたzipファイルは安全な場所に保管してください。このデバイスの鍵はブラウザ内で作成され、dosyaには送信されません。そのため、これらのプロファイルをdosyaがもう一度表示することはできません。

## 手順：接続する

1. **VPN**ページの**Locations**リストでロケーションを見つけ、**Start**を選択します。ラベルがタイマー付きの**Starting**に変わり、その後**Ready**になります。すでに**Ready**のロケーションには**Connect**が表示され、待つ必要はありません。
2. ページに**Ready: turn the tunnel on in the WireGuard app**と表示されたら、WireGuardクライアントで同じロケーションのプロファイルを有効にします。
3. ページを確認します。サーバーがデバイスを認識すると、デバイス名の付いた**Connected**に変わります。

ページに**Not connecting?** と表示された場合は、トンネルをオフにし、数秒待ってからもう一度オンにします。

## 期待される結果

**VPN**ページに、デバイス名の付いた**Connected**が表示されます。WireGuardクライアントには、最近のハンドシェイクと、両方向のデータの流れが表示されます。

## 既存のデバイスにロケーションを追加する

1. **Your devices**で、デバイスの横にある**Get profiles**を選択します。
2. そのデバイスの既存の`.conf`ファイルを1つ選びます。ファイルはブラウザ内で読み取られ、アップロードされません。
3. ほかのロケーションのプロファイルをダウンロードまたはスキャンします。

別のデバイスのファイルを選ぶと、次のメッセージが表示されて拒否されます：**This file belongs to a different device.**

## ルーターと常時接続の構成

ルーターのWireGuardクライアント設定で、1つのロケーションの`.conf`ファイルをインポートします。あらかじめ考慮しておく点が2つあります。

- サーバーはデバイスが接続している間は稼働し続けるため、トンネルを維持するルーターがあると、そのロケーションは稼働したままになります。
- ルーターのトンネルが長時間切れてロケーションが停止した場合は、**VPN**ページでロケーションをもう一度起動する必要があります。それまでルーターは再接続できません。

ルーターの配下にあるすべてのデバイスは、5台分のデバイス枠のうち1台分と、同じ月間データ容量を共有します。

## プロファイルの詳細

プロファイルは、IPv4とIPv6のすべての通信をトンネルに通し、UDPポート51820を使い、DNSサーバーを9.9.9.9と149.112.112.112に設定します。**AllowedIPs**を編集して一部の通信だけをトンネルに通すようにした場合、残りの通信は通常の回線を使います。

## 関連ガイド

- [VPNデバイスを追加、確認、削除する](/vpn/manage-devices)
- [ロケーションの起動に1、2分かかる理由](/vpn/first-connection-wait)
- [Linuxでdosya VPNを設定する](/vpn/install-linux)
