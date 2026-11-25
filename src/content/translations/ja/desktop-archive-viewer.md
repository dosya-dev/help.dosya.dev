---
{
  "articleId": "hc-desktop-archive-viewer",
  "locale": "ja",
  "revision": 1,
  "title": "デスクトップアプリでアーカイブを閲覧する",
  "summary": "ZIP、ISO、IMGの内容をアーカイブ全体を展開せずに閲覧し、対応項目をプレビューして、最大500件のファイルを含むフォルダーをdosyaに保存します。",
  "category": "desktop",
  "articleSlug": "desktop-archive-viewer",
  "status": "published",
  "lastReviewed": "2026-11-08",
  "verification": "2026-10-14にapps/desktop/src/renderer/components/files/ArchiveViewer.tsx、apps/desktop/src/renderer/lib/archive-tree.ts、apps/desktop/src/renderer/lib/archive-save.ts、apps/api/src/lib/archive-entries.ts、apps/desktop/src/renderer/components/files/ArchiveViewer.test.tsx、apps/desktop/src/renderer/lib/archive-tree.test.ts、apps/desktop/src/renderer/lib/archive-save.test.tsのコードをローカルで確認しました。対応コンテナーと圧縮方式、テキストの上限2 MiB、表示上限200,000文字、フォルダー保存の上限500件、エラーメッセージを確認しました。本番環境での動作は再テストしていません。",
  "related": [
    "hc-desktop-install",
    "hc-preview-files"
  ],
  "keywords": [
    "デスクトップ アーカイブビューアー",
    "デスクトップ ファイルビューアー",
    "dosyaヘルプ",
    "デスクトップのクラウドストレージ"
  ],
  "sourceRevision": 5,
  "sourceHash": "6bddba2521e2416142200782207e2b130558578ee6536e5539fd60ca7a439fcc"
}
---
デスクトップのアーカイブビューアーでは、zipファイルやISO/IMGディスクイメージをローカルフォルダーにすべて展開せずに一覧表示できます。閲覧は読み取り専用です。**このファイルをダウンロード**、**「dosya」に保存**、**すべて「dosya」に保存**はそれぞれ異なる操作です。

<figure class="help-screenshot"><a href="/screenshots/desktop-archive-viewer-help-workflow-2026-10-14.webp"><img src="/screenshots/desktop-archive-viewer-help-workflow-2026-10-14.webp" alt="ZIPまたはディスクイメージのアーカイブツリーと、項目のプレビュー、ダウンロード、dosyaへの保存操作。" width="1200" height="675" loading="lazy" decoding="async" /></a><figcaption>全体を展開せずに項目を閲覧し、ローカルへのダウンロードまたはクラウドへの新規コピーを選択します。<a href="/screenshots/desktop-archive-viewer-help-workflow-2026-10-14.webp">画像を原寸大で開く</a>。</figcaption></figure>

## 始める前に

閲覧可能な`.zip`、`.iso`、または`.img`ファイルを開いてください。EPUBとCBZファイルはリーダーで開きます。ZIP内の項目のプレビューは保存方式0とdeflate方式8に対応しています。暗号化された項目は一覧に表示されますが、開けません。

## 手順

1. アーカイブを開き、項目数とアーカイブの容量を確認してください。大きなツリーが一度に展開されないよう、フォルダーは最初は折りたたまれています。
2. 必要なフォルダーを展開し、項目を選択してください。読み取り可能な画像、動画、音声、PDF、対応するテキストの項目をプレビューできます。
3. テキスト項目は、展開後のサイズが**2 MiB**以下である必要があります。項目のリクエストでは選択した項目全体を処理しますが、表示は**200,000文字**で切り詰められます。
4. **このファイルをダウンロード**を選択すると、OSの保存操作でその項目を書き出します。
5. 1件の項目には**「dosya」に保存**、フォルダーには**すべて「dosya」に保存**を選択してください。現在のワークスペースで保存先を選びます。フォルダーは最大**500件のファイル**を保存できます。作成されたクラウドコピーはストレージを消費し、後で通常のファイルと同様に削除できます。

<figure class="help-screenshot"><a href="/screenshots/desktop-app-overview-2026-10-13.webp"><img src="/screenshots/desktop-app-overview-2026-10-13.webp" alt="元のアーカイブと、明示的に保存した展開済みコピーを含むdosyaデスクトップライブラリ。" width="1200" height="630" loading="lazy" decoding="async" /></a><figcaption>項目は、dosyaへの保存操作を明示的に行った後にのみ、独立したクラウドファイルとして表示されます。<a href="/screenshots/desktop-app-overview-2026-10-13.webp">画像を原寸大で開く</a>。</figcaption></figure>

完了通知には、保存、スキップ、失敗の件数と、該当する場合はキャンセルが表示されます。一覧表示やプレビューだけでは、展開済みのクラウドファイルは作成されません。

## 結果

コンテナー全体を展開せずに、安全にインデックス化された項目がツリーに表示されます。明示的に保存すると選択した保存先に新しいdosya項目が作成され、ダウンロードではローカルにのみ出力されます。

## トラブルシューティング

ステータス422では**「このファイルは有効なZIPではありません」**または対応するディスクイメージのメッセージが表示されます。413では**「このアーカイブは大きすぎるため一覧を表示できません。」**、その他のインデックス作成時の問題では**「このアーカイブを開けませんでした。」**と表示されます。コンテナーが非対応または破損している場合は**ファイルをダウンロード**を使用してください。

大きすぎるフォルダーには**「このフォルダーには…件のファイルがあります。500件以下の小さいフォルダーを保存するか、アーカイブをダウンロードしてください。」**と表示されます。暗号化された項目や非対応のZIP圧縮方式は、別のアーカイブツールで展開してください。

## 関連ガイド

- [デスクトップアプリをインストールする](/desktop/install-and-sign-in)
- [ファイルをプレビューする](/files/preview-files)
