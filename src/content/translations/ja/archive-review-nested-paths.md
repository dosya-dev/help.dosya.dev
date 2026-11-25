---
{
  "articleId": "hc-archive-review-nested-paths",
  "locale": "ja",
  "revision": 1,
  "title": "安全でないアーカイブのパスや階層を確認する",
  "summary": "項目をプレビューしたりアーカイブからコピーしたりする前に、処理済みのパス、推定されたフォルダー、重複名、安全でない階層内の項目を確認します。",
  "category": "files",
  "articleSlug": "archive-review-nested-paths",
  "status": "published",
  "lastReviewed": "2026-11-08",
  "verification": "apps/web/src/lib/archive-tree.ts、apps/web/src/components/archive-viewer/archive-viewer.tsx、apps/api/src/pages/api/files/[id]/archive/entry.ts、apps/api/src/pages/api/files/[id]/archive/save.ts、apps/web/src/lib/archive-save.tsを使用してローカルで検証しました。本番環境での展開はテストしていません。",
  "related": [
    "hc-archive-preview",
    "hc-archive-save-entry"
  ],
  "keywords": [
    "アーカイブの階層パスの確認",
    "アーカイブの確認と展開の詳細",
    "dosyaヘルプ",
    "クラウドストレージ"
  ],
  "sourceRevision": 5,
  "sourceHash": "436304cea2b560918599183a7f2a25ef10fa4ab3a4c97526177cd2b733854e8c"
}
---
アーカイブ内の名前には深い階層、重複するベース名、バックスラッシュ、制御コード、階層をさかのぼるようなパス要素が含まれる場合があります。dosyaは表示するツリーを処理し、ディレクトリのインデックスで操作対象を指定します。

<figure class="help-screenshot"><a class="workflow-map-link" href="/screenshots/archive-review-nested-paths-help-workflow-2026-10-14.webp" data-light-href="/screenshots/archive-review-nested-paths-help-workflow-2026-10-14.webp" data-dark-href="/screenshots/archive-review-nested-paths-help-workflow-2026-10-14-dark.webp"><picture class="workflow-map"><source data-theme-source="dark" media="not all" srcset="/screenshots/archive-review-nested-paths-help-workflow-2026-10-14-dark.webp" type="image/webp" /><img src="/screenshots/archive-review-nested-paths-help-workflow-2026-10-14.webp" alt="アーカイブの階層を確認する流れ。処理済みの階層全体を比較し、サーバーのインデックスで選択し、安全な内容をプレビューして、ダウンロードしたデータを隔離します。" width="1200" height="675" loading="lazy" decoding="async" /></picture></a><figcaption>アーカイブの階層を確認する流れです。処理済みの階層全体を比較し、サーバーのインデックスで選択し、安全な内容をプレビューして、ダウンロードしたデータを隔離します。<a class="workflow-map-full" href="/screenshots/archive-review-nested-paths-help-workflow-2026-10-14.webp" data-light-href="/screenshots/archive-review-nested-paths-help-workflow-2026-10-14.webp" data-dark-href="/screenshots/archive-review-nested-paths-help-workflow-2026-10-14-dark.webp">スクリーンショットを原寸大で開く</a>。</figcaption></figure>

### 始める前に

- 可能であれば、想定されるパッケージの構成を送信者から入手してください。
- 信頼できない内容のダウンロードには隔離したローカルフォルダーを使用してください。アーカイブビューアーに表示されたという理由だけで、不明な実行ファイルを開かないでください。
- **「dosya」に保存**は新しいクラウドオブジェクトを作成し、**ダウンロード**はローカルコピーを作成します。

## 手順

1. アーカイブを開き、フォルダーを少しずつ展開します。末尾のファイル名だけでなく、階層全体を比較します。
2. 同じ階層にある想定外の項目、重複名、埋め込まれたアーカイブ、実行ファイルの拡張子、圧縮前後のサイズの大きな差がないか確認します。
3. 正規化された表示を確認します。`\`は`/`になり、空の要素、`.`、`..`は消え、制御文字と双方向書式文字は除去されます。親のレコードが存在しない場合、フォルダーが推定されることがあります。
4. 処理済みのパスとサイズが目的の項目に一致する行だけを選択します。dosyaはクライアントが指定した展開パスではなく、数値のディレクトリインデックスを項目のエンドポイントに送信します。
5. 対応する内容は先にプレビューします。代替手段として**このファイルをダウンロード**が表示された場合は、隔離したフォルダーに保存し、別の場所に移す前に適切なローカルツールでスキャンまたは確認してください。


### dosyaのパス処理でできることとできないこと

数値のインデックスを使うことで、`../../report.pdf`のように細工されたパス名によってサーバー側の項目や保存先が選ばれるのを防ぎます。dosyaへの保存時には、選択した保存先フォルダーが別途指定され、サーバーが生成されるファイル名を検証します。これらの制御はビューアーを介したパストラバーサルを防ぎますが、データが無害であることは保証しません。

フォルダーの展開では、対象ファイルの確認済みの階層が保持され、暗号化された項目や非対応のZIP圧縮方式の項目はスキップされます。キャンセルや後続の失敗があっても、それ以前に保存されたファイルが自動的に取り消されることはありません。フォルダー全体の保存は対象ファイル500件までです。不明なパッケージでは、確認した項目を1件ずつ保存してください。

## 結果

処理済みのツリーのどの行が目的の項目に対応するか、またプレビュー、ダウンロード、保存を安全に行えると判断した理由を説明できます。確認によって元のアーカイブや信頼済みのローカルファイルが変更されることはありません。

## 関連ガイド

- [アーカイブのフォルダーツリーを確認する](/files/archive-inspect-folder-tree)
- [アーカイブ内の項目をdosyaに保存する](/files/archive-save-entry)
