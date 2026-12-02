---
{
  "articleId": "hc-vpn-locations",
  "locale": "ja",
  "revision": 1,
  "title": "VPNのロケーションを選択または変更する",
  "summary": "dosya VPNのロケーションの選び方、20都市のリストの検索方法、Readyとabout 1–2 minのラベルの意味、接続中に都市を切り替える方法を説明します。",
  "category": "vpn",
  "articleSlug": "choose-location",
  "status": "published",
  "lastReviewed": "2026-11-27",
  "verification": "2026-11-27にapps/api/migrations/0518_vpn.sql、apps/api/src/lib/vpn/locations.ts、apps/vpn-apple/App/Shared/LocationPickerView.swift、apps/vpn-android/app/src/main/kotlin/dev/dosya/vpn/Panels.kt、apps/vpn-android/core/src/main/kotlin/dev/dosya/vpn/core/ConnectionMachine.kt、apps/vpn-windows/src/DosyaVpn.App/Strings/en-US/Resources.resw、apps/vpn-linux/ui/pages.slintと照合してローカルで確認しました。このガイドのためのデバイステストは行っていません。",
  "related": [
    "hc-vpn-connect",
    "hc-vpn-server-start",
    "hc-vpn-overview"
  ],
  "keywords": [
    "VPNのロケーション",
    "国を変更",
    "VPNの都市",
    "サーバー一覧",
    "Readyの意味"
  ],
  "sourceRevision": 1,
  "sourceHash": "f2f41af833e094e14118f89b78515171e9199831e1eea281c1aeec281f2b348b"
}
---
dosya VPNには、19か国に20のロケーションがあります。アプリは最後に使ったロケーションに接続します。初回はドイツのフランクフルトです。

## 手順：ロケーションを選ぶ

1. ホーム画面で**Location**カードをタップまたはクリックします。MacとLinuxでは、カードに**Change**ボタンがあります。
2. リストをスクロールするか、検索ボックスに入力します。国、都市、2文字の国コードで検索できます。
3. 行を選択します。

リストが閉じ、アプリはすぐにそのロケーションに接続します。すでに別のロケーションに接続していた場合は、先に元のロケーションから切断してから新しいロケーションに接続します。[VPNが切れたときに通信をブロックする](/vpn/block-traffic-if-vpn-drops)の設定をオンにしていない場合、その間の数秒間は通信が通常の回線を通ります。

## ラベルの見方

各行には、国旗、国と都市、ラベルが1つ表示されます。

- 緑の点が付いた**Ready**：サーバーが稼働しています。数秒で接続できます。
- **about 1–2 min**：ロケーションが停止中です。選択するとサーバーが起動し、起動にはこのくらいの時間がかかります。

最後に使ったロケーションは、一番上の**Recent**に表示されます。それ以外は地域ごとにまとめられています。

## 利用できるロケーション

| 地域 | 都市 |
| --- | --- |
| ヨーロッパ | ロンドン、パリ、フランクフルト、アムステルダム、マドリード、ストックホルム、ワルシャワ |
| 南北アメリカ | ニュージャージー、ロサンゼルス、トロント、メキシコシティ、サンパウロ、サンティアゴ |
| アジア太平洋 | ムンバイ、東京、ソウル、シンガポール、シドニー |
| 中東・アフリカ | テルアビブ、ヨハネスブルグ |

## ロケーションの選び方

- **速度を重視する場合は、** 最も近い都市を選びます。アプリが最速のロケーションを自動で選ぶことはありません。
- **特定の国のサービスを使う場合は、** その国の都市を選びます。すべてのストリーミングサービスや銀行サービスがVPN経由の接続を受け付けることは保証できません。
- **待ち時間を最短にしたい場合は、** **Ready**と表示されている行を選びます。

## ロケーションの起動に関する制限

停止中のロケーションを起動すると、新しいサーバーが使われます。公平に利用できるよう、各アカウントが1時間あたりに起動できる新しいサーバーは数台までです。停止中のロケーションを短時間に次々と切り替えると、アプリに**You've started a lot of locations recently. Please try again in a while.** と表示されます。**Ready**と表示されているロケーションは影響を受けないため、引き続き接続できます。

## 期待される結果

都市を選択すると、ホーム画面に**Connected**と表示され、**Traffic leaves from**に新しい都市名が表示されます。IPアドレス確認サイトでは、選択した国が表示されます。

## 関連ガイド

- [dosya VPNの接続と切断](/vpn/connect-and-disconnect)
- [ロケーションの起動に1、2分かかる理由](/vpn/first-connection-wait)
- [dosya VPNの仕組み](/vpn/how-it-works)
