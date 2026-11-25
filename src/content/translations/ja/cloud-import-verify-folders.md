---
{
  "articleId": "hc-cloud-import-verify-folders",
  "locale": "ja",
  "revision": 1,
  "title": "インポートしたフォルダー構造を確認する",
  "summary": "統合された同名フォルダー、スキップされたオブジェクト、変換、ジョブ終了時の件数を含め、インポート元とdosyaの各確認箇所で階層を検証します。",
  "category": "integrations",
  "articleSlug": "cloud-import-verify-folders",
  "status": "published",
  "lastReviewed": "2026-11-08",
  "verification": "2026-10-14にapps/api/src/lib/cloud-import/discover.ts、apps/api/src/lib/cloud-import/discover-d1.ts、apps/api/src/lib/cloud-import/transfer.ts、apps/web/src/lib/cloud-import-toasts.tsを参照してコードをローカルで確認しました。「インポートしたフォルダー構造を確認する」の本番環境での動作は検証しておらず、この改訂版は公開待ちです。",
  "related": [
    "hc-cloud-import-connect",
    "hc-cloud-import-progress"
  ],
  "keywords": [
    "クラウドインポート フォルダー確認",
    "クラウドインポートの操作",
    "dosyaヘルプ",
    "クラウドストレージ連携"
  ],
  "sourceRevision": 5,
  "sourceHash": "a44337d0388b0d5c83d9b5bc8e2cdfac91da0be9c535ab52232af919d1b406ce"
}
---
プロバイダーのツリーをたどる間は合計が増えるため、検出中ではなく終了時の通知後にフォルダー構造を確認してください。最上位の件数だけを頼りにせず、深さの異なる複数の箇所を確認してください。

<figure class="help-screenshot"><a class="workflow-map-link" href="/screenshots/cloud-import-verify-folders-help-workflow-2026-10-14.webp" data-light-href="/screenshots/cloud-import-verify-folders-help-workflow-2026-10-14.webp" data-dark-href="/screenshots/cloud-import-verify-folders-help-workflow-2026-10-14-dark.webp"><picture class="workflow-map"><source data-theme-source="dark" media="not all" srcset="/screenshots/cloud-import-verify-folders-help-workflow-2026-10-14-dark.webp" type="image/webp" /><img src="/screenshots/cloud-import-verify-folders-help-workflow-2026-10-14.webp" alt="インポートしたフォルダー構造を確認する4段階の手順図。インポート元のルート、中間、最も深いフォルダーの確認箇所を記録し、終了時の完了、スキップ、失敗の合計を保存します。dosyaの3箇所をインポート元の名前と変換結果と比較し、各箇所でファイルを1件開いて転送内容を確認します。" width="1200" height="675" loading="lazy" decoding="async" /></picture></a><figcaption>手順図は「インポート元のルート、中間、最も深いフォルダーの確認箇所を記録する」から始まり、「各確認箇所でファイルを1件開き、転送内容を確認する」で終わります。<a class="workflow-map-full" href="/screenshots/cloud-import-verify-folders-help-workflow-2026-10-14.webp" data-light-href="/screenshots/cloud-import-verify-folders-help-workflow-2026-10-14.webp" data-dark-href="/screenshots/cloud-import-verify-folders-help-workflow-2026-10-14-dark.webp">スクリーンショットを原寸大で開く</a>。</figcaption></figure>

## 手順

1. インポート元で選択したルートと、ルート、中間フォルダー、確認対象となる最も深い階層の子項目数を記録してください。
2. **インポート完了**または別の終了通知を待ち、完了、スキップ、失敗の件数を保存してください。
3. 現在のdosyaワークスペースのルートを開き、選択した各リモートフォルダーと、作成または再利用された最上位フォルダーを照合してください。
4. インポートされたフォルダーの3つの確認箇所をたどり、名前、非対応によるスキップ、固有ドキュメントのエクスポート時の拡張子を比較してください。
5. 各確認箇所から少なくとも1件のファイルを開き、内容を確認してください。ファイル名が見えるだけでは転送の完全性は確認できません。
6. クラウドプロバイダーの接続を解除したりインポート元を削除したりする前に、インポート先に見つからないファイルについて、同名による競合やワークスペースのポリシーを調べてください。

選択したフォルダーは子孫が検出される前に対応付けられ、同じ親の下にある削除されていない同名フォルダーは再利用されます。プロバイダーの元のタイムスタンプは取得できる場合に保存されますが、Dropboxのフォルダーにはタイムスタンプがなく、直接選択されたルートの日付は送信されません。終了したジョブのカードはWeb UIに履歴として残りません。

## 期待される結果

確認したインポート元の各パスが意図したdosyaのフォルダーに対応し、対応するファイルを開けます。差異は変換、スキップ、競合、キャンセル、ポリシーによって説明できます。照合が完了するまでプロバイダーの接続は維持します。

## 関連ガイド

- [クラウドアカウントを接続する](/integrations/connect-cloud-account)
- [インポートを監視する](/integrations/import-progress)
