---
{
  "articleId": "hc-cloud-import-duplicate-names",
  "locale": "ja",
  "revision": 1,
  "title": "クラウドインポート中の名前の重複に対処する",
  "summary": "クラウドインポート時のフォルダーの統合とファイル名の競合を把握し、少量で試します。十分に確認するまで、どちらの元データも削除しないでください。",
  "category": "integrations",
  "articleSlug": "cloud-import-duplicate-names",
  "status": "published",
  "lastReviewed": "2026-11-08",
  "verification": "2026-10-14にapps/api/src/lib/cloud-import/discover-d1.ts、apps/api/src/lib/cloud-import/transfer.ts、apps/web/src/lib/cloud-import-toasts.ts、apps/api/src/lib/cloud-import/transfer.repo.unit.test.tsを基にローカルで原文を確認しました。この記事の本番環境での動作は検証しておらず、この改訂は公開待ちです。",
  "related": [
    "hc-cloud-import-connect",
    "hc-cloud-import-progress"
  ],
  "keywords": [
    "クラウドインポート 名前の重複",
    "クラウドインポートの操作",
    "dosyaヘルプ",
    "クラウドストレージ連携"
  ],
  "sourceRevision": 5,
  "sourceHash": "68af0b8b5d034b7917f16248c1777e82b41c6d41154cd51ea0ece5d45e98493e"
}
---
クラウドインポートには、常に「両方を保持」するための名前変更ルールはありません。インポート先に同名の有効なフォルダーがあれば再利用されます。一方、同じインポート先に同名のファイルがあると、既存ファイルの置き換えや名前変更は行われず、インポートする項目は失敗します。

<figure class="help-screenshot"><a class="workflow-map-link" href="/screenshots/cloud-import-duplicate-names-help-workflow-2026-10-14.webp" data-light-href="/screenshots/cloud-import-duplicate-names-help-workflow-2026-10-14.webp" data-dark-href="/screenshots/cloud-import-duplicate-names-help-workflow-2026-10-14-dark.webp"><picture class="workflow-map"><source data-theme-source="dark" media="not all" srcset="/screenshots/cloud-import-duplicate-names-help-workflow-2026-10-14-dark.webp" type="image/webp" /><img src="/screenshots/cloud-import-duplicate-names-help-workflow-2026-10-14.webp" alt="クラウドインポート中の名前の重複に対処する4段階の手順図。dosyaですでに使われている名前を含むプロバイダーのフォルダーを選びます。インポート前に両方のファイルを記録し、大きさや内容を比較します。完了時の通知で重複名による失敗数を確認し、既存のdosyaファイルが変更されていないことを開いて確認します。" width="1200" height="675" loading="lazy" decoding="async" /></picture></a><figcaption>図はdosyaですでに使われている名前を含むプロバイダーのフォルダーの選択から始まり、既存のdosyaファイルが変更されていないことの確認で終わります。<a class="workflow-map-full" href="/screenshots/cloud-import-duplicate-names-help-workflow-2026-10-14.webp" data-light-href="/screenshots/cloud-import-duplicate-names-help-workflow-2026-10-14.webp" data-dark-href="/screenshots/cloud-import-duplicate-names-help-workflow-2026-10-14-dark.webp">スクリーンショットを原寸で開く</a>。</figcaption></figure>

## 手順

1. プロバイダーで、dosyaのワークスペースのルートまたは対応するインポート先フォルダーにも存在するファイル名を含む小さなフォルダーを選んでください。
2. 名前が同じだけではどちらがdosyaにあるか分からないため、インポート前に両方の大きさや内容を記録してください。
3. ファイル名の重複を試すフォルダーを選び、インポートのルートラベルを確認してジョブを開始してください。
4. インポート完了の通知を確認してください。他の項目が完了しても、ファイル名が重複すると失敗数が増えます。
5. 再利用されたdosyaのフォルダーを開き、既存の同名ファイルをインポート前の記録と比較して、変更されていないことを確認してください。
6. 両方のファイルを同じdosyaフォルダーに残す必要がある場合は、片方の名前を意図的に変更し、不足分だけを2回目にインポートしてください。

フォルダーの検出では、同じ親の下にある同名の有効なフォルダーを探し、リモートのサブツリーをそこに対応付けます。ファイルの挿入にはインポート先で名前を一意にするルールが適用され、行が競合するとストレージの確保分が解放された後、項目は失敗します。クラウドインポートエンジンは`(2)`という接尾辞を自動的に追加しません。

## 期待される結果

既存の内容は保たれ、競合しない子項目は作成または再利用されたフォルダーにインポートされます。重複したファイルは失敗として数えられます。意図的に名前を変更した後、新しいインポートでどちらも上書きせず別の行を作成できます。

## 関連ガイド

- [クラウドアカウントを接続する](/integrations/connect-cloud-account)
- [インポートを確認する](/integrations/import-progress)
