---
{
  "articleId": "hc-lightroom-review-connections",
  "locale": "ja",
  "revision": 1,
  "title": "接続済みのLightroomカタログを確認する",
  "summary": "Lightroomカタログの接続をコンピューター、接続からの経過時間、最終使用日時で確認し、該当するカタログキーを無効化する前に不要な接続を特定します。",
  "category": "integrations",
  "articleSlug": "lightroom-review-connections",
  "status": "published",
  "lastReviewed": "2026-11-08",
  "verification": "2026-10-14にapps/web/src/pages/integrations/lightroom.tsx、apps/api/src/pages/api/me/api-keys/index.ts、apps/api/src/lib/lightroom/connect.tsを用いてローカルでコードを確認しました。アカウント全体の一覧は本番環境で開いていません。",
  "related": [
    "hc-api-key",
    "hc-choose-app"
  ],
  "keywords": [
    "Lightroom 接続 確認",
    "Lightroom Classic 設定",
    "dosyaヘルプ",
    "クラウドストレージ連携"
  ],
  "sourceRevision": 5,
  "sourceHash": "d1e765aee5ed6e5d02514c59d39f5a6823dea1c30831ea15c851731e84b4cd8c"
}
---
ウェブページ**連携 → Lightroom Classic**には、プラグインの接続手順で作成されたカタログの認証情報が表示されます。この一覧はアカウント全体を対象とします。現在のワークスペースを変更すると下のギャラリー一覧は変わりますが、表示されるLightroom接続の行は変わりません。


<figure class="help-screenshot"><a class="workflow-map-link" href="/screenshots/lightroom-review-connections-help-workflow-2026-10-14.webp" data-light-href="/screenshots/lightroom-review-connections-help-workflow-2026-10-14.webp" data-dark-href="/screenshots/lightroom-review-connections-help-workflow-2026-10-14-dark.webp"><picture class="workflow-map"><source data-theme-source="dark" media="not all" srcset="/screenshots/lightroom-review-connections-help-workflow-2026-10-14-dark.webp" type="image/webp" /><img src="/screenshots/lightroom-review-connections-help-workflow-2026-10-14.webp" alt="Lightroomのコンピューターを照合し、接続からの経過時間とLast usedを確認して、不要なカタログの行を正確に記録する4段階の手順図。" width="1200" height="675" loading="lazy" decoding="async" /></picture></a><figcaption>Lightroomのコンピューターを照合し、接続からの経過時間とLast usedを確認して、不要なカタログの行を正確に記録する4段階の手順図。 <a class="workflow-map-full" href="/screenshots/lightroom-review-connections-help-workflow-2026-10-14.webp" data-light-href="/screenshots/lightroom-review-connections-help-workflow-2026-10-14.webp" data-dark-href="/screenshots/lightroom-review-connections-help-workflow-2026-10-14-dark.webp">原寸のスクリーンショットを開く</a>。</figcaption></figure>

## 手順

1. Lightroomの承認時に使ったdosyaアカウントにサインインし、**連携 → Lightroom Classic**を開いてください。
2. **「Lightroom」の接続**で各**コンピューター**名を、現在も管理しているLightroom Classicのインストール先と照合してください。表示名は`Lightroom Classic:`以降のキーラベルから取得されます。
3. コンピューター名の下にある接続からの経過時間を確認し、キーの作成とカタログの使用を区別してください。これはAPIキーの作成時刻であり、カタログファイルの日付ではありません。
4. **最終使用**を最近の公開操作と比較してください。**該当なし**は、保存された接続について認証済みの使用がまだ記録されていないことを意味します。
5. 一覧に**まだ接続されているカタログはありません。以下の手順でカタログを接続します。**と表示される場合、別の接続を始める前に正しいdosyaアカウントにサインインしていることを確認してください。
6. 操作メニューを使う前に、不要なコンピューターの行を正確に記録してください。複数のカタログ接続で似たデバイス名が使われることがあり、無効化は直ちに実行されます。

新しいLightroom接続には、`upload_files`、`create_share_links`、`create_folders`の権限を持つ、アクセス範囲が制限されていないワークスペースメンバーであることが必要です。承認時にはAPIキーも作成されるため、アカウントのAPIキー数の上限も適用されます。


<figure class="help-screenshot"><a href="/screenshots/lightroom-integration-overview-2026-10-13.webp"><img src="/screenshots/lightroom-integration-overview-2026-10-13.webp" alt="「接続済みのLightroomカタログを確認する」の参照画像。カメラの絞りのイラストがあるLightroom Classic連携のタイトルカード。" width="1200" height="630" loading="lazy" decoding="async" /></a><figcaption>「接続済みのLightroomカタログを確認する」の参照画像。カメラの絞りのイラストがあるLightroom Classic連携のタイトルカード。 <a href="/screenshots/lightroom-integration-overview-2026-10-13.webp">原寸のスクリーンショットを開く</a>。</figcaption></figure>

## 結果

使用中の各Lightroomインストール先に、識別できるコンピューターの行が1つあり、接続時刻と最終使用時刻が妥当であることを確認できます。不明な行、重複した行、古い行を現在のワークスペースのギャラリーと混同せずに確認し、無効化する対象を特定できます。

**接続を読み込めませんでした。もう一度お試しください。**はキー一覧のリクエストが失敗したことを示し、すべてのカタログが切断されたことを意味しません。サインインした状態で再読み込みし、変更する前に行の名前を控えてください。

## 関連ガイド

- [APIキーを作成・管理する](/developers/api-key)
- [dosyaアプリを選ぶ](/account/choose-app)
