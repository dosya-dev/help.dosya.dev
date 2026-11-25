---
{
  "articleId": "hc-preview-image-load-failure",
  "locale": "ja",
  "revision": 1,
  "title": "読み込めない画像プレビューの問題を解決する",
  "summary": "サムネイル、元の画像、HEICのデコードを試しても表示できないWeb画像プレビューを診断し、ダウンロードした元ファイルを編集せずに保管して確認します。",
  "category": "files",
  "articleSlug": "preview-image-load-failure",
  "status": "published",
  "lastReviewed": "2026-11-08",
  "verification": "2026-10-14にapps/web/src/components/file-preview-image.tsx、apps/web/src/components/file-viewer.tsx、apps/web/src/lib/file-url.ts、apps/api/src/pages/api/files/[id]/thumb.tsを基にローカルでプログラムコードを確認しました。本番環境での動作は確認していません。この改訂は公開待ちです。",
  "related": [
    "hc-preview-files",
    "hc-preview-unsupported-download"
  ],
  "keywords": [
    "画像プレビューを読み込めない",
    "ファイルプレビューのトラブルシューティング詳細",
    "dosyaヘルプ",
    "クラウドストレージ"
  ],
  "sourceRevision": 5,
  "sourceHash": "eb96dda868c2907bf50946c0e03fe4384b0e419c695eb97cd96e790957029c93"
}
---
Webの画像ビューアーは、表示できなくなるまでに複数の方法を試します。通常の画像ではサーバーにサムネイルをリクエストし、次に加工されていない元の画像をリクエストします。HEICでは最初にWebPサムネイルをリクエストし、ブラウザ側のデコードに切り替わることがあります。

<figure class="help-screenshot"><a class="workflow-map-link" href="/screenshots/preview-image-load-failure-help-workflow-2026-10-14.webp" data-light-href="/screenshots/preview-image-load-failure-help-workflow-2026-10-14.webp" data-dark-href="/screenshots/preview-image-load-failure-help-workflow-2026-10-14-dark.webp"><picture class="workflow-map"><source data-theme-source="dark" media="not all" srcset="/screenshots/preview-image-load-failure-help-workflow-2026-10-14-dark.webp" type="image/webp" /><img src="/screenshots/preview-image-load-failure-help-workflow-2026-10-14.webp" alt="画像プレビューを復旧する流れ：ファイルとバージョンを確認し、同じ画像を一度開き直して、ダウンロードした元ファイルを信頼できる画像アプリで確認し、問題の詳細を正確に報告します。" width="1200" height="675" loading="lazy" decoding="async" /></picture></a><figcaption>画像プレビューを復旧する流れ：ファイルとバージョンを確認し、同じ画像を一度開き直して、ダウンロードした元ファイルを信頼できる画像アプリで確認し、問題の詳細を正確に報告します。<a class="workflow-map-full" href="/screenshots/preview-image-load-failure-help-workflow-2026-10-14.webp" data-light-href="/screenshots/preview-image-load-failure-help-workflow-2026-10-14.webp" data-dark-href="/screenshots/preview-image-load-failure-help-workflow-2026-10-14-dark.webp">スクリーンショットを元の大きさで開く</a>。</figcaption></figure>

すべての方法で表示できない場合、ビューアーは画像の代わりにファイル形式のアイコンを表示します。専用の再試行ボタンや画像に関する詳しいエラーは表示されません。別のファイルやバージョンを開くと、プレビューの失敗状態がリセットされます。

## 手順

1. 画像プレビューのビューアー詳細で、ファイル名、選択したバージョン、表示されている容量を確認してください。
2. 画像の代替処理が終わるまで待ってください。HEICの変換や大きな元画像の読み込みには、通常のサムネイルより時間がかかる場合があります。
3. ネットワークに接続され、セッションが有効であることを確認し、同じバージョンの画像を一度閉じて開き直してください。
4. 再び画像の代わりにファイルアイコンが表示された場合は、ヘッダーの**ダウンロード**を選択して元のバイト列を保管してください。
5. ダウンロードしたファイルを信頼できる画像アプリで開き、元の解像度でデコードできるか確認してください。
6. 画像のファイル名、バージョン、形式、容量、ダウンロードした元ファイルを開けるかどうかを報告してください。診断中は元ファイルに上書き保存しないでください。

ダウンロードはできるのにプレビューが表示されない場合、サムネイルまたはブラウザのデコードに問題がある可能性があります。ダウンロードもできない、またはデコードできない場合は、アクセス、バイト列の欠落、実際と異なる拡張子、元ファイルの破損が考えられます。Workerのメモリ上限が128 MBのため、非常に大きなHEIC画像ではブラウザのデコードが使われることがあります。この切り替えは想定された動作であり、データの損失ではありません。

## 期待される結果

サムネイル、加工されていない元画像、HEICのいずれかの方法でプレビューが表示されるか、元ファイルが変更されずにダウンロードされ、調査に必要なバージョンと形式の詳細とともに問題の原因が絞り込まれます。

## 関連ガイド

- [ファイルをプレビューする](/files/preview-files)
- [プレビューに対応していないファイルに対処する](/files/preview-unsupported-download)
