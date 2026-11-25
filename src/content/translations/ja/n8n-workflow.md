---
{
  "articleId": "hc-n8n-workflow",
  "locale": "ja",
  "revision": 1,
  "title": "安全なn8nファイルワークフローを作成する",
  "summary": "実際のノードラベルを使ってdosyaの操作を1つ設定し、返されたファイルデータをテストします。アップロードのバージョン、再試行のタイミング、共有リンクの重複にも対応します。",
  "category": "integrations",
  "articleSlug": "n8n-workflow",
  "status": "published",
  "lastReviewed": "2026-11-08",
  "verification": "2026-10-14にapps/n8n/nodes/Dosya/Dosya.node.ts、apps/n8n/nodes/Dosya/actions.ts、apps/n8n/nodes/Dosya/methods.ts、apps/n8n/nodes/Dosya/transport.ts、apps/n8n/test/actions.test.mts、apps/n8n/test/transport.test.mts、apps/n8n/examples/01-archive-gmail-attachments.json、apps/n8n/examples/02-store-and-share-pdf.json、apps/n8n/examples/03-create-client-folder.json、apps/n8n/README.mdと照合して実装をローカルで確認しました。ノードの動作とモックHTTPテストをローカルで確認しました。ワークフローは有効化しておらず、本番環境のファイルや共有リンクも作成していません。",
  "related": [
    "hc-n8n-connect",
    "hc-webhook-events",
    "hc-upload-files"
  ],
  "keywords": [
    "n8nワークフロー",
    "ファイル自動化",
    "n8nアップロード",
    "ファイルアップロード"
  ],
  "sourceRevision": 6,
  "sourceHash": "54985d53004fb4f869e195055a9099d5ec502b6080774bd1f1d51e7a120b8f31"
}
---
明確に指定した1つの操作を中心にdosyaのワークフローを作成し、有効化する前に手動実行の結果を確認してください。コミュニティノードにはアクションがありますが、dosyaのトリガーはないため、ワークフローはn8nのトリガーまたは前段のアプリケーションから開始します。

<figure class="help-screenshot"><a class="workflow-map-link" href="/screenshots/n8n-workflow-workflow-map-2026-10-14.webp" data-light-href="/screenshots/n8n-workflow-workflow-map-2026-10-14.webp" data-dark-href="/screenshots/n8n-workflow-workflow-map-2026-10-14-dark.webp"><picture class="workflow-map"><source data-theme-source="dark" media="not all" srcset="/screenshots/n8n-workflow-workflow-map-2026-10-14-dark.webp" type="image/webp" /><img src="/screenshots/n8n-workflow-workflow-map-2026-10-14.webp" alt="トリガーの出力とdosyaの対象選択から、手動実行、出力の確認、有効化までを示す安全なn8nファイル自動化の手順図。" width="1200" height="675" loading="lazy" decoding="async" /></picture></a><figcaption>トリガーを無人で実行させる前に、使い捨ての入力を1件使ってバイナリフィールドの対応付け、対象先、副作用を確認してください。<a class="workflow-map-full" href="/screenshots/n8n-workflow-workflow-map-2026-10-14.webp" data-light-href="/screenshots/n8n-workflow-workflow-map-2026-10-14.webp" data-dark-href="/screenshots/n8n-workflow-workflow-map-2026-10-14-dark.webp">スクリーンショットを原寸大で開く</a>。</figcaption></figure>

## 操作を選ぶ

| リソースと操作 | 入力と効果 |
| --- | --- |
| **File → Upload** | 入力されたバイナリフィールドを読み取り、選択した**Workspace**と**Folder**に保存します。フィールドの初期値は`data`です。そのフォルダーに同名ファイルがある場合は新しいバージョンになります。 |
| **File → Download** | 選択または対応付けられたファイルIDを使い、後続のノード用にバイトデータを**Output Data Field Name**に書き込みます。 |
| **File → Get Many** | フォルダーまたは**Workspace Root**の一覧を取得します。**Return All**は結果をページごとに取得します。それ以外の場合、**Limit**の初期値は`50`です。 |
| **Folder → Create** | **Parent Folder**の下に指定名のフォルダーを作成するか、既存のフォルダーを返します。スラッシュの置換を選ぶと、`A/B`のような名前を1つのフォルダー名として扱えます。 |
| **Share Link → Create** | ファイルまたはフォルダーの新しい公開リンクを作成します。有効期限、**8文字以上**のアクセスコード、**View Only**を設定できます。呼び出しが成功するたびに別のリンクが作成されます。 |

固定の対象先を設定するときは**From List**を使ってください。前のノードがIDを渡す場合は**By ID**または式を使ってください。IDは表示名より安定しています。

## 手順

1. n8nワークフローを作成し、手動トリガーまたはアプリ固有のトリガーを追加してください。使い捨ての項目を1件取得し、そのJSONとバイナリの各フィールドを表示してください。
2. **dosya.dev**を追加し、目的の**Resource**と**Operation**を選んでから、専用の**dosya.dev API**認証情報を選択してください。
3. **Workspace**と対象先の**Folder**を選択してください。フォルダーの値が空または**Workspace Root**の場合、最上位が対象になります。ダウンロードと共有のアクションでは、対応付けられた対象IDがあれば十分です。**Workspace**は選択画面を参照する場合にのみ使います。
4. **Upload**では、前のノードの**Binary**タブを確認し、そのフィールド名を**Input Data Field Name**に入力してください。一般的な値には`data`や、`attachment_0`のようなGmail添付ファイル名があります。入力元の名前をそのまま使うには**File Name**を空欄にし、変更する場合は意図した名前を対応付けてください。
5. dosyaノードだけを実行してください。後続の手順を接続する前に出力を確認してください。アップロードは`id`、`name`、`size`、`mime_type`、`version`、`is_new_version`、`workspace_id`、`folder_id`、`created_at`、`hash_verified`、`deduplicated`、`upload_method`を返します。
6. 拒否された操作に対応する分岐またはエラーワークフローを追加してください。エラーメッセージに認証情報やファイル内容を含めず、HTTPステータス、dosyaのメッセージ、n8nの実行IDを保持してください。
7. 以下の副作用に関するルールを確認してから、同じ入力をもう一度テストしてください。目的のdosyaフォルダーで結果を確認し、ワークフローを有効化してください。

<figure class="help-screenshot"><a href="/screenshots/zapier-setup-2026-10-10.webp"><img src="/screenshots/zapier-setup-2026-10-10.webp" alt="dosyaのZapier設定画面と、n8nのdosyaノード内で使うResourceおよびOperationの操作欄の対比。" width="1160" height="800" loading="lazy" decoding="async" /></a><figcaption>このスクリーンショットはZapierの画面です。n8nのエディターで**dosya.dev**ノードを使ってワークフローを作成し、実行記録でノードの出力を確認してください。<a href="/screenshots/zapier-setup-2026-10-10.webp">スクリーンショットを原寸大で開く</a>。</figcaption></figure>

## 結果

手動実行では選択した対象先だけが変更され、後続の手順で対応付けられるIDが返されます。アップロードの場合、`hash_verified: true`は指定したSHA-256がdosyaで一致したことを示します。`is_new_version: true`は同名のバージョンを示し、`deduplicated: true`はその実行内で冪等なリクエストが再実行されたことを示します。

フォルダー作成では、同名の既存フォルダーが再利用された場合に`created: false`が返されます。共有の作成では`url`、`target_type`、`target_id`、`expires_at`、`view_only`、`access_code_required`、`access_mode`、`created_at`が返されます。返されたリンクは対象と制限を確認してから送信してください。

## タイミング、再試行、繰り返しの影響

- **50 MiB**（**52,428,800バイト**）以下のファイルは、チェックサム付きの1回のアップロードリクエストを使い、アップロードのタイムアウトは**10分**です。それより大きいファイルは**10 MiB**（**10,485,760バイト**）のパートに分割され、すべてのパートが成功してから完了処理が行われます。
- 通常のリクエストのタイムアウトは**60秒**です。`429`の場合、ノードは`Retry-After`に従って最大**30秒**待ち、**合計3回**の試行後に停止します。
- 短期間有効な署名付きダウンロードURLのリクエストを含む認証情報付きの読み取り、フォルダー作成、アップロードパートは、接続の切断または`502`、`503`、`504`の際に再試行される場合があります。その署名付きURLからの別のバイト取得はタイムアウトが**10分**で、内部再試行はありません。原因を確認してからノードを再実行してください。フォルダー作成はサーバーが同名の既存フォルダーを再利用するため、繰り返しても安全です。
- 1回のリクエストによるアップロードには、実行、ノード、対象先、ファイル名、内容から生成された冪等性キーが付与されます。同じ実行内でn8nの**Retry On Fail**を使うと、二重に書き込まずに完了済みのアップロードを受け取れる場合があります。
- **Create Share Link**は結果が不明なネットワーク障害の後には再試行されません。再実行すると2つ目の有効なリンクが作成される可能性があるため、先にdosyaを確認してください。
- ワークフロー全体を再実行すると新しい実行になります。同名ファイルの再アップロードは別のバージョンになり、共有手順の再実行では別のURLが作成されます。

有効化すると、以後のトリガーイベントは外部に影響を及ぼします。アップロードやフォルダーの作成は共有ワークスペースの状態を変更する場合があります。共有URLは期限切れまたは取り消しまで受信者が開くことができます。ワークフローを無効化すると新しいn8nの実行は停止しますが、作成済みのファイル、バージョン、フォルダー、リンクは削除されません。

## よくある問題

- **No workspace selected**、**No file selected**、または**No folder selected**は、必須の資源ロケーターが空の値になったことを示します。失敗した項目を使って式を確認してください。
- **The folder name is empty**は、名前または式に使用できる部分がなかったことを示します。
- **The access code is shorter than 8 characters**は共有リクエスト前に検証されます。受信者用コードを長くしてください。
- `401`は**dosya.dev did not accept the API key**になります。期限切れ、取り消し済み、または入力を誤った認証情報を交換してください。
- `403`には、キーのスコープ、メンバーの権限、ワークスペースの固定、または未対応のフォルダーアンカーが示される場合があります。すべての制限を緩めるのではなく、サーバーの具体的なメッセージに従ってください。
- `404`は、IDの誤り、項目の削除またはゴミ箱への移動、キーから参照できない状態を意味する場合があります。
- `413`は、ファイルがプラン、ワークスペース、またはAPIキーのファイル単位の上限を超えていることを示します。ストレージ上限のエラーでは、オーナーに請求画面を、またはワークスペースの管理者に設定済みの上限を確認するよう案内します。

## 関連ガイド

- [n8nを接続する](/integrations/n8n-connect)
- [Webhookイベントを選ぶ](/developers/webhook-events)
- [ファイルをアップロードする](/uploading/files-and-folders)
