---
{
  "articleId": "hc-download-archive-preparation",
  "locale": "ja",
  "revision": 1,
  "title": "ストリーミングZIPのダウンロードを開始",
  "summary": "ファイルからストリーミングZIPを開始し、ブラウザが受け付けるまで待ち、アーカイブを重複してリクエストせずにダウンロードの開始を確認します。",
  "category": "uploading",
  "articleSlug": "download-archive-preparation",
  "status": "published",
  "lastReviewed": "2026-11-08",
  "verification": "2026-10-15にローカルでコードを確認。この改訂版では本番環境の動作を試していません。確認先: apps/web/src/pages/files.tsx; apps/web/src/lib/archive-download.ts; apps/api/src/pages/api/files/download-archive.ts; apps/api/src/lib/archive-stream.ts。2026-10-23に限定的なコード確認: apps/api/src/pages/api/files/download-archive.ts、apps/api/src/lib/archive-entries.ts、apps/api/src/lib/workspace-do/repo/gates.tsを確認。ZIPは上位フォルダーへの個人のアクセス許可を考慮しますが、ファイル自体にview_only/full_lockモードが設定されている場合は常に除外します。ファイルのプレビューのロック解除では保存済みのモードは変わりません。記事全体の元の確認日を維持。本番環境でのダウンロードなし。",
  "related": [
    "hc-download-files",
    "hc-verify-downloaded-archive"
  ],
  "keywords": [
    "ダウンロードアーカイブの準備",
    "ダウンロードの準備と確認",
    "dosyaヘルプ",
    "ファイルのアップロード"
  ],
  "sourceRevision": 6,
  "sourceHash": "ce43a3e599b5bf191776bd4e74bc34abf07bb6f70e6b9115def432f6eb1983de"
}
---
dosyaは、別の準備完了画面を持つアーカイブジョブを作成しません。**ZIPをダウンロード**を選ぶとブラウザがストリーミングアーカイブの応答に移動し、Filesページにはすぐに**ダウンロードを開始しました。**と**ブラウザでZIPを準備しています。**が表示されます。ストリームが始まる間は、新しいアーカイブタブまたはブラウザのダウンロードを開いたままにしてください。

1回のリクエストに含められるのは、最大10,000件のファイルと5 GiBの元データです。アーカイブの名前は`dosya-download.zip`です。Filesへのアクセスと`download_files`権限が必要です。許可されていないロールには**You don't have download permission**が返されます。

<figure class="help-screenshot"><a class="workflow-map-link" href="/screenshots/download-archive-preparation-help-workflow-2026-10-14.webp" data-light-href="/screenshots/download-archive-preparation-help-workflow-2026-10-14.webp" data-dark-href="/screenshots/download-archive-preparation-help-workflow-2026-10-14-dark.webp"><picture class="workflow-map"><source data-theme-source="dark" media="not all" srcset="/screenshots/download-archive-preparation-help-workflow-2026-10-14-dark.webp" type="image/webp" /><img src="/screenshots/download-archive-preparation-help-workflow-2026-10-14.webp" alt="Download ZIPの利用可否、直接ストリーミング応答、ブラウザ内のdosya-download.zip、最後のZIP確認を示す4段階のアーカイブ開始図。" width="1200" height="675" loading="lazy" decoding="async" /></picture></a><figcaption><strong>Download ZIP</strong>を確認して直接ストリームを1回開始し、ブラウザに<code>dosya-download.zip</code>が表示されることを確認して、最上位の名前を調べます。<a class="workflow-map-full" href="/screenshots/download-archive-preparation-help-workflow-2026-10-14.webp" data-light-href="/screenshots/download-archive-preparation-help-workflow-2026-10-14.webp" data-dark-href="/screenshots/download-archive-preparation-help-workflow-2026-10-14-dark.webp">スクリーンショットを原寸大で開く</a>。</figcaption></figure>

## 手順

1. 元の項目があるワークスペースで**ファイル**を開き、ロールにダウンロード操作が表示されることを確認してください。
2. 必要なファイルまたはフォルダーを選択します。選択バーに選択数と**ZIPをダウンロード**が表示されます。
3. **ZIPをダウンロード**を1回選択します。アーカイブが1つの場合、dosyaは新しいタブでストリーミングエンドポイントを開き、**ダウンロードを開始しました。**を表示します。
4. サーバーがフォルダーを走査してZIPストリームを開始する間、新しいタブまたはブラウザの転送を開いたままにしてください。dosyaには待機中の進行状況を示すカードはありません。
5. ブラウザのダウンロード一覧を開き、`dosya-download.zip`を探してください。JSONエラーページが表示された場合、ダウンロード前にアーカイブが拒否されています。
6. 転送が完了したらZIPを開き、元の項目を削除または移動する前に、最上位の名前を選択内容と比較してください。

<figure class="help-screenshot"><a href="/screenshots/download-multi-select-2026-10-12.webp"><img src="/screenshots/download-multi-select-2026-10-12.webp" alt="dosyaのFiles一覧で2行が選択され、選択ツールバーにDownload ZIPが表示されています。" width="1160" height="900" loading="lazy" decoding="async" /></a><figcaption>Filesの選択ツールバーには、まとめたアーカイブに使用する<strong>Download ZIP</strong>操作が表示されています。<a href="/screenshots/download-multi-select-2026-10-12.webp">スクリーンショットを原寸大で開く</a>。</figcaption></figure>

## 操作後の状態

ブラウザで`dosya-download.zip`という名前のダウンロードが1件始まります。dosyaはストリーミング前にアーカイブ転送を記録します。元のファイルとフォルダーは変更されません。

新しいタブに**Too many files to archive at once (max 10000)**または**Archive too large (max 5 GiB)**と表示された場合は、フォルダーまたは選択内容を減らし、アーカイブを分けて開始してください。**This folder is empty - there's nothing to download**は、選択したフォルダーにダウンロード可能なファイルがないことを意味します。**No items found**は、候補がすべて非表示かロックでブロックされている場合にも表示されます。Filesに戻り、表示状態、ファイル自体のロック、上位フォルダーを確認してください。アクセス可能なパスワード保護された上位フォルダーのロック解除が役立つ場合があります。ファイル自体の**パスワード**または**閲覧のみ**モードは、ZIPに含めるために権限を持つ管理者が明示的に解除する必要があります。ファイルのプレビューだけをロック解除してもアーカイブには含まれません。

## 関連ガイド

- [アーカイブのダウンロード用にファイルとフォルダーを選択する](/uploading/download-files)
- [ダウンロードしたdosya ZIPアーカイブを確認する](/uploading/verify-downloaded-archive)
