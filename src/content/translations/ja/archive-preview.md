---
{
  "articleId": "hc-archive-preview",
  "locale": "ja",
  "revision": 1,
  "title": "ファイルを展開する前にアーカイブを確認する",
  "summary": "ZIP、ISO、IMGの全体を展開せずに内容を確認する方法と、dosyaでの一覧表示の制限、プレビューの条件、安全な保存方法を説明します。",
  "category": "files",
  "articleSlug": "archive-preview",
  "status": "published",
  "lastReviewed": "2026-11-08",
  "verification": "apps/web/src/components/archive-viewer/archive-viewer.tsx、apps/desktop/src/renderer/components/files/ArchiveViewer.tsx、apps/api/src/pages/api/files/[id]/archive/index.ts、apps/api/src/lib/zip/central-directory.ts、apps/api/src/lib/container/iso/directory.tsを使用してローカルで検証しました。本番環境での動作は再検証していません。",
  "related": [
    "hc-preview-files",
    "hc-organize-files"
  ],
  "keywords": [
    "アーカイブのプレビュー",
    "ZIPファイル",
    "アーカイブの展開",
    "クラウドストレージ",
    "ファイル管理"
  ],
  "sourceRevision": 6,
  "sourceHash": "c0a407fc96b1cbc6d98ad1fa070674c0967262ee0b8043f62227b9979c1c8d0e"
}
---
dosyaでは、`.zip`、`.iso`、`.img`ファイル全体を先に展開せずに、ブラウザとデスクトップアプリで内容を確認できます。EPUBとCBZファイルはそれぞれのリーダーで開きます。`.img`ファイルにはISO 9660イメージが必要です。このビューアーは生のFATまたはext4イメージに対応していません。

<figure class="help-screenshot"><a class="workflow-map-link" href="/screenshots/archive-preview-workflow-map-2026-10-14.webp" data-light-href="/screenshots/archive-preview-workflow-map-2026-10-14.webp" data-dark-href="/screenshots/archive-preview-workflow-map-2026-10-14-dark.webp"><picture class="workflow-map"><source data-theme-source="dark" media="not all" srcset="/screenshots/archive-preview-workflow-map-2026-10-14-dark.webp" type="image/webp" /><img src="/screenshots/archive-preview-workflow-map-2026-10-14.webp" alt="項目のツリー、ファイルの選択、プレビュー画面、安全な保存の判断を示すアーカイブ確認の流れ。" width="1200" height="675" loading="lazy" decoding="async" /></picture></a><figcaption>アーカイブからダウンロードや保存をする前に、名前、サイズ、対応する項目の種類を確認してください。<a class="workflow-map-full" href="/screenshots/archive-preview-workflow-map-2026-10-14.webp" data-light-href="/screenshots/archive-preview-workflow-map-2026-10-14.webp" data-dark-href="/screenshots/archive-preview-workflow-map-2026-10-14-dark.webp">スクリーンショットを原寸大で開く</a>。</figcaption></figure>

## 始める前に

- 保存されたアーカイブと、それを含むすべてのフォルダーの表示権限が必要です。完全なロックや非表示の上位フォルダーによって、アーカイブを開けない場合があります。
- 一覧表示は読み取り専用です。ダウンロードと**「dosya」に保存**では別途権限が確認されます。
- 見覚えのない項目名は信頼しないでください。dosyaは安全でない表示名を無害化し、ディレクトリのインデックスで項目を識別しますが、展開したファイルの安全性は判定しません。

## 手順

1. **ファイル**でZIP、ISO、IMGファイルを開きます。ビューアーに**開いています…**が表示され、アーカイブのディレクトリだけが読み込まれるまで待ちます。
2. ツリーの上にある概要を確認します。項目の総数、保存されたアーカイブのサイズ、アーカイブとディスクイメージのどちらとして開いたかが表示されます。
3. **アーカイブの内容**でフォルダーを展開します。大きなアーカイブの階層内の行を一度に表示しないよう、ディレクトリは最初は閉じています。
4. ツリーが長い場合は、**項目を絞り込み**に名前の一部を入力します。絞り込み結果では親フォルダーが開くため、一致する下位項目にも移動できます。
5. 対応するファイルを選択します。StoredとDeflateの項目、つまり圧縮方式0と8を開けます。暗号化された項目には鍵のマークが付き、ツールチップに**この項目はパスワードで保護されています。**と表示されます。その他の圧縮方式は使用不可と表示され、方式の番号が示されます。
6. 右側の画面を確認します。画像、PDF、動画、音声、読み取り可能なテキストをプレビューできます。その他の形式ではプレビューの代わりに**このファイルをダウンロード**が表示されます。
7. パス、表示名、展開後のサイズが想定どおりであることを確認してから、ローカルコピーには**ダウンロード**、新しいクラウドファイルには**「dosya」に保存**を選択します。

<figure class="help-screenshot"><a href="/screenshots/preview-supported-image-2026-10-12.webp"><img src="/screenshots/preview-supported-image-2026-10-12.webp" alt="アーカイブ内の項目の名前とサイズをプレビュー画面の内容と比較する画像プレビューの例。" width="1440" height="1000" loading="lazy" decoding="async" /></a><figcaption>画像項目の内容と、処理済みの名前および展開後のサイズを含むキャプションが表示されます。<a href="/screenshots/preview-supported-image-2026-10-12.webp">スクリーンショットを原寸大で開く</a>。</figcaption></figure>

## 一覧表示の制限とエラー

dosyaが一覧表示する項目は最大20,000件です。ZIPの中央ディレクトリデータとISOのディレクトリデータにはそれぞれ16 MiBの処理上限があり、デコードされた項目名の合計は2 MiBまでです。ISOの探索もディレクトリを400回読み取ると停止します。有効なアーカイブでもディレクトリの上限を超えると、サービスは413で拒否し、ビューアーは代わりにファイルをダウンロードするよう案内します。結果が途中で切れた場合、英語では**Showing the first X of Y entries**、日本語では**全Y件の項目のうち、先頭のX件を表示しています。**と表示され、絞り込みの対象は返された項目だけです。

**This file isn't a valid zip**またはディスクイメージについての同等の表示は、解析処理がファイルを拒否したことを示します。**このアーカイブを開けませんでした。**はアクセス、ストレージ、ネットワークの問題を意味する場合もあります。ファイルのバージョンと接続を確認してから、一度再試行してください。413のメッセージが続く場合は、元のアーカイブをダウンロードし、信頼できるローカルツールで確認してください。

アーカイブのインデックスと項目のレスポンスは、最大3,600秒間プライベートキャッシュに保存できます。dosyaはリクエストに選択したバージョンを含めます。別のアップロードで新しいバージョンが作成された場合、古いツリーが新しい内容を表すと考えず、ビューアーを閉じて目的のバージョンを開いてください。

## 結果

左ペインにアーカイブ階層のうち、表示が許可された部分が表示されます。開けるファイルを選ぶと、同じインデックスの項目が右側に表示されます。確認するだけではフォルダーや展開済みファイルは作成されず、元のアーカイブも変更されません。

## 関連ガイド

- [ファイルをプレビューする](/files/preview-files)
- [ファイルを整理する](/files/organize-files)
