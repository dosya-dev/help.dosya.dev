---
{
  "articleId": "hc-lightroom-collect-client-favourites",
  "locale": "ja",
  "revision": 1,
  "title": "Lightroomギャラリーでクライアントのお気に入りを集める",
  "summary": "クライアントにギャラリーで名前などの入力、お気に入りの選択、メモの追加、提出を行ってもらい、Lightroomで記録された選択と状態を取得できることを確認します。",
  "category": "integrations",
  "articleSlug": "lightroom-collect-client-favourites",
  "status": "published",
  "lastReviewed": "2026-11-08",
  "verification": "apps/api/src/pages/api/galleries/[id]/selections.ts, apps/api/src/pages/api/share/[token]/gallery/clients.ts, apps/api/src/pages/api/share/[token]/gallery/selections.ts, apps/api/src/pages/api/share/[token]/gallery/submit.ts, apps/api/src/lib/galleries/limits.ts, apps/lightroom/dosya.lrdevplugin/DosyaSelections.lua, apps/lightroom/dosya.lrdevplugin/DosyaMenu.luaに照らして2026-10-14に確認しました。本番環境の動作は確認していません。この改訂版は公開待ちです。",
  "related": [
    "hc-lightroom-enable-client-favourites",
    "hc-lightroom-publish-gallery"
  ],
  "keywords": [
    "Lightroom クライアント お気に入り 収集",
    "Lightroom クライアントの選択",
    "dosya ヘルプ",
    "クラウドストレージ 連携"
  ],
  "sourceRevision": 5,
  "sourceHash": "c74cd0874b3dd2992f680c5f73a60f23ee7e5314f8c20075e00568bb1b7cd6f1"
}
---
**Let clients pick favourites**が有効なdosyaギャラリーでは、本人を識別したクライアントごとにお気に入りが記録されます。後で識別できるテスト用の名前を使用してください。Lightroomはクライアント名、現在の選択、提出状態、メモをインポートし、カタログ内の元の写真は変更しません。

<figure class="help-screenshot"><a class="workflow-map-link" href="/screenshots/lightroom-collect-client-favourites-help-workflow-2026-10-14.webp" data-light-href="/screenshots/lightroom-collect-client-favourites-help-workflow-2026-10-14.webp" data-dark-href="/screenshots/lightroom-collect-client-favourites-help-workflow-2026-10-14-dark.webp"><picture class="workflow-map"><source data-theme-source="dark" media="not all" srcset="/screenshots/lightroom-collect-client-favourites-help-workflow-2026-10-14-dark.webp" type="image/webp" /><img src="/screenshots/lightroom-collect-client-favourites-help-workflow-2026-10-14.webp" alt="Lightroomギャラリーでお気に入りを集める4段階の手順図。公開ギャラリーをプライベートブラウザで開き、受信者のアクセス手順に従います。後で確認できる写真をお気に入りにし、可能ならメモを追加します。該当する公開コレクションを対象にdosyaから選択を同期し、クライアントごとのコレクションとテストしたお気に入りを比較します。" width="1200" height="675" loading="lazy" decoding="async" /></picture></a><figcaption>この手順図は「公開ギャラリーをプライベートブラウザで開き、受信者のアクセス手順に従う」から始まり、「クライアントごとのコレクションを開き、テストしたお気に入りと比較する」で終わります。<a class="workflow-map-full" href="/screenshots/lightroom-collect-client-favourites-help-workflow-2026-10-14.webp" data-light-href="/screenshots/lightroom-collect-client-favourites-help-workflow-2026-10-14.webp" data-dark-href="/screenshots/lightroom-collect-client-favourites-help-workflow-2026-10-14-dark.webp">スクリーンショットを原寸で開く</a>。</figcaption></figure>

## 手順

1. **Let clients pick favourites**を有効にしてギャラリーを公開し、サインアウトしたブラウザまたはプライベートブラウザでクライアントリンクを開いて、受信者と同じ手順でテストしてください。
2. 識別しやすいクライアント名と、求められた識別情報を入力してください。リンクにパスワードや受信者の確認も設定されている場合は、写真を選ぶ前にアクセス確認を完了してください。
3. ギャラリー内の後で確認できる写真を数枚お気に入りにしてください。メモを入力できる場合は短いメモを追加してください。Lightroomは取得したメモを最大500 UTF-16コード単位で表示し、切り詰めた場合は省略記号を追加します。
4. 選択が確定したら、ギャラリーの提出操作を行ってください。提出済みの選択は`submitted`になり、未送信の選択は`in progress`のままですが取得できます。
5. Lightroom Classicに戻り、該当するdosya公開コレクションを選択して、**Library → Plug-in Extras → Sync client selections from dosya**を選択してください。
6. **Client selections synced**の結果を確認し、**dosya client selections**内のクライアントコレクションを開いて、テストでお気に入りにした写真と内容が完全に一致するか比較してください。

**訪問者数の上限。** 1つのギャラリーに登録できる名前を入力して選択するクライアントは最大200人です。上限に達した後の登録には`This gallery has reached its limit of people picking favourites. Ask the photographer for help.`が返されます。dosyaにはギャラリーのクライアントを個別に削除する操作がないため、200人に達した後に別の人が登録する必要がある場合は、新しいギャラリーを公開してください。

**クライアント側の動作。** 訪問者は引き続きギャラリーを利用でき、アクセスルールも変わりません。同期してもクライアントには通知されず、選択もロックされません。後でクライアントが選択を変更すると、次の同期でそのクライアントのコレクションの内容が置き換わります。

**失敗時の動作。** ギャラリーを読み取れなかった場合、結果には失敗したギャラリーの数と最初のサーバーエラーが表示されます。処理全体を停止する認証または接続エラーが発生すると、カタログへの書き込みは行われません。Lightroomの内容が最新であると判断する前にエラーを解消してください。

## 期待される結果

同期結果にテスト用の名前が表示され、そのLightroomコレクションに選択した写真が含まれます。メタデータでは提出済みと作業中の選択が区別されます。

## 関連ガイド

- [クライアントのお気に入りを有効にする](/integrations/lightroom-enable-client-favourites)
- [Lightroomギャラリーを公開する](/integrations/lightroom-publish-gallery)
