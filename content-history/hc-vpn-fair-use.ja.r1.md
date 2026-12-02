---
{
  "articleId": "hc-vpn-fair-use",
  "locale": "ja",
  "revision": 1,
  "title": "月間のVPNデータ容量",
  "summary": "今月使ったdosya VPNのデータ量、公正な利用に基づく500 GBの容量の対象となる通信、容量に達した場合の動作を確認します。",
  "category": "vpn",
  "articleSlug": "monthly-data-allowance",
  "status": "published",
  "lastReviewed": "2026-11-27",
  "verification": "2026-11-27にapps/api/src/lib/vpn/entitlement.ts、apps/api/src/lib/vpn/usage.ts、apps/api/src/lib/constants.ts、apps/api/migrations/0518_vpn.sql、apps/vpn-apple/App/Shared/Messages.swift、apps/vpn-android/app/src/main/res/values/strings.xml、apps/vpn-windows/src/DosyaVpn.App/Strings/en-US/Resources.resw、apps/web/src/i18n/messages/en.jsonと照合してローカルで確認しました。このガイドのために、テストアカウントで上限に達する確認は行っていません。",
  "related": [
    "hc-vpn-privacy",
    "hc-vpn-plans",
    "hc-vpn-connect"
  ],
  "keywords": [
    "VPNのデータ制限",
    "公正な利用",
    "500 GB",
    "VPNの使用量",
    "This monthの表示"
  ],
  "sourceRevision": 1,
  "sourceHash": "376aa2ba7bd0725e6317de1666575bf726e7fb714d035ab9bc14604a5c2b12a8"
}
---
dosya VPNには、公正な利用の範囲で、暦月ごとに500 GBの通信量が含まれています。ほとんどの人は、そのごく一部しか使いません。この容量は、通信量が非常に多い一部の接続のせいで、共有サーバーがほかの全員にとって遅くなるのを防ぐために設けています。

## 手順：使用量を確認する

- **アプリの場合：** ホーム画面に**This month**のカードまたは行があり、**12.4 / 500 GB**のように表示されます。
- **Webの場合：** Webアプリで**VPN**を開きます。**This month**のカードに、使用量とリセットされる日付が表示されます。

サーバーは一定の間隔で合計を報告するため、表示される数値は実際の使用量より数分遅れることがあります。

## 期待される結果

アカウント全体で1つの数値が表示されます。Webでは、数値がゼロに戻る日付もカードに表示されます。

## 対象となる通信

- 両方向が対象です。VPNを通じてダウンロードした分とアップロードした分の両方が含まれます。
- アカウントのすべてのデバイスの通信が、1つの合計にまとめられます。
- 自分のプロファイルを使うルーターの配下にあるデバイスも対象です。
- VPNがオフの間の通信は対象外です。

目安として、HD動画は1時間で約3 GB、4K動画は1時間で約7 GBです。Webの閲覧、メール、メッセージのやり取りは、これよりはるかに少なく済みます。

## 使用量がリセットされるタイミング

使用量は、毎月1日の開始時（UTC）にゼロに戻ります。タイムゾーンによっては、月の最終日の夜、または1日の朝にあたります。

使わなかったデータを翌月に繰り越すことはできません。

## 容量に達した場合

VPNはその月が終わるまで停止し、アプリに次のメッセージが表示されます。

> You've used this month's fair-use allowance. The VPN is back on the 1st.（今月分を使い切りました。1日に再開します）

その時点で接続中のデバイスは、数分以内に切断されます。アカウント、ファイル、プラン、デバイスには影響がなく、追加料金も発生しません。リセット後は、VPNが自動的に再び使えるようになります。

当月分のVPNデータを追加で購入する方法はありません。業務で日常的に容量を超える通信が必要な場合は、[サポートに連絡](/troubleshooting/contact-support)して、用途をお知らせください。

## 使用量を減らす

- ゲームのアップデートなど、VPNを必要としない大きなファイルのダウンロード中は切断します。
- ストリーミングアプリで動画の画質を下げます。
- 接続中にバックグラウンドでアップロードを行うバックアップアプリや同期アプリがないか確認します。
- 見覚えのないVPNデバイスを削除します。[VPNデバイスを追加、確認、削除する](/vpn/manage-devices)を参照してください。

## 集計しない情報

保持するのは、アカウントごと、月ごとの合計1つだけです。データの送信先のサイトやサービスは記録せず、アプリ別の内訳も取りません。保持する情報はすべて[dosya VPNが記録する情報](/vpn/what-we-record)に記載しています。

## 関連ガイド

- [dosya VPNが記録する情報](/vpn/what-we-record)
- [dosya VPNの利用条件と入手方法](/vpn/plans-and-subscriptions)
- [dosya VPNの接続と切断](/vpn/connect-and-disconnect)
