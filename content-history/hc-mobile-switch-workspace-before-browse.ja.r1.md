---
{
  "articleId": "hc-mobile-switch-workspace-before-browse",
  "locale": "ja",
  "revision": 1,
  "title": "閲覧前にモバイルのワークスペースを切り替える",
  "summary": "閲覧前にモバイルのファイル画面のワークスペースを切り替えます。バックアップ先とアクセスが制限されたロールを確認し、キー付きクエリで選択したワークスペースが読み込まれる仕組みを説明します。",
  "category": "files",
  "articleSlug": "mobile-switch-workspace-before-browse",
  "status": "published",
  "lastReviewed": "2026-11-08",
  "verification": "2026-10-14にapps/mobile/src/files/WorkspaceSwitcher.tsx、apps/mobile/src/files/WorkspaceSwitchSplash.tsx、apps/mobile/src/files/WorkspaceHeader.tsx、apps/mobile/src/files/workspaceStore.ts、apps/mobile/src/files/hooks.tsの実装をローカルで確認しました。本番環境での動作は検証しておらず、この改訂は公開待ちです。",
  "related": [
    "hc-mobile-browse",
    "hc-mobile-switch-account"
  ],
  "keywords": [
    "モバイル 閲覧前 ワークスペース 切り替え",
    "モバイルのナビゲーションと検索の詳細",
    "dosyaヘルプ",
    "クラウドストレージ"
  ],
  "sourceRevision": 5,
  "sourceHash": "f25a7d0de798cc454d8877a5868bdc3459cb0758c1535e825b806c61dfb334fa"
}
---
dosyaの上部にあるワークスペース名によって、ファイル、検索、バックアップ、設定の対象が決まります。その後のファイル操作や検索が目的のワークスペースを対象とするよう、閲覧前に切り替えてください。

<figure class="help-screenshot"><a class="workflow-map-link" href="/screenshots/mobile-switch-workspace-before-browse-help-workflow-2026-10-14.webp" data-light-href="/screenshots/mobile-switch-workspace-before-browse-help-workflow-2026-10-14.webp" data-dark-href="/screenshots/mobile-switch-workspace-before-browse-help-workflow-2026-10-14-dark.webp"><picture class="workflow-map"><source data-theme-source="dark" media="not all" srcset="/screenshots/mobile-switch-workspace-before-browse-help-workflow-2026-10-14-dark.webp" type="image/webp" /><img src="/screenshots/mobile-switch-workspace-before-browse-help-workflow-2026-10-14.webp" alt="ワークスペース一覧を開いて移動先を選び、その名前とルートのファイル一覧を確認し、ファイル操作前にヘッダーを再確認するモバイルの手順。" width="1200" height="675" loading="lazy" decoding="async" /></picture></a><figcaption>モバイルでワークスペース一覧を開き、移動先を選んで名前とルートのファイル一覧を確認します。ファイルを操作する前にヘッダーを再確認してください。<a class="workflow-map-full" href="/screenshots/mobile-switch-workspace-before-browse-help-workflow-2026-10-14.webp" data-light-href="/screenshots/mobile-switch-workspace-before-browse-help-workflow-2026-10-14.webp" data-dark-href="/screenshots/mobile-switch-workspace-before-browse-help-workflow-2026-10-14-dark.webp">スクリーンショットを原寸で開く</a>。</figcaption></figure>

表示されたシートには**自分のワークスペース**と表示されます。チェックマークは現在のワークスペース、盾は設定済みのバックアップ先を示します。実行中のバックアップ先には**バックアップ中…**と表示されることがあります。ストレージが有効なワークスペースには空き容量が表示されます。アクセスが制限されたメンバーのヘッダーにはロールとルートフォルダーの名前も表示されます。

## 手順

1. ヘッダーの現在のワークスペース名をタップして**自分のワークスペース**を開いてください。
2. ワークスペース名、現在のワークスペースを示すチェックマーク、ロールやルートフォルダーの表示、バックアップの盾、空き容量を比較してください。
3. ファイルを閲覧したいワークスペースをタップしてください。現在のワークスペースの行をタップしても何も変わりません。
4. **ワークスペースを切り替え中…**の画面が消えるまで待ってください。この画面は固定で2秒間表示され、その間に各画面が新しいワークスペースIDをキーにしたクエリを選択して読み込みます。
5. 選択したワークスペース名がヘッダーに表示されていることを確認し、ルートのファイル一覧を確認してください。
6. アップロード、削除、共有、検索を行う前にヘッダーを再確認してください。これらの操作は現在のワークスペースを対象とします。

切り替えると`activeId`が直ちに更新され、セキュアストレージに保存されます。その後、各画面は新しいワークスペースIDを含むクエリキーを選び、必要に応じてそのワークスペースを取得します。前のワークスペースのキャッシュは保存されたままの場合がありますが、現在の一覧には表示されなくなります。フォルダーに制限されたロールでは、ワークスペース全体のルートではなく、指定されたルートに移動する場合があります。切り替えによってファイルの移動、メンバーシップの変更、モバイルバックアップ先のワークスペースの変更は行われません。

## 期待される結果

2秒間の切り替え後、ヘッダーとファイル一覧は選択したワークスペースのものになります。既存のファイルは元の場所に残り、その後の閲覧や検索には新しいワークスペースと、そのロールおよびルートフォルダーの制限が適用されます。

## 関連ガイド

- [モバイルでファイルを閲覧](/files/mobile-browse-files)
- [モバイルでアカウントを切り替える](/account/mobile-switch-account)
