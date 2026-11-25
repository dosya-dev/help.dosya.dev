---
{
  "articleId": "hc-zapier-refresh-trigger-sample",
  "locale": "ja",
  "revision": 1,
  "title": "Zapierでdosyaトリガーのサンプルを更新する",
  "summary": "Zapier用に現在のdosyaファイルのサンプルを作成し、ワークスペースの限定的な走査を理解して、実際のトリガー範囲を変えずに項目を再マッピングします。",
  "category": "integrations",
  "articleSlug": "zapier-refresh-trigger-sample",
  "status": "published",
  "lastReviewed": "2026-11-09",
  "verification": "2026-10-14にapps/zapier/src/triggers/new-file.js、apps/zapier/src/lib/file-row.js、apps/zapier/src/lib/samples.js、apps/zapier/test/triggers.new-file.test.jsでローカルの実装を確認しました。このZapierのサンプル更新の本番動作は試しておらず、この改訂版は公開待ちです。",
  "related": [
    "hc-zapier-connect",
    "hc-zapier-troubleshoot"
  ],
  "keywords": [
    "Zapier トリガー サンプル 更新",
    "Zapier ワークフローの信頼性",
    "dosyaヘルプ",
    "クラウドストレージ連携"
  ],
  "sourceRevision": 5,
  "sourceHash": "6480726b7314009d8e3d228d5c9781777decc6ec4f24a2a93f7757440776d50a"
}
---
**New File**のテストは最近のファイル行を読み込みます。Webhookの配信を待つことや、ワークスペース全体を無制限に走査することはありません。取得処理は最初にルート、次に限られた数のフォルダーを確認し、実際のイベントと同じ項目構造を返します。

<figure class="help-screenshot"><a class="workflow-map-link" href="/screenshots/zapier-refresh-trigger-sample-help-workflow-2026-10-14.webp" data-light-href="/screenshots/zapier-refresh-trigger-sample-help-workflow-2026-10-14.webp" data-dark-href="/screenshots/zapier-refresh-trigger-sample-help-workflow-2026-10-14-dark.webp"><picture class="workflow-map"><source data-theme-source="dark" media="not all" srcset="/screenshots/zapier-refresh-trigger-sample-help-workflow-2026-10-14-dark.webp" type="image/webp" /><img src="/screenshots/zapier-refresh-trigger-sample-help-workflow-2026-10-14.webp" alt="トリガーのワークスペースの維持、ルートでの固有サンプル作成、更新されたファイルの選択、マッピング先操作でのFile ID確認を示す4つのパネル。" width="1200" height="675" loading="lazy" decoding="async" /></picture></a><figcaption>トリガーのワークスペースの維持、ルートでの固有サンプル作成、更新されたファイルの選択、マッピング先操作でのFile ID確認を示す4つのパネル。<a class="workflow-map-full" href="/screenshots/zapier-refresh-trigger-sample-help-workflow-2026-10-14.webp" data-light-href="/screenshots/zapier-refresh-trigger-sample-help-workflow-2026-10-14.webp" data-dark-href="/screenshots/zapier-refresh-trigger-sample-help-workflow-2026-10-14-dark.webp">スクリーンショットを原寸で開く</a>。</figcaption></figure>

## 手順

1. Zapがdosyaの**New File**と目的の**Workspace**を使用していることを確認してください。サンプルの更新だけでは保存されたワークスペースは変わらず、実際のWebhookも再作成されません。
2. 可能な場合はワークスペースのルートに小さく固有の名前のファイルを作成してください。ルートは最初に確認され、多数のフォルダーがある場合もサンプルを見つけやすい場所です。
3. フォルダー内に置く必要がある場合は、ワークスペースのツリーで早い段階に現れそうなフォルダーに置いてください。サンプル取得は最大12フォルダーを調べ、約25行を集めたら停止します。
4. Zapierのトリガーテストを再実行してください。取得処理は確認した場所ごとに最新ファイルを最大100件要求し、すべてのサンプルをバージョン1にする代わりに実際の`current_version`をマッピングします。
5. 新しい名前のサンプルを選び、スキーマが古い場合は後続の項目を再マッピングしてください。`file_id`、`folder_id`、`version`を確認してください。ルートのファイルは`folder_id: null`で正しい状態です。
6. 更新されたFile IDで後続テストを1回行ってから公開してください。公開済みステップが固定入力としてまだ依存していない場合に限り、後でテストファイルを削除してください。

新しいファイルがない場合、限定的な取得処理がそのフォルダーに到達しなかっただけかもしれません。ワークスペース内のあちこちにファイルを繰り返し作る代わりに、使い捨てサンプルをルートに移してください。

<figure class="help-screenshot"><a href="/screenshots/zapier-integration-overview-2026-10-13.webp"><img src="/screenshots/zapier-integration-overview-2026-10-13.webp" alt="Zapierのdosyaトリガーサンプル更新に関する参考画面。dosyaのZapier連携の概要。" width="1200" height="630" loading="lazy" decoding="async" /></a><figcaption>Zapierのdosyaトリガーサンプル更新に関する参考画面。dosyaのZapier連携の概要。<a href="/screenshots/zapier-integration-overview-2026-10-13.webp">スクリーンショットを原寸で開く</a>。</figcaption></figure>

## 期待される結果

エディターには実際のイベントと同じキーを持つ、現在の識別可能なdosyaサンプルが表示されます。サンプルのフォルダーとバージョンは正確で、実際のトリガーは以前選択したワークスペースに限定されたままです。

## 関連ガイド

- [dosyaをZapierに接続する](/integrations/zapier)
- [Zapierの問題を解決する](/troubleshooting/zapier)
