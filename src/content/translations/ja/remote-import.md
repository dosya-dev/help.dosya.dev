---
{
  "articleId": "hc-remote-import",
  "locale": "ja",
  "revision": 1,
  "title": "別のクラウドからインポートする",
  "summary": "別のクラウドからdosyaのワークスペースにファイルをコピーします。リモートインポートを使用できる人を確認し、サーバーでのコピーとローカルのrcloneから方法を選択します。",
  "category": "integrations",
  "articleSlug": "remote-import",
  "status": "published",
  "lastReviewed": "2026-11-08",
  "verification": "2026-11-08にapps/web/src/pages/integrations/remote-rclone.tsx、apps/web/src/components/rclone-import/remote-import-panel.tsx、apps/web/src/components/rclone-import/remote-import-wizard.tsx、apps/api/src/pages/api/rclone/jobs/index.ts、apps/api/src/lib/rclone-import/entitlement.ts、apps/rclone-worker/src/args.tsを照らし合わせてローカルでソースを確認しました。操作、ラベル、適用される制限をソースで確認しました。実際のクラウドアカウント、実際のインポート、物理デバイスはテストしていません。",
  "related": [
    "hc-remote-import-start",
    "hc-remote-import-services",
    "hc-remote-import-plans",
    "hc-rclone-copy"
  ],
  "keywords": [
    "リモートクラウドインポート",
    "サーバーコピー",
    "別のクラウドからインポート"
  ],
  "sourceRevision": 1,
  "sourceHash": "dc01dbb6eff4ed29edb0b4cf3fb72f0919b5d6d3890e45127cba67fc64b60c95"
}
---
**他のクラウドからインポート**は対応サービスからdosyaのワークスペース内のフォルダーにファイルをコピーします。コピーはdosyaのサーバー上で実行されます。インポートの開始後はページを閉じ、コンピューターの電源を切ることができます。ファイルは届き次第表示されます。

## 適切な方法を選ぶ

ファイルがすでに別のクラウドサービスや接続可能なファイルサーバーにある場合は、[別のクラウドからのインポート](https://app.dosya.dev/integrations/remote-rclone)を使用してください。コピーの実行に転送アプリをインストールする必要はありません。一部のサービスでは、開始前にコンピューター上のrcloneで[一度限りのトークン認証](/integrations/remote-import-tokens)が必要です。

自分でコピー、ダウンロード、またはスケジュールされたジョブを実行したい場合は、[コンピューター上のrclone](/integrations/rclone)を使用してください。これらのガイドでは、コンピューターでrcloneを実行する方法を説明しています。転送中はコンピューターを使用可能な状態にしておく必要があります。このサーバーインポートとは別の方法です。

リモートインポートはファイルをコピーします。スケジュールされたバックアップや継続的な双方向同期ではありません。インポート元のファイルは削除されません。

## 利用できる人

リモートインポートは有料プランに含まれ、少量の試用容量もあります。別のメンバーがインポートを開始する場合も、アクセスはインポート先のワークスペースのオーナーのプランによって決まります。ファイルの追加とS3アクセスを許可するロールが必要です。いずれかの権限が拒否された場合は、ワークスペースの管理者に確認してください。

ページにアカウントでのインポートがまだ利用できないと表示された場合、インポートを開始できません。アップグレードや支払い情報の更新を求められた場合は、開始前に対応してください。[プランとインポート容量](/integrations/remote-import-plans)を参照してください。

## 手順：インポートを選択して開始する

1. [対応サービス](/integrations/remote-import-services)を確認し、インポート元の認証情報を準備してください。
2. [クラウドインポートを開始する](/integrations/remote-import-start)に従って接続をテストし、インポート元とインポート先のフォルダーを選択してください。
3. [インポートの確認またはキャンセル](/integrations/remote-import-monitor)を参照して結果を確認してください。ファイルのインポートに失敗した場合は、[クラウドインポートの失敗を解決する](/integrations/remote-import-troubleshoot)に従ってください。

## 完了後の状態

開始したインポートはインポート一覧に表示され、dosyaのサーバー上でコピーが続行されます。インポート元のコピーが完了したと判断する前に、最終ステータスとインポート先を確認してください。

## 関連ガイド

- [クラウドインポートを開始する](/integrations/remote-import-start)
- [対応するクラウドインポートサービスを選ぶ](/integrations/remote-import-services)
- [クラウドインポートのプランとインポート容量を確認する](/integrations/remote-import-plans)
