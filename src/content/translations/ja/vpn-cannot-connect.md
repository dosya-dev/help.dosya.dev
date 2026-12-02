---
{
  "articleId": "hc-vpn-cannot-connect",
  "locale": "ja",
  "revision": 1,
  "title": "dosya VPNの接続が始まらないときの対処方法",
  "summary": "dosya VPNがStartingのまま進まない場合やエラーが表示される場合に、プラン、ロケーション、システムの権限、お使いのネットワークを順に確認します。",
  "category": "vpn",
  "articleSlug": "cannot-connect",
  "status": "published",
  "lastReviewed": "2026-11-27",
  "verification": "2026-11-27にapps/vpn-apple/App/Shared/Messages.swift、apps/vpn-apple/App/Shared/AppModel.swift、apps/vpn-android/app/src/main/kotlin/dev/dosya/vpn/Copy.kt、apps/vpn-android/app/src/main/res/values/strings.xml、apps/vpn-windows/src/DosyaVpn.App/Strings/en-US/Resources.resw、apps/vpn-windows/src/DosyaVpn.Client/Display.cs、apps/vpn-linux/src/display.rs、apps/api/src/lib/vpn/entitlement.ts、apps/api/src/pages/api/vpn/devices/index.tsと照合してローカルで確認しました。エラー状態はコードから読み取ったもので、デバイスでは再現していません。",
  "related": [
    "hc-vpn-server-start",
    "hc-vpn-no-internet",
    "hc-contact-support"
  ],
  "keywords": [
    "VPNに接続できない",
    "VPNエラー",
    "Startingのまま進まない",
    "VPNをオンにできない",
    "VPNを利用できない"
  ],
  "sourceRevision": 1,
  "sourceHash": "4309a384e35ca00921c12be39d914bae8979876b6aca966a05e1c248b3aaede8"
}
---
まず、アプリに表示されているメッセージを確認してください。メッセージごとに原因が異なります。

## VPNがプランに含まれていないと表示される場合

| メッセージ | 対処方法 |
| --- | --- |
| **The VPN is included with dosya's paid plans.** | アカウントが無料プランです。アップグレードするか、iPhone、iPad、Mac、Androidのアプリでサブスクリプションに登録してください。[dosya VPNの利用条件と入手方法](/vpn/plans-and-subscriptions)を参照してください。 |
| **Your last payment didn't go through.** | Webアプリの**請求**でお支払い情報を更新し、**I've upgraded, check again**を選択してください。iPhone、iPad、Macでは、このボタンには**Check again**と表示されます。 |
| **You've used this month's fair-use allowance.** | VPNは翌月1日に再び使えるようになります。[月間のVPNデータ容量](/vpn/monthly-data-allowance)を参照してください。 |
| **The VPN isn't available on your account yet.** | プランを契約しているアカウントでサインインしているか確認してください。正しいアカウントの場合は、サポートにお問い合わせください。 |
| **We can't check your plan right now.** | dosya側の一時的な問題です。1分ほど待ってからもう一度お試しください。 |

支払いを済ませた直後の場合は、数秒待ってから再確認のボタンを押してください。サインアウトしてからもう一度サインインしても、プランの情報が更新されます。

## 手順：Startingのまま進まない場合

停止中のロケーションは、起動に約1〜2分かかります。問題があると判断する前に、3分待ってください。

1. ボタンを押してキャンセルし、**Ready**と表示されているロケーションに接続します。これで接続できれば、最初のロケーションは起動に時間がかかっていただけです。
2. **We couldn't start**に続いて国名が表示された場合は、もう一度**Connect**を押します。アプリが新たに接続を試みます。
3. **All of our VPN servers are busy right now**と表示された場合は、数分待つか、**Ready**のロケーションを選択します。

## We couldn't turn on the VPN on this device（このデバイスでVPNをオンにできない）

サーバーに問題はありませんが、デバイスがトンネルの開始を拒否しました。

- **iPhone、iPad、Mac：** VPN構成の追加を拒否した可能性があります。**Connect**を押して**Allow**を選択してください。直接ダウンロード版のMacアプリでは、**System Settings**（システム設定）でdosya VPNの機能拡張が許可されていることも確認し、それでも接続できない場合はMacを再起動してください。[Macでdosya VPNを設定する](/vpn/install-mac)を参照してください。
- **Android：** **Connection request**（接続リクエスト）を承認してください。別のVPNアプリで**Always-on VPN**（常時接続 VPN）がオンになっていると、それをオフにするまでAndroidがdosya VPNをブロックします。
- **Windows：** **The dosya VPN service isn't running**と表示された場合は、PCを再起動してください。メッセージが再び表示される場合は、アプリを再インストールしてください。
- **Linux：** メッセージの指示に従ってください。snapには`sudo snap connect dosya-vpn:network-manager`が必要で、それ以外のパッケージではNetworkManagerが動作している必要があります。

## We couldn't reach dosya（dosyaに接続できない）

アプリがdosyaのサービスにまったく接続できない状態です。

1. Webサイトを開いて、VPNなしでインターネットが使えることを確認します。
2. ホテルや空港など、サインインページのあるWi-Fiでは、先にそのサインインを済ませます。
3. ほかのVPNアプリ、プロキシアプリ、フィルタリングアプリをオフにして、もう一度試します。

## ネットワークがVPNをブロックしている場合

職場、学校、公共のネットワークの中には、UDPポート51820を使うWireGuardをブロックしているものがあります。この場合、アプリは**Securing the connection**まで進んだあとに失敗するか、再接続を際限なく繰り返します。モバイルデータ通信や別のネットワークで試して確認してください。ポートは変更できないため、そのようなネットワークではVPNを使えません。

## このデバイスが削除された場合

**This device was removed from your dosya VPN devices**は、別のデバイスまたはWebアプリでこのデバイスが削除されたことを示します。**Connect**を押すと、もう一度追加されます。デバイスが上限の5台に達している場合は、先に別のデバイスを削除してください。

## 期待される結果

ステータス行が**Connected**に変わり、見出しに**You're protected**と表示されます。

## それでも解決しない場合

[サポートに連絡](/troubleshooting/contact-support)し、プラットフォーム、**Settings**（設定）の一番下に表示されるアプリのバージョン、試したロケーション、表示されたメッセージの正確な文面を伝えてください。プロファイルのファイルや鍵は送らないでください。

## 関連ガイド

- [ロケーションの起動に1、2分かかる理由](/vpn/first-connection-wait)
- [dosya VPNの接続中にインターネットが使えない場合](/vpn/no-internet-while-connected)
- [役立つ情報を添えてサポートに連絡する](/troubleshooting/contact-support)
