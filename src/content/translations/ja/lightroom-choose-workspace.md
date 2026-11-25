---
{
  "articleId": "hc-lightroom-choose-workspace",
  "locale": "ja",
  "revision": 1,
  "title": "Lightroomの公開先ワークスペースを選ぶ",
  "summary": "Lightroom Classicのカタログを正しいdosyaワークスペースに接続し、デバイスコードとアップロード、フォルダー作成、共有の権限を確認します。",
  "category": "integrations",
  "articleSlug": "lightroom-choose-workspace",
  "status": "published",
  "lastReviewed": "2026-11-08",
  "verification": "2026-10-14にapps/web/src/pages/connect/lightroom.tsx、apps/api/src/pages/api/lightroom/connect/decide.ts、apps/api/src/lib/lightroom/connect.ts、apps/lightroom/dosya.lrdevplugin/DosyaAccount.lua、apps/lightroom/dosya.lrdevplugin/DosyaPluginInfoProvider.luaをもとにコードを確認しました。Lightroom連携の本番環境での動作は確認していません。このリビジョンは公開待ちです。",
  "related": [
    "hc-api-key",
    "hc-choose-app"
  ],
  "keywords": [
    "Lightroomの公開先ワークスペースを選ぶ",
    "Lightroom Classic セットアップ",
    "dosyaヘルプ",
    "クラウドストレージ連携"
  ],
  "sourceRevision": 5,
  "sourceHash": "19b67ae9dec57f9a8b809b2266de38f39a6f999cba0d89f707de01f8bd4b28dd"
}
---
ワークスペースはdosyaのブラウザ承認ページで選択します。接続後に公開設定で変更することはできません。発行されたLightroomのAPIキーは選択したワークスペース全体に固定され、編集できません。別のワークスペースを選ぶには再接続してください。

<figure class="help-screenshot"><a class="workflow-map-link" href="/screenshots/lightroom-choose-workspace-help-workflow-2026-10-14.webp" data-light-href="/screenshots/lightroom-choose-workspace-help-workflow-2026-10-14.webp" data-dark-href="/screenshots/lightroom-choose-workspace-help-workflow-2026-10-14-dark.webp"><picture class="workflow-map"><source data-theme-source="dark" media="not all" srcset="/screenshots/lightroom-choose-workspace-help-workflow-2026-10-14-dark.webp" type="image/webp" /><img src="/screenshots/lightroom-choose-workspace-help-workflow-2026-10-14.webp" alt="Lightroomの公開先を選ぶ4段階の手順図。LightroomでConnectを選び、コードを表示します。通常どおりサインインし、ブラウザとLightroomのコードを照合します。Publish galleries to workspaceで目的のワークスペースを選び、Allowを選択した後、Lightroomに戻るかタブを閉じます。その間も確認は続きます。" width="1200" height="675" loading="lazy" decoding="async" /></picture></a><figcaption>手順図はLightroomで接続を選びコードを表示するところから始まり、許可後にLightroomに戻るかタブを閉じ、その間も定期的な確認が続くところで終わります。 <a class="workflow-map-full" href="/screenshots/lightroom-choose-workspace-help-workflow-2026-10-14.webp" data-light-href="/screenshots/lightroom-choose-workspace-help-workflow-2026-10-14.webp" data-dark-href="/screenshots/lightroom-choose-workspace-help-workflow-2026-10-14-dark.webp">スクリーンショットを原寸大で開く</a>。</figcaption></figure>

## 手順

1. Lightroom Classicで**Connect**を選択し、`XXXX-XXXX`のコードを表示したまま、プラグインがdosyaの承認ページを開くのを待ってください。
2. アカウント名義人としてサインインし、ブラウザのコードをLightroomのコードと比較してください。リンクを他の人から受け取った場合は、リクエストを拒否してください。
3. **ギャラリーをワークスペースに公開**で目的のワークスペースを選択してください。現在のdosyaワークスペースが選択可能な場合は事前に選択され、そうでない場合は最初の所属先が使われます。
4. 制限のないロールに**upload_files**、**create_folders**、**create_share_links**の権限があることを確認し、**許可**を選択してください。
5. **Lightroom Classicに戻る**と表示されることを確認してください。**許可**を選択した後は、Lightroomに戻るかタブを閉じることができます。プラグインは3秒ごとに独立して確認を続け、承認されたキーとワークスペース名を保存します。
6. **ファイル → プラグインマネージャー**で接続確認を選択し、接続されたユーザー名とワークスペース名が正しいことを確認してください。

リクエストの有効期間は600秒で、8文字のコードが使われます。新しいコードを取得するには、もう一度**Connect**を選択してください。ワークスペースの一覧が空の場合は、**公開先のワークスペースがありません。**と表示されます。APIキーの上限は無料アカウントでは3件、すべてのアカウントでは20件です。上限に達した場合は、**Settings → API keys**で未使用のキーを無効化するよう案内されます。後でワークスペースを切り替えるには、接続を解除して再接続する必要があります。

## 完了後の状態

プラグインに`Lightroom Classic: <device>`という名前のキーが保存され、選択したワークスペースが表示されます。公開時にフォルダーの作成、ファイルのアップロード、ギャラリーリンクの作成ができる範囲は、選択したワークスペースの権限に限られます。

## 関連ガイド

- [APIキーを作成・管理する](/developers/api-key)
- [dosyaのアプリを選ぶ](/account/choose-app)
