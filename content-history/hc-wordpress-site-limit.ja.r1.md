---
{
  "articleId": "hc-wordpress-site-limit",
  "locale": "ja",
  "revision": 1,
  "title": "WordPressサイトの上限エラーを解決する",
  "summary": "有効なサイトを数え、使用していない正しい行を切断するか、アカウントプランの容量を増やして、WordPressの接続サイト上限を解決します。",
  "category": "integrations",
  "articleSlug": "wordpress-site-limit",
  "status": "published",
  "lastReviewed": "2026-11-09",
  "verification": "2026-10-14にapps/api/src/lib/plans.ts、apps/api/src/lib/wp/repo.ts、apps/api/src/pages/api/wp/connect/authorize.ts、apps/web/src/pages/connect/wordpress.tsx、apps/web/src/pages/integrations/wordpress.tsx、apps/api/src/pages/api/wp/sites/[id]/disconnect.tsを参照してローカルで実装を確認しました。このWordPressの手順の本番環境での動作は試しておらず、この改訂版は公開待ちです。",
  "related": [
    "hc-wordpress-connect",
    "hc-wordpress-backups"
  ],
  "keywords": [
    "WordPress サイト 上限",
    "WordPressバックアップのトラブルシューティング",
    "dosyaヘルプ",
    "クラウドストレージ連携"
  ],
  "sourceRevision": 5,
  "sourceHash": "53f466dc6924e7c972772098c0598637c06de65da20d6c734e57f819f552721f"
}
---
WordPress接続は有効なサイト枠を1つ消費します。認可ページはプラン上限をトランザクションで確認するため、同時の承認で上限を超えることはできません。切断されたサイトはカウントされなくなりますが、保存済みバックアップは残ります。

<figure class="help-screenshot"><a class="workflow-map-link" href="/screenshots/wordpress-site-limit-help-workflow-2026-10-14.webp" data-light-href="/screenshots/wordpress-site-limit-help-workflow-2026-10-14.webp" data-dark-href="/screenshots/wordpress-site-limit-help-workflow-2026-10-14-dark.webp"><picture class="workflow-map"><source data-theme-source="dark" media="not all" srcset="/screenshots/wordpress-site-limit-help-workflow-2026-10-14-dark.webp" type="image/webp" /><img src="/screenshots/wordpress-site-limit-help-workflow-2026-10-14.webp" alt="有効な件数をプラン上限と比較し、使用していないサイトを特定してバックアップを保持したまま切断し、新しい接続を1件確認する4つのパネル。" width="1200" height="675" loading="lazy" decoding="async" /></picture></a><figcaption>有効な件数をプラン上限と比較し、使用していないサイトを特定してバックアップを保持したまま切断し、新しい接続を1件確認する4つのパネル。<a class="workflow-map-full" href="/screenshots/wordpress-site-limit-help-workflow-2026-10-14.webp" data-light-href="/screenshots/wordpress-site-limit-help-workflow-2026-10-14.webp" data-dark-href="/screenshots/wordpress-site-limit-help-workflow-2026-10-14-dark.webp">スクリーンショットを原寸大で開く</a>。</figcaption></figure>

## 手順

1. dosyaで**連携 → WordPress**を開き、**接続済みの「WordPress」サイト**の上のプラン行を確認してください。有効な件数と有限の上限が表示されます。Businessには数値の上限は表示されません。
2. 現在のプラン上限を診断に使用してください。有効なWordPressサイトはFreeが1、Starterが3、Plusが10、Proが25、Businessが無制限です。
3. URL、状態、最後のバックアップから使用していないサイトを特定します。Webのテーブルは最大20行を表示し、それ以上ある場合は**Showing 20 of N sites**と表示するため、表示されているものが全件だと考えないでください。
4. 1件を外す場合はその操作を開いて**接続を解除**を選択します。対象のサイトを確認してください。APIキーは直ちに失効しますが、既存のバックアップとフォルダーデータは保持されます。
5. それ以外の場合は承認を再試行する前にアカウントプランを変更してください。接続ページでは上限に達したアカウントに**Your plan’s connected site limit is reached. See plans to connect more sites.**と表示されます。
6. 目的のWordPressインストールから**Connect to dosya**を再開し、1回承認してください。新しいサイトが表示され、プランの件数が1つ増えたことを確認します。

接続を承認できるのはアカウントオーナーがサインインしたブラウザのみで、代理操作のセッションは拒否されます。承認エンドポイントも15分間で10リクエストに制限され、回数制限時には再試行までの待機時間を返します。

<figure class="help-screenshot"><a href="/screenshots/wordpress-integration-overview-2026-10-13.webp"><img src="/screenshots/wordpress-integration-overview-2026-10-13.webp" alt="WordPressサイトの上限エラーに関する参考画面。dosya WordPressプラグインの概要。" width="1200" height="630" loading="lazy" decoding="async" /></a><figcaption>WordPressサイトの上限エラーに関する参考画面。dosya WordPressプラグインの概要。<a href="/screenshots/wordpress-integration-overview-2026-10-13.webp">スクリーンショットを原寸大で開く</a>。</figcaption></figure>

## 期待される結果

目的のサイトが有効サイトの利用枠内で接続されます。切断されたサイトは以前のバックアップを消さずに枠を空け、上限超過で承認に失敗した場合は使用可能なサイトキーも不完全なサイト接続も作成されません。

## 関連ガイド

- [WordPressを接続する](/integrations/wordpress-connect)
- [バックアップを管理する](/integrations/wordpress-backups)
