---
{
  "articleId": "hc-webdav-rename-move",
  "locale": "ja",
  "revision": 1,
  "title": "WebDAVでファイルの名前を変更・移動する",
  "summary": "フルアクセスキーを使ってdosyaのファイルをWebDAVで名前変更または移動し、必要なロール権限を確認して、意図しない移動先の上書きを防ぎます。",
  "category": "integrations",
  "articleSlug": "webdav-rename-move",
  "status": "published",
  "lastReviewed": "2026-11-09",
  "verification": "2026-10-14にapps/api/src/lib/webdav/methods/move.ts、apps/api/src/lib/webdav/utils.ts、apps/api/src/lib/webdav/views.ts、apps/api/src/lib/webdav/listing-cache.ts、apps/api/src/lib/backup-lock.ts、apps/api/src/pages/webdav/[...path].tsを参照してローカルで実装を確認しました。本番環境の対象の名前変更や移動は行っていません。2026-10-23にapps/api/src/lib/webdav/methods/move.tsとそのmove.repo.unit.test.ts、apps/api/src/lib/repo/repo-d1/files.ts、apps/api/src/lib/workspace-do/repo/files.ts、apps/api/src/pages/api/files/[id]/index.tsの復元処理を限定的に確認しました。MOVEによる上書きでは置き換えられたファイルが復元可能な状態で削除され、共有リンクが無効化されます。通常のアクセス確認と元の場所での有効な名前の競合を解決した後、完全消去前であれば行を復元できます。復元しても無効化された共有リンクは再び有効になりません。場所に関する一律の不可逆という記述をこの区別に置き換えました。記事全体の元のレビュー日は維持しています。本番環境への書き込みは行っていません。",
  "related": [
    "hc-webdav-connect",
    "hc-webdav-cyberduck"
  ],
  "keywords": [
    "WebDAV 名前変更 移動",
    "WebDAVマウントドライブの操作",
    "dosyaヘルプ",
    "クラウドストレージ連携"
  ],
  "sourceRevision": 6,
  "sourceHash": "04d39591c09db3a644a5f082c7cc69d24c3e0456f7a26bed50a77090dfe2169b"
}
---
WebDAVは名前変更、フォルダーの変更、またはその両方に1件のMOVEリクエストを使用します。dosyaでは**フルアクセス** APIキーが必要です。ワークスペースのロールでは、名前が変わる場合は名前変更、親が変わる場合はアップロード、既存の移動先を上書きする場合は削除が許可されている必要があります。

<figure class="help-screenshot"><a class="workflow-map-link" href="/screenshots/webdav-rename-move-help-workflow-2026-10-14.webp" data-light-href="/screenshots/webdav-rename-move-help-workflow-2026-10-14.webp" data-dark-href="/screenshots/webdav-rename-move-help-workflow-2026-10-14-dark.webp"><picture class="workflow-map"><source data-theme-source="dark" media="not all" srcset="/screenshots/webdav-rename-move-help-workflow-2026-10-14-dark.webp" type="image/webp" /><img src="/screenshots/webdav-rename-move-help-workflow-2026-10-14.webp" alt="フルアクセス権限を確認し、未使用の移動先を選び、WebDAV MOVEを1回実行して、転送元と移動先のフォルダーを確認する4段階の手順。" width="1200" height="675" loading="lazy" decoding="async" /></picture></a><figcaption>フルアクセス権限を確認し、未使用の移動先を選び、WebDAV MOVEを1回実行して、転送元と移動先のフォルダーを確認する4段階の手順。<a class="workflow-map-full" href="/screenshots/webdav-rename-move-help-workflow-2026-10-14.webp" data-light-href="/screenshots/webdav-rename-move-help-workflow-2026-10-14.webp" data-dark-href="/screenshots/webdav-rename-move-help-workflow-2026-10-14-dark.webp">スクリーンショットを原寸大で開く</a>。</figcaption></figure>

操作は**All**またはアンカー付きマウントの実際のツリーで行ってください。アンカーのない**Documents**、**Videos**、**Images**、**Shared**、**Deleted**のビューは読み取り専用の表示であり、MOVEの転送元や移動先にはできません。

## 手順

1. キーに**フルアクセス**とWebDAVが含まれ、現在のワークスペースにアクセスできることを確認してください。名前変更にはロールの名前変更権限、別のフォルダーへの移動にはアップロード権限があることを確認します。
2. dosyaのファイル画面で転送元を確認し、最終的な名前が未使用の移動先を選んでください。操作前に転送元と移動先のフォルダー、名前、容量、現在のバージョンを記録します。
3. 対象と両方のフォルダーツリーで、ファイル、祖先、Vault、WordPressバックアップのロックを確認してください。保護された転送元や封印された移動先には423が返され、dosyaでロック解除する必要があります。
4. WebDAVクライアントで項目の名前を変更するか1回ドラッグし、MOVEの結果を待ってください。移動先は同じdosya WebDAVオリジン上で、マウントされたワークスペースまたはアンカー内にある必要があります。
5. 古いフォルダーと新しいフォルダーを更新します。転送元のパスが解決されなくなり、移動先に目的の名前と容量の項目が1件だけ表示されることを確認してください。
6. 移動先のdosyaのファイル画面を開き、項目を確認します。クライアントに409または412が表示された場合、再移動する前に更新し、同時操作による状態を照合してください。

<figure class="help-screenshot"><a href="/screenshots/developer-webdav-overview-2026-10-13.webp"><img src="/screenshots/developer-webdav-overview-2026-10-13.webp" alt="マウントドライブへの接続と、ファイル操作を始めるBrowseの段階を示すdosyaのWebDAVページ。" width="1200" height="630" loading="lazy" decoding="async" /></a><figcaption>マウントドライブへの接続と、ファイル操作を始めるBrowseの段階を示すdosyaのWebDAVページ。<a href="/screenshots/developer-webdav-overview-2026-10-13.webp">スクリーンショットを原寸大で開く</a>。</figcaption></figure>

MOVEはクライアントが`Overwrite: F`を送らない限り、上書きを許可されたものとして扱います。ファイルがすでに存在して上書きが行われると、dosyaは移動先のファイルを復元可能な状態で削除し、その共有リンクを無効化して、置換後に204を返します。ロールには移動先のオーナーに応じて自分のファイルまたはすべてのファイルを削除する権限が必要です。新しい移動先には201が返されます。置き換えられたファイルは通常の復元権限に従い、完全消去されるまでゴミ箱から復元できます。まず元の場所で有効な名前との競合を解決してください。ファイルを復元しても無効化された共有リンクは再作成されません。他のファイルの置換と共有リンクの無効化を避けるには未使用の名前を選んでください。

異なる種類の対象同士は上書きできません。無効または存在しない移動先には400/409が返され、非表示の転送元は404として表示されます。同時操作による競合には**Conflict: resource was modified concurrently, retry the move**が返されます。

## 期待される結果

1回のMOVEでファイルが目的の名前とフォルダーに置かれ、古いパスがなくなり、WebDAVとdosyaのファイル画面が一致します。上書きとそのゴミ箱や共有リンクへの影響を明示的に意図した場合を除き、既存の移動先は上書きされません。

## 関連ガイド

- [WebDAVで接続する](/integrations/webdav)
- [dosyaをCyberduckに接続する](/integrations/webdav-cyberduck)
