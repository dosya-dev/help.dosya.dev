---
{
  "articleId": "hc-vpn-server-start",
  "locale": "ja",
  "revision": 1,
  "title": "ロケーションの起動に1、2分かかる理由",
  "summary": "停止中のdosya VPNロケーションの起動に約1〜2分かかる理由、サーバーが再び停止するタイミング、待ち時間を避ける方法を説明します。",
  "category": "vpn",
  "articleSlug": "first-connection-wait",
  "status": "published",
  "lastReviewed": "2026-11-27",
  "verification": "2026-11-27にapps/api/src/lib/vpn/lifecycle.ts、apps/api/src/lib/vpn/sweep.ts、apps/api/src/lib/vpn/usage.ts、apps/api/src/pages/api/vpn/locations/[code]/start.ts、apps/vpn-node/README.md、apps/web/src/pages/vpn.tsx、apps/vpn-android/app/src/main/res/values/strings.xmlと照合してローカルで確認しました。起動時間は2026-11-24と2026-11-25にdosyaが行った計測に基づいており、このガイドのための新しい時間計測は行っていません。",
  "related": [
    "hc-vpn-locations",
    "hc-vpn-connect",
    "hc-vpn-cannot-connect"
  ],
  "keywords": [
    "Starting your serverの表示",
    "VPNの接続が遅い",
    "約1〜2分",
    "オンデマンドサーバー",
    "サーバーが混雑"
  ],
  "sourceRevision": 1,
  "sourceHash": "5e357ef0fb8ca57b5b8330668b0c3e85de7ce6fd484df4da3bd5c387342559e2"
}
---
誰も使っていないロケーションに接続すると、dosya VPNはそこに新しいサーバーを作成します。これに約1〜2分かかります。サーバーが起動したあとは、自分も、そのロケーションを選ぶほかの人も、数秒で接続できます。

## 起動中に表示される内容

ボタンにタイマーが表示され、アプリに3つのステップが表示されます。

1. 選択した国。
2. **Starting your server in**と都市名。時間がかかるのはこのステップです。
3. **Securing the connection**。1、2秒で完了します。

アプリは開いたままでも、バックグラウンドに移してもかまいません。待つのをやめるには、ボタンをもう一度押してキャンセルします。キャンセルしても費用はかかりません。

dosyaが行ったテストでは、新しいサーバーはおよそ70〜90秒で準備ができました。10分たってもサーバーが起動しない場合は、そのサーバーの起動を打ち切り、アプリに**We couldn't start**と国名が表示されます。もう一度**Connect**を押すと、新たに起動を試みます。

## サーバーが停止するタイミング

サーバーは、いずれかのデバイスが接続している間は稼働し続けます。最後のデバイスが切断したあとも、誰かが戻ってくる場合に備えてしばらく稼働させ、その後削除します。実際に削除されるのは、ロケーションが使われなくなってから30〜90分後です。

そのため、昼食の間だけ切断して再接続する場合、ロケーションはたいてい**Ready**のままです。翌朝に再接続する場合は、ほかの人がその都市を使っていないかぎり、再び少し待つことになります。

## 手順：待ち時間を避ける

- リストで**Ready**と表示されているロケーションを選びます。
- 接続したままにします。接続が続いているかぎり、サーバーは稼働し続けます。
- 必要になる1分前にアプリを開き、その時点で**Connect**を押します。

## 期待される結果

停止中のロケーションは、**Connect**を押してから約1〜2分で**Connected**になります。**Ready**のロケーションは数秒で接続されます。

## この仕組みにした理由

20都市でサーバーを常時稼働させると、誰かが接続していてもいなくても同じ費用がかかります。必要に応じて起動することで、VPNに追加料金を設けず、すべての有料プランに含めることができます。また、各サーバーは毎回新しいものになります。サーバーのログはメモリ上にのみ存在し、サーバーが削除されると消えます。

## 表示される可能性のあるメッセージ

- **All of our VPN servers are busy right now. Please try again in a few minutes.** 同時に稼働するサーバーの数を制限しています。**Ready**と表示されているロケーションを試すか、数分待ってください。
- **New VPN connections are paused for the rest of the month. Locations that are already running still work.** 新しいサーバーを起動できる月間の上限に達しました。**Ready**のロケーションを選んでください。
- **You've started a lot of locations recently. Please try again in a while.** 1つのアカウントが1時間あたりに起動できる新しいサーバーの数には制限があります。しばらく待つか、**Ready**のロケーションを使ってください。

## 接続中にサーバーが再起動された場合

まれに、利用者が接続している間にサーバーが入れ替えられることがあります。アプリはこれを検知して**Reconnecting**と表示し、新しいサーバーへ接続を移します。通常は1分以内に完了します。何も押す必要はありません。

## 関連ガイド

- [VPNのロケーションを選択または変更する](/vpn/choose-location)
- [dosya VPNの接続と切断](/vpn/connect-and-disconnect)
- [dosya VPNの接続が始まらないときの対処方法](/vpn/cannot-connect)
