---
{
  "articleId": "hc-desktop-find-in-text",
  "locale": "ja",
  "revision": 1,
  "title": "デスクトップのファイルプレビューでテキストを検索",
  "summary": "デスクトップのプレーンテキストプレビューで大文字と小文字を区別せずに検索し、一致箇所を順に確認します。端まで進むと反対側の端に戻ります。プレビューの上限は2 MiB、構文の色分けのしきい値は300 Ki文字です。",
  "category": "desktop",
  "articleSlug": "desktop-find-in-text",
  "status": "published",
  "lastReviewed": "2026-11-08",
  "verification": "2026-10-14にapps/desktop/src/renderer/components/files/FileViewer.tsx、apps/desktop/src/renderer/components/files/TextFindBar.tsx、apps/desktop/src/renderer/lib/use-in-file-find.ts、apps/desktop/src/renderer/lib/find-matches.tsのローカルソースを確認しました。大文字と小文字を区別しない重複のない一致、巡回移動、正確なラベル、2 MiBのプレビュー上限、300 × 1024 UTF-16コード単位の構文色分けのしきい値、8,192文字のバイナリサンプルを確認しました。デスクトップのテキスト検索専用テストは見つからず、本番環境の動作は再検証していません。",
  "related": [
    "hc-desktop-install",
    "hc-preview-files"
  ],
  "keywords": [
    "デスクトップ テキスト検索",
    "デスクトップ ファイルビューアー",
    "dosyaヘルプ",
    "デスクトップ クラウドストレージ"
  ],
  "sourceRevision": 6,
  "sourceHash": "82e38fe9c16c0c509a2fb2ee9ac611b2292dc092f1155848175ee96368944e8a"
}
---
検索対象はデスクトップのプレーンテキストビューアーに表示された内容のみです。大文字と小文字を区別せずに比較し、重複しない一致箇所を強調表示します。クラウド上のファイルは変更されません。

<figure class="help-screenshot"><a href="/screenshots/desktop-find-in-text-help-workflow-2026-10-14.webp"><img src="/screenshots/desktop-find-in-text-help-workflow-2026-10-14.webp" alt="検索欄、一致箇所のカウンター、前後への移動ボタンがあるテキストプレビューの検索バー。" width="1200" height="675" loading="lazy" decoding="async" /></a><figcaption>検索では表示されたテキストの一致箇所を大文字と小文字を区別せずに強調表示し、前後に移動すると、端の一致箇所から反対側の端に戻ります。<a href="/screenshots/desktop-find-in-text-help-workflow-2026-10-14.webp">スクリーンショットを原寸で開く</a>。</figcaption></figure>

## 始める前に

**2 MiB**以下のプレーンテキストまたはコードファイルを開いてください。TXT、JSON、XML、ログ、YAML、TOML、INI、一般的なソースコードの拡張子、HTML、CSSなどに対応しています。構文の色分けは表示テキストが**300 × 1024 UTF-16コード単位**以下の場合にのみ適用されます。それより大きくてもプレビュー可能なテキストは、色分けなしで検索できます。Markdownは専用の表示／ソースビューアーで、CSVはOfficeプレビューで開くため、どちらにもこのファイル内検索バーはありません。

## 手順

1. プレビューを開いた状態で**編集 → 検索…**を選択するか、Windows/Linuxでは**Ctrl+F**、macOSでは**Command+F**を押してください。
2. **ファイル内を検索**欄に入力してください。カウンターが`current/total`に変わります。一致がない場合は**検索結果はありません。**と表示されます。
3. **Enter**を押すか**次へ**を選択すると次に進みます。**Shift+Enter**または**前へ**で前に戻ります。最後または最初の一致箇所を過ぎると、反対側の端に戻ります。
4. **Esc**を押すと検索が閉じ、強調表示が消えます。

<figure class="help-screenshot"><a href="/screenshots/desktop-app-overview-2026-10-13.webp"><img src="/screenshots/desktop-app-overview-2026-10-13.webp" alt="2 MiBのプレビュー上限内で対応テキストファイルを開くためのdosyaデスクトップのファイル一覧。" width="1200" height="630" loading="lazy" decoding="async" /></a><figcaption>ファイルがテキストプレビューで正常に開かれた後に検索を使えます。<a href="/screenshots/desktop-app-overview-2026-10-13.webp">スクリーンショットを原寸で開く</a>。</figcaption></figure>

検索は表示中のドキュメント内で実行され、検索語はファイルの編集として送信されません。ビューアーを離れると一時的な範囲も消えます。

## 操作結果

入力した文字に一致する表示中の箇所がすべて強調表示され、選択中の結果はドキュメントの順に移動し、端まで行くと反対側の端に戻ります。

## トラブルシューティング

**検索…**を使えない場合、ファイルがプレーンテキストビューアーではなく、Markdown、Officeプレビューなどの専用ビューアーで開かれている可能性があります。2 MiBを超えるテキストファイルは検索可能な内容は表示されず、ダウンロードが案内されます。

**「このファイルはテキストとしてプレビューできません。」**は、先頭8,192文字にバイナリデータが検出されたことを示します。**「ファイルの内容を読み込めませんでした。」**は、元のテキストの取得に問題があったことを示します。アクセス権と接続を確認し、ファイルを開き直してください。

## 関連ガイド

- [デスクトップアプリをインストール](/desktop/install-and-sign-in)
- [ファイルをプレビュー](/files/preview-files)
