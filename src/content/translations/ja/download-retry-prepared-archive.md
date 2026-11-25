---
{
  "articleId": "hc-download-retry-prepared-archive",
  "locale": "ja",
  "revision": 1,
  "title": "失敗したアーカイブのダウンロードを再試行する",
  "summary": "元のファイル選択をやり直して新しいZIPストリームを開始します。dosyaには期限付きの準備済みジョブを開き直す機能はありません。",
  "category": "uploading",
  "articleSlug": "download-retry-prepared-archive",
  "status": "published",
  "lastReviewed": "2026-11-09",
  "verification": "2026-10-15にapps/web/src/lib/archive-download.ts、apps/web/src/pages/files.tsx、apps/web/src/pages/files.download.test.tsx、apps/api/src/pages/api/files/download-archive.tsを照合してローカルで確認しました。この改訂版の本番動作は試していません。",
  "related": [
    "hc-download-files",
    "hc-verify-downloaded-archive"
  ],
  "keywords": [
    "アーカイブ ダウンロード 再試行",
    "ダウンロードの準備と検証",
    "dosyaヘルプ",
    "ファイル アップロード"
  ],
  "sourceRevision": 5,
  "sourceHash": "81b69200ece67f48f7fa7378ef7706ddb483fb6fc28828304fb1674e0b63977c"
}
---
dosyaのZIPはブラウザに直接ストリーミングされます。保存された準備ジョブ、再利用できる完了ページ、アーカイブの有効期限タイマーはありません。タブにエラーが表示された場合やブラウザ転送が失敗した場合は、現在のファイル画面に戻って選択し直してください。

300件を超えるIDを含む選択は、最大300件ずつのパートに分割されます。1回の操作で開始できるZIPダウンロードは最大20件です。フォルダーIDとファイルIDは別々に分割されるため、正確なパート数は合計を単純に300で割った数より多くなる場合があります。

<figure class="help-screenshot"><a class="workflow-map-link" href="/screenshots/download-retry-prepared-archive-help-workflow-2026-10-14.webp" data-light-href="/screenshots/download-retry-prepared-archive-help-workflow-2026-10-14.webp" data-dark-href="/screenshots/download-retry-prepared-archive-help-workflow-2026-10-14-dark.webp"><picture class="workflow-map"><source data-theme-source="dark" media="not all" srcset="/screenshots/download-retry-prepared-archive-help-workflow-2026-10-14-dark.webp" type="image/webp" /><img src="/screenshots/download-retry-prepared-archive-help-workflow-2026-10-14.webp" alt="保存したエラー、小さくした現在の選択、最大11.6秒続くパートの自動開始、件数のみの失敗報告の確認を示す4段階の図。" width="1200" height="675" loading="lazy" decoding="async" /></picture></a><figcaption>少ない選択から新しいストリームを開始し、自動処理が落ち着くまで待ちます。失敗報告はパートではなく件数を示すため、ZIPの内容を比較してください。<a class="workflow-map-full" href="/screenshots/download-retry-prepared-archive-help-workflow-2026-10-14.webp" data-light-href="/screenshots/download-retry-prepared-archive-help-workflow-2026-10-14.webp" data-dark-href="/screenshots/download-retry-prepared-archive-help-workflow-2026-10-14-dark.webp">スクリーンショットを原寸大で開く</a>。</figcaption></figure>

## 手順

1. エラーのタブを閉じるか失敗したブラウザ転送をキャンセルします。再試行前に正確な応答を控えてください。
2. **ファイル**に戻って元のフォルダーを開き直し、現在も存在し自分のロールで見える項目を選びます。
3. 元の行を再び選択します。以前の応答が10,000件または5 GiBの上限を示した場合は、小さいフォルダーやバッチに分けてください。
4. **ZIPをダウンロード**を1回選択します。ブラウザのダウンロードが20件を超えるために拒否された場合は、選択するIDを減らし、その小さいバッチが終わってから繰り返します。
5. 分割された選択ではブラウザの自動処理を待ちます。各パートは400ミリ秒間隔で開始し、最後の非表示フレームは開始から4秒後に落ち着きます。所要時間は`(N - 1) × 400 ms + 4 s`で、最大20パートでは約11.6秒です。
6. ブラウザのダウンロード一覧を確認し、完了した各ZIPを開いて選択内容と比較します。パートが失敗した場合、dosyaは件数だけを報告します。不足を特定できるよう、内容が分かっている小さい範囲で再試行してください。

<figure class="help-screenshot"><a href="/screenshots/download-multi-select-2026-10-12.webp"><img src="/screenshots/download-multi-select-2026-10-12.webp" alt="2項目を選択し、新しいアーカイブのストリームを開始するDownload ZIPボタンを表示したdosyaファイル画面のツールバー。" width="1160" height="900" loading="lazy" decoding="async" /></a><figcaption>ファイル画面で選択をやり直し、<strong>ZIPをダウンロード</strong>を使用します。以前のブラウザ転送は保存されたdosyaアーカイブジョブではありません。<a href="/screenshots/download-multi-select-2026-10-12.webp">スクリーンショットを原寸大で開く</a>。</figcaption></figure>

## 期待される結果

受け付けられた各パートが新しいブラウザダウンロードとして表示されます。1パートの場合は**ブラウザでZIPを準備しています。**と通知されます。複数の場合は**単一のファイルに収めるには項目が多すぎます。N件のZIPに分けます。**と表示されます。

**選択した項目はN回に分けてダウンロードする必要があります。20は一度の操作で開始できる最大数です。**はクライアント側の拒否です。選択行を減らしてください。**X件のダウンロードを開始しました（全N件中）**は1つ以上のアーカイブパートがダウンロードの代わりにエラーを表示したことを意味しますが、失敗したパートや元のIDは示されません。完了したZIPの内容を元の選択と比較するか、内容が分かる小さいバッチで再試行してください。再開すると完全なZIPが別途作られる場合があるため、ローカルの重複は開いて比較してから削除します。

## 関連ガイド

- [ファイル画面から新しいダウンロードを開始する](/uploading/download-files)
- [ダウンロードしたdosyaのZIPアーカイブを確認する](/uploading/verify-downloaded-archive)
