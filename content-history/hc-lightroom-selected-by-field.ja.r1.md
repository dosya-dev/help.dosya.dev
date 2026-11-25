---
{
  "articleId": "hc-lightroom-selected-by-field",
  "locale": "ja",
  "revision": 1,
  "title": "Lightroomで写真を選択した人を確認する",
  "summary": "ギャラリーの選択を同期し、Selected by (dosya)で絞り込んで複数のクライアント名と提出状態を確認します。再同期後に解除された選択が消えることも確認します。",
  "category": "integrations",
  "articleSlug": "lightroom-selected-by-field",
  "status": "published",
  "lastReviewed": "2026-11-08",
  "verification": "2026-10-14にapps/lightroom/dosya.lrdevplugin/DosyaMetadata.lua、apps/lightroom/dosya.lrdevplugin/DosyaSelections.lua、apps/lightroom/tests/selections_test.luaのコードをローカルで確認。本番カタログでLightroomのライブラリフィルターは操作していません。2026-10-23に限定的なコード確認を実施：apps/lightroom/dosya.lrdevplugin/DosyaSelections.luaは、選択が残っているクライアントの名前と提出状態を集約し、誰も残っていない場合にのみ写真のメタデータを消去します。選択解除の確認手順のみ修正しました。本番カタログやギャラリーは変更していません。",
  "related": [
    "hc-lightroom-enable-client-favourites",
    "hc-lightroom-publish-gallery"
  ],
  "keywords": [
    "Lightroom Selected byフィールド",
    "Lightroomクライアントの選択",
    "dosyaヘルプ",
    "クラウドストレージ連携"
  ],
  "sourceRevision": 6,
  "sourceHash": "871ee4f863d3f2042a5cbe15b96a67bc526cc0d1ae61f82d082a45ed766734c5"
}
---
**Selected by (dosya)**は、**Sync client selections from dosya**によって書き込まれる読み取り専用のプラグインメタデータです。Lightroomのライブラリで検索や閲覧ができます。複数のクライアント名が並べ替えられ、カンマ区切りで表示されることがあります。


<figure class="help-screenshot"><a class="workflow-map-link" href="/screenshots/lightroom-selected-by-field-help-workflow-2026-10-14.webp" data-light-href="/screenshots/lightroom-selected-by-field-help-workflow-2026-10-14.webp" data-dark-href="/screenshots/lightroom-selected-by-field-help-workflow-2026-10-14-dark.webp"><picture class="workflow-map"><source data-theme-source="dark" media="not all" srcset="/screenshots/lightroom-selected-by-field-help-workflow-2026-10-14-dark.webp" type="image/webp" /><img src="/screenshots/lightroom-selected-by-field-help-workflow-2026-10-14.webp" alt="選択済みの写真を同期し、Selected by (dosya)で絞り込み、クライアント別コレクションと集約された状態を確認してから、選択解除が反映されることを確認する4段階の手順図。" width="1200" height="675" loading="lazy" decoding="async" /></picture></a><figcaption>選択済みの写真を同期し、Selected by (dosya)で絞り込み、クライアント別コレクションと集約された状態を確認してから、選択解除が反映されることを確認する4段階の手順図。<a class="workflow-map-full" href="/screenshots/lightroom-selected-by-field-help-workflow-2026-10-14.webp" data-light-href="/screenshots/lightroom-selected-by-field-help-workflow-2026-10-14.webp" data-dark-href="/screenshots/lightroom-selected-by-field-help-workflow-2026-10-14-dark.webp">スクリーンショットを拡大表示</a>。</figcaption></figure>

## 手順

1. お気に入りを有効にしてコレクションを公開し、クライアントに写真を選択してもらいます。その後、**Library → Plug-in Extras → Sync client selections from dosya**を選択してください。
2. **Client selections synced**が表示されるまで待ち、概要に対象のギャラリーとクライアントの数が含まれることを確認してください。
3. Lightroom Classicの**Library**モジュールでプラグインメタデータを表示し、メタデータフィルターまたは検索可能なフィールドの一覧で**Selected by (dosya)**を選択してください。
4. クライアントの値を選択してください。AnnaとBenが選択した写真は`Anna, Ben`として保存されます。結果を絞り込むときは表示されたクライアント名を正確に使ってください。
5. **Selection status (dosya)**を写真単位の集約値として確認してください。`submitted`は選択したクライアントの少なくとも1人が提出済みであることを示し、`in progress`は誰も提出していないことを示します。`submitted`が表示された全員に当てはまると解釈しないでください。写真を選択した人は各**dosya client selections → _gallery_ - _client_**コレクションへの所属で特定し、**dosya gallery**の値を確認してください。
6. クライアントが写真の選択を解除したら、再度同期し、そのクライアントのコレクションから写真が消えたことを確認してください。写真の集約された名前と状態には、選択が残っているクライアントが反映されます。選択しているクライアントが誰もいなくなった場合にのみ消去されます。

プラグインはリモートファイルIDを公開済みの写真に対応付けます。対応付けられない場合は、`source_ref`として保存されたLightroomの写真UUIDを使います。クライアント名は訪問者が入力した名前であり、認証済みのdosyaアカウントの識別情報ではありません。**Selection status (dosya)**は選択した全クライアントを1つの集約値にまとめますが、クライアント別コレクションには個々の選択が保持されます。


<figure class="help-screenshot"><a href="/screenshots/lightroom-integration-overview-2026-10-13.webp"><img src="/screenshots/lightroom-integration-overview-2026-10-13.webp" alt="「Lightroomで写真を選択した人を確認する」の参考画像。カメラの絞りのイラストを添えたLightroom Classic連携のタイトルカード。" width="1200" height="630" loading="lazy" decoding="async" /></a><figcaption>「Lightroomで写真を選択した人を確認する」の参考画像。カメラの絞りのイラストを添えたLightroom Classic連携のタイトルカード。<a href="/screenshots/lightroom-integration-overview-2026-10-13.webp">スクリーンショットを拡大表示</a>。</figcaption></figure>

## 期待される結果

ライブラリフィルターには、指定したクライアントが現在選択している写真が表示されます。クライアント別コレクションで各選択者を特定でき、写真単位の状態は提出済みの人がいるかどうかを示します。その後の同期で、解除された選択のメタデータが削除されます。

同期に成功した後もフィールドが空の場合は、選択した写真が同期済みの公開コレクションに属していることを確認してください。ギャラリーの読み取りに問題があると同期の概要に表示されます。**Lightroom’s catalog is busy, so the client selections were not written. Try again in a moment.**と表示された場合は、何も変更されていません。

## 関連ガイド

- [クライアントのお気に入りを有効にする](/integrations/lightroom-enable-client-favourites)
- [Lightroomギャラリーを公開する](/integrations/lightroom-publish-gallery)
