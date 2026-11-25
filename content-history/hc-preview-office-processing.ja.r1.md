---
{
  "articleId": "hc-preview-office-processing",
  "locale": "ja",
  "revision": 1,
  "title": "Officeプレビューの処理が終わるまで待つ",
  "summary": "Officeプレビューの処理状態を確認し、Webでは最大2回の再試行、モバイルでは最大20回のポーリングを待ちます。変換が完了しない場合はダウンロードを選択します。",
  "category": "files",
  "articleSlug": "preview-office-processing",
  "status": "published",
  "lastReviewed": "2026-11-08",
  "verification": "2026-10-14にapps/web/src/components/office-preview.tsx、apps/mobile/src/viewer/officePreview.ts、apps/api/src/pages/api/files/[id]/preview-pdf.ts、apps/api/src/lib/onlyoffice/convert.tsを基にローカルでプログラムコードを確認しました。本番環境での動作は確認していません。この改訂は公開待ちです。",
  "related": [
    "hc-preview-files",
    "hc-preview-unsupported-download"
  ],
  "keywords": [
    "Officeプレビューの処理",
    "ファイルプレビューのトラブルシューティング詳細",
    "dosyaヘルプ",
    "クラウドストレージ"
  ],
  "sourceRevision": 5,
  "sourceHash": "cb99cf9863553b3f2d8c9bbbbb4749a161c2165e47069041fffe31044bf7b177"
}
---
**Preparing preview...**は、現在別の変換がファイルバージョンのロックを保持していることを示します。ロックがある間、サーバーは**Retry-After: 3**を付けて503を返します。これは一時的な状態であり、ドキュメントの再アップロードを求めるものではありません。

<figure class="help-screenshot"><a class="workflow-map-link" href="/screenshots/preview-office-processing-help-workflow-2026-10-14.webp" data-light-href="/screenshots/preview-office-processing-help-workflow-2026-10-14.webp" data-dark-href="/screenshots/preview-office-processing-help-workflow-2026-10-14-dark.webp"><picture class="workflow-map"><source data-theme-source="dark" media="not all" srcset="/screenshots/preview-office-processing-help-workflow-2026-10-14-dark.webp" type="image/webp" /><img src="/screenshots/preview-office-processing-help-workflow-2026-10-14.webp" alt="Office処理の流れ：選択したバージョンを開いたまま、回数が限られた再試行を待ち、変換ロックの期限が切れたら開き直します。同じ状態が続く場合はダウンロードし、表示された代替画面やメッセージを正確に報告します。" width="1200" height="675" loading="lazy" decoding="async" /></picture></a><figcaption>Office処理の流れ：選択したバージョンを開いたまま、回数が限られた再試行を待ち、変換ロックの期限が切れたら開き直します。同じ状態が続く場合はダウンロードし、表示された代替画面やメッセージを正確に報告します。<a class="workflow-map-full" href="/screenshots/preview-office-processing-help-workflow-2026-10-14.webp" data-light-href="/screenshots/preview-office-processing-help-workflow-2026-10-14.webp" data-dark-href="/screenshots/preview-office-processing-help-workflow-2026-10-14-dark.webp">スクリーンショットを元の大きさで開く</a>。</figcaption></figure>

Webビューアーは最初のリクエストに加えて2回再試行します。モバイルでは3秒ごとに最大20回ポーリングします。これはサーバーの変換ロックの有効期間である60秒に対応します。この間にファイルを繰り返し置き換えると、新しいバージョンと別の変換キーが作成されます。

## 手順

1. **Preparing preview...**が表示されている間は、目的のバージョンをビューアーで開いたままにしてください。
2. 処理を再開するためだけに同じ名前の別のファイルをアップロードしないでください。別のバージョンが作成されます。
3. Webでは最初のリクエストと間隔を空けた2回の再試行が終わるまで待ってください。モバイルでは3秒ごとのポーリングが終わるまで待ってください。
4. OfficeのPDFプレビューが表示されたら、バージョンと、内容が分かっている箇所を確認してください。
5. Webでファイルカードに戻る場合や、モバイルでプレビューに時間がかかりすぎていると表示される場合は、変換ロックの期限が切れた後に一度閉じて開き直してください。
6. 再試行しても同じ代替画面になる場合は**ダウンロード**を使用し、ファイルのバージョン、容量、形式、表示されたメッセージを正確に報告してください。

変換元が50 MBを超える場合は、変換せずに`too_large`が返されます。対応していない入力には415が返されます。変換サービスで問題が発生すると502が返され、UIは無期限にポーリングせず代替画面に切り替わります。現行バージョンのPDFは変換が成功した後にのみキャッシュされるため、変換が完了しなくてもOfficeの元ファイルは置き換わりません。

## 期待される結果

処理が完了すると変更されていないファイルバージョンのPDFが表示されます。完了しない場合は、限られた回数の後に代替画面に切り替わり、元のファイルは引き続きダウンロードできます。一時的な変換ロックを解除するためだけに、置き換え用のバージョンを作成する必要はありません。

## 関連ガイド

- [ファイルをプレビューする](/files/preview-files)
- [プレビューに対応していないファイルに対処する](/files/preview-unsupported-download)
