---
{
  "articleId": "hc-zapier-new-file-trigger",
  "locale": "ja",
  "revision": 1,
  "title": "Zapierでdosyaの新規ファイルトリガーを使う",
  "summary": "必要なキーとワークスペースでZapierのdosya New Fileトリガーを設定し、現在のサンプルを1つテストして、通常のバージョンアップロードを除外します。",
  "category": "integrations",
  "articleSlug": "zapier-new-file-trigger",
  "status": "published",
  "lastReviewed": "2026-11-09",
  "verification": "2026-10-14にapps/zapier/src/authentication.js、apps/zapier/src/triggers/new-file.js、apps/zapier/src/lib/hooks.js、apps/zapier/src/lib/file-row.js、apps/zapier/test/acceptance.dedupe.test.jsでローカルの実装を確認しました。このZapierの手順の本番動作は試しておらず、この改訂版は公開待ちです。",
  "related": [
    "hc-zapier-connect",
    "hc-n8n-connect"
  ],
  "keywords": [
    "Zapier 新規ファイル トリガー",
    "Zapierとn8nの自動化",
    "dosyaヘルプ",
    "クラウドストレージ連携"
  ],
  "sourceRevision": 5,
  "sourceHash": "8d1b509642f8e3327b71d72f60230554c72d29506b298bd8d8a972265df4678e"
}
---
**New File**は指定必須のワークスペースについて、1つのZapのWebhookを`file.uploaded`イベントに登録します。新規ファイルレコードのみを返し、既存ファイルの新しいバージョンを作るアップロードは意図的に無視します。

<figure class="help-screenshot"><a class="workflow-map-link" href="/screenshots/zapier-new-file-trigger-help-workflow-2026-10-14.webp" data-light-href="/screenshots/zapier-new-file-trigger-help-workflow-2026-10-14.webp" data-dark-href="/screenshots/zapier-new-file-trigger-help-workflow-2026-10-14-dark.webp"><picture class="workflow-map"><source data-theme-source="dark" media="not all" srcset="/screenshots/zapier-new-file-trigger-help-workflow-2026-10-14-dark.webp" type="image/webp" /><img src="/screenshots/zapier-new-file-trigger-help-workflow-2026-10-14.webp" alt="フォルダー制限のないフルアクセスキーの接続、ワークスペースWebhookの作成、本当に新しいファイルのアップロード、公開前のトリガー項目の確認を示す4つのパネル。" width="1200" height="675" loading="lazy" decoding="async" /></picture></a><figcaption>フォルダー制限のないフルアクセスキーの接続、ワークスペースWebhookの作成、本当に新しいファイルのアップロード、公開前のトリガー項目の確認を示す4つのパネル。<a class="workflow-map-full" href="/screenshots/zapier-new-file-trigger-help-workflow-2026-10-14.webp" data-light-href="/screenshots/zapier-new-file-trigger-help-workflow-2026-10-14.webp" data-dark-href="/screenshots/zapier-new-file-trigger-help-workflow-2026-10-14-dark.webp">スクリーンショットを原寸で開く</a>。</figcaption></figure>

## 手順

1. `https://app.dosya.dev/profile/api`で**full**のdosya APIキーを作成してください。RESTはフォルダーに制限されたキーを拒否するため、フォルダー制限を設定しないでください。アクセス範囲を狭める必要がある場合はキーを1つのワークスペースに限定してください。
2. Zapierでdosyaの**New File**トリガーを追加し、そのキーを接続してください。接続テストは現在のユーザーエンドポイントを呼び出し、Zapを有効にする前に`full`以外の権限を拒否します。
3. **Workspace**を選択してください。登録時にこのZapとイベント用のWebhookエンドポイントが1つ作成され、ZapierがIDを提供した場合は`Zapier (Zap <id>)`と命名されます。
4. 選択したワークスペースに新しい機密でないファイルを1つアップロードしてください。`is_new_version: true`の配信はトリガー項目を返さないため、このテストで既存ファイルを上書きしないでください。
5. Zapierのトリガーテストでサンプルを読み込んでください。サンプル取得はワークスペースのルートを一覧し、次に最近の行を約25件見つけるまで最大12フォルダーを調べます。非常に大きいワークスペースは意図的にすべて走査されません。
6. **File ID**、**File name**、**Size in bytes**、**Folder ID**、**Version**を確認してからZapを公開してください。Zapierが保存済みWebhookエンドポイントを削除できるよう、停止するときは通常の手順でオフにしてください。

登録解除で**Cannot unsubscribe: no dosya webhook endpoint id was stored for this Zap**と表示された場合、アプリは後処理が成功したふりをしません。Webhookの上限に対してエンドポイントが残らないよう、古い接続の問題を解決してください。

<figure class="help-screenshot"><a href="/screenshots/zapier-integration-overview-2026-10-13.webp"><img src="/screenshots/zapier-integration-overview-2026-10-13.webp" alt="dosyaのZapier新規ファイルトリガーに関する参考画面。dosyaのZapier連携の概要。" width="1200" height="630" loading="lazy" decoding="async" /></a><figcaption>dosyaのZapier新規ファイルトリガーに関する参考画面。dosyaのZapier連携の概要。<a href="/screenshots/zapier-integration-overview-2026-10-13.webp">スクリーンショットを原寸で開く</a>。</figcaption></figure>

## 期待される結果

選択したワークスペースに新しく作成されたファイル1件から、`id`と`file_id`が安定したファイルIDであるトリガー項目が1件生成されます。新しいバージョンは無視され、同じイベントの再配信には同じ`id`が使用されるためZapierで重複排除できます。

## 関連ガイド

- [Zapierを接続する](/integrations/zapier)
- [n8nを接続する](/integrations/n8n-connect)
