---
{
  "articleId": "hc-lightroom-connection-code-expired",
  "locale": "ja",
  "revision": 1,
  "title": "Lightroomの接続コードの有効期限が切れた場合",
  "summary": "Lightroomの承認リクエストの期限が切れた場合に、10分間有効な新しいコードで承認し、ワークスペースへの接続を確認します。",
  "category": "integrations",
  "articleSlug": "lightroom-connection-code-expired",
  "status": "published",
  "lastReviewed": "2026-11-08",
  "verification": "2026-10-14にapps/lightroom/dosya.lrdevplugin/DosyaAccount.lua、apps/lightroom/dosya.lrdevplugin/DosyaUI.lua、apps/api/src/lib/lightroom/connect.ts、apps/api/src/pages/api/lightroom/connect/poll.ts、apps/web/src/pages/connect/lightroom.tsxをもとにコードを確認しました。本番環境での動作は確認していません。このリビジョンは公開待ちです。",
  "related": [
    "hc-lightroom-connect-catalog",
    "hc-lightroom-publish-gallery"
  ],
  "keywords": [
    "Lightroomの接続コードの有効期限が切れた場合",
    "Lightroom 接続 公開 トラブルシューティング",
    "dosyaヘルプ",
    "クラウドストレージ連携"
  ],
  "sourceRevision": 5,
  "sourceHash": "2a1d888e83da4c5690a8d44eab3a99736dd346805f908f6cbd30ff8dc4d3e128"
}
---
Lightroomの接続リクエストは600秒で期限切れになります。期限切れ、拒否済み、使用済みのリクエストは終了しており、プラグインで延長することはできません。ブラウザには最初からやり直すよう表示されます。

<figure class="help-screenshot"><a class="workflow-map-link" href="/screenshots/lightroom-connection-code-expired-help-workflow-2026-10-14.webp" data-light-href="/screenshots/lightroom-connection-code-expired-help-workflow-2026-10-14.webp" data-dark-href="/screenshots/lightroom-connection-code-expired-help-workflow-2026-10-14-dark.webp"><picture class="workflow-map"><source data-theme-source="dark" media="not all" srcset="/screenshots/lightroom-connection-code-expired-help-workflow-2026-10-14-dark.webp" type="image/webp" /><img src="/screenshots/lightroom-connection-code-expired-help-workflow-2026-10-14.webp" alt="Lightroomのコードの有効期限が切れた場合の4段階の手順図。期限切れのリクエストを閉じ、古いコードは使えないことを確認します。新しいブラウザのコードを照合し、以前の承認タブは使いません。Connected to dosyaと表示されるのを待ち、使用済みのリクエストは再使用しません。承認後にCheck connectionで新しいワークスペースの認証情報を確認します。" width="1200" height="675" loading="lazy" decoding="async" /></picture></a><figcaption>手順図は期限切れのリクエストを閉じて古いコードが使えないことを確認するところから始まり、承認後に接続と新しいワークスペースの認証情報を確認するところで終わります。 <a class="workflow-map-full" href="/screenshots/lightroom-connection-code-expired-help-workflow-2026-10-14.webp" data-light-href="/screenshots/lightroom-connection-code-expired-help-workflow-2026-10-14.webp" data-dark-href="/screenshots/lightroom-connection-code-expired-help-workflow-2026-10-14-dark.webp">スクリーンショットを原寸大で開く</a>。</figcaption></figure>

## 手順

1. Lightroomに`The connection request expired. Start again.`と表示されたら、進行状況ダイアログを閉じてください。古いブラウザタブには**このリクエストの有効期限が切れています。**と表示される場合もあります。
2. **ファイル → プラグインマネージャー → dosya.dev**に戻り、**Connect...**を選択して別のリクエストトークンと8文字のコードを作成してください。
3. 新しいブラウザタブが開くのを待ち、そのコードが新しいLightroomのダイアログと一致することを確認してください。以前のタブが開いていても、そこで承認しないでください。
4. **ギャラリーをワークスペースに公開**で目的のワークスペースを選択し、新しいリクエストの10分間の有効期限内に**許可**を選択してください。
5. **Connected to dosya**と表示されるまで、Lightroomで確認を続けてください。`This connection request was already used. Start again.`は、別の確認ですでにそのリクエストが使用されたことを意味します。
6. **Check connection**を実行し、ユーザーとワークスペースを確認してください。APIキーの上限が原因で承認できない場合は、**Settings → API keys**で未使用のキーを無効化してから、別のリクエストを作成してください。

**その他の終了状態を示すメッセージ。** **拒否**を選択すると`The connection was declined in the browser.`と表示されます。`Canceled.`はLightroomの進行状況ダイアログがキャンセルされたことを意味します。いずれの場合も使用可能なキーは保存されません。

**一時的なエラー。** 確認中にネットワークやサーバーのエラーが発生しても、リクエストはすぐには破棄されず、期限まで確認が続きます。**Connect...**を繰り返しクリックすると有効なリクエストが増え、誤ったコードを承認しやすくなります。

## 完了後の状態

新しいリクエストだけが承認されて使用され、Lightroomに発行されたキーが保存されます。**Check connection**には、有効期限のエラーなしで選択したワークスペースが表示されます。

## 関連ガイド

- [Lightroomを接続する](/integrations/lightroom-connect-catalog)
- [Lightroomのギャラリーを公開する](/integrations/lightroom-publish-gallery)
