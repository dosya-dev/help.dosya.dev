---
{
  "articleId": "hc-automation-rotate-api-key",
  "locale": "ja",
  "revision": 1,
  "title": "自動化用APIキーをローテーションする",
  "summary": "自動化を停止せずに認証情報を交換し、新しいシークレットをテストして古いキーを無効化します。その後のすべてのリクエストで必要なアクセス権を使えるようにします。",
  "category": "integrations",
  "articleSlug": "automation-rotate-api-key",
  "status": "published",
  "lastReviewed": "2026-11-08",
  "verification": "2026-10-14にapps/web/src/components/api-keys/api-keys-section.tsx、apps/web/src/components/api-keys/create-key-dialog.tsx、apps/api/src/pages/api/me/api-keys/index.ts、apps/api/src/pages/api/me/api-keys/[id].ts、apps/api/src/lib/api-key-limits.tsと照合し、ローカルでソースを確認しました。「自動化用APIキーをローテーションする」の本番環境での動作は試しておらず、このリビジョンは公開待ちです。2026-10-22にapps/web/src/lib/api-keys.ts（emptyDraftとdraftFromKey）、apps/web/src/lib/api-keys.test.ts、apps/web/src/pages/profile/api.tsx、apps/web/src/pages/profile/shared.tsxと照合して修正を確認しました。プロフィールからの経路、複製時に利用制限が空欄になること、有効期限の初期値が「有効期限なし」であることを確認しました。以前の手順図を目視で確認し、その制限を以下に記載しています。本番環境へのリクエストは行っていません。",
  "related": [
    "hc-zapier-connect",
    "hc-n8n-connect"
  ],
  "keywords": [
    "自動化 APIキー ローテーション",
    "Zapier n8n 自動化",
    "dosyaヘルプ",
    "クラウドストレージ連携"
  ],
  "sourceRevision": 6,
  "sourceHash": "74f0fe8c37f3f05765dd83dcf0b6f95da7a92add1e03e4e9e1531e09949835f6"
}
---
APIキーをローテーションする際は、交換用のキーをテストする間だけ新旧の認証情報を併用してください。dosyaのキーは編集できず、`dos_…`シークレットの全体が表示されるのは1回だけです。自動化ツールの暗号化された認証情報欄に直接保存してください。

<figure class="help-screenshot"><a class="workflow-map-link" href="/screenshots/automation-rotate-api-key-help-workflow-2026-10-14.webp" data-light-href="/screenshots/automation-rotate-api-key-help-workflow-2026-10-14.webp" data-dark-href="/screenshots/automation-rotate-api-key-help-workflow-2026-10-14-dark.webp"><picture class="workflow-map"><source data-theme-source="dark" media="not all" srcset="/screenshots/automation-rotate-api-key-help-workflow-2026-10-14-dark.webp" type="image/webp" /><img src="/screenshots/automation-rotate-api-key-help-workflow-2026-10-14.webp" alt="以前のAPIキーローテーションの4段階の手順図。開始場所がSettingsと記され、利用制限がコピーされるように見えます。現在はプロフィールからAPIキーを開き、設定の複製では利用制限が空欄、有効期限が「有効期限なし」になります。" width="1200" height="675" loading="lazy" decoding="async" /></picture></a><figcaption>この以前の手順図にはSettingsと記され、利用制限がコピーされるように見えます。以下の現在の手順に従い、**Profile → API keys**（プロフィール → APIキー）を開いて、**Duplicate settings**（設定の複製）の後に利用制限と有効期限を明示的に設定し直してください。最後に古いキーを無効化し、交換用キーを確認する手順は変わりません。<a class="workflow-map-full" href="/screenshots/automation-rotate-api-key-help-workflow-2026-10-14.webp" data-light-href="/screenshots/automation-rotate-api-key-help-workflow-2026-10-14.webp" data-dark-href="/screenshots/automation-rotate-api-key-help-workflow-2026-10-14-dark.webp">スクリーンショットを原寸で開く</a>。</figcaption></figure>

## 手順

1. **プロフィール → API（APIキー）**を開き、自動化で使っているキーを展開して、**権限**、**プロトコル**、**アクセス範囲**、有効期限、IP許可リスト、利用可能な時間帯を記録してください。
2. **重複した設定を作成**を選択し、交換用キーに別の名前を付けてください。事前入力された権限、プロトコル、アクセス範囲、IP範囲、利用可能な時間帯を確認します。利用制限は空欄、有効期限は**有効期限なし**で始まります。交換用キーを作成する前に、必要な制限と有効期限を再入力してください。自動化に必要な範囲がより狭い場合は、アクセスを制限してください。
3. 「準備ができました。」ダイアログを閉じる前に、発行されたキーをコピーしてください。dosyaでシークレットを再表示することはできません。
4. Zapier、n8n、または呼び出し元のシステムで認証情報を交換し、キーのスコープに合った読み取りまたはアップロードを1回実行して、成功することを確認してください。
5. キーの一覧に戻って**最終使用**を比較し、キャッシュされた結果ではなく交換用キーがテストを処理したことを確認してください。
6. 古い行を展開して**招待を取り消す**（APIキーを無効化する操作）を選択し、取り消せない削除を承認してください。同じ自動化をもう1回実行し、新しいキーだけが使えることを確認してください。

無効化されたキーは、そのキャッシュ項目が消去されると直ちに拒否されます。画面には**APIキーを無効化しました。**と表示され、引き続きそのキーを使用する処理は拒否されると示されます。無料アカウントはキーを3件まで保持でき、どのアカウントにも20件の絶対上限があります。作成時に上限が表示された場合は、先に未使用のキーを無効化してください。`wp_site`キーを無効化すると、そのWordPressサイトの接続も解除されます。その認証情報はサイト接続の手順でローテーションしてください。

## 確認できる結果

交換用キーの行に意図した制限が設定され、本番の自動化が新しく保存したシークレットで成功し、古いキーを使うリクエストは認証されなくなります。新しいシークレットはタスクのメモや実行ログではなく、自動化ツールの認証情報ストアに保管してください。

## 関連ガイド

- [Zapierを接続する](/integrations/zapier)
- [n8nを接続する](/integrations/n8n-connect)
