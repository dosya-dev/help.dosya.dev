---
{
  "articleId": "hc-download-verify-file",
  "locale": "ja",
  "revision": 1,
  "title": "ダウンロードしたファイルを名前と容量で確認する",
  "summary": "ダウンロードしたファイルの名前と表示容量をdosyaのファイル詳細と比較し、ローカルコピーを開いて目的の項目が届いたことを確認します。",
  "category": "uploading",
  "articleSlug": "download-verify-file",
  "status": "published",
  "lastReviewed": "2026-11-08",
  "verification": "2026-10-15にローカルでコードを確認しました。この改訂では本番環境の動作を実行していません。確認対象: apps/web/src/components/file-detail-panel.tsx; apps/web/src/components/file-viewer.tsx; apps/web/src/pages/files.tsx; apps/api/src/pages/api/files/[id]/download.ts。2026-10-23の限定的なコード確認: apps/web/src/pages/files.tsxのhandleDownload、apps/web/src/components/file-detail-panel.tsxとapps/web/src/components/file-viewer.tsxのDownloadリンクが個人用ファイルトークンを送信しないこと、apps/api/src/pages/api/files/[id]/download.tsがファイル自体のfull_lockにutを必要とし、上位フォルダーのアクセス権を閲覧者の識別情報で解決することを確認しました。記事全体の元のレビュー日を保持しています。本番環境でのダウンロードは行っていません。",
  "related": [
    "hc-download-files",
    "hc-verify-downloaded-archive"
  ],
  "keywords": [
    "ダウンロード ファイル確認",
    "ダウンロードの準備と確認",
    "dosyaヘルプ",
    "ファイルアップロード"
  ],
  "sourceRevision": 6,
  "sourceHash": "83ee361d079f4f975977131c77095492a280f07857c6633338713916225f5f8b"
}
---
単一ファイルの**ダウンロード**は`/api/files/:id/download`を開き、メンバーシップ、ファイルへのアクセス、`download_files`権限、アクセス範囲、非表示状態、ロックを確認します。受け付けられたリクエストは、有効期間が300秒の署名付きオブジェクトURLにリダイレクトされます。ダウンロードしてもdosyaの項目は変わりません。

dosyaの**ファイルの詳細**パネルには、保存された名前と読みやすい形式の容量が表示されます。これらを使ってブラウザのダウンロード結果を確認してください。この手動比較用にdosyaはチェックサムを表示または添付しません。

<figure class="help-screenshot"><a class="workflow-map-link" href="/screenshots/download-verify-file-help-workflow-2026-10-14.webp" data-light-href="/screenshots/download-verify-file-help-workflow-2026-10-14.webp" data-dark-href="/screenshots/download-verify-file-help-workflow-2026-10-14-dark.webp"><picture class="workflow-map"><source data-theme-source="dark" media="not all" srcset="/screenshots/download-verify-file-help-workflow-2026-10-14-dark.webp" type="image/webp" /><img src="/screenshots/download-verify-file-help-workflow-2026-10-14.webp" alt="File detailsを開き、dosyaの名前と容量を記録し、ファイルをダウンロードしてからローカルコピーを比較して開く4段階の確認手順図。" width="1200" height="675" loading="lazy" decoding="async" /></picture></a><figcaption><strong>ファイルの詳細</strong>で元の名前と表示容量を記録し、ブラウザで完了したローカルのダウンロードと比較してください。<a class="workflow-map-full" href="/screenshots/download-verify-file-help-workflow-2026-10-14.webp" data-light-href="/screenshots/download-verify-file-help-workflow-2026-10-14.webp" data-dark-href="/screenshots/download-verify-file-help-workflow-2026-10-14-dark.webp">スクリーンショットを原寸大で開く</a>。</figcaption></figure>

## 手順

1. **ファイル**で目的の項目を選び、**ファイルの詳細**を開いてください。名前全体、拡張子、表示された**サイズ**を記録してください。
2. 過去のバージョンではなく現在のファイルを表示していることを確認してください。バージョン行からダウンロードするとバイト数が異なる場合があります。
3. **ダウンロード**を選び、ブラウザが転送完了を示すまで待ってください。有効期限300秒の署名付きリダイレクトが期限切れで使えない場合は、ファイル一覧からやり直してください。
4. ブラウザのダウンロード一覧またはOSのファイルプロパティで、保存された名前をdosyaの名前と比較してください。同名のファイルが既にある場合、ブラウザがローカルの名前に接尾辞を追加することがあります。
5. ローカルのバイト数または表示された容量を**ファイルの詳細**と比較してください。読みやすい単位への表示上の丸めだけを考慮してください。
6. 信頼できるアプリでローカルコピーを開き、使用、共有、または別のコピーを削除する前に、代表的な内容を確認してください。

<figure class="help-screenshot"><a href="/screenshots/download-multi-select-2026-10-12.webp"><img src="/screenshots/download-multi-select-2026-10-12.webp" alt="ローカルでのダウンロード確認前に、名前付き項目とSize列を表示したdosyaの英語のファイル一覧。" width="1160" height="900" loading="lazy" decoding="async" /></a><figcaption>ファイル一覧には、ローカルのダウンロードと比較するための元の名前と表示容量が示されています。<a href="/screenshots/download-multi-select-2026-10-12.webp">スクリーンショットを原寸大で開く</a>。</figcaption></figure>

## 期待される結果

ローカルファイルが選択したdosyaの項目に対応しています。元の名前を識別でき、単位の丸めを考慮すると容量がファイルの詳細と一致し、信頼できるアプリで読み取れます。元のファイルはワークスペースに残ります。

`report (1).pdf`のようにローカルの名前に文字が追加された場合、通常はブラウザが既存のローカルファイルの上書きを避けています。dosyaで名前が変更されたと決めつけず、容量と内容を確認してください。**This file is view-only and cannot be downloaded**の場合は別の項目を使うか、権限のあるメンバーによるロックの変更が必要です。**This file is locked. Enter the lock password to access it**の場合、APIを直接使う場合、ダウンロードリクエストに発行済みの個人用ファイルロック解除トークンが必要です。現在のファイル一覧メニュー、詳細のダウンロードボタン、ビューアー上部のダウンロードはこのトークンを送信しないため、プレビューのロックを解除して再度クリックするだけでは不十分です。有効なトークンを送信するクライアントを使うか、通常のダウンロードを許可する意図がある場合に限り、権限のある管理者にファイルのロックを外すよう依頼してください。パスワードで保護された上位フォルダーには、アカウントに基づいて解決される別の個人用アクセス権が使われます。

## 関連ガイド

- [確認する元のファイルをダウンロードする](/uploading/download-files)
- [ダウンロードしたdosyaのZIPアーカイブを確認する](/uploading/verify-downloaded-archive)
