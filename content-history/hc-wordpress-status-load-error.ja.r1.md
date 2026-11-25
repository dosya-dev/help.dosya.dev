---
{
  "articleId": "hc-wordpress-status-load-error",
  "locale": "ja",
  "revision": 1,
  "title": "読み込めないWordPressバックアップの状態を調べる",
  "summary": "WordPressサイト一覧と個別サイトのバックアップ一覧の取得失敗を区別し、証拠を保存して正常なサイトの接続を解除せずに再試行します。",
  "category": "integrations",
  "articleSlug": "wordpress-status-load-error",
  "status": "published",
  "lastReviewed": "2026-11-09",
  "verification": "2026-10-14にapps/web/src/pages/integrations/wordpress.tsx、apps/api/src/pages/api/wp/sites/index.ts、apps/api/src/pages/api/wp/sites/[id]/backups.ts、apps/wordpress/src/Wp/Admin/ViewModel/ConnectCard.phpでローカルの実装を確認しました。このWordPressバックアップの手順の本番動作は試しておらず、この改訂版は公開待ちです。",
  "related": [
    "hc-wordpress-connect",
    "hc-wordpress-backups"
  ],
  "keywords": [
    "WordPress 状態 読み込みエラー",
    "WordPress バックアップ トラブルシューティング",
    "dosyaヘルプ",
    "クラウドストレージ連携"
  ],
  "sourceRevision": 5,
  "sourceHash": "982ad96605f6142742f5c2d0c2fe23b5f767fa41521176fd4a209e24d2265f19"
}
---
WordPress連携ページはサイト一覧を1回取得し、表示されたサイトごとにバックアップ一覧を取得します。そのため、ページ全体の失敗とバックアップの詳細が不明な行では原因が異なり、同じ方法で復旧すべきではありません。

<figure class="help-screenshot"><a class="workflow-map-link" href="/screenshots/wordpress-status-load-error-help-workflow-2026-10-14.webp" data-light-href="/screenshots/wordpress-status-load-error-help-workflow-2026-10-14.webp" data-dark-href="/screenshots/wordpress-status-load-error-help-workflow-2026-10-14-dark.webp"><picture class="workflow-map"><source data-theme-source="dark" media="not all" srcset="/screenshots/wordpress-status-load-error-help-workflow-2026-10-14-dark.webp" type="image/webp" /><img src="/screenshots/wordpress-status-load-error-help-workflow-2026-10-14.webp" alt="アカウント全体の警告の記録、Unknownのバックアップ行の切り分け、wp-adminの証拠との比較、失敗したレスポンスの機密情報を除いた保存を示す4つのパネル。" width="1200" height="675" loading="lazy" decoding="async" /></picture></a><figcaption>アカウント全体の警告の記録、Unknownのバックアップ行の切り分け、wp-adminの証拠との比較、失敗したレスポンスの機密情報を除いた保存を示す4つのパネル。<a class="workflow-map-full" href="/screenshots/wordpress-status-load-error-help-workflow-2026-10-14.webp" data-light-href="/screenshots/wordpress-status-load-error-help-workflow-2026-10-14.webp" data-dark-href="/screenshots/wordpress-status-load-error-help-workflow-2026-10-14-dark.webp">スクリーンショットを原寸で開く</a>。</figcaption></figure>

## 手順

1. サインインした状態で**連携 → WordPress**を開き、警告を正確にコピーしてください。**「WordPress」のサイトを読み込めませんでした。もう一度お試しください。**はサイト一覧自体のリクエストが失敗したことを示します。
2. 表は読み込まれるものの、1行のバックアップ状態に**不明**（不明を示す画面上の表示）が表示されるか保存済みの詳細が空欄の場合は、そのサイトのIDとURLを記録してください。ページはそのサイトのバックアップリクエストが失敗すると不明な行に変換し、他のサイトは表示したままにします。
3. ブラウザがオンラインであることを確認し、1回再読み込みしてください。状態を更新するだけのためにサイトの接続を解除しないでください。接続解除は認証情報を失効させる操作であり、状態の再読み込みではありません。
4. アカウントのセッションが期限切れか確認してください。サイトのルートは未サインイン時に**Sign in required**、レコードがない場合に**Site not found**、別のオーナーの場合に**You can only view your own sites**を返します。
5. 同じサイトをwp-adminで比較してください。**dosya**タブにはローカルキーが接続済み、読み取り不能、失効済みのいずれかが表示されます。ローカルアーカイブはBackups一覧で確認します。
6. 1行だけが引き続き失敗する場合、サポート用にリクエストのステータスとレスポンス本文を保存してください。すべての行が失敗する場合は、再サインイン前にページ全体の警告、アカウント、時刻、ブラウザを記録してください。

ページがバックアップの詳細を取得するのは、表示された最初の20サイトのみです。**全N件中20件のサイトを表示しています。**という通知は、この画面でバックアップ行を取得していない追加の有効なサイトがあることを示します。

<figure class="help-screenshot"><a href="/screenshots/wordpress-integration-overview-2026-10-13.webp"><img src="/screenshots/wordpress-integration-overview-2026-10-13.webp" alt="読み込めないWordPressバックアップの状態に関する参考画面。dosya WordPressプラグインの概要。" width="1200" height="630" loading="lazy" decoding="async" /></a><figcaption>読み込めないWordPressバックアップの状態に関する参考画面。dosya WordPressプラグインの概要。<a href="/screenshots/wordpress-integration-overview-2026-10-13.webp">スクリーンショットを原寸で開く</a>。</figcaption></figure>

## 期待される結果

アカウントの有効なサイト行と最新のバックアップ状態が再表示されるか、アカウント全体のサイトリクエストと個別サイトのバックアップリクエストのどちらが失敗したかを証拠から特定できます。更新のために正常な接続を解除する必要はありません。

## 関連ガイド

- [WordPressを接続する](/integrations/wordpress-connect)
- [バックアップを管理する](/integrations/wordpress-backups)
