---
{
  "articleId": "hc-n8n-connect",
  "locale": "ja",
  "revision": 1,
  "title": "dosyaをn8nに接続",
  "summary": "ファイルの自動化を有効にする前に、最新のdosyaコミュニティノードをインストールし、専用のREST認証情報を設定してワークスペースへのアクセスを確認します。",
  "category": "integrations",
  "articleSlug": "n8n-connect",
  "status": "published",
  "lastReviewed": "2026-11-08",
  "verification": "2026-10-14にapps/n8n/package.json、apps/n8n/README.md、apps/n8n/credentials/DosyaApi.credentials.ts、apps/n8n/nodes/Dosya/Dosya.node.ts、apps/n8n/nodes/Dosya/methods.ts、apps/n8n/nodes/Dosya/transport.ts、apps/n8n/test/package.test.mts、apps/n8n/test/actions.test.mts、apps/n8n/test/transport.test.mts、apps/api/src/lib/access/rest-scope.ts、apps/api/src/lib/plans.ts、apps/api/src/lib/kv-cache.ts、apps/api/src/pages/api/me/api-keys/index.ts、apps/api/src/pages/api/me/api-keys/[id].tsと照合してローカルで原文を確認しました。パッケージの仕様、モックリクエスト、APIキーのキャッシュ無効化をローカルで確認しました。公開レジストリでの提供状況、本番n8nインスタンス、稼働中のdosya APIには問い合わせていません。",
  "related": [
    "hc-api-key-scopes",
    "hc-zapier-connect"
  ],
  "keywords": [
    "n8n dosya",
    "n8n 認証情報",
    "n8n ノード",
    "ファイル アップロード"
  ],
  "sourceRevision": 6,
  "sourceHash": "e85eed11a23be8f11e4d33ba869d3aedd69500b1683553398ea6da17a44137bf"
}
---
`n8n-nodes-dosya`コミュニティパッケージはREST APIを通じてn8nをdosyaに接続します。ファイルのアップロード、ダウンロード、一覧表示、フォルダーの作成または再利用、ファイルやフォルダーの共有リンクの作成ができます。

<figure class="help-screenshot"><a class="workflow-map-link" href="/screenshots/n8n-connect-workflow-map-2026-10-14.webp" data-light-href="/screenshots/n8n-connect-workflow-map-2026-10-14.webp" data-dark-href="/screenshots/n8n-connect-workflow-map-2026-10-14-dark.webp"><picture class="workflow-map"><source data-theme-source="dark" media="not all" srcset="/screenshots/n8n-connect-workflow-map-2026-10-14-dark.webp" type="image/webp" /><img src="/screenshots/n8n-connect-workflow-map-2026-10-14.webp" alt="コミュニティノードのインストール、dosya RESTキーの作成、認証情報の検証、制限されたワークスペースのテストを示すn8n接続図。" width="1200" height="675" loading="lazy" decoding="async" /></picture></a><figcaption>n8nにパッケージをインストールし、専用のdosya認証情報を保存して、安全な操作でアクセスできるワークスペースの範囲を確認してください。<a class="workflow-map-full" href="/screenshots/n8n-connect-workflow-map-2026-10-14.webp" data-light-href="/screenshots/n8n-connect-workflow-map-2026-10-14.webp" data-dark-href="/screenshots/n8n-connect-workflow-map-2026-10-14-dark.webp">スクリーンショットを原寸大で開く</a>。</figcaption></figure>

## 要件と制限

- リポジトリのパッケージは`n8n-nodes-dosya`バージョン**0.1.1**です。互換対象はn8n **2.42**とNode.js **22**です。コミュニティノードをインストールできるかどうかは、n8nのデプロイポリシーによって異なります。
- ノードにはdosyaのパスワードではなくAPIキーを使います。現在の5つの操作すべてで**フルアクセス**を使い、**REST API**プロトコルを含め、**フォルダーへのアクセス**を未設定のままにしてください。ワークスペースの固定に対応しています。
- キーのオーナーのワークスペースへの参加状態とロールは引き続き適用されます。フルアクセスのスコープでも、メンバーに許可されていない操作はできません。
- 現在の操作は**File: Upload**、**File: Download**、**File: Get Many**、**Folder: Create**、**Share Link: Create**です。このリリースにはdosyaのトリガー、削除、移動、名前変更、同期、ファイルリクエストの操作はありません。
- プランとワークスペースの制限はdosyaによって適用されます。原文上のFreeプランの標準値はストレージ**5 GB**、毎日の送信量**100 GB**、有効な共有リンクは最大**5件**、共有の有効期限は最長**7日**です。ワークスペースやファイルごとの上限はさらに厳しい場合があります。

## 手順

1. コミュニティパッケージを許可するセルフホストのn8nインスタンスで、**Settings → Community Nodes → Install**を開いてください。
2. `n8n-nodes-dosya`を入力し、インストールを確定してください。インストール後、ノード選択画面に**dosya.dev**、認証情報の選択画面に**dosya.dev API**が表示されます。
3. dosyaで**プロフィール → API（APIキー） → API：APIキーを作成**を開いてください。このn8nインスタンスが分かる名前をキーに付け、**フルアクセス**を選択し、**プロトコル**を**REST API**に制限します。必要に応じて1つのワークスペースに固定します。
4. キーを生成し、一度だけ表示されるシークレットをコピーしてください。フォルダーアンカーは追加しないでください。APIはWebDAVとS3以外ではフォルダーアンカー付きキーを拒否します。
5. n8nで**dosya.dev API**認証情報を作成し、**API Key**にトークンを入力してください。保存時に`GET https://api.dosya.dev/api/me`に対してテストされます。
6. 一時的なワークフローを作成し、**dosya.dev**ノードを追加してください。保存した認証情報を選び、**Resource**に**File**、**Operation**に**Get Many**を選択します。
7. **Workspace**で**From List**を使い、目的の名前を選択してください。**Folder**で**Workspace Root**を選び、**Return All**をオフのままにして、**Limit**に`1`などの小さい値を設定します。
8. ノードを実行してください。書き込み操作を追加する前に、返された`workspace_id`、`folder_id`、`id`、`name`、`type`を、想定した安全な項目と比較します。

<figure class="help-screenshot"><a href="/screenshots/zapier-setup-2026-10-10.webp"><img src="/screenshots/zapier-setup-2026-10-10.webp" alt="dosyaのZapier設定ページと、別途行うn8nコミュニティノードのインストールおよび認証情報の設定手順。" width="1160" height="800" loading="lazy" decoding="async" /></a><figcaption>Zapierはこのdosya連携ページを使います。n8nはCommunity Nodesからインストールし、上記の**dosya.dev API**認証情報で認証します。<a href="/screenshots/zapier-setup-2026-10-10.webp">スクリーンショットを原寸大で開く</a>。</figcaption></figure>

## 実行結果

認証情報のテストに合格し、試行した**Get Many**の実行では、選択したルートから指定した上限以下の項目が返されます。ノードが受け取るのは、キーのオーナーが固定されたワークスペースとロールの範囲内でアクセスできるリソースのみです。

リソースロケーターは**From List**と**By ID**に対応しています。ワークスペースIDは`ws_`、フォルダーIDは`fld_`、ファイルIDは`file_`で始まります。フォルダーの選択肢には`Clients / Acme / Final`のようなパスが表示されます。ファイル検索では、文字を入力しない場合はルートの最新ファイルが一覧表示され、文字を入力すると選択したワークスペース全体を**50件**ずつ検索します。

## 接続できない場合

- **dosya.dev did not accept the API key**は、トークンが不完全、期限切れ、または無効化されている可能性を示します。保存されたn8n認証情報を有効な一度限りのシークレットに置き換えてください。
- **This key is read-only. Uploads, folders and share links need a key with Full access scope.**は、`GET /api/me`で認証できても、読み取り専用キーの認証情報テストで表示されます。
- **api surface**に言及する`403`は、キーがRESTを含まないことを示します。**REST API**を含むキーを生成してください。
- キーが**anchored at a folder**と示す`403`が表示された場合、フォルダーアンカーのないキーに置き換えてください。対象フォルダーはノードで選択します。
- **No workspace selected**はn8nの検証エラーです。一覧から選ぶか、`ws_…`識別子を入力してください。
- ワークスペースが表示されない場合、キーが別のワークスペースに固定されているか、オーナーがメンバーではない可能性があります。認証情報のテストに成功しても、すべてのワークスペースにアクセスできるとは限りません。
- クライアントは`Retry-After`が**30秒以下**の場合、`429`を最大**3回**試行します。待機時間がそれより長い場合、ジョブを通知なく待たせる代わりに実行へ報告します。

n8nパッケージを削除してもdosyaキーは無効化されません。無効化は取り消せませんが、キャッシュ済みの検証成功結果は最大**5分**受け付けられる場合があります。ローテーション前に影響を受けるワークフローを洗い出し、その期間が過ぎてから再テストしてください。

## 関連ガイド

- [APIキーの権限を選択](/developers/api-key-scopes)
- [Zapierを接続](/integrations/zapier)
