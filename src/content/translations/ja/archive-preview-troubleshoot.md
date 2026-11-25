---
{
  "articleId": "hc-archive-preview-troubleshoot",
  "locale": "ja",
  "revision": 1,
  "title": "アーカイブをプレビューできないときの対処方法",
  "summary": "dosyaの正確なエラー表示を形式、一覧、項目ごとの制限と照らし合わせ、不正な形式、サイズ超過、非対応の形式、または変更されたアーカイブに関する問題を診断します。",
  "category": "files",
  "articleSlug": "archive-preview-troubleshoot",
  "status": "published",
  "lastReviewed": "2026-11-08",
  "verification": "apps/web/src/components/archive-viewer/archive-viewer.tsx、apps/api/src/lib/container/refusals.ts、apps/api/src/pages/api/files/[id]/archive/index.ts、apps/api/src/pages/api/files/[id]/archive/entry.tsを用いてローカルで検証しました。本番環境でエラーは再検証していません。",
  "related": [
    "hc-archive-preview",
    "hc-preview-files"
  ],
  "keywords": [
    "アーカイブ プレビュー 問題解決",
    "アーカイブツール",
    "dosyaヘルプ",
    "クラウドストレージ"
  ],
  "sourceRevision": 6,
  "sourceHash": "911f956164cdc5337ea7e98934073061cfd139b623449437c63178878127a00f"
}
---
dosyaがフォルダーを読み取るとき、インデックスで指定された項目を取得するとき、またはブラウザがその項目をデコードするときに、アーカイブの処理ができない場合があります。表示されたメッセージから、どの段階を調べるか判断できます。

<figure class="help-screenshot"><a class="workflow-map-link" href="/screenshots/archive-preview-troubleshoot-workflow-map-2026-10-14.webp" data-light-href="/screenshots/archive-preview-troubleshoot-workflow-map-2026-10-14.webp" data-dark-href="/screenshots/archive-preview-troubleshoot-workflow-map-2026-10-14-dark.webp"><picture class="workflow-map"><source data-theme-source="dark" media="not all" srcset="/screenshots/archive-preview-troubleshoot-workflow-map-2026-10-14-dark.webp" type="image/webp" /><img src="/screenshots/archive-preview-troubleshoot-workflow-map-2026-10-14.webp" alt="正確なエラーを記録し、一覧と項目の問題を切り分け、正常な小さいZIPと比較して対処方法を選ぶ診断の流れ。" width="1200" height="675" loading="lazy" decoding="async" /></picture></a><figcaption>正確なエラーを記録し、一覧と項目の問題を切り分け、正常な小さいZIPと比較して、適切な対処方法を選びます。 <a class="workflow-map-full" href="/screenshots/archive-preview-troubleshoot-workflow-map-2026-10-14.webp" data-light-href="/screenshots/archive-preview-troubleshoot-workflow-map-2026-10-14.webp" data-dark-href="/screenshots/archive-preview-troubleshoot-workflow-map-2026-10-14-dark.webp">スクリーンショットを原寸で開く</a>。</figcaption></figure>

### 始める前に

- 元のアーカイブを残しておいてください。再圧縮や別のファイルのアップロードではバイト列が変わり、dosyaに新しいバージョンが作成される場合があります。
- 親のロックと表示のルールを比較できるよう、同じアカウント、ワークスペース、フォルダーパスでテストしてください。
- 比較用に、Deflateで圧縮された画像を1件含む正常な小さなZIPを使用してください。

## 手順

1. 保存されたアーカイブを開き直し、見出しを正確に記録します。**This file isn't a valid zip**または**This file isn't a valid disk image**は解析時に422が返されたことを示します。
2. 見出しが**このアーカイブは大きすぎるため一覧を表示できません。**の場合は、ファイル全体をダウンロードします。413応答はフォルダーが16 MiBの上限または別の一覧表示の上限を超えたことを示します。同じバイト列で再試行しても容量は減りません。
3. **このアーカイブを開けませんでした。**が表示された場合は、アーカイブとその親へのアクセスを確認し、ネットワークセッションを更新して1回再試行します。詳細には**ネットワークエラーが発生しました。もう一度お試しください。**と表示される場合があります。
4. ツリーは読み込まれるものの開けない行がある場合は、そのマークを確認します。暗号化された項目は**この項目はパスワードで保護されています。**で拒否されます。ZIPプレビューはStoreとDeflate以外の方式に対応していません。
5. 比較用の正常な画像アーカイブを開きます。表示されれば、元のアーカイブまたは項目に原因があります。それも表示されない場合は、別の対応ブラウザで再試行し、ワークスペースへのアクセスを確認します。


### 問題に合った対処方法を選ぶ

有効でもフォルダーが大きすぎる場合は、**ファイルをダウンロード**を使用してローカルで確認してください。暗号化または非対応の圧縮方式の場合は、信頼できるローカルアプリで展開し、クラウド上にコピーが必要であれば確認済みの結果だけをアップロードしてください。項目が画面内表示には大きすぎる場合は、アーカイブを変更せず**このファイルをダウンロード**を使用してください。

アーカイブのインデックスは最大3,600秒間プライベートキャッシュに保存される場合がありますが、リクエストには選択したバージョンが含まれます。ファイルを置き換えた後はビューアーを閉じ、目的のバージョンを開き直してください。あるバージョンのツリーが別のバージョンにも当てはまるとは限りません。

## 期待される結果

問題をアクセスやネットワーク、不正な形式、フォルダーの制限、項目の暗号化や圧縮、表示機能の制限に分類できます。診断だけでは保存されたオブジェクトの書き換え、削除、展開は行われません。

## 関連ガイド

- [ファイルを展開する前にアーカイブを確認する](/files/archive-preview)
- [dosyaでファイルをプレビューする](/files/preview-files)
