---
{
  "articleId": "hc-rclone-check-transfer",
  "locale": "ja",
  "revision": 1,
  "title": "チェックサムでrcloneの転送を検証する",
  "summary": "完了したrclone WebDAV転送をダウンロードしたバイトデータで比較し、欠落や不一致のあるパスを記録します。コマンドの正常終了も確認項目の1つです。",
  "category": "integrations",
  "articleSlug": "rclone-check-transfer",
  "status": "published",
  "lastReviewed": "2026-11-08",
  "verification": "2026-10-14にapps/help/src/content/articles/rclone-download.md、apps/api/src/lib/webdav/methods/get.ts、apps/api/src/lib/webdav/xml.ts、apps/api/src/lib/webdav/methods/get.content-headers.unit.test.tsと照合してローカルで原文を確認しました。本番ストレージに対してコマンドは実行していません。",
  "related": [
    "hc-rclone-copy",
    "hc-rclone-download"
  ],
  "keywords": [
    "rclone 転送の確認",
    "高度なrcloneワークフロー",
    "dosyaヘルプ",
    "クラウドストレージ連携"
  ],
  "sourceRevision": 5,
  "sourceHash": "b72881067502cf714f3c1a07cbb2bf1ef5bc1b06b1b9930ee8b2a61a5e4e6f69"
}
---
コピー成功のサマリーはバイト単位の比較ではありません。公開済みのdosya WebDAVの手順では、別のローカル転送先と`rclone check --download`を使用してください。汎用の`other`バックエンドが互換性のあるリモートハッシュを前提とせず、内容を読み取ります。


<figure class="help-screenshot"><a class="workflow-map-link" href="/screenshots/rclone-check-transfer-help-workflow-2026-10-14.webp" data-light-href="/screenshots/rclone-check-transfer-help-workflow-2026-10-14.webp" data-dark-href="/screenshots/rclone-check-transfer-help-workflow-2026-10-14-dark.webp"><picture class="workflow-map"><source data-theme-source="dark" media="not all" srcset="/screenshots/rclone-check-transfer-help-workflow-2026-10-14-dark.webp" type="image/webp" /><img src="/screenshots/rclone-check-transfer-help-workflow-2026-10-14.webp" alt="両方のパスを保存し、ダウンロードしたバイトを比較して不一致の状態を記録し、ダウンロードしたファイルを1件検証する4段階の手順。" width="1200" height="675" loading="lazy" decoding="async" /></picture></a><figcaption>両方のパスを保存し、ダウンロードしたバイトを比較して不一致の状態を記録し、ダウンロードしたファイルを1件検証する4段階の手順。<a class="workflow-map-full" href="/screenshots/rclone-check-transfer-help-workflow-2026-10-14.webp" data-light-href="/screenshots/rclone-check-transfer-help-workflow-2026-10-14.webp" data-dark-href="/screenshots/rclone-check-transfer-help-workflow-2026-10-14-dark.webp">スクリーンショットを原寸大で開く</a>。</figcaption></figure>

## 手順

1. 完了した転送に使用した転送元と転送先の正確なパスを保存してください。通常のリモートに`All/`接頭辞が必要か、アンカー付きリモートでフォルダーが直接表示されるかも記録してください。
2. 確認前に両方のツリーを再帰的に一覧表示し、出力を保存してください：`rclone lsf ./sample-source --recursive`と`rclone lsf dosya-webdav:All/rclone-checks --recursive`。
3. 読み取り専用の比較を実行してください：`rclone check ./sample-source dosya-webdav:All/rclone-checks --download`。
4. 転送先にのみ存在するファイルが想定され、エラーに含める必要がない場合に限り、`--one-way`を追加してください。転送先にない転送元ファイルを隠すために使用しないでください。
5. 欠落、不一致、読み取り不可のパスをすべて確認し、直後のプロセス状態を`echo $?`またはPowerShellの`$LASTEXITCODE`で記録してください。
6. ローカルの転送元を削除する前に、ダウンロードしたファイルを1件検証してください。`--download`による確認ではリモートのバイトを再度読み取り、利用枠を消費します。

dosya WebDAVは日付、ETag、保存されたSHA-256プロパティを公開できますが、汎用の`other`バックエンドは完全かつ互換性のあるハッシュ比較を保証しません。明示的なダウンロード比較ではどちらのツリーも変更されません。


<figure class="help-screenshot"><a href="/screenshots/developer-rclone-overview-2026-10-13.webp"><img src="/screenshots/developer-rclone-overview-2026-10-13.webp" alt="「チェックサムでrcloneの転送を検証する」の参考資料：dosyaのrclone概要ページ。" width="1200" height="630" loading="lazy" decoding="async" /></a><figcaption>「チェックサムでrcloneの転送を検証する」の参考資料：dosyaのrclone概要ページ。<a href="/screenshots/developer-rclone-overview-2026-10-13.webp">スクリーンショットを原寸大で開く</a>。</figcaption></figure>

## 想定される結果

必要な転送元のすべてのパスについて転送先のバイトが一致した場合にのみ、確認が正常終了します。転送先にのみ存在する想定内の項目は、`--one-way`を意図的に選択した場合にのみ無視されます。不一致はすべて修復のために記録されたままです。

HTTP `401`、`403`、`404`、`423`、`429`の失敗は検証の失敗であり、内容の一致を意味しません。認証情報、権限、パス、ロック、Retry-Afterに関する問題を解決してから、確認を再実行してください。

## 関連ガイド

- [rcloneでコピーする](/integrations/rclone)
- [rcloneでダウンロードする](/integrations/rclone-download)
