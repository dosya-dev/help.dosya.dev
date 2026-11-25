---
{
  "articleId": "hc-n8n-create-share-link-node",
  "locale": "ja",
  "revision": 1,
  "title": "n8nでdosyaの共有リンクを作成",
  "summary": "ファイルまたはフォルダーに対するdosyaのShare Link Create操作を設定し、有効期限とアクセスのオプションを指定して、返された公開リンクのフィールドを確認します。",
  "category": "integrations",
  "articleSlug": "n8n-create-share-link-node",
  "status": "published",
  "lastReviewed": "2026-11-08",
  "verification": "2026-10-14にapps/n8n/nodes/Dosya/Dosya.node.ts、apps/n8n/nodes/Dosya/actions.ts、apps/n8n/nodes/Dosya/transport.ts、apps/n8n/test/actions.test.mts、apps/api/src/lib/share/create.tsのコードをローカルで確認しました。本番環境でリンクを作成したりn8nを実行したりしていません。",
  "related": [
    "hc-n8n-connect",
    "hc-n8n-workflow"
  ],
  "keywords": [
    "n8n 共有リンク作成ノード",
    "n8n ワークフロー操作の詳細",
    "dosyaヘルプ",
    "クラウドストレージ連携"
  ],
  "sourceRevision": 5,
  "sourceHash": "473211d190316f5661a7d03d856e0a72cdadb75a7e7766e601cc32769d4e43e3"
}
---
**dosya.dev**コミュニティノードで**Resource: Share Link**と**Operation: Create**を使用してください。実行が成功するたびに新しい公開リンクが作成されるため、管理できる項目1件でテストし、再試行を有効にする前に返されたレコードを確認してください。


<figure class="help-screenshot"><a class="workflow-map-link" href="/screenshots/n8n-create-share-link-node-help-workflow-2026-10-14.webp" data-light-href="/screenshots/n8n-create-share-link-node-help-workflow-2026-10-14.webp" data-dark-href="/screenshots/n8n-create-share-link-node-help-workflow-2026-10-14-dark.webp"><picture class="workflow-map"><source data-theme-source="dark" media="not all" srcset="/screenshots/n8n-create-share-link-node-help-workflow-2026-10-14-dark.webp" type="image/webp" /><img src="/screenshots/n8n-create-share-link-node-help-workflow-2026-10-14.webp" alt="Share Link Createの追加、固定された項目IDの割り当て、有効期限とView Onlyの設定、返されたURLをサインアウトした状態でテストという4段階の手順。" width="1200" height="675" loading="lazy" decoding="async" /></picture></a><figcaption>Share Link Createの追加、固定された項目IDの割り当て、有効期限とView Onlyの設定、返されたURLをサインアウトした状態でテストという4段階の手順。<a class="workflow-map-full" href="/screenshots/n8n-create-share-link-node-help-workflow-2026-10-14.webp" data-light-href="/screenshots/n8n-create-share-link-node-help-workflow-2026-10-14.webp" data-dark-href="/screenshots/n8n-create-share-link-node-help-workflow-2026-10-14-dark.webp">スクリーンショットを原寸で開く</a>。</figcaption></figure>

## 手順

1. **Share Link → Create**用の**dosya.dev**ノードを追加し、テスト済みの**dosya.dev API**認証情報を選択してください。
2. **Share**で**File**または**Folder**を選択してください。前のノードから`file_…`または`fld_…`のIDを割り当ててください。IDを直接入力する場合、**Workspace**は省略でき、一覧の選択肢の範囲を絞る目的にのみ使われます。
3. **Options**を開いてください。必要に応じて**Access Code**を8文字以上に設定してください。この受信者用コードはdosyaのアカウントパスワードではありません。
4. **Expires In Days**を設定してください。`0`では値が省略され、ワークスペースの標準値が使われます。無料プランのリンクの上限は7日です。ダウンロードせずにプレビューできるよう要求するには**View Only**を有効にしてください。
5. ノードを1回実行し、`id`、`url`、`target_type`、`target_id`、`expires_at`、`view_only`、`access_code_required`、`access_mode`、`created_at`を確認してください。
6. サインアウトしたブラウザで`url`を開き、コードを設定した場合は入力して、URLを別のノードに渡す前に目的のファイルまたはフォルダーを確認してください。

ワークスペースのロールで共有リンクの作成が許可されており、キーにフルアクセス権限が必要です。フォルダーに固定されたキーはRESTでは拒否され、WebDAVまたはS3でのみ使用できます。無料アカウントで有効にできる共有リンクは5件までです。APIが`share_free_link_limit`を返した場合は、新しいリンクを作成する前に既存のリンクを取り消すか、期限切れになるまで待ってください。


<figure class="help-screenshot"><a href="/screenshots/n8n-integration-overview-2026-10-13.webp"><img src="/screenshots/n8n-integration-overview-2026-10-13.webp" alt="「n8nでdosyaの共有リンクを作成」の参照画面であるdosyaのn8n連携概要ページ。" width="1200" height="630" loading="lazy" decoding="async" /></a><figcaption>「n8nでdosyaの共有リンクを作成」の参照画面であるdosyaのn8n連携概要ページ。<a href="/screenshots/n8n-integration-overview-2026-10-13.webp">スクリーンショットを原寸で開く</a>。</figcaption></figure>

## 実行結果

目的の対象について、サーバーが作成したリンクのレコードが1件返されます。有効期限とアクセスに関するフィールドも含まれます。公開リンクのテストではそのファイルまたはフォルダーにのみアクセスでき、通常のワークフロー出力にAPIキーやアクセスコードは公開されません。

アクセスコードが8文字未満の場合は、リクエスト前の検証で**The access code is shorter than 8 characters**と表示されます。**No folder selected**は、Folderの対象がルートまたは空として解決されたことを意味します。**Could not reach dosya.dev**の後は、リンク作成後に結果が不明な応答が届いた可能性があるため、まず既存のリンクを確認してください。

## 関連ガイド

- [dosyaをn8nに接続する](/integrations/n8n-connect)
- [n8nワークフローを作成する](/integrations/n8n-workflow)
