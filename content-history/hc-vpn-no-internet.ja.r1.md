---
{
  "articleId": "hc-vpn-no-internet",
  "locale": "ja",
  "revision": 1,
  "title": "dosya VPNの接続中にインターネットが使えない場合",
  "summary": "dosya VPNの接続中にWebサイトが読み込まれなくなったり遅く感じたりする原因を調べ、ロケーション、ネットワーク、ブロック設定を変更して解決します。",
  "category": "vpn",
  "articleSlug": "no-internet-while-connected",
  "status": "published",
  "lastReviewed": "2026-11-27",
  "verification": "2026-11-27にapps/vpn-apple/Tunnel/PacketTunnelProvider.swift、apps/vpn-apple/Packages/VPNCore/Sources/VPNCore/TunnelSpec.swift、apps/vpn-android/app/src/main/kotlin/dev/dosya/vpn/MonitorService.kt、apps/vpn-android/core/src/main/kotlin/dev/dosya/vpn/core/Tunnel.kt、apps/vpn-apple/App/Shared/SettingsView.swift、apps/vpn-windows/src/DosyaVpn.App/Strings/en-US/Resources.resw、apps/api/src/pages/api/vpn/index.ts、apps/vpn-node/README.mdと照合してローカルで確認しました。このガイドのために、デバイスでの症状の再現は行っていません。",
  "related": [
    "hc-vpn-cannot-connect",
    "hc-vpn-kill-switch",
    "hc-slow-transfer"
  ],
  "keywords": [
    "VPN インターネットにつながらない",
    "VPNが遅い",
    "VPN Webサイトが読み込まれない",
    "Reconnectingの表示",
    "VPN メールを送信できない"
  ],
  "sourceRevision": 1,
  "sourceHash": "bf4883459eddf8af9b624ce2180e3442c9d8aa1a6005ad0c1179f1ccc2b14805"
}
---
アプリには**Connected**と表示されているのに、ページが読み込まれない、または全体的に遅い場合は、次の点を順番に確認してください。

## 手順：原因を調べる

### 1. 切断して、VPNなしで試す

**Disconnect**を押して、Webサイトを開いてみます。それでも読み込めない場合、原因はVPNではなく、Wi-Fiまたはモバイル回線にあります。

切断してもインターネットに接続できない場合は、ブロック設定が通信を止めている可能性があります。Androidでは、システムのVPN設定で**Block connections without VPN**（VPN 以外の接続のブロック）をオフにします。iPhone、iPad、Macでは、アプリの**Settings**（設定）で**Block traffic if the VPN drops**をオフにします。

### 2. 再接続が終わるまで待つ

ステータス行に**Reconnecting**と表示されている場合は、ロケーションのサーバーが入れ替えられ、アプリが接続を移しているところです。通常は1分以内に完了します。ブロック設定がオンの場合、その間は仕様上、デバイス上のアプリがオフラインになります。

アプリは約20秒ごとに接続を確認します。サーバーからの応答が数分間ない場合は、自動で復旧を開始し、数分間再試行します。それでも復旧しない場合は、再試行を打ち切ってVPNをオフにします。

### 3. 再接続する、またはロケーションを変更する

1. 切断して5秒待ち、もう一度接続します。
2. それでも改善しない場合は、別のロケーションを選びます。**Ready**と表示されているロケーションをおすすめします。

ほかのロケーションは使えるのに特定のロケーションだけ繰り返し失敗する場合は、そのロケーションをサポートにお知らせください。

### 4. ネットワークを切り替えたあと

Wi-Fiとモバイルデータ通信を切り替えたときや、ノートパソコンをスリープから復帰させたときは、トンネルが短時間止まることがあります。通常は1分以内に自動で回復します。切断してもう一度接続するほうが早く回復します。

### 5. 特定のサイトやアプリだけ使えない場合

- **ストリーミング、銀行、ショッピングのサイト**は、VPNサーバーからの接続を拒否することがあります。別のロケーションを試すか、そのサイトを使う間は切断してください。
- **メールアプリからメールを送信できない。** dosyaのサーバーは、スパム防止のためにポート25での送信メールをブロックしています。メールアプリでポート587または465を使うよう設定するか（ほとんどのプロバイダーが対応しています）、Webメールを使ってください。
- **プリンター、キャスト先、その他のローカルデバイス**には、すべての接続がトンネルを通っている間はアクセスできないことがあります。使うときは切断してください。
- **職場や学校のシステム**は、既知のアドレスからの接続だけを受け付ける場合があります。

### 6. すべて動作するが遅い場合

VPNを使うと通信が遠回りになるため、ある程度遅くなるのは正常です。影響を抑えるには、次の方法を試してください。

- 最も近いロケーションを選びます。距離が最も大きく影響します。
- 先にVPNなしで速度を測ります。VPNが元の回線より速くなることはありません。
- 時間を変えてもう一度試します。各ロケーションは1台の共有サーバーで、混雑することがあります。
- Wi-Fiの場合は、ルーターに近づくか、有線接続を試します。

### 7. ほかのVPNやフィルターがないか確認する

別のVPN、企業のセキュリティエージェント、DNSフィルタリングアプリは、トンネルと競合することがあります。これらをオフにして、もう一度接続してください。

## 期待される結果

アプリに**Connected**と表示された状態でWebサイトが再び読み込まれ、IPアドレス確認サイトには引き続きdosyaサーバーのアドレスが表示されます。

## それでも解決しない場合

[サポートに連絡](/troubleshooting/contact-support)し、プラットフォーム、アプリのバージョン、ロケーション、利用中のネットワークの種類、切断したときの動作を伝えてください。この情報があれば、該当するサーバーを調査できます。

## 関連ガイド

- [dosya VPNの接続が始まらないときの対処方法](/vpn/cannot-connect)
- [VPNが切れたときに通信をブロックする](/vpn/block-traffic-if-vpn-drops)
- [遅いアップロードやダウンロードを改善する](/troubleshooting/slow-transfer)
