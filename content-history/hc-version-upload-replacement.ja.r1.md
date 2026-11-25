---
{
  "articleId": "hc-version-upload-replacement",
  "locale": "ja",
  "revision": 1,
  "title": "置き換えファイルを新しいバージョンとしてアップロードする",
  "summary": "新しいバージョンのアップロード操作で置き換えファイルを送り、アップロードドックで進行状況を確認します。同じファイルIDのバージョンが増えたことと、現在の同時操作の制限を確認します。",
  "category": "files",
  "articleSlug": "version-upload-replacement",
  "status": "published",
  "lastReviewed": "2026-11-08",
  "verification": "2026-10-14にapps/web/src/pages/files.tsx、apps/web/src/lib/upload-runner.ts、apps/api/src/pages/api/upload/init.ts、apps/web/src/components/file-viewer.tsxを確認しました。本番環境の動作は照会しておらず、この改訂版は公開待ちです。",
  "related": [
    "hc-version-history",
    "hc-file-details"
  ],
  "keywords": [
    "置き換えファイルをバージョンとしてアップロード",
    "バージョン履歴の操作",
    "dosyaヘルプ",
    "クラウドストレージ"
  ],
  "sourceRevision": 5,
  "sourceHash": "3181fad4f180153dc2db600034121cc973d0347c0e570af2b5da87da300c45ee"
}
---
**新しいバージョンをアップロード**は既存のクラウドファイルのIDを使い、選択したローカルファイルを共通のアップロード処理に送ります。この手順ではローカルファイル名によって2件目のクラウド記録が作られることはありません。

<figure class="help-screenshot"><a class="workflow-map-link" href="/screenshots/version-upload-replacement-workflow-map-2026-10-14.webp" data-light-href="/screenshots/version-upload-replacement-workflow-map-2026-10-14.webp" data-dark-href="/screenshots/version-upload-replacement-workflow-map-2026-10-14-dark.webp"><picture class="workflow-map"><source data-theme-source="dark" media="not all" srcset="/screenshots/version-upload-replacement-workflow-map-2026-10-14-dark.webp" type="image/webp" /><img src="/screenshots/version-upload-replacement-workflow-map-2026-10-14.webp" alt="Upload new versionを選び、ローカルファイルを1件選択し、アップロードドックを確認して、新しいLatestの行を確認する4段階のテーマ対応図。" width="1200" height="675" loading="lazy" decoding="async" /></picture></a><figcaption>置き換え操作はクラウドの記録を維持し、新しいバイトデータを追加します。<a class="workflow-map-full" href="/screenshots/version-upload-replacement-workflow-map-2026-10-14.webp" data-light-href="/screenshots/version-upload-replacement-workflow-map-2026-10-14.webp" data-dark-href="/screenshots/version-upload-replacement-workflow-map-2026-10-14-dark.webp">スクリーンショットを原寸で開く</a>。</figcaption></figure>

## 手順

1. **ファイル**で対象のクラウドファイルの名前、場所、詳細、現在のバージョンを確認してください。コンテキストメニューに操作を表示するには`upload_files`が必要です。
2. 対象のメニューを開き、**新しいバージョンをアップロード**を選択してください。非表示のファイル選択画面では、その対象に対してローカルファイルを1件選べます。
3. 置き換えファイルを選択してください。dosyaはすぐに**バージョンをアップロード中 — 「[local name]」をアップロード中です。アップロードドックで進行状況を確認できます。**と表示します。
4. アプリを開いたままにし、アップロードドックで進行状況の確認、キャンセル、再開を行ってください。共通の処理は設定されたしきい値を超えるとマルチパート転送を使用し、プラン、ストレージ、拡張子、メンバー、同時実行の制限を適用します。
5. 完了後、対象を開き直して**バージョン**を選択してください。新しい最大番号の行に**最新**が付き、クラウドファイルは元のIDと一覧上の識別情報を維持します。
6. 新しい行をプレビューし、容量、MIMEの動作、内容を比較してください。アップロードが失敗した場合は、不要な重複試行を避けるため、ローカルファイルを選び直す前にドックを確認してください。

<figure class="help-screenshot"><a href="/screenshots/file-versions-2026-10-10.webp"><img src="/screenshots/file-versions-2026-10-10.webp" alt="1件のクラウドファイルにv3 Latestと保持された2件の以前の行を表示するバージョンのインスペクタ。" width="400" height="560" loading="lazy" decoding="async" /></a><figcaption>置き換えに成功すると、同じファイルの履歴に番号付きの行が追加されます。<a href="/screenshots/file-versions-2026-10-10.webp">スクリーンショットを原寸で開く</a>。</figcaption></figure>

**同時操作の制限。** アップロードAPIは`expected_version`に対応しており、古い状態のクライアントを拒否できます。ただし、現在のファイル画面の操作ではワークスペースID、対象ファイルID、選択したファイルだけがキューに追加されます。選択画面を開く前に見た現在のバージョンは固定されません。他のメンバーが同時にアップロードする可能性がある場合は、完了後に最新バージョンをもう一度確認してください。

## 期待される結果

既存のクラウド記録に新しい最新の版が1件追加され、以前のバージョンが保持され、同じファイルIDでアクセスできます。別の同名ファイルの行は追加されません。

## 関連ガイド

- [対象のすべてのバージョンを確認する](/files/version-history)
- [ファイルの詳細で記録の識別情報を確認する](/files/file-details)
