---
{
  "articleId": "hc-website-badge",
  "locale": "ja",
  "revision": 1,
  "title": "ウェブサイトに「Backed up with dosya.dev」バッジを追加する",
  "summary": "連携でライト、ダーク、自動のいずれかのバッジを選んでHTMLをコピーし、WordPress、Squarespace、Wix、Webflow、Shopify、または通常のHTMLサイトのフッターに貼り付けます。",
  "category": "integrations",
  "articleSlug": "website-badge",
  "status": "published",
  "lastReviewed": "2026-12-18",
  "verification": "2026-12-18にapps/web/src/pages/integrations/badge.tsx、apps/web/src/lib/integrations.ts（badgeSnippet、BADGE_FILES、BADGE_SIZE）、apps/web/src/components/layout/dashboard-sidebar.tsx、apps/web/src/i18n/messages/en.jsonと照合してローカルで確認しました。各サイトビルダーの手順はページの文言から取ったもので、それぞれのサイトビルダー上では試していません。",
  "related": [
    "hc-wordpress-connect",
    "hc-wordpress-backups",
    "hc-rclone-copy",
    "hc-s3-connect"
  ],
  "keywords": [
    "ウェブサイトバッジ",
    "dosyaでバックアップ済みバッジ",
    "バックアップバッジ フッター",
    "dosya バッジ HTML",
    "WordPress フッターにバッジを追加",
    "バックアップ 信頼バッジ",
    "dosyaのバッジを埋め込む"
  ],
  "sourceRevision": 1,
  "sourceHash": "10250519dc2e244d5b8596434c2f7f9c52fbcb94b6256935271ea2e3d50f18bd"
}
---
ウェブサイトバッジは、サイトのフッターに置ける「Backed up with dosya.dev」という小さな画像です。サイトのバックアップがdosyaに保存されていることを訪問者に伝えます。WordPressプラグイン、rclone、S3、そのほかのツールのいずれかで、実際にバックアップをdosyaに保存しているサイトのためのものです。

<figure class="help-screenshot"><a class="workflow-map-link" href="/screenshots/website-badge-help-workflow-2026-12-18.webp" data-light-href="/screenshots/website-badge-help-workflow-2026-12-18.webp" data-dark-href="/screenshots/website-badge-help-workflow-2026-12-18-dark.webp"><picture class="workflow-map"><source data-theme-source="dark" media="not all" srcset="/screenshots/website-badge-help-workflow-2026-12-18-dark.webp" type="image/webp" /><img src="/screenshots/website-badge-help-workflow-2026-12-18.webp" alt="4つのパネルで、連携でウェブサイトバッジを開く、スタイルを選ぶ、コードをコピーする、サイトのフッターに表示されたバッジを示しています。" width="1200" height="675" loading="lazy" decoding="async" /></picture></a><figcaption>画像はdosya.devから読み込まれるため、貼り付けたバッジは何もしなくても最新の状態に保たれます。<a class="workflow-map-full" href="/screenshots/website-badge-help-workflow-2026-12-18.webp" data-light-href="/screenshots/website-badge-help-workflow-2026-12-18.webp" data-dark-href="/screenshots/website-badge-help-workflow-2026-12-18-dark.webp">スクリーンショットを原寸大で開く</a>。</figcaption></figure>

## 始める前に

サイトのバックアップがすでにdosyaに保存されている必要があります。まだの場合は、先にその設定をしてください。WordPressの場合は[WordPressサイトを接続する](/integrations/wordpress-connect)を参照してください。

フッターにHTMLのコードを追加できる必要があります。ほとんどのサイトビルダーには、そのためのコードブロックや埋め込みブロックがあります。

## スタイルを選ぶ

ページには3つのスタイルがあります。プレビューには、明るいページと暗いページでのバッジの見え方が表示されます。

- **自動：** 訪問者の端末のライト・ダーク設定に合わせます。サイトに両方のモードがある場合に使ってください。
- **ライト：** 明るいフッター向けです。
- **ダーク：** 暗いフッター向けです。

バッジは213×32ピクセルで、dosya.devにリンクしています。色を変えたり、描き直したりしないでください。

## 手順

1. dosyaのWebアプリで、サイドバーの**連携**を開き、**ウェブサイトバッジ**のカードを選択します。
2. **スタイルの選択**で**自動**、**ライト**、**ダーク**のいずれかを選び、両方のプレビューを確認します。
3. **コードのコピー**で、HTMLのコードをすべてコピーします。
4. **サイトへの追加**で、使っているサイトビルダーのタブを選択します。WordPress、Squarespace、Wix、Webflow、Shopify、**その他のHTMLサイト**から選べます。
5. そのタブにある3つの短い説明に従ってコードをフッターに貼り付け、保存または公開します。
6. 公開中のサイトを開いてフッターのバッジを探し、クリックしてdosya.devが開くことを確認します。

## サイトビルダーごとの注意点

- **WordPress：** ブロックテーマでは、テンプレートパーツ「フッター」に「カスタムHTML」ブロックを使います。クラシックテーマでは、フッターエリアに「カスタムHTML」ウィジェットを使います。
- **Squarespace：** フッターに「Code」ブロックを追加し、貼り付けたあとで「Display Source」オプションをオフにします。
- **Wix：** 貼り付けたあと、埋め込みボックスをフッターにドラッグし、213×32の大きさに合わせます。
- **その他のHTMLサイト：** フッター内の閉じタグの直前にコードを貼り付け、変更をアップロードまたはデプロイします。

バッジが表示されない場合は、開始と終了のリンクタグを含め、コードがすべて貼り付けられているか確認してください。サイトがほかのドメインからの画像をブロックしている場合は、dosya.devからの画像を許可してください。

## 期待される結果

選んだスタイルのバッジがサイトのフッターに表示され、クリックするとブラウザでdosya.devが開きます。

## 関連ガイド

- [WordPressサイトを接続する](/integrations/wordpress-connect)
- [WordPressのバックアップを管理する](/integrations/wordpress-backups)
- [WebDAV経由でrcloneを使ってファイルをコピーする](/integrations/rclone)
- [S3互換クライアントを接続する](/integrations/s3-connect)
