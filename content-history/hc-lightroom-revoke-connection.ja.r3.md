---
{
  "articleId": "hc-lightroom-revoke-connection",
  "locale": "ja",
  "revision": 3,
  "title": "Lightroomカタログの接続を無効化する",
  "summary": "Lightroomカタログのキーを1つ無効化し、そのコンピューターが直ちにサインアウトすることと、公開済みギャラリーがオンラインに残る理由を確認します。",
  "category": "integrations",
  "articleSlug": "lightroom-revoke-connection",
  "status": "published",
  "lastReviewed": "2026-11-08",
  "verification": "2026-10-14にapps/web/src/pages/integrations/lightroom.tsx、apps/api/src/pages/api/me/api-keys/[id].ts、apps/api/src/pages/api/lightroom/connection.ts、apps/api/src/lib/lightroom/connect.tsを用いてローカルでコードを確認しました。「Lightroomカタログの接続を無効化する」の本番環境での動作は検証していません。この改訂版は公開待ちです。",
  "related": [
    "hc-api-key",
    "hc-choose-app"
  ],
  "keywords": [
    "Lightroom 接続 無効化",
    "Lightroom Classic 設定",
    "dosyaヘルプ",
    "クラウドストレージ連携"
  ],
  "sourceRevision": 5,
  "sourceHash": "1c713ec390378722bf50a4eaa7a188ff2c9c5fb976375519621bf347e31d1b97"
}
---
Lightroom接続を無効化すると、そのコンピューター用に作成されたAPIキーが削除されます。キャッシュの無効化後、カタログは直ちにサインアウトします。ギャラリーのリンクは無効化されず、公開済みのファイルも削除されません。


<figure class="help-screenshot"><a class="workflow-map-link" href="/screenshots/lightroom-revoke-connection-help-workflow-2026-10-14.webp" data-light-href="/screenshots/lightroom-revoke-connection-help-workflow-2026-10-14.webp" data-dark-href="/screenshots/lightroom-revoke-connection-help-workflow-2026-10-14-dark.webp"><picture class="workflow-map"><source data-theme-source="dark" media="not all" srcset="/screenshots/lightroom-revoke-connection-help-workflow-2026-10-14-dark.webp" type="image/webp" /><img src="/screenshots/lightroom-revoke-connection-help-workflow-2026-10-14.webp" alt="Lightroomカタログの行を照合し、Revokeを選択して警告を読み、Connection revokedを確認する4段階の手順図。" width="1200" height="675" loading="lazy" decoding="async" /></picture></a><figcaption>Lightroomカタログの行を照合し、Revokeを選択して警告を読み、Connection revokedを確認する4段階の手順図。 <a class="workflow-map-full" href="/screenshots/lightroom-revoke-connection-help-workflow-2026-10-14.webp" data-light-href="/screenshots/lightroom-revoke-connection-help-workflow-2026-10-14.webp" data-dark-href="/screenshots/lightroom-revoke-connection-help-workflow-2026-10-14-dark.webp">原寸のスクリーンショットを開く</a>。</figcaption></figure>

## 手順

1. カタログを承認したdosyaアカウントで**連携 → Lightroom Classic**を開いてください。
2. **「Lightroom」の接続**で、**コンピューター**、**接続済み**、**最終使用**の値を、公開を停止するインストール先と照合してください。
3. その行の操作メニューを開き、**無効化**を選択してください。
4. **「_computer_」を無効化しますか？**という見出しと警告を確認してください。**無効化すると、そのコンピューターのLightroom Classicはサインアウトされ、公開できなくなります。公開済みのギャラリーはオンラインのままです。**
5. 無効化を実行する**無効化**ボタンを1回押し、**接続を無効化しました。**と**そのカタログは「dosya」からサインアウトしています。**が表示されるまで待ってください。ページを再読み込みしなくても行が消えます。
6. 対象のコンピューターで、影響のない状態更新を実行してください。そのカタログで再び公開する場合は、ブラウザで承認して再接続してください。無効化したキーは復元できません。

この操作で削除されるのはAPIキー1つです。Lightroomのカタログ、コレクション、ギャラリー、共有URL、保存済み写真は削除されません。再接続すると新しい認証情報が作成されます。アップロード、フォルダー、共有リンクに対するワークスペース権限は引き続き必要です。


<figure class="help-screenshot"><a href="/screenshots/lightroom-integration-overview-2026-10-13.webp"><img src="/screenshots/lightroom-integration-overview-2026-10-13.webp" alt="「Lightroomカタログの接続を無効化する」の参照画像。カメラの絞りのイラストがあるLightroom Classic連携のタイトルカード。" width="1200" height="630" loading="lazy" decoding="async" /></a><figcaption>「Lightroomカタログの接続を無効化する」の参照画像。カメラの絞りのイラストがあるLightroom Classic連携のタイトルカード。 <a href="/screenshots/lightroom-integration-overview-2026-10-13.webp">原寸のスクリーンショットを開く</a>。</figcaption></figure>

## 結果

選択した接続の行が消え、そのLightroomインストール先からは認証できなくなります。公開済みのギャラリーには、それぞれのリンクの有効期限、パスワード、無効化の設定に従って引き続きアクセスできます。

**無効化できませんでした。**と表示された場合、行は残り、サーバーのメッセージが表示されます。成功の通知が表示されるか、**プロフィール → API（APIキー）**でキーがなくなったことを確認するまでは、アクセスが終了したと判断しないでください。

## 関連ガイド

- [APIキーを作成・管理する](/developers/api-key)
- [dosyaアプリを選ぶ](/account/choose-app)
