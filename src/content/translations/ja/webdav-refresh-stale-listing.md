---
{
  "articleId": "hc-webdav-refresh-stale-listing",
  "locale": "ja",
  "revision": 1,
  "title": "古いWebDAVフォルダー一覧を更新する",
  "summary": "別のクライアントが変更したdosyaのWebDAVフォルダーを更新し、60秒のキャッシュ期限と大量の一覧の切り詰めを確認します。",
  "category": "integrations",
  "articleSlug": "webdav-refresh-stale-listing",
  "status": "published",
  "lastReviewed": "2026-11-09",
  "verification": "2026-10-14にapps/api/src/lib/webdav/listing-cache.ts、apps/api/src/lib/webdav/methods/propfind.ts、apps/api/src/lib/webdav/utils.ts、apps/api/src/lib/webdav/path-resolver.ts、apps/api/src/lib/webdav/views.ts、apps/api/src/pages/webdav/[...path].tsを参照してローカルで実装を確認しました。本番環境のフォルダーキャッシュは測定していません。",
  "related": [
    "hc-webdav-connect",
    "hc-webdav-lock-permission-errors"
  ],
  "keywords": [
    "WebDAV 古い一覧 更新",
    "WebDAV接続の信頼性の詳細",
    "dosyaヘルプ",
    "クラウドストレージ連携"
  ],
  "sourceRevision": 5,
  "sourceHash": "e0520d7744c32cfc3219f4eaa2b981c6d2aa9d1ba5757f1c4f808f3fe3a73fe4"
}
---
dosyaは対応する変更の後にWebDAVフォルダーキャッシュを無効化します。無効化が漏れた場合も、サーバーの60秒の期限により直下の項目の古い一覧が残る時間は制限されます。デスクトップクライアントが独自のキャッシュをより長く保持する場合があるため、再マウント前に該当フォルダーを更新し、dosyaのファイル画面と比較してください。

<figure class="help-screenshot"><a class="workflow-map-link" href="/screenshots/webdav-refresh-stale-listing-help-workflow-2026-10-14.webp" data-light-href="/screenshots/webdav-refresh-stale-listing-help-workflow-2026-10-14.webp" data-dark-href="/screenshots/webdav-refresh-stale-listing-help-workflow-2026-10-14-dark.webp"><picture class="workflow-map"><source data-theme-source="dark" media="not all" srcset="/screenshots/webdav-refresh-stale-listing-help-workflow-2026-10-14-dark.webp" type="image/webp" /><img src="/screenshots/webdav-refresh-stale-listing-help-workflow-2026-10-14.webp" alt="dosyaのファイル画面で項目を確認し、Allの下の対応するフォルダーを開き、60秒待ってPROPFINDの切り詰めを確認する4段階の手順。" width="1200" height="675" loading="lazy" decoding="async" /></picture></a><figcaption>dosyaのファイル画面で項目を確認し、Allの下の対応するフォルダーを開き、60秒待ってPROPFINDの切り詰めを確認する4段階の手順。<a class="workflow-map-full" href="/screenshots/webdav-refresh-stale-listing-help-workflow-2026-10-14.webp" data-light-href="/screenshots/webdav-refresh-stale-listing-help-workflow-2026-10-14.webp" data-dark-href="/screenshots/webdav-refresh-stale-listing-help-workflow-2026-10-14-dark.webp">スクリーンショットを原寸大で開く</a>。</figcaption></figure>

キャッシュのヒットでは古い子項目が期限まで残ることがあります。一方、項目が見つからない原因が常に権限とは限りません。アクセスできない閲覧者には非表示のコンテンツは意図的に表示されず、階層のないスマートビューは**All**の下の実際の場所とは別に変わる場合があります。

## 手順

1. dosyaの**ファイル**で、項目の現在のワークスペース、実際のフォルダー、正確な名前と、作成、名前変更、移動、置換、ゴミ箱への移動、復元のどれが行われたかを確認してください。この確認ではブラウザの画面を正しい状態の参照先として保持します。
2. WebDAVクライアントで**All**の下またはアンカー付きルート内の対応するフォルダーに移動します。実際のツリーのフォルダーと**Documents**、**Images**、**Shared**などの階層のないビューを比較しないでください。
3. そのフォルダーでクライアントの更新または再読み込みコマンドを使い、いったん離れてから開き直します。WebDAVの書き込みが成功すると通常、転送元と移動先の一覧はすぐに無効化されます。
4. 古い一覧が残る場合は60秒以上待ち、もう一度更新してください。dosyaのサーバーの読み取りキャッシュは、直下の項目が1,000件以下のフォルダーにこの固定期限を使用します。より大きなフォルダーは最新の状態が提供されます。
5. 2回目の更新後も必要な場合に限り、書き込みが行われていないことを確認して切断し、再マウントします。同じパスを開き直し、名前と容量をブラウザと比較してください。
6. まだ項目がない場合は、既知のパスに1件直接アクセスしてPROPFINDレスポンスを記録します。Depth:1の一覧は表示可能な25,000件を上限とし、`X-Dosya-Truncated: returned/total`を返します。更新しても上限を超える項目は表示されません。

<figure class="help-screenshot"><a href="/screenshots/developer-webdav-overview-2026-10-13.webp"><img src="/screenshots/developer-webdav-overview-2026-10-13.webp" alt="ラベル付き接続URLと、このガイドで更新するBrowseの段階を示すdosyaのWebDAVページ。" width="1200" height="630" loading="lazy" decoding="async" /></a><figcaption>ラベル付き接続URLと、このガイドで更新するBrowseの段階を示すdosyaのWebDAVページ。<a href="/screenshots/developer-webdav-overview-2026-10-13.webp">スクリーンショットを原寸大で開く</a>。</figcaption></figure>

**Resource not found**はパスが存在しないか非表示であることを意味する場合があります。フォルダーアンカー付きのキーにはそのサブツリーのみが表示され、アンカーをゴミ箱に移動するとマウントはアクセスを拒否します。ユーザーのロールと作業で本当に必要な場合を除き、項目を表示するために範囲の広いキーに切り替えないでください。

ファイルを開いていない場合、クライアントの更新と再マウントは読み取り操作です。名前の変更を取り消したり、削除された項目を復元したり、失われたアップロードを再作成したりするものではありません。

## 期待される結果

更新、60秒の期限、または正常な再マウントの後、マウントされたフォルダーが確認済みのdosyaのファイル画面の場所と一致します。一致しない場合は、キャッシュの問題だと延々推測する代わりに、非表示やアンカー付きのパス、誤ったワークスペース、存在しない対象、25,000件の切り詰めを記録した情報で特定できます。

## 関連ガイド

- [WebDAVで接続する](/integrations/webdav)
- [WebDAVのロックと権限のエラーを解決する](/integrations/webdav-lock-permission-errors)
