---
{
  "articleId": "hc-vpn-kill-switch",
  "locale": "ja",
  "revision": 1,
  "title": "VPNが切れたときに通信をブロックする",
  "summary": "dosya VPNが再接続するまでの間、アプリがVPNを通さずにインターネットを使うのを防ぎます。iPhone、iPad、Mac、Windowsではキルスイッチ、Androidでは常時接続 VPN（Always-on VPN）を使います。",
  "category": "vpn",
  "articleSlug": "block-traffic-if-vpn-drops",
  "status": "published",
  "lastReviewed": "2026-11-27",
  "verification": "2026-11-27にapps/vpn-apple/App/Shared/SettingsView.swift、apps/vpn-apple/App/Shared/TunnelController.swift、apps/vpn-apple/App/Shared/AppModel.swift、apps/vpn-android/app/src/main/kotlin/dev/dosya/vpn/Panels.kt、apps/vpn-android/app/src/main/res/values/strings.xml、apps/vpn-windows/src/DosyaVpn.App/Strings/en-US/Resources.resw、apps/vpn-windows/src/DosyaVpn.Service/DpapiVault.cs、apps/vpn-linux/ui/pages.slintと照合してローカルで確認しました。このガイドのために、デバイスでこの設定の動作確認は行っていません。",
  "related": [
    "hc-vpn-connect",
    "hc-vpn-no-internet",
    "hc-vpn-install-android"
  ],
  "keywords": [
    "キルスイッチ",
    "常時接続 VPN",
    "VPN 以外の接続のブロック",
    "VPNが切れる",
    "通信漏れの防止"
  ],
  "sourceRevision": 1,
  "sourceHash": "597cf83f762235c60f32dcd42498226457cb1ae3575427c9d26f38fa55c19a4c"
}
---
VPN接続は、サーバーの再起動中などに一時的に切れることがあります。その場合、通常はアプリの通信がふだんの回線に戻ります。**Block traffic if the VPN drops**（VPNが切れたときに通信をブロック）という設定はこれを防ぎ、VPNが復帰するまでデバイスから通信が一切出ないようにします。この機能は一般にキルスイッチと呼ばれます。初期設定ではオフです。

## 手順：iPhone、iPad、Mac

1. dosya VPNを開き、**Settings**（設定）に移動します。
2. **Connection**で、**Block traffic if the VPN drops**をオンにします。
3. 一度切断してから、もう一度接続します。この設定は次回の接続から適用されます。

VPNの再接続中は、アプリからインターネットに接続できません。接続が戻ると通信が再開されます。

## 手順：Windows

1. dosya VPNを開き、**Settings**に移動します。
2. **Connection**で、**Block traffic if the VPN drops**をオンにします。

VPNがオンの間は、サーバーの再起動中であっても、dosya VPNを経由する通信以外はPCから出ません。VPNをオフにするとブロックは解除されるため、切断後にオフラインのまま使えなくなることはありません。

## 手順：Android

Androidはこの保護をOSの機能として備えています。そのため、アプリ内のこの行はスイッチとして働くのではなく、Androidのシステム設定を開きます。

1. dosya VPNで**Settings**を開き、**Block traffic if the VPN drops**をタップします。AndroidのVPN設定が開きます。
2. **dosya VPN**の横にある歯車アイコンをタップします。
3. **Always-on VPN**（常時接続 VPN）をオンにし、続けて**Block connections without VPN**（VPN 以外の接続のブロック）をオンにします。

両方をオンにすると、Androidは再起動後にVPNを開始し、VPNが接続されていない間はすべての通信をブロックします。これらのスイッチの正確な名称は、スマートフォンのメーカーによって少し異なります。

この設定では、自分で切断したときも通信がブロックされる点に注意してください。VPNなしでインターネットを使うには、**Block connections without VPN**をもう一度オフにします。

## Linuxの場合

Linuxアプリにはこの設定がありません。Linuxで必要な場合は、VPNインターフェースを通る通信だけを許可するファイアウォールルールを使うのが一般的ですが、これはアプリの管理対象外です。

## 期待される結果

設定をオンにしていると、読み込み中のページはVPNが切れた時点で止まるだけです。ステータス行が**Connected**に戻ると読み込みが再開され、その間にふだんの回線で読み込まれることはありません。

## この設定の対象外となる場面

- **ロケーションの切り替え。** アプリは、元の都市から切断してから新しい都市に接続します。iPhone、iPad、Macでは、接続が有効な間または再接続中にのみブロックが働くため、ブロックされない時間がわずかに生じることがあります。
- **最初に接続する前。** AndroidのAlways-on VPN（常時接続 VPN）を使っている場合を除き、**Connect**を押すまで通信はブロックされません。
- **ローカルのデバイス。** ブロックをオンにしていると、接続中は、プリンターやキャスト先など自分のネットワーク上の一部のデバイスにアクセスできなくなることがあります。

## インターネットが使えなくなった場合

この設定をオンにしていると、VPNが再接続できない場合は仕様上オフラインのままになります。iPhone、iPad、Mac、Windowsでは、アプリを開いて**Disconnect**を押すか、設定をオフにしてください。Androidでは、切断してもブロックは解除されません。システムのVPN設定で**Block connections without VPN**をオフにしてください。ほかの確認事項は[dosya VPNの接続中にインターネットが使えない場合](/vpn/no-internet-while-connected)にあります。

## 関連ガイド

- [dosya VPNの接続と切断](/vpn/connect-and-disconnect)
- [dosya VPNの接続中にインターネットが使えない場合](/vpn/no-internet-while-connected)
- [Androidでdosya VPNを設定する](/vpn/install-android)
