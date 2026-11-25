---
{
  "articleId": "hc-mobile-preview-code-markdown",
  "locale": "ja",
  "revision": 1,
  "title": "モバイルでコードやMarkdownをプレビュー",
  "summary": "200 KiBのテキスト上限内でコードやMarkdownをプレビューし、折り返し、コピー、共有の各機能と対応するMarkdownの範囲を確認します。",
  "category": "files",
  "articleSlug": "mobile-preview-code-markdown",
  "status": "published",
  "lastReviewed": "2026-11-08",
  "verification": "2026-10-14にapps/mobile/src/viewer/useFilePreview.ts、apps/mobile/src/viewer/viewerModel.ts、apps/mobile/src/viewer/stages/TextStage.tsx、apps/mobile/src/viewer/codeHighlight.ts、apps/mobile/src/viewer/stages/MarkdownStage.tsx、apps/mobile/src/viewer/markdown.tsと照合してローカルでソースコードを確認しました。本番環境での動作は確認しておらず、この改訂は公開待ちです。",
  "related": [
    "hc-mobile-browse",
    "hc-mobile-download-file"
  ],
  "keywords": [
    "モバイル コード Markdown プレビュー",
    "モバイルのドキュメントプレビュー",
    "dosyaヘルプ",
    "クラウドストレージ"
  ],
  "sourceRevision": 5,
  "sourceHash": "7e77c60349ea6d1e54d37bef4cf15b51394ca4bcadc4b2c7dd463e5271130ff3"
}
---
dosyaは、申告された容量が200 × 1024バイト以下のテキスト系ファイルだけをインラインでプレビューします。それより大きいファイルには容量超過の状態が表示され、ダウンロードが許可されている場合は**スマートフォンに保存**が提示されます。

<figure class="help-screenshot"><a class="workflow-map-link" href="/screenshots/mobile-preview-code-markdown-help-workflow-2026-10-14.webp" data-light-href="/screenshots/mobile-preview-code-markdown-help-workflow-2026-10-14.webp" data-dark-href="/screenshots/mobile-preview-code-markdown-help-workflow-2026-10-14-dark.webp"><picture class="workflow-map"><source data-theme-source="dark" media="not all" srcset="/screenshots/mobile-preview-code-markdown-help-workflow-2026-10-14-dark.webp" type="image/webp" /><img src="/screenshots/mobile-preview-code-markdown-help-workflow-2026-10-14.webp" alt="ファイルの分類、200 KiBの上限、構文表示またはMarkdownの整形表示、折り返しとスクロールの操作、保存への代替手順を示すコードとMarkdownのプレビュー手順。" width="1200" height="675" loading="lazy" decoding="async" /></picture></a><figcaption>コードとMarkdownのプレビュー手順：対応するテキストファイルを開き、表示内容と行数を確認し、折り返しやスクロールを使い、表示上の制限を確認して、必要に応じて保存します。<a class="workflow-map-full" href="/screenshots/mobile-preview-code-markdown-help-workflow-2026-10-14.webp" data-light-href="/screenshots/mobile-preview-code-markdown-help-workflow-2026-10-14.webp" data-dark-href="/screenshots/mobile-preview-code-markdown-help-workflow-2026-10-14-dark.webp">スクリーンショットを原寸で開く</a>。</figcaption></figure>

コードファイルは等幅フォントと行番号を使い、簡易的な構文の色分けを表示します。Markdownは原文のままではなく、整形されたドキュメントとして表示されます。

## 手順

1. ファイルを開き、拡張子、容量、ロックバッジ、行数を確認してください。
2. コードの場合は言語ごとに色分けされた行を確認し、**長い行を折り返す**または横スクロールを使ってください。
3. 本文全体が読み込まれたことを確認してから、コードのツールバーの**コピー**または**共有**を使ってください。
4. Markdownの場合は、見出し、強調、リスト、引用、リンク、区切り線、インラインコード、フェンス付きコードが原文の意図どおりか確認してください。
5. CommonMarkのすべてが表示されるとは想定せず、対応していないMarkdown構文は通常の段落テキストとして扱ってください。
6. ファイルが200 KiBを超える場合やプレビューできない場合は、許可されていれば保存し、専用のエディターで開いてください。

### コードの分類

dosyaは一般的なマークアップ、JavaScript/TypeScript、CSS、Java/Kotlin/Swift/C系、Go/Rust、JSON、SQL、YAML/TOML/INI、シェル、Python/Ruby/Lua、および多数のプレーンテキストの拡張子を認識します。色分けは各行ごとに行われ、パーサーの状態を保持しないため、複数行にわたる文字列やコメントの色分けが不完全になることがあります。これは閲覧を補助する機能で、コンパイラーではありません。

### 対応するMarkdown

レンダラーはレベル1～3の見出し表示、段落、太字、斜体、インラインコード、安全な外部リンク、フェンス付きコード、ブロック引用、番号付き・番号なしリスト、水平線に対応しています。それより深いレベルの見出しはレベル3のスタイルで表示されます。表、画像、入れ子構造はリッチブロックとして解析されず、読めるテキストとして表示されます。

安全な外部URLのみがシステムのブラウザで開きます。閲覧のみのファイルは読めますが保存できず、制限されたバイトデータは永続的なディスクキャッシュに保存されません。

## 期待される結果

対応ファイルが200 KiB以下であれば、アプリのテーマに合わせた色分け済みのコードまたは整形済みのMarkdownとして表示されます。長い内容や非対応の内容は、スクロール、プレーンテキストでの代替表示、または許可されている場合は外部への保存によって確認できます。

## 関連ガイド

- [モバイルでファイルを閲覧](/files/mobile-browse-files)
- [モバイルでダウンロード](/files/mobile-download-file)
