---
{
  "articleId": "hc-n8n-create-share-link",
  "locale": "ja",
  "revision": 1,
  "title": "dosyaの共有リンクを作成するn8nワークフローを構築",
  "summary": "前の処理で取得したdosyaの項目IDからn8nの共有ワークフローを作成し、管理できる入力1件でテストして、ネットワークの結果が不明な場合のリンクの重複を防ぎます。",
  "category": "integrations",
  "articleSlug": "n8n-create-share-link",
  "status": "published",
  "lastReviewed": "2026-11-08",
  "verification": "2026-10-14にapps/n8n/examples/02-store-and-share-pdf.json、apps/n8n/nodes/Dosya/actions.ts、apps/n8n/nodes/Dosya/transport.ts、apps/n8n/test/actions.test.mts、apps/api/src/lib/share/create.tsのコードをローカルで確認しました。「dosyaの共有リンクを作成するn8nワークフローを構築」の本番動作は確認していません。この改訂版は公開待ちです。",
  "related": [
    "hc-n8n-create-share-link-node",
    "hc-n8n-connect"
  ],
  "keywords": [
    "n8n 共有リンク作成",
    "n8n 共有リンク ワークフロー",
    "dosya n8n連携",
    "n8n クラウドファイル共有"
  ],
  "sourceRevision": 5,
  "sourceHash": "d1c6c329f9f8f6a7873ad0fca204977cc98acf0675272dbc9acf83887f58b32d"
}
---
n8nの共有ワークフローでは、dosyaの項目を受け取るか作成し、その固定IDを**Share Link → Create**に渡して、返されたURLを使用します。共有のステップはアクセス権を作成しますが、それ自体ではデータのアップロードや受信者への通知は行いません。


<figure class="help-screenshot"><a class="workflow-map-link" href="/screenshots/n8n-create-share-link-help-workflow-2026-10-14.webp" data-light-href="/screenshots/n8n-create-share-link-help-workflow-2026-10-14.webp" data-dark-href="/screenshots/n8n-create-share-link-help-workflow-2026-10-14-dark.webp"><picture class="workflow-map"><source data-theme-source="dark" media="not all" srcset="/screenshots/n8n-create-share-link-help-workflow-2026-10-14-dark.webp" type="image/webp" /><img src="/screenshots/n8n-create-share-link-help-workflow-2026-10-14.webp" alt="前の処理で取得したdosya IDの割り当て、リンクオプションの設定、手動テスト1回の実行、サインアウトした状態での結果確認という4段階の手順。" width="1200" height="675" loading="lazy" decoding="async" /></picture></a><figcaption>前の処理で取得したdosya IDの割り当て、リンクオプションの設定、手動テスト1回の実行、サインアウトした状態での結果確認という4段階の手順。<a class="workflow-map-full" href="/screenshots/n8n-create-share-link-help-workflow-2026-10-14.webp" data-light-href="/screenshots/n8n-create-share-link-help-workflow-2026-10-14.webp" data-dark-href="/screenshots/n8n-create-share-link-help-workflow-2026-10-14-dark.webp">スクリーンショットを原寸で開く</a>。</figcaption></figure>

## 手順

1. 機密性のない項目1件から始めてください。アップロードしたファイルには直前のdosyaノードの`id`を使用し、フォルダーにはその`fld_…`出力を保持してください。
2. **Create Share Link**を追加し、**Share Link → Create**を選択してください。エディターの古いサンプルを選ぶ代わりに、IDで対象を割り当ててください。
3. 実際の受信者に合わせて**Access Code**、**Expires In Days**、**View Only**を設定してください。アクセスコードは8文字以上にし、`0`日をワークスペースの標準値として扱ってください。
4. 後続の配信処理には返された`url`のみを接続してください。後でリンクを管理できるように`id`を保持し、受信者に期限を知らせる必要がある場合は`expires_at`も保持してください。
5. 手動テストを1回実行してください。テストが成功すると実際に有効なリンクが作成されます。テストを繰り返し実行せず、ワークフローを無効にしてもリンクが削除されるとは考えないでください。
6. サインアウトした状態でリンクを確認し、ワークフローを有効にしてください。最初の本番実行を監視し、入力1件から目的のリンクが1件作成されたことを確認してから処理量を増やしてください。

同梱の**Store and share a PDF**の例では、Uploadノードに続いてCreate Share Linkを実行し、`file_id`、`name`、`share_url`、`expires_at`を返します。URLを誰かに届ける必要がある場合は、メールまたはWebhook応答を別途追加してください。


## 実行結果

受け付けられた各入力が意図したdosyaの対象に対応し、設定された実効アクセス権を持つ公開URLが1件生成され、検証されます。ワークフローの配信ステップは、作成が成功した後にのみそのURLを受け取ります。

429の場合、待機時間が30秒以下なら、ノードは合計最大3回の試行の範囲で自動的に再試行します。タイムアウト、502、503、504の後は、最初のリクエストですでにリンクが作成されている可能性があるため、共有リンクの作成を自動で再実行しません。手動で再試行する前にdosyaを確認してください。

## 関連ガイド

- [n8nの共有リンクノードを設定する](/integrations/n8n-create-share-link-node)
- [n8nを接続する](/integrations/n8n-connect)
