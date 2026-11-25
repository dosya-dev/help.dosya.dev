---
{
  "articleId": "hc-archive-entry-preview",
  "locale": "ja",
  "revision": 1,
  "title": "アーカイブ内のファイルをプレビューする",
  "summary": "ZIP、ISO、IMG内の対応ファイルをプレビューし、テキストの制限、非対応の圧縮方式、dosyaの閲覧専用時の動作を確認します。",
  "category": "files",
  "articleSlug": "archive-entry-preview",
  "status": "published",
  "lastReviewed": "2026-11-08",
  "verification": "apps/web/src/components/archive-viewer/archive-viewer.tsx、apps/desktop/src/renderer/components/files/ArchiveViewer.tsx、apps/web/src/lib/text-detect.ts、apps/api/src/pages/api/files/[id]/archive/entry.ts、apps/api/src/lib/container/refusals.tsを用いてローカルで検証しました。本番環境で動作は再検証していません。",
  "related": [
    "hc-archive-preview",
    "hc-preview-files"
  ],
  "keywords": [
    "アーカイブ 項目 プレビュー",
    "アーカイブツール",
    "dosyaヘルプ",
    "クラウドストレージ",
    "ファイル管理"
  ],
  "sourceRevision": 6,
  "sourceHash": "eff85f1fbda37ff5f20107db5aaa0a66d3f695389bd23c147fa59497b5b5bd4e"
}
---
アーカイブビューアーでは、対応する項目をdosyaの別ファイルとして保存せずに表示できます。内容の確認に役立ちますが、ダウンロード権限が付与されたり、アーカイブが変更されたりすることはありません。

<figure class="help-screenshot"><a class="workflow-map-link" href="/screenshots/archive-entry-preview-workflow-map-2026-10-14.webp" data-light-href="/screenshots/archive-entry-preview-workflow-map-2026-10-14.webp" data-dark-href="/screenshots/archive-entry-preview-workflow-map-2026-10-14-dark.webp"><picture class="workflow-map"><source data-theme-source="dark" media="not all" srcset="/screenshots/archive-entry-preview-workflow-map-2026-10-14-dark.webp" type="image/webp" /><img src="/screenshots/archive-entry-preview-workflow-map-2026-10-14.webp" alt="インデックスでファイル行を選択し、内容を画面に表示するアーカイブ項目のプレビューの流れ。" width="1200" height="675" loading="lazy" decoding="async" /></picture></a><figcaption>行の名前とサイズで選択された項目を特定し、プレビュー画面のキャプションと比較してください。 <a class="workflow-map-full" href="/screenshots/archive-entry-preview-workflow-map-2026-10-14.webp" data-light-href="/screenshots/archive-entry-preview-workflow-map-2026-10-14.webp" data-dark-href="/screenshots/archive-entry-preview-workflow-map-2026-10-14-dark.webp">スクリーンショットを原寸で開く</a>。</figcaption></figure>

## プレビューできる内容

ブラウザとデスクトップのアーカイブビューアーでは、画像、PDFドキュメント、動画、音声、読み取り可能なテキストを表示できます。アーカイブ内の項目のテキスト判定にはファイル名だけを使用します。一般的なソース、設定、マークアップ、字幕、プレーンテキストの拡張子に加え、`README`や`Dockerfile`などの認識された、拡張子のない名前も対象です。この判定にアーカイブビューアーはMIMEタイプを提供しません。

2 MiBを超えるテキスト項目は画面内表示用に取得されません。カードに**Too large to preview inline (size)**と表示され、**このファイルをダウンロード**を選べます。対象のテキスト項目は全体が取得されますが、表示されるのは最大200,000文字です。省略された場合は**Showing the first 200,000 characters. Download the file to see the rest.**と表示されます。

## 手順

1. ブラウザまたはデスクトップクライアントでZIP、ISO、IMGを開きます。
2. **アーカイブの内容**一覧をたどるか、**項目を絞り込み**に入力して名前で絞り込みます。
3. サイズが表示されているファイル行を選択します。フォルダー行は展開または折りたたむためのもので、プレビュー対象にはなりません。
4. 選択項目のバーに目的の項目名が表示されていることを確認します。画像、メディア、テキストの表示画面のキャプションには、整形済みのファイル名と非圧縮時のサイズが含まれます。
5. 必要に応じてPDF、動画、音声プレビュー内の操作を使用します。非対応のファイル形式では、内容を表示せずダウンロードカードが表示されます。
6. 確認が終わったらビューアーを閉じます。この操作に展開は必要ありません。

<figure class="help-screenshot"><a href="/screenshots/preview-supported-image-2026-10-12.webp"><img src="/screenshots/preview-supported-image-2026-10-12.webp" alt="アーカイブから画像項目を選択した後に表示される内容を示す、対応画像の例。" width="1440" height="1000" loading="lazy" decoding="async" /></a><figcaption>対応画像は画面に直接表示されます。同じ名前のファイルがある場合は、アーカイブ内の行で識別してください。 <a href="/screenshots/preview-supported-image-2026-10-12.webp">スクリーンショットを原寸で開く</a>。</figcaption></figure>

## アクセスとエラー時の動作

プレビューリクエストにはファイルの閲覧権限が適用されます。閲覧専用のアーカイブや親フォルダーでも表示できる場合がありますが、**ダウンロード**と**「dosya」に保存**はより厳しい制限により拒否されます。完全にロックされた内容、非表示の内容、メンバーに許可された範囲外のフォルダーは利用できません。

開けるのはSTOREとDEFLATEの項目だけです。パスワード保護されている場合は**この項目はパスワードで保護されています。**と表示されます。他の方式では**This entry uses Deflate64 compression, which is not supported.**のようなエラーが返されます。データ長が宣言されたサイズと異なる場合、dosyaは未検証のバイト列をストリーミングせず、アーカイブを不正な形式として扱います。

**この項目を開けませんでした。**はテキスト表示での取得またはデコードの問題を示します。行をもう一度選択し、正しいバージョンのアーカイブを開いていることを確認してください。同じ問題が続く場合は、アーカイブ全体をダウンロードし、信頼できるローカルユーティリティで確認してください。項目の応答は3,600秒間プライベートキャッシュに残る場合があり、バージョン別のURLによって異なるバージョンの項目が混同されるのを防ぎます。

## 期待される結果

選択した項目が表示されるか、画面内で表示できない理由を示すダウンロードのみ可能な状態または拒否された状態が表示されます。保存済みアーカイブの新しいバージョンは作成されず、展開された項目もクラウドに作成されません。

## 関連ガイド

- [アーカイブを確認する](/files/archive-preview)
- [ファイルをプレビューする](/files/preview-files)
