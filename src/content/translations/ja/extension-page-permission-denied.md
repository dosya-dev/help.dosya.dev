---
{
  "articleId": "hc-extension-page-permission-denied",
  "locale": "ja",
  "revision": 1,
  "title": "ページへの権限が拒否された場合の対処",
  "summary": "対応していないページとブロックされた画像ホストを区別し、権限バナーのすべてのオリジンを確認して、該当する失敗した行を再試行します。",
  "category": "extension",
  "articleSlug": "extension-page-permission-denied",
  "status": "published",
  "lastReviewed": "2026-11-08",
  "verification": "2026-10-14にapps/extension/src/lib/permissions.ts、apps/extension/src/lib/capture/capture.ts、apps/extension/src/entrypoints/page.content.ts、apps/extension/src/entrypoints/popup/components/PermissionBanner.tsx、apps/extension/src/entrypoints/background.ts、apps/extension/wxt.config.tsを参照してローカルでコードを確認しました。「ページへの権限が拒否された場合の対処」の本番環境での動作は確認していません。この改訂版は公開待ちです。",
  "related": [
    "hc-extension-reconnect",
    "hc-extension-permissions"
  ],
  "keywords": [
    "拡張機能 ページ権限 拒否",
    "ブラウザ拡張機能 トラブルシューティング",
    "dosyaヘルプ",
    "ブラウザからファイルをアップロード"
  ],
  "sourceRevision": 5,
  "sourceHash": "04326dc9061845992692949a72280339dd169a5510dbbe2bad4d57259afeb918"
}
---
ページのキャプチャー失敗と画像へのアクセスのブロックは別の状態です。オリジンへの権限をリクエストできるのは、HTTPまたはHTTPS画像がブロックされた場合だけです。

<figure class="help-screenshot"><a class="workflow-map-link" href="/screenshots/extension-page-permission-denied-help-workflow-2026-10-14.webp" data-light-href="/screenshots/extension-page-permission-denied-help-workflow-2026-10-14.webp" data-dark-href="/screenshots/extension-page-permission-denied-help-workflow-2026-10-14-dark.webp"><picture class="workflow-map"><source data-theme-source="dark" media="not all" srcset="/screenshots/extension-page-permission-denied-help-workflow-2026-10-14-dark.webp" type="image/webp" /><img src="/screenshots/extension-page-permission-denied-help-workflow-2026-10-14.webp" alt="失敗内容の確認、バナーに表示されたブロック済みホストすべての確認、一覧全体の許可、再試行した画像の確認を示す4つのパネル。" width="1200" height="675" loading="lazy" decoding="async" /></picture></a><figcaption>対応していないページとブロックされた画像を区別し、ポップアップが表示中のHTTPオリジンをまとめてリクエストする前に、ホスト一覧全体を確認してください。<a class="workflow-map-full" href="/screenshots/extension-page-permission-denied-help-workflow-2026-10-14.webp" data-light-href="/screenshots/extension-page-permission-denied-help-workflow-2026-10-14.webp" data-dark-href="/screenshots/extension-page-permission-denied-help-workflow-2026-10-14-dark.webp">スクリーンショットを原寸で開く</a>。</figcaption></figure>

## 手順

1. 失敗した行または通知を確認してください。**This page cannot be captured**は、現在のブラウザページまたは内部ページが拡張機能にコンテンツを提供できないことを示します。
2. この制限付きページのメッセージが表示された場合は、必要に応じて通常のHTTPまたはHTTPSページに移動してください。一般的なサイトアクセス設定を変更しても、ブラウザ自身のページはキャプチャーできません。
3. 右クリックによる画像の保存がブロックされた場合は、ポップアップを開き直し、**A site blocked saving an image. Allow dosya to read images from `<hosts>`?**を探してください。バナーには保存された複数のホストがカンマ区切りで表示される場合があります。
4. 表示されたすべてのホストが、保存しようとした画像に属することを確認してください。**Allow**はバナーに表示中のすべてのオリジンを1回のブラウザ権限操作でリクエストします。**Not now**は保存された一覧全体を閉じ、該当する行を失敗したままにします。
5. 権限を付与したら、承認した一覧と画像のオリジンが一致するブロック済みの行を拡張機能に再試行させてください。ブラウザが復旧のため明示的に求める場合を除き、ページの再読み込みや、すべてのサイトへのアクセスの手動許可はしないでください。
6. 完了した行を開き、目的の画像を確認してください。`data:`、`blob:`、拡張機能のURLでは、このHTTPオリジンの権限リクエストは表示されません。

<figure class="help-screenshot"><a href="/screenshots/extension-consent-2026-10-10.webp"><img src="/screenshots/extension-consent-2026-10-10.webp" alt="保存できる操作と対象外のアカウント操作を一覧表示するdosya拡張機能の認可画面。" width="448" height="554" loading="lazy" decoding="async" /></a><figcaption>アカウントの認可は、画像の取得がブロックされた後にリクエストされる任意のサイトオリジン権限とは別です。<a href="/screenshots/extension-consent-2026-10-10.webp">スクリーンショットを原寸で開く</a>。</figcaption></figure>

## 想定される結果

**Allow**を選択した場合にのみ、表示されたHTTP(S)オリジンの一覧への権限がリクエストされ、一致する行を再試行できます。対応していないブラウザページには引き続き**This page cannot be captured**と表示されます。

インストール済みの拡張機能には、すでに`activeTab`、scripting、dosyaのAPIとアプリのホストへのアクセスがあります。任意の全サイトへのアクセスはインストール時にリクエストされません。

## 関連ガイド

- [ブラウザ拡張機能を再接続する](/extension/extension-reconnect)
- [拡張機能の権限を確認する](/extension/extension-permissions)
