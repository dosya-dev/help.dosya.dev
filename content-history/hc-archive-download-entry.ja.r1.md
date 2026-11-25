---
{
  "articleId": "hc-archive-download-entry",
  "locale": "ja",
  "revision": 1,
  "title": "アーカイブ内の項目を1件ダウンロードする",
  "summary": "閲覧専用のアクセス制御を守りながら、ZIP、ISO、IMGアーカイブから対象ファイルを1件ダウンロードします。保存されたアーカイブは変更されません。",
  "category": "files",
  "articleSlug": "archive-download-entry",
  "status": "published",
  "lastReviewed": "2026-11-08",
  "verification": "apps/web/src/components/archive-viewer/archive-viewer.tsx、apps/desktop/src/renderer/components/files/ArchiveViewer.tsx、apps/api/src/pages/api/files/[id]/archive/entry.ts、apps/api/src/lib/files/download-gate.ts、apps/api/src/lib/container/refusals.tsを用いてローカルで検証しました。本番環境で動作は再検証していません。",
  "related": [
    "hc-archive-preview",
    "hc-preview-files"
  ],
  "keywords": [
    "アーカイブ 項目 ダウンロード",
    "アーカイブツール",
    "dosyaヘルプ",
    "クラウドストレージ",
    "ファイル管理"
  ],
  "sourceRevision": 6,
  "sourceHash": "2785e5d77e33de1a6b46b05ef77a86d1b975e62bb79e90fe8a0a1f0d3d0d158c"
}
---
ZIPやディスクイメージ全体が不要な場合は、項目を1件ダウンロードできます。選択した中央ディレクトリの項目がストリーミングされ、dosyaに保存されたアーカイブは変更されません。

<figure class="help-screenshot"><a class="workflow-map-link" href="/screenshots/archive-download-entry-workflow-map-2026-10-14.webp" data-light-href="/screenshots/archive-download-entry-workflow-map-2026-10-14.webp" data-dark-href="/screenshots/archive-download-entry-workflow-map-2026-10-14-dark.webp"><picture class="workflow-map"><source data-theme-source="dark" media="not all" srcset="/screenshots/archive-download-entry-workflow-map-2026-10-14-dark.webp" type="image/webp" /><img src="/screenshots/archive-download-entry-workflow-map-2026-10-14.webp" alt="インデックス付きのファイルを選択してから保存されたローカルコピーを確認するまでの、アーカイブ内の項目を1件ダウンロードする流れ。" width="1200" height="675" loading="lazy" decoding="async" /></picture></a><figcaption>目的のアーカイブ行を選択してダウンロード操作を行い、保存されたローカルファイルを確認します。 <a class="workflow-map-full" href="/screenshots/archive-download-entry-workflow-map-2026-10-14.webp" data-light-href="/screenshots/archive-download-entry-workflow-map-2026-10-14.webp" data-dark-href="/screenshots/archive-download-entry-workflow-map-2026-10-14-dark.webp">スクリーンショットを原寸で開く</a>。</figcaption></figure>

## 必要な条件

- 項目はSTOREまたはDEFLATEを使用したファイルである必要があります。フォルダー、暗号化された項目、非対応の圧縮方式の項目はストリーミングできません。
- アーカイブを閲覧でき、バイト列のコピーに関する制限を通過する必要があります。項目のルートではロールの`download_files`権限を個別に確認しません。閲覧専用とされたアーカイブや、閲覧専用、ロック、非表示によってブロックされた親は拒否されます。
- ブラウザでは設定済みのダウンロード先が使用されます。デスクトップアプリではシステムの保存ダイアログが開き、アーカイブ全体ではなく選択した項目のインデックスがリクエストされます。

## 手順

1. **ファイル**からアーカイブを開き、項目を含むフォルダーを展開します。
2. 行を選択し、表示されたファイル名と非圧縮時のサイズが取得したいものと一致するか確認します。
3. 選択項目のヘッダーで**ダウンロード**を選択します。画面内表示に対応していない形式の場合は、代替カードの**このファイルをダウンロード**を使用します。
4. デスクトップアプリでは、システムの保存ダイアログでローカルの保存先を選択します。ブラウザではダウンロードが完了するまで待ちます。
5. 保存した項目を適切なローカルアプリで開きます。元のアーカイブを削除または変更する前に、名前、サイズ、内容を確認します。

<figure class="help-screenshot"><a href="/screenshots/preview-supported-image-2026-10-12.webp"><img src="/screenshots/preview-supported-image-2026-10-12.webp" alt="ダウンロードした項目が一覧の名前と画像内容に一致するか確認するために選択された画像。" width="1440" height="1000" loading="lazy" decoding="async" /></a><figcaption>画像などのファイルの場合は、ダウンロードした項目をプレビューやアーカイブビューアー内に表示される名前とサイズのキャプションと比較してください。 <a href="/screenshots/preview-supported-image-2026-10-12.webp">スクリーンショットを原寸で開く</a>。</figcaption></figure>

## 拒否された場合の対処

ダウンロードリクエストには`dl=1`が含まれ、アーカイブがプレビューの確認を通過した後にバイト列のコピー制限が適用されます。アーカイブ自体のロックモードが閲覧専用の場合は403と**This file is view-only and cannot be downloaded**が返されます。ブロックされた親は404と**ファイルが見つかりません。**で存在が隠されます。該当する完全なロックを解除するか、管理者にロック、非表示状態、フォルダーへのアクセスを変更してもらってください。同じURLを開き直してもこの制限は回避できません。

他のサーバー応答では問題を次のように区別できます。

- **That entry is a folder, not a file.**は選択したインデックスがフォルダーを指していることを示します。
- **This entry is password-protected.**はdosyaが項目を復号できないことを示します。
- **This entry uses … compression, which is not supported.**は非対応の方式を示します。
- **No such entry in this archive.**は選択したバージョンと項目のインデックスが一致しなくなった場合に発生することがあります。
- **Archive not found in storage.**はメタデータは存在するものの、アーカイブのバイト列を読み取れないことを示します。

ダウンロード使用量と転送制限は、ストリーミング開始前に項目の非圧縮時のサイズに基づいて計算されます。使用量、送信データ量、同時実行数の制限によって操作が拒否された場合は、進行中の転送の完了を待つか、アカウントの制限を解消してから再試行してください。途中まで書き込まれたローカルファイルは検証済みの結果ではありません。削除してダウンロードをやり直してください。

## 期待される結果

選択したアーカイブのインデックスから、ローカルファイルが1件だけ作成されます。その内容は一覧とプレビューに一致し、クラウド上のアーカイブ、バージョン履歴、他のすべての項目は変更されません。

## 関連ガイド

- [アーカイブを確認する](/files/archive-preview)
- [ファイルをプレビューする](/files/preview-files)
