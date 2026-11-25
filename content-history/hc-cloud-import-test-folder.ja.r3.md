---
{
  "articleId": "hc-cloud-import-test-folder",
  "locale": "ja",
  "revision": 3,
  "title": "プロバイダーのフォルダーを1件テストインポートする",
  "summary": "本格的な移行の前に、プロバイダーのフォルダーを使い、リスクを抑えてインポートを試します。再帰的な検出、変換、権限、インポート先のルールを確認します。",
  "category": "integrations",
  "articleSlug": "cloud-import-test-folder",
  "status": "published",
  "lastReviewed": "2026-11-08",
  "verification": "2026-10-14にapps/web/src/components/cloud-import/provider-picker-dialog.tsx、apps/api/src/lib/cloud-import/discover.ts、apps/api/src/lib/cloud-import/discover-d1.ts、apps/api/src/lib/cloud-import/transfer.tsを参照してコードをローカルで確認しました。「プロバイダーのフォルダーを1件テストインポートする」の本番環境での動作は検証しておらず、この改訂版は公開待ちです。",
  "related": [
    "hc-cloud-import-connect",
    "hc-cloud-import-browse-provider"
  ],
  "keywords": [
    "クラウドインポート テストフォルダー",
    "クラウドインポート プロバイダー操作",
    "dosyaヘルプ",
    "クラウドストレージ連携"
  ],
  "sourceRevision": 5,
  "sourceHash": "b8de872ee1b772b52d24a329979fcae1d6549c8442a2b8b26e6dc202bf949a9b"
}
---
テスト用には、通常の小さなファイルを数件、入れ子のフォルダーを1件、該当する場合はプロバイダー固有のドキュメントを1件含むフォルダーが便利です。現在提供されているプロバイダーインポートは現在のワークスペースのルートを対象とするため、テスト用ルートには固有の名前を付けてください。

<figure class="help-screenshot"><a class="workflow-map-link" href="/screenshots/cloud-import-test-folder-help-workflow-2026-10-14.webp" data-light-href="/screenshots/cloud-import-test-folder-help-workflow-2026-10-14.webp" data-dark-href="/screenshots/cloud-import-test-folder-help-workflow-2026-10-14-dark.webp"><picture class="workflow-map"><source data-theme-source="dark" media="not all" srcset="/screenshots/cloud-import-test-folder-help-workflow-2026-10-14-dark.webp" type="image/webp" /><img src="/screenshots/cloud-import-test-folder-help-workflow-2026-10-14.webp" alt="フォルダーを1件テストインポートする4段階の手順図。件数が分かる小さな非機密フォルダーを選び、対象のワークスペースに切り替えてアップロード権限を確認します。フォルダーのルートを選び、1件選択とワークスペースルートを確認します。dosyaのコピーをたどり、本格的な移行前に代表的なファイルを開きます。" width="1200" height="675" loading="lazy" decoding="async" /></picture></a><figcaption>手順図は「件数が分かる小さな非機密フォルダーを選ぶ」から始まり、「dosyaのコピーをたどり、本格的な移行前に代表的なファイルを開く」で終わります。<a class="workflow-map-full" href="/screenshots/cloud-import-test-folder-help-workflow-2026-10-14.webp" data-light-href="/screenshots/cloud-import-test-folder-help-workflow-2026-10-14.webp" data-dark-href="/screenshots/cloud-import-test-folder-help-workflow-2026-10-14-dark.webp">スクリーンショットを原寸大で開く</a>。</figcaption></figure>

## 手順

1. 固有の名前が付いた、子項目の数が分かっている非機密のプロバイダーフォルダーを作成または選択してください。手動で確認できる程度の小さな規模にしてください。
2. dosyaを対象のワークスペースに切り替え、クラウドインポートジョブに必要な`upload_files`権限が自分のロールにあることを確認してください。
3. 対応するプロバイダーアカウントを開いてテストフォルダーを調べ、変換ラベルと**インポートできません。**の行をすべて記録してください。
4. 親フォルダーに戻り、テストフォルダー自体を選択して**選択済み：1件／インポート先：ワークスペースの最上位**を確認し、**インポート**を選択してください。
5. 検出の表示が**インポートを準備しています。これまでにN件のファイルが見つかりました。**から転送に切り替わるまで確認し、終了時の通知に表示される完了、スキップ、失敗の合計を記録してください。
6. dosyaで新しいルートフォルダーを開き、入れ子の階層をたどって、代表的なファイルをそれぞれダウンロードまたはプレビューしてから本格的な移行に進んでください。

再帰的な検出では、同名のフォルダーを作成または再利用してインポート元の階層を保持します。非対応のプロバイダーのオブジェクトはスキップされ、エクスポートされた固有ドキュメントには表示されたOfficeまたはPDFの拡張子が付きます。検出された各ファイルには、ワークスペースの拡張子、ファイルごとの容量、空きストレージに関するポリシーが適用されます。

## 期待される結果

固有の名前を付けたテスト用ルートが現在のワークスペースのルートに表示され、入れ子の階層が保持され、対応するサンプルをすべて開けます。大きなインポートを始める前に、スキップや失敗の理由を確認できます。

## 関連ガイド

- [クラウドアカウントを接続する](/integrations/connect-cloud-account)
- [プロバイダーのファイルを参照する](/integrations/cloud-import-browse-provider)
