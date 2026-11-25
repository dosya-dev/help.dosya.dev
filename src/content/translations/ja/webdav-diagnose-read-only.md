---
{
  "articleId": "hc-webdav-diagnose-read-only",
  "locale": "ja",
  "revision": 1,
  "title": "読み取り専用のWebDAVマウントを調べる",
  "summary": "APIキーのスコープ、ワークスペースのロール、スマートビューの対象、フォルダーアンカー、コンテンツのロックを確認し、dosyaのWebDAVマウントが読み取り専用になる原因を調べます。",
  "category": "integrations",
  "articleSlug": "webdav-diagnose-read-only",
  "status": "published",
  "lastReviewed": "2026-11-09",
  "verification": "2026-10-14にapps/web/src/pages/integrations/webdav.tsx、apps/api/src/pages/webdav/[...path].ts、apps/api/src/lib/webdav/views.ts、apps/api/src/lib/webdav/methods/put.ts、apps/api/src/lib/webdav/methods/mkcol.ts、apps/api/src/lib/webdav/methods/move.ts、apps/api/src/lib/webdav/methods/get.tsを参照してローカルで実装を確認しました。本番環境への書き込みは試していません。",
  "related": [
    "hc-webdav-connect",
    "hc-webdav-lock-permission-errors"
  ],
  "keywords": [
    "WebDAV 読み取り専用 調査",
    "WebDAV接続の信頼性の詳細",
    "dosyaヘルプ",
    "クラウドストレージ連携"
  ],
  "sourceRevision": 5,
  "sourceHash": "dd612265dc96de3ed79fcbd4b911c1b882ab604bce8cb60989a85be75bc8da31"
}
---
マウントでファイルを一覧表示できても、変更が拒否される原因はいくつかあります。APIキーが**Read only**である、ワークスペースのロールにアップロード、作成、名前変更、移動、削除の権限がない、対象が読み取り専用のスマートビューである、またはファイル、祖先フォルダー、Vault、WordPressバックアップがロックされている場合があります。

<figure class="help-screenshot"><a class="workflow-map-link" href="/screenshots/webdav-diagnose-read-only-help-workflow-2026-10-14.webp" data-light-href="/screenshots/webdav-diagnose-read-only-help-workflow-2026-10-14.webp" data-dark-href="/screenshots/webdav-diagnose-read-only-help-workflow-2026-10-14-dark.webp"><picture class="workflow-map"><source data-theme-source="dark" media="not all" srcset="/screenshots/webdav-diagnose-read-only-help-workflow-2026-10-14-dark.webp" type="image/webp" /><img src="/screenshots/webdav-diagnose-read-only-help-workflow-2026-10-14.webp" alt="拒否されたWebDAV操作を記録し、操作に対応するスコープを照合して、Allまたはアンカー付きツリーでテストし、製品のロックを確認する4段階の手順。" width="1200" height="675" loading="lazy" decoding="async" /></picture></a><figcaption>拒否されたWebDAV操作を記録し、操作に対応するスコープを照合して、Allまたはアンカー付きツリーでテストし、製品のロックを確認する4段階の手順。<a class="workflow-map-full" href="/screenshots/webdav-diagnose-read-only-help-workflow-2026-10-14.webp" data-light-href="/screenshots/webdav-diagnose-read-only-help-workflow-2026-10-14.webp" data-dark-href="/screenshots/webdav-diagnose-read-only-help-workflow-2026-10-14-dark.webp">スクリーンショットを原寸大で開く</a>。</figcaption></figure>

アンカーのないマウントでは**All**が実際の書き込み可能なツリーを表します。**Documents**、**Videos**、**Images**、**Shared**、**Deleted**は、同じファイルを**All**から変更できる場合でも、階層のない読み取り専用ビューです。フォルダーアンカー付きマウントに予約済みのスマートビューはないため、Documentsという名前の実際のフォルダーは通常のフォルダーのままです。

## 手順

1. 一意の名前の空フォルダーまたは小さなファイルで無害な操作を1回再現し、HTTPステータスまたはクライアントのテキストを記録してください。一覧表示、ダウンロード、アップロード、フォルダー作成、名前変更、移動、削除のどれが失敗したかも記録します。
2. **プロフィール → API（APIキー）**で認証情報の**権限**を確認してください。**Read only**ではPUT、MKCOL、MOVE、DELETE、LOCKを実行できません。**アップロードのみ**ではアップロードできますがダウンロードはできません。MOVEによる移動や名前変更とDELETEには**フルアクセス**が必要です。
3. キーにWebDAVが含まれ、このワークスペースまたはアンカーにアクセスでき、IP、利用可能時間、使用量、容量、同時実行の条件を満たしていることを確認します。次にワークスペースのロールでWebDAVと実行するファイル操作そのものが許可されていることを確認してください。
4. パスがスマートビューのラベルで始まる場合、**All**内のファイルの実際のフォルダーでテストをやり直してください。**Documents**や**Shared**から読み取れたことを、そのビューで書き込みできる証拠と考えないでください。
5. 対象とその親のロック状態を確認してください。ロックされたファイル、封印された祖先、保護されたバックアップ、新しいコンテンツを受け入れられない移動先にはdosyaは423を返します。ロック解除にはWebDAVのLOCKトークンではなく、該当する製品の操作が必要です。
6. 原因を修正してから1回再試行し、クライアントとdosyaのファイル画面の両方を更新してください。使い捨ての項目は作成またはアップロードが実際に確定したことを確認してから削除します。

<figure class="help-screenshot"><a href="/screenshots/developer-webdav-overview-2026-10-13.webp"><img src="/screenshots/developer-webdav-overview-2026-10-13.webp" alt="マウント接続後のBrowse段階にOpen, edit, save filesと表示されるdosyaのWebDAVページ。" width="1200" height="630" loading="lazy" decoding="async" /></a><figcaption>マウント接続後のBrowse段階にOpen, edit, save filesと表示されるdosyaのWebDAVページ。<a href="/screenshots/developer-webdav-overview-2026-10-13.webp">スクリーンショットを原寸大で開く</a>。</figcaption></figure>

一般的なサーバーメッセージは次のとおりです。**API key scope 'read' cannot upload files**、**Upload not allowed**、**Folder creation not allowed**、**API key scope must be 'full' to move/rename**、**Delete not allowed**、**This is a read-only smart view**、**This role is not permitted to use WebDAV**。412は状態が変わったことによる事前条件の不一致で、読み取り専用アクセスを意味しません。429は使用量またはリクエストの制限であり、`Retry-After`に従ってください。

キーのスコープを広げても、制限されたワークスペースのロールやコンテンツのロックは回避できません。クライアントに必要な操作だけを許可する専用キーを使用してください。

## 期待される結果

拒否の原因となったキー、ロール、パス、条件、ロックが特定されます。許可された修正後、**All**またはアンカー付きツリーで使い捨てファイルの書き込みが成功し、dosyaのファイル画面に表示されます。それ以外の場合、マウントは意図したとおり読み取り専用のままです。

## 関連ガイド

- [WebDAVで接続する](/integrations/webdav)
- [WebDAVのロックと権限のエラーを解決する](/integrations/webdav-lock-permission-errors)
