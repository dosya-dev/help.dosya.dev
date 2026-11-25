---
{
  "articleId": "hc-webdav-correct-workspace-endpoint",
  "locale": "ja",
  "revision": 1,
  "title": "WebDAVのワークスペースエンドポイントを修正する",
  "summary": "誤ったWebDAV URLをdosyaのラベル付きワークスペースエンドポイントに置き換え、ワークスペースIDを確認して、表示名による曖昧なマウントを避けます。",
  "category": "integrations",
  "articleSlug": "webdav-correct-workspace-endpoint",
  "status": "published",
  "lastReviewed": "2026-11-09",
  "verification": "2026-10-14にapps/web/src/pages/integrations/webdav.tsx、apps/web/src/lib/integrations.ts、apps/api/src/lib/webdav/mount-token.ts、apps/api/src/lib/webdav/utils.ts、apps/api/src/pages/webdav/[...path].ts、apps/web/src/lib/integrations.test.tsを参照してローカルで実装を確認しました。本番環境のマウントは変更していません。2026-10-23にapps/api/src/lib/webdav/views.tsのinterpretPathとapps/api/src/lib/webdav/methods/propfind.tsを限定的に確認しました。フォルダーアンカー付きマウントでは、仮想のAllコレクションを介さず許可されたフォルダーが直接表示されます。各ルートに応じた既知の項目の確認手順を明確にしました。記事全体の元のレビュー日は維持しています。本番環境でのマウントは行っていません。",
  "related": [
    "hc-webdav-connect",
    "hc-webdav-lock-permission-errors"
  ],
  "keywords": [
    "WebDAV ワークスペース エンドポイント 修正",
    "WebDAV接続の信頼性の詳細",
    "dosyaヘルプ",
    "クラウドストレージ連携"
  ],
  "sourceRevision": 6,
  "sourceHash": "9a7de4b63d9765a3b31752fd9ebabbe2a629d6d64449f226306570cd6627c6bc"
}
---
推奨されるdosya WebDAVアドレスは`https://api.dosya.dev/webdav/mount/{workspace_id}/{label}/`です。`ws_…` IDがワークスペースを選択します。最後のラベルはFinderとExplorerがボリュームに名前を付けるための表示用テキストです。ワークスペース名やそのラベルを変更しても、マウントが別のワークスペースに切り替わることはありません。

<figure class="help-screenshot"><a class="workflow-map-link" href="/screenshots/webdav-correct-workspace-endpoint-help-workflow-2026-10-14.webp" data-light-href="/screenshots/webdav-correct-workspace-endpoint-help-workflow-2026-10-14.webp" data-dark-href="/screenshots/webdav-correct-workspace-endpoint-help-workflow-2026-10-14-dark.webp"><picture class="workflow-map"><source data-theme-source="dark" media="not all" srcset="/screenshots/webdav-correct-workspace-endpoint-help-workflow-2026-10-14-dark.webp" type="image/webp" /><img src="/screenshots/webdav-correct-workspace-endpoint-help-workflow-2026-10-14.webp" alt="ラベル付きWebDAV URLをコピーし、ワークスペースIDを照合して保存済みエンドポイントを置き換え、正しい実際のルートまたはアンカーのルートを確認する4段階の手順。" width="1200" height="675" loading="lazy" decoding="async" /></picture></a><figcaption>ラベル付きWebDAV URLをコピーし、ワークスペースIDを照合して保存済みエンドポイントを置き換え、正しい実際のルートまたはアンカーのルートを確認する4段階の手順。<a class="workflow-map-full" href="/screenshots/webdav-correct-workspace-endpoint-help-workflow-2026-10-14.webp" data-light-href="/screenshots/webdav-correct-workspace-endpoint-help-workflow-2026-10-14.webp" data-dark-href="/screenshots/webdav-correct-workspace-endpoint-help-workflow-2026-10-14-dark.webp">スクリーンショットを原寸大で開く</a>。</figcaption></figure>

従来のURLでは最初のトークンにワークスペースID、完全に一致する名前、スラッグを使用できます。アクセス可能な2つのワークスペースが同名の場合、名前だけでは区別できません。dosyaは409を返し、ラベル付きのIDベースの代替URLを一覧表示します。現在のワークスペースからURLをコピーすると、この重複を避けられます。

## 手順

1. Webアプリで目的のワークスペースに切り替え、**連携 → WebDAV**を開いてください。`https://`、`/webdav/mount/`、`ws_…` ID、ラベル、末尾のスラッシュを含む完全な**エンドポイントと認証情報** URLをコピーします。
2. `ws_…`の部分を目的のワークスペースと照合してください。ラベルは古い場合やカスタマイズされている場合があります。セキュリティの境界として使用したり、IDを表示名に置き換えたりしないでください。
3. 保留中の書き込みを完了し、古いマウントを切断して、コピーしたURLで接続プロファイルを編集または作成し直します。キーのオーナーのメールアドレスとAPIキーはエンドポイントとは別に扱ってください。
4. APIキーにWebDAVが含まれ、固定先がないか、同じワークスペースに固定されていることを確認してください。固定先が一致しない場合は**This API key is pinned to a different workspace**が返されます。
5. 再接続してルートを確認します。アンカーのないマウントには**All**、**Documents**、**Videos**、**Images**、**Shared**、**Deleted**が表示されます。フォルダーアンカー付きのキーではそのフォルダーが直接開き、スマートビューの名前空間はありません。
6. アンカーのないマウントでは**All**を開き、フォルダーアンカー付きマウントでは許可されたフォルダーが直接開くルートを使用します。既知の項目を探し、同じワークスペースのdosyaの**ファイル**と比較してください。正しいボリュームを確認した後、不要になったマウントを削除します。

<figure class="help-screenshot"><a href="/screenshots/developer-webdav-overview-2026-10-13.webp"><img src="/screenshots/developer-webdav-overview-2026-10-13.webp" alt="ラベル付き`/webdav/mount/[workspace_id]/[name]/`接続パターンを示すdosyaのWebDAV概要。" width="1200" height="630" loading="lazy" decoding="async" /></a><figcaption>ラベル付き`/webdav/mount/[workspace_id]/[name]/`接続パターンを示すdosyaのWebDAV概要。<a href="/screenshots/developer-webdav-overview-2026-10-13.webp">スクリーンショットを原寸大で開く</a>。</figcaption></figure>

エラーテキストでエンドポイントの問題を絞り込めます。**Workspace ID is required**はURLに有効なマウントトークンまで含まれていないこと、**A labelled mount needs a name segment**はラベルがないこと、**Unknown workspace**はID、名前、スラッグを解決できなかったことを意味します。**Multiple of your workspaces are named…**には使用可能なIDベースのURLが示されます。正しく解決された後の403はURL構文ではなく、メンバーシップ、キーの固定先、アンカー、ロール、条件を確認してください。

エンドポイントの変更はクライアントのマウントを作成または変更するだけです。ファイルの移動、ワークスペースの名前変更、保存データの変更は行いません。

## 期待される結果

保存済み接続は目的の`ws_…` IDのラベル付きURLを使用し、対応するワークスペースまたはアンカー付きフォルダーを開いて、その場所にある既知の項目を表示します。古い誤ったルートのマウントはクラウドのコンテンツを変更せずに切断されます。

## 関連ガイド

- [WebDAVで接続する](/integrations/webdav)
- [WebDAVのロックと権限のエラーを解決する](/integrations/webdav-lock-permission-errors)
