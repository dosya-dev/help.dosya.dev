---
{
  "articleId": "hc-webdav-remount-safely",
  "locale": "ja",
  "revision": 1,
  "title": "WebDAVを安全にマウント解除して再接続する",
  "summary": "実行中のWebDAV書き込みを完了し、クライアントまたはOSからdosyaのボリュームをマウント解除して、マウントの重複やデータ損失を避けて再接続します。",
  "category": "integrations",
  "articleSlug": "webdav-remount-safely",
  "status": "published",
  "lastReviewed": "2026-11-09",
  "verification": "2026-10-14にapps/web/src/pages/integrations/webdav.tsx、apps/web/src/lib/integrations.ts、apps/api/src/lib/webdav/methods/put.ts、apps/api/src/lib/webdav/methods/get.ts、apps/api/src/lib/webdav/listing-cache.ts、apps/api/src/pages/webdav/[...path].tsを参照してローカルで実装を確認しました。本番環境でOSのマウント解除は行っていません。",
  "related": [
    "hc-webdav-connect",
    "hc-webdav-lock-permission-errors"
  ],
  "keywords": [
    "WebDAV 安全 再マウント",
    "WebDAV接続の信頼性の詳細",
    "dosyaヘルプ",
    "クラウドストレージ連携"
  ],
  "sourceRevision": 5,
  "sourceHash": "9fa84c2cd7d1e3a4759cc401794e1d025839795cc2b90cba433606dc59d1802f"
}
---
クライアントがPUTのバイトを送信している間にマウントを解除すると、ローカルアプリは書き込みが確定したか判断できなくなる場合があります。dosyaは最終的なファイルやバージョンを記録する前に、指定されたContent-Length、任意のチェックサム、容量枠、ポリシー、ロック、事前条件を検証します。まずクライアントの完了レスポンスを待ち、移動先を確認してください。

<figure class="help-screenshot"><a class="workflow-map-link" href="/screenshots/webdav-remount-safely-help-workflow-2026-10-14.webp" data-light-href="/screenshots/webdav-remount-safely-help-workflow-2026-10-14.webp" data-dark-href="/screenshots/webdav-remount-safely-help-workflow-2026-10-14-dark.webp"><picture class="workflow-map"><source data-theme-source="dark" media="not all" srcset="/screenshots/webdav-remount-safely-help-workflow-2026-10-14-dark.webp" type="image/webp" /><img src="/screenshots/webdav-remount-safely-help-workflow-2026-10-14.webp" alt="同期を一時停止してマウント内のファイルを閉じ、完了した書き込みを確認し、通常の方法でマウント解除して、確認済みのワークスペースに1回再接続する4段階の手順。" width="1200" height="675" loading="lazy" decoding="async" /></picture></a><figcaption>同期を一時停止してマウント内のファイルを閉じ、完了した書き込みを確認し、通常の方法でマウント解除して、確認済みのワークスペースに1回再接続する4段階の手順。<a class="workflow-map-full" href="/screenshots/webdav-remount-safely-help-workflow-2026-10-14.webp" data-light-href="/screenshots/webdav-remount-safely-help-workflow-2026-10-14.webp" data-dark-href="/screenshots/webdav-remount-safely-help-workflow-2026-10-14-dark.webp">スクリーンショットを原寸大で開く</a>。</figcaption></figure>

再マウントで変わるのはクライアントの接続であり、dosyaのコンテンツは変わりません。クライアント側の一覧状態の消去やエンドポイントの置換に役立ちますが、失効したキー、ロールによる拒否、誤ったワークスペースの固定先、コンテンツのロック、失敗したアップロードは修復できません。

## 手順

1. 同期ジョブを一時停止し、ボリュームへの新しい作業の追加をやめてください。マウントから直接開いたドキュメントを閉じ、マウント解除中にアプリがバックグラウンドで再保存しないようにします。
2. アップロードとダウンロードが実行中、保留中、再試行中、競合の各状態から抜けるまで待ってください。続行前にdosyaの**ファイル**で、最近の書き込みを正確なワークスペース、フォルダー、名前、容量で確認します。
3. マウントのラベル付きエンドポイントとアカウントのメールアドレスを記録します。APIキーのパスワードはメモにコピーしないでください。`ws_…` IDが再接続する目的のワークスペースであることを確認します。
4. WebDAVクライアントまたはOSの通常の**Disconnect**、**Eject**、**Unmount**操作を使用してください。クライアント自身の復旧手順で接続がすでに閉じられたと示されない限り、クライアントを強制終了しないでください。
5. 古いボリュームが消え、実行中の転送を示すプロセスが残っていないことを確認します。OSがボリューム使用中と表示した場合は、強制的に外さず、開いているファイルやプロセスを探してください。
6. 確認済みのエンドポイントと現在のキーで1回再接続し、**All**またはアンカー付きルートを開いて、既知のファイル1件と最近書き込んだ項目を確認します。正しいマウントが安定してから、重複する保存済み接続を削除してください。

<figure class="help-screenshot"><a href="/screenshots/developer-webdav-overview-2026-10-13.webp"><img src="/screenshots/developer-webdav-overview-2026-10-13.webp" alt="ネットワークドライブのタイトル、ラベル付きマウントアドレス、再接続後に使うBrowseの段階を示すdosyaのWebDAV概要。" width="1200" height="630" loading="lazy" decoding="async" /></a><figcaption>ネットワークドライブのタイトル、ラベル付きマウントアドレス、再接続後に使うBrowseの段階を示すdosyaのWebDAV概要。<a href="/screenshots/developer-webdav-overview-2026-10-13.webp">スクリーンショットを原寸大で開く</a>。</figcaption></figure>

再マウントで401が返る場合は古いBasic認証情報を消去または置換してください。403はキー、条件、ワークスペース、メンバーシップ、ロール、スマートビューの制限を示します。423は保護されたコンテンツによるものです。古いフォルダー一覧には更新と、最大60秒のサーバーキャッシュ期限を待つことが必要な場合があります。

マウント解除前のアップロード結果が不明な場合は、再アップロードする前にバージョンとバイト容量を確認してください。既存のファイル名にPUTを繰り返すと新しい現在のバージョンが作られる可能性があるため、サーバーの状態がわかるまでローカルの元ファイルを保持してください。

## 期待される結果

元のボリュームが実行中のハンドルを残さず正常に切断され、確認済みのマウントが目的のワークスペースに1つだけ再接続されます。既知のファイルと最近完了した書き込みが想定どおりのパスに表示されます。書き込みが反映されたか推測するための重複した再実行は行いません。

## 関連ガイド

- [WebDAVで接続する](/integrations/webdav)
- [WebDAVのロックと権限のエラーを解決する](/integrations/webdav-lock-permission-errors)
