---
{
  "articleId": "hc-vpn-overview",
  "locale": "ja",
  "revision": 1,
  "title": "dosya VPNの仕組み",
  "summary": "dosya VPNの役割、対応デバイス、ロケーションが必要に応じて起動する仕組み、VPNで保護できることとできないことを説明します。",
  "category": "vpn",
  "articleSlug": "how-it-works",
  "status": "published",
  "lastReviewed": "2026-11-27",
  "verification": "2026-11-27にapps/api/src/lib/vpn/entitlement.ts、apps/api/src/lib/vpn/lifecycle.ts、apps/api/src/lib/vpn/locations.ts、apps/api/migrations/0518_vpn.sql、apps/api/src/pages/api/vpn/index.ts、apps/vpn-android/app/src/main/res/values/strings.xml、apps/vpn-apple/App/Shared/OnboardingView.swiftと照合してローカルで確認しました。このガイドのためのデバイステストは行っていません。",
  "related": [
    "hc-vpn-plans",
    "hc-vpn-server-start",
    "hc-vpn-privacy"
  ],
  "keywords": [
    "dosya VPN",
    "WireGuard",
    "VPNのロケーション",
    "VPNでできること"
  ],
  "sourceRevision": 1,
  "sourceHash": "ec8fb970bdf01758bb519d2cfed6ad508ffdeac670b0f88cd7bf92886e518506"
}
---
dosya VPNは、デバイスのオンライン通信をすべて、暗号化されたトンネルに通し、選択した都市にあるdosyaのサーバーへ送ります。Webサイトには自宅やモバイル回線のアドレスではなくそのサーバーのアドレスが見え、インターネットプロバイダーにはdosyaへ向かう暗号化された通信だけが見えます。

## 利用できるもの

- **6つのプラットフォーム向けアプリ。** iPhone、iPad、Mac、Android、Windows、Linuxに対応しています。Webアプリで作成したプロファイルを使えば、公式のWireGuardアプリやルーターでも利用できます。
- **19か国に20のロケーション。** ヨーロッパ、南北アメリカ、アジア太平洋、中東、アフリカにあります。米国にはニュージャージーとロサンゼルスの2か所があります。
- 1つのアカウントで**最大5台のデバイス**。
- 公正な利用の範囲で**月500 GBの通信量**。
- 最新のオープンなVPNプロトコル**WireGuard**。IPv4とIPv6の両方で、デバイス全体の通信がトンネルを通ります。

VPNはdosyaのすべての有料プランに含まれており、スマートフォンアプリとMacアプリの中でVPNだけを購入することもできます。[dosya VPNの利用条件と入手方法](/vpn/plans-and-subscriptions)を参照してください。

## 必要なときに起動するサーバー

多くのVPNサービスは、すべてのサーバーを一日中稼働させています。dosyaでは、最初の利用者が接続しようとしたときにそのロケーションのサーバーを起動し、しばらく使われない状態が続くと再び停止します。そのため、アプリの各ロケーションには次の2つのラベルのいずれかが表示されます。

- **Ready**は、そのロケーションでサーバーがすでに稼働していることを示します。数秒で接続できます。
- **about 1–2 min**は、そのロケーションが停止中であることを示します。アプリがサーバーを起動し、準備ができしだい接続します。

同じロケーションに接続している全員が、そのサーバーを共有します。待ち時間について詳しくは、[ロケーションの起動に1、2分かかる理由](/vpn/first-connection-wait)を参照してください。

## 鍵の役割と保管場所

各デバイスは、初めて接続するときに独自のWireGuard鍵のペアを作成します。秘密鍵はそのデバイスに残ります。dosyaが受け取るのは公開鍵だけで、サーバーはこれを使ってデバイスを識別します。dosyaの社内の誰にも、鍵を復元することも、本人になりすまして接続することもできません。

## VPNではできないこと

- 匿名にはなりません。サインインしているアカウント、Cookie、ブラウザのフィンガープリントによって、Webサイトは引き続き利用者を識別できます。
- dosyaのファイルの暗号化方法は変わりません。ファイルは、VPNの有無にかかわらず、転送時にすでに暗号化されています。
- 広告、トラッカー、マルウェアはブロックしません。
- メールの大量送信には使えません。dosyaのサーバーでは、ポート25での送信メールをブロックしています。

## 手順：利用を始める

1. アカウントでVPNを利用できることを確認します。選択肢は[dosya VPNの利用条件と入手方法](/vpn/plans-and-subscriptions)にまとめています。
2. お使いのデバイスのインストールガイドを開きます：[iPhoneとiPad](/vpn/install-iphone-ipad)、[Mac](/vpn/install-mac)、[Android](/vpn/install-android)、[Windows](/vpn/install-windows)、[Linux](/vpn/install-linux)。
3. サインインしてロケーションを選び、**Connect**を押します。

## 期待される結果

アプリに**You're protected**（保護されています）と表示されていれば、デバイス上のすべてのアプリが、選択したロケーションを経由してインターネットに接続しています。接続中にdosyaが記録する内容については、[dosya VPNが記録する情報](/vpn/what-we-record)を参照してください。

## 関連ガイド

- [dosya VPNの利用条件と入手方法](/vpn/plans-and-subscriptions)
- [ロケーションの起動に1、2分かかる理由](/vpn/first-connection-wait)
- [dosya VPNが記録する情報](/vpn/what-we-record)
