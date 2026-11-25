---
{
  "articleId": "hc-copy-name-conflict",
  "locale": "ja",
  "revision": 1,
  "title": "コピー時のファイル名の競合を解決する",
  "summary": "コピー先を上書きせずに名前の競合を解決します。自動で付く「Copy of」を含む名前を確認し、重複しない名前または別のフォルダーを使って安全に再試行します。",
  "category": "files",
  "articleSlug": "copy-name-conflict",
  "status": "published",
  "lastReviewed": "2026-11-08",
  "verification": "2026-10-14にapps/api/src/pages/api/files/[id]/copy.ts、apps/api/src/lib/repo/file-copy.ts、apps/web/src/pages/files.tsxを使って確認しました。本番環境でのコピーは行っていません。",
  "related": [
    "hc-preview-files",
    "hc-organize-files"
  ],
  "keywords": [
    "コピー 名前 競合",
    "ファイル詳細 コピー",
    "dosyaヘルプ",
    "クラウドストレージ"
  ],
  "sourceRevision": 6,
  "sourceHash": "ca2cde9e053c2fe5fc2fad639d3f296223a05c761f15a1fabc78e1f80342cff8"
}
---
dosyaはコピー時に既存のファイルを自動的に上書きしません。Web版のファイル画面では現在のフォルダーにすぐコピーされ、競合を解決するダイアログや保存先の選択は表示されません。

<figure class="help-screenshot"><a class="workflow-map-link" href="/screenshots/copy-name-conflict-workflow-map-2026-10-14.webp" data-light-href="/screenshots/copy-name-conflict-workflow-map-2026-10-14.webp" data-dark-href="/screenshots/copy-name-conflict-workflow-map-2026-10-14-dark.webp"><picture class="workflow-map"><source data-theme-source="dark" media="not all" srcset="/screenshots/copy-name-conflict-workflow-map-2026-10-14-dark.webp" type="image/webp" /><img src="/screenshots/copy-name-conflict-workflow-map-2026-10-14.webp" alt="ファイル一覧を開き、項目をコピーし、名前の競合を確認してコピー先が上書きされていないことを確かめる4段階のライト／ダーク表示の手順図。" width="1200" height="675" loading="lazy" decoding="async" /></picture></a><figcaption>テーマに合わせた手順図は、競合の確認と、両方の項目を異なる名前で保持する必要があることを示します。<a class="workflow-map-full" href="/screenshots/copy-name-conflict-workflow-map-2026-10-14.webp" data-light-href="/screenshots/copy-name-conflict-workflow-map-2026-10-14.webp" data-dark-href="/screenshots/copy-name-conflict-workflow-map-2026-10-14-dark.webp">スクリーンショットを原寸大で開く</a>。</figcaption></figure>

**自動で付く名前の仕組み** 元のフォルダーにコピーする場合、既定の名前は`Copy of {filename}`です。別のクライアントやAPIを使って別のフォルダーにコピーする場合は元の名前が使われます。コピー先にその名前がすでにある場合、APIはステータス409と`A file with this name already exists in the target folder`を返します。

## 手順

1. **ファイル**で元のファイルがあるフォルダーを開いてください。元の項目のコンテキストメニューから**コピー**を選ぶ前に、`Copy of {filename}`がすでに存在するか確認してください。
2. 名前が競合しなければ**コピー**を選択してください。Web版で成功すると**コピーしました。**と**このフォルダーにコピーを追加しました。**が表示されます。
3. Web画面に**コピーできませんでした。**と**ファイルをコピーできませんでした。**が表示された場合は、フォルダーを更新し、自動で付く名前を確認してください。Web版の通知にはAPIの詳しい競合内容は表示されません。
4. 両方を残すには、既存の`Copy of …`の名前を変更するか移動してから再試行してください。コピー名やコピー先フォルダーを指定できるクライアントでは、代わりに重複しないコピー先の名前を指定できます。
5. コピー先に以前からあった項目のファイルIDと内容が変わっていないことを確認してください。新しいコピーを別に開き、別の識別子が付いていることを確認してください。

<figure class="help-screenshot"><a href="/screenshots/preview-supported-image-2026-10-12.webp"><img src="/screenshots/preview-supported-image-2026-10-12.webp" alt="Campaign overview.pngの画像プレビューと、サイズ、種類、リージョン、アップロード者、日付、元の情報を示す詳細欄。" width="1440" height="1000" loading="lazy" decoding="async" /></a><figcaption>参考のビューアーには、コピー先にあったファイルと新しく作成したコピーを区別できるメタデータが表示されています。<a href="/screenshots/preview-supported-image-2026-10-12.webp">スクリーンショットを原寸大で開く</a>。</figcaption></figure>

**権限とストレージ** コピーには`upload_files`、コピー元とコピー先の閲覧権限、およびファイル全体を保存できるだけのワークスペースの空き容量が必要です。ファイルまたは上位フォルダーのロックによってコピー元がブロックされる場合があります。保護されたWordPressバックアップのコピー先では、新しい内容が拒否されます。アクセスが特定のフォルダーに制限されている場合、コピー元とコピー先の両方が許可範囲内にあるときだけコピーできます。

**その他のコピーの問題** APIは`This file is locked and cannot be copied`、`This file is inside a locked folder. Unlock the folder to copy it.`、`You don't have permission to copy files`、`Target folder not found`、容量または認証情報のサイズのエラー、`Source file not found in storage`、`Could not copy file in storage`を返す場合があります。既存のコピー先を削除せず、示された条件を修正してください。

## 操作後の状態

元からコピー先にあったファイルのデータは一切変わりません。再試行が成功すると重複しない名前と別の識別子を持つコピーが作られ、コピーしたデータと同じ容量のストレージを使います。

## 関連ガイド

- [競合を解決する前に両方のファイルをプレビューする](/files/preview-files)
- [コピー先の既存項目の名前を変更するか移動する](/files/organize-files)
