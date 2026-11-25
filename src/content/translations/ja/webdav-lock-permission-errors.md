---
{
  "articleId": "hc-webdav-lock-permission-errors",
  "locale": "ja",
  "revision": 1,
  "title": "WebDAVのロックと権限のエラーを解決する",
  "summary": "WebDAVの403権限拒否、412事前条件の競合、423コンテンツロックを区別し、報告された原因を修正してから再試行します。",
  "category": "integrations",
  "articleSlug": "webdav-lock-permission-errors",
  "status": "published",
  "lastReviewed": "2026-11-09",
  "verification": "2026-10-14にapps/api/src/pages/webdav/[...path].ts、apps/api/src/lib/webdav/methods/lock.ts、apps/api/src/lib/webdav/methods/put.ts、apps/api/src/lib/webdav/methods/move.ts、apps/api/src/lib/webdav/methods/delete.ts、apps/api/src/lib/webdav/views.ts、apps/api/src/lib/backup-lock.tsを参照してローカルで実装を確認しました。本番環境のエラーは再現していません。",
  "related": [
    "hc-webdav-connect",
    "hc-webdav-cyberduck"
  ],
  "keywords": [
    "WebDAV ロック 権限 エラー",
    "WebDAVマウントドライブの操作",
    "dosyaヘルプ",
    "クラウドストレージ連携"
  ],
  "sourceRevision": 5,
  "sourceHash": "cc1446f51263da4e44e70b09e7d258148574cd48a5e7964e5aa68f8ef95dcff7"
}
---
WebDAVクライアントは異なるサーバーレスポンスを「権限が拒否されました」や「ファイルがロックされています」にまとめることがあります。認証情報を変更する前にHTTPステータスと本文を保存してください。dosyaは認可やポリシーの拒否に403、状態の事前条件の不一致に412、保護されたコンテンツに423、回数や使用量の制限に429を使用します。

<figure class="help-screenshot"><a class="workflow-map-link" href="/screenshots/webdav-lock-permission-errors-help-workflow-2026-10-14.webp" data-light-href="/screenshots/webdav-lock-permission-errors-help-workflow-2026-10-14.webp" data-dark-href="/screenshots/webdav-lock-permission-errors-help-workflow-2026-10-14-dark.webp"><picture class="workflow-map"><source data-theme-source="dark" media="not all" srcset="/screenshots/webdav-lock-permission-errors-help-workflow-2026-10-14-dark.webp" type="image/webp" /><img src="/screenshots/webdav-lock-permission-errors-help-workflow-2026-10-14.webp" alt="WebDAVステータスを記録し、示された403権限を修正し、412の事前条件を照合して、423の製品ロックを解決する4段階の手順。" width="1200" height="675" loading="lazy" decoding="async" /></picture></a><figcaption>WebDAVステータスを記録し、示された403権限を修正し、412の事前条件を照合して、423の製品ロックを解決する4段階の手順。<a class="workflow-map-full" href="/screenshots/webdav-lock-permission-errors-help-workflow-2026-10-14.webp" data-light-href="/screenshots/webdav-lock-permission-errors-help-workflow-2026-10-14.webp" data-dark-href="/screenshots/webdav-lock-permission-errors-help-workflow-2026-10-14-dark.webp">スクリーンショットを原寸大で開く</a>。</figcaption></figure>

dosyaはクライアントとの互換性のためにクラス2のWebDAVロックを通知します。通常のLOCKには1時間でタイムアウトする不透明なトークンが返されますが、これは永続的なdosyaのコンテンツロックではありません。実際の423レスポンスはファイルやフォルダーの保護、祖先のロック、封印されたVaultの移動先、ロックされたWordPressバックアップによって返されます。

## 手順

1. 自動再試行を停止し、操作、転送元パス、移動先パス、HTTPステータス、レスポンスのテキスト、時刻、クライアントのバージョンを記録してください。ログを保存する前に認証ヘッダーと`dos_…`シークレットを取り除きます。
2. 403の場合は本文を確認してください。キーのスコープ、WebDAVプロトコルの選択、キーやロールのIPまたは利用可能時間の条件、ワークスペースへの固定、メンバーシップ、ロールのWebDAVアクセス、操作権限、スマートビューの対象、拡張子ポリシー、フォルダーアンカーにはそれぞれ異なる対処が必要です。
3. 412 **Precondition Failed**の場合、対象を更新し、ローカルの項目と比較してください。`If-Match`はETagの変更後の上書きを拒否します。`If-None-Match: *`または`Overwrite: F`は、現在存在する名前の置換を拒否します。
4. 423 **Locked**の場合、dosyaで対象と移動先のすべての祖先を確認してください。該当するファイル、フォルダー、Vault、バックアップの操作からロックを解除します。WebDAV UNLOCKを繰り返しても製品のロックは回避できません。
5. 429の場合、同時実行中の作業を一時停止し、`Retry-After`に従ってください。dosyaはIPごとに1分あたり1,200件、ユーザーごとに1分あたり600件の制限と、明示的なキーやロールの使用量制限を適用します。
6. 原因が変わってからデータを破壊しない操作を1回再試行し、含まれるフォルダーを更新してください。同じステータスが続く場合は、記録した情報を保持し、無関係な権限を広げずに対応を依頼してください。

<figure class="help-screenshot"><a href="/screenshots/developer-webdav-overview-2026-10-13.webp"><img src="/screenshots/developer-webdav-overview-2026-10-13.webp" alt="マウントドライブの手順としてGet API Key、Connect、Browseの段階を示すdosyaのWebDAV概要。" width="1200" height="630" loading="lazy" decoding="async" /></a><figcaption>マウントドライブの手順としてGet API Key、Connect、Browseの段階を示すdosyaのWebDAV概要。<a href="/screenshots/developer-webdav-overview-2026-10-13.webp">スクリーンショットを原寸大で開く</a>。</figcaption></figure>

読み取り専用キーでは書き込み前に403が返されます。MOVEにはフルスコープに加え、名前が変わる場合は名前変更権限、親が変わる場合はアップロード権限、既存の移動先を上書きする場合は削除権限が必要です。ロックされた転送元または移動先には423が返されます。同時操作で移動先が変わった場合は、412ではなく再試行を促す409が返ることもあります。

最初の対処としてマウントを削除して作り直すのは避けてください。有用なステータスの詳細が消える場合があり、サーバー側のロール、ロック、キーのスコープ、コンテンツの事前条件は変わりません。

## 期待される結果

クライアントの再試行はステータスごとの原因を修正してから行います。403は権限やポリシーの修正後、412は変更された状態の照合後、423は許可されたロック解除後、429は待機後に再試行します。メッセージを消すためだけにアクセス範囲を広げることはありません。

## 関連ガイド

- [WebDAVで接続する](/integrations/webdav)
- [dosyaをCyberduckに接続する](/integrations/webdav-cyberduck)
