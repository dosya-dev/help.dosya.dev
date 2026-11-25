---
{
  "articleId": "hc-preview-refresh-new-version",
  "locale": "ja",
  "revision": 1,
  "title": "ファイルの置き換え後にプレビューを更新する",
  "summary": "同じ名前のファイルをアップロードした後にプレビューを更新し、Latestと表示された行を選択します。意図的に選んだ古いバージョンと、更新されていない表示を区別する方法も説明します。",
  "category": "files",
  "articleSlug": "preview-refresh-new-version",
  "status": "published",
  "lastReviewed": "2026-11-08",
  "verification": "2026-10-14にapps/web/src/components/file-viewer.tsx、apps/web/src/pages/files.tsx、apps/web/src/lib/file-url.ts、apps/api/src/pages/api/files/[id]/versions.tsのローカルコードを確認しました。本番環境での動作は検証していません。この改訂版は公開待ちです。",
  "related": [
    "hc-preview-files",
    "hc-preview-unsupported-download"
  ],
  "keywords": [
    "プレビューを更新 新しいバージョン",
    "ファイルプレビューのトラブルシューティング",
    "dosyaヘルプ",
    "クラウドストレージ"
  ],
  "sourceRevision": 5,
  "sourceHash": "dc2917eb1629e4751827672f0c52111e4788e905f323396f1c1d6b872c31c086"
}
---
同じ名前の別のファイルをアップロードすると、既存のファイルに新しいバージョンが作成されます。ビューアーはバージョン一覧を新しい順に読み込み、最新の行に**最新**を表示します。

<figure class="help-screenshot"><a class="workflow-map-link" href="/screenshots/preview-refresh-new-version-help-workflow-2026-10-14.webp" data-light-href="/screenshots/preview-refresh-new-version-help-workflow-2026-10-14.webp" data-dark-href="/screenshots/preview-refresh-new-version-help-workflow-2026-10-14-dark.webp"><picture class="workflow-map"><source data-theme-source="dark" media="not all" srcset="/screenshots/preview-refresh-new-version-help-workflow-2026-10-14-dark.webp" type="image/webp" /><img src="/screenshots/preview-refresh-new-version-help-workflow-2026-10-14.webp" alt="新しいバージョンのプレビュー手順。Filesの一覧を更新し、元のファイル行を開き直し、Latestと表示されたバージョンを選択して、変更された内容とバージョン番号を確認します。" width="1200" height="675" loading="lazy" decoding="async" /></picture></a><figcaption>新しいバージョンのプレビュー手順。Filesの一覧を更新し、元のファイル行を開き直し、Latestと表示されたバージョンを選択して、変更された内容とバージョン番号を確認します。<a class="workflow-map-full" href="/screenshots/preview-refresh-new-version-help-workflow-2026-10-14.webp" data-light-href="/screenshots/preview-refresh-new-version-help-workflow-2026-10-14.webp" data-dark-href="/screenshots/preview-refresh-new-version-help-workflow-2026-10-14-dark.webp">スクリーンショットを原寸で開く</a>。</figcaption></figure>

元のファイルとPDFのプレビューURLには、選択したバージョンが含まれます。**バージョン**タブで古いバージョンを選択した場合は、一覧を更新した後、ビューアーを閉じて開き直すと最新の状態に戻せます。

## 手順

1. ファイルの置き換えを終え、アップロードが完了するまで待ちます。新しいバージョンが作成されてからプレビューを更新してください。
2. 開いているビューアーを閉じます。これにより、現在選択中のバージョンを更新後の一覧と取り違えずに済みます。
3. 空白部分の**更新**メニューからファイル一覧を更新するか、ページを再読み込みしてから、元のファイルの行を開き直します。
4. **バージョン**を開き、**最新**バッジのある先頭の行を選択します。
5. バージョン番号、アップロード時刻、サイズを確認し、プレビューで意図した内容の変更を確認します。
6. 古い内容が残る場合は、競合を示す名前の別ファイルではなく、このファイルにバージョンが作成されたことを確認してから、もう一度更新します。

古い行で**復元**を選択すると書き込みが行われ、その過去の内容が現在のものになります。単なる更新として使う操作ではありません。古いバージョンを選ぶだけなら読み取り専用です。現在のプレビューはファイルとバージョンをキーとしてキャッシュされるため、バージョンが正しく更新されれば別の元URLが使われます。

## 完了後の状態

開き直したビューアーに、Latestと表示された行と新しい内容が表示されます。過去のバージョンも選択でき、プレビューの更新だけなら復元や追加のアップロードは必要ありません。

## 関連ガイド

- [ファイルをプレビューする](/files/preview-files)
- [非対応のプレビューに対処する](/files/preview-unsupported-download)
