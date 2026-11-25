---
{
  "articleId": "hc-n8n-list-files-node",
  "locale": "ja",
  "revision": 1,
  "title": "n8nでdosyaのファイルを一覧表示",
  "summary": "dosyaのワークスペースまたはフォルダーを1つ選び、並べ替え、件数、サブフォルダーのオプションを指定してファイルを一覧表示します。IDや、ページ単位で取得した出力フィールドを確認します。",
  "category": "integrations",
  "articleSlug": "n8n-list-files-node",
  "status": "published",
  "lastReviewed": "2026-11-08",
  "verification": "2026-10-14にapps/n8n/nodes/Dosya/Dosya.node.ts、apps/n8n/nodes/Dosya/actions.ts、apps/n8n/nodes/Dosya/methods.ts、apps/n8n/test/actions.test.mtsと照合してローカルで原文を確認しました。本番環境のファイル一覧は取得していません。",
  "related": [
    "hc-n8n-connect",
    "hc-n8n-workflow"
  ],
  "keywords": [
    "n8n ファイル一覧 ノード",
    "n8n ワークフロー 操作の詳細",
    "dosya ヘルプ",
    "クラウドストレージ 連携"
  ],
  "sourceRevision": 5,
  "sourceHash": "f37d61294622b5e5b235a1f7759375f48391c0f13411636d8657e11c790c216b"
}
---
dosyaノードの**File → Get Many**操作は、1つのワークスペースのルートまたは1つのフォルダーを一覧表示します。ファイル項目は階層のないストリームとして返されます。サブフォルダーを含めるよう指定した場合、それらはフォルダーのレコードとして返され、内容は再帰的に一覧表示されません。


<figure class="help-screenshot"><a class="workflow-map-link" href="/screenshots/n8n-list-files-node-help-workflow-2026-10-14.webp" data-light-href="/screenshots/n8n-list-files-node-help-workflow-2026-10-14.webp" data-dark-href="/screenshots/n8n-list-files-node-help-workflow-2026-10-14-dark.webp"><picture class="workflow-map"><source data-theme-source="dark" media="not all" srcset="/screenshots/n8n-list-files-node-help-workflow-2026-10-14-dark.webp" type="image/webp" /><img src="/screenshots/n8n-list-files-node-help-workflow-2026-10-14.webp" alt="File Get Manyの選択、取得件数の制限、サブフォルダーの要否、代表的な出力フィールドの確認までの4ステップの手順図。" width="1200" height="675" loading="lazy" decoding="async" /></picture></a><figcaption>File Get Manyの選択、取得件数の制限、サブフォルダーの要否、代表的な出力フィールドの確認までの4ステップの手順です。<a class="workflow-map-full" href="/screenshots/n8n-list-files-node-help-workflow-2026-10-14.webp" data-light-href="/screenshots/n8n-list-files-node-help-workflow-2026-10-14.webp" data-dark-href="/screenshots/n8n-list-files-node-help-workflow-2026-10-14-dark.webp">スクリーンショットを原寸大で開く</a>。</figcaption></figure>

## 手順

1. **dosya.dev**を追加し、**Resource: File**と**Operation: Get Many**を選択して、対象の**Workspace**を選択してください。
2. **Folder**を選択するか、**Workspace Root**のままにしてください。フォルダー選択画面には、末尾の名前が重複していても区別できるよう、`Clients / Acme / Final`のような完全なパスが表示されます。
3. 件数を制限してテストするには、**Return All**をオフのままにし、**Limit**を1以上に設定してください。標準値は50です。ノードは最大500件ずつAPIページを取得し、設定した上限で停止します。
4. **Options**の**Sort By**で、**Newest First**、**Oldest First**、**Name**、**Largest First**、**Smallest First**のいずれかを選択してください。
5. 後続の処理が`type: folder`を持つレコードを想定している場合にのみ、**Include Subfolders in Output**を有効にしてください。このオプションでは子フォルダーの内容はたどりません。
6. 1回実行し、代表的な`id`、`name`、`size`、`mime_type`、`extension`、`version`、`workspace_id`、`folder_id`、`created_at`、`updated_at`の値をdosyaと比較してください。

**Return All**を有効にすると、APIが最終ページを返すまでノードはファイルのページをたどります。APIは各ファイルページでサブフォルダーの全一覧を繰り返し返すため、サブフォルダーは最初の応答からのみ取得します。


<figure class="help-screenshot"><a href="/screenshots/n8n-integration-overview-2026-10-13.webp"><img src="/screenshots/n8n-integration-overview-2026-10-13.webp" alt="「n8nでdosyaのファイルを一覧表示」の参考画面：dosyaのn8n連携の概要ページ。" width="1200" height="630" loading="lazy" decoding="async" /></a><figcaption>「n8nでdosyaのファイルを一覧表示」の参考画面：dosyaのn8n連携の概要ページ。<a href="/screenshots/n8n-integration-overview-2026-10-13.webp">スクリーンショットを原寸大で開く</a>。</figcaption></figure>

## 実行結果

出力には選択したワークスペースのルートまたはフォルダーのファイルのみが、指定した順序で含まれます。Return Allが有効でなければ指定した上限で停止し、サブフォルダーを指定した場合は直下のサブフォルダーのレコードのみが含まれます。

選択範囲に表示可能なファイルがない場合、出力が空でも正常です。ワークスペースが未指定の場合はリクエスト前に拒否されます。アクセスできない場合は、認証情報のワークスペース固定、Full/Readスコープ、キーのオーナーのファイル閲覧権限を確認してください。

## 関連ガイド

- [dosyaをn8nに接続](/integrations/n8n-connect)
- [n8nワークフローを作成](/integrations/n8n-workflow)
