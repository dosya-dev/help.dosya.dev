---
{
  "articleId": "hc-preview-unsupported-download",
  "locale": "ja",
  "revision": 1,
  "title": "dosyaでプレビューできないファイルを扱う",
  "summary": "プレビューに対応していないファイルでOpen as textとDownloadを使う方法と、バイナリの表示に関する注意点を説明します。クラウド上の元のファイルは変更されません。",
  "category": "files",
  "articleSlug": "preview-unsupported-download",
  "status": "published",
  "lastReviewed": "2026-11-08",
  "verification": "2026-10-14にapps/web/src/components/file-viewer.tsx、apps/web/src/lib/helpers.ts、apps/web/src/lib/file-url.ts、apps/api/src/pages/api/files/[id]/download.tsのローカルコードを確認しました。本番環境での動作は検証していません。この改訂版は公開待ちです。",
  "related": [
    "hc-preview-files",
    "hc-archive-preview"
  ],
  "keywords": [
    "プレビュー非対応ファイルのダウンロード",
    "ドキュメントとデータのプレビュー",
    "dosyaヘルプ",
    "クラウドストレージ"
  ],
  "sourceRevision": 5,
  "sourceHash": "9951ffc6d16988d48aa3d9a9e0316ab5235ce216be1b92ae552040fc85131c10"
}
---
対応する専用ビューアーがないファイルでは、dosyaが拡張子と**この種類のファイルはプレビューできません。プレーンテキストとして開けますが、バイナリ部分は文字化けします。**を表示します。

<figure class="help-screenshot"><a class="workflow-map-link" href="/screenshots/preview-unsupported-download-help-workflow-2026-10-14.webp" data-light-href="/screenshots/preview-unsupported-download-help-workflow-2026-10-14.webp" data-dark-href="/screenshots/preview-unsupported-download-help-workflow-2026-10-14-dark.webp"><picture class="workflow-map"><source data-theme-source="dark" media="not all" srcset="/screenshots/preview-unsupported-download-help-workflow-2026-10-14-dark.webp" type="image/webp" /><img src="/screenshots/preview-unsupported-download-help-workflow-2026-10-14.webp" alt="非対応ファイルの操作手順。ファイル情報を確認し、バイナリの文字化けを見分け、見慣れないファイルのダウンロードを検証して、変更されていないコピーを対応アプリで開きます。" width="1200" height="675" loading="lazy" decoding="async" /></picture></a><figcaption>非対応ファイルの操作手順。ファイル情報を確認し、バイナリの文字化けを見分け、見慣れないファイルのダウンロードを検証して、変更されていないコピーを対応アプリで開きます。<a class="workflow-map-full" href="/screenshots/preview-unsupported-download-help-workflow-2026-10-14.webp" data-light-href="/screenshots/preview-unsupported-download-help-workflow-2026-10-14.webp" data-dark-href="/screenshots/preview-unsupported-download-help-workflow-2026-10-14-dark.webp">スクリーンショットを原寸で開く</a>。</figcaption></figure>

**テキストとして開く**は、必要に応じて選択する診断手段で、ファイルは変換されません。テキストビューアーでは2 MBを超える内容を表示できず、通常、バイト列がバイナリと判断されると警告が表示されます。この操作を明示的に選択した場合、バイナリの内容は読めないことがあります。**ダウンロード**では、ロックモードと権限が許可していれば、保存されたバイト列を変更せずに取得できます。

## 手順

1. ビューアーの詳細で、ファイル名、拡張子、MIMEタイプ、選択中のバージョンを確認します。
2. 読めるテキストを含む可能性がある場合や、診断のために生の表示を意図的に確認したい場合にのみ**テキストとして開く**を選択します。
3. 非対応のプレビューのテキスト表示で、文字化けしたバイナリ文字を元のファイルの破損と判断しないでください。
4. **ダウンロード**を選択し、変更されていない元のファイルを、その形式に対応するアプリで使えるよう取得します。
5. 見慣れない実行ファイルやアーカイブを開く前に、組織の要件に従ってダウンロードしたファイルをスキャンまたは検証します。
6. コピーを対応アプリで開いて内容を確認します。形式を確認するまではクラウド上の元のファイルを変更しないでください。

完全にロックされたファイルは、バイト列を読み取る前にロックを解除する必要があります。閲覧のみのファイルは許可されたインライン表示でのみプレビューでき、添付ファイルとしてのダウンロードは許可されない場合があります。どちらの操作も表示されない場合は、拡張子を変更せずに、ファイルのロック状態とアクセス権を確認してください。

## 完了後の状態

非対応ファイルは、表示上の制限を理解したうえでテキストとして確認するか、バイト列を変更せずにダウンロードして対応アプリで使えます。プレビューを試しても元のファイルは書き換えられず、バイナリデータを人が読めるとは限りません。

## 関連ガイド

- [ファイルをプレビューする](/files/preview-files)
- [アーカイブを確認する](/files/archive-preview)
