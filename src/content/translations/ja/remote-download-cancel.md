---
{
  "articleId": "hc-remote-download-cancel",
  "locale": "ja",
  "revision": 2,
  "title": "実行中のリモートダウンロードをキャンセルする",
  "summary": "キューにある、または転送中のリモートダウンロードをキャンセルし、完了との競合を理解して、完了済みファイルを削除せずに終了したジョブの行を消します。",
  "category": "integrations",
  "articleSlug": "remote-download-cancel",
  "status": "published",
  "lastReviewed": "2026-12-18",
  "verification": "「実行中のリモートダウンロードをキャンセルする」について、2026-10-14にリリース済みの実装と照合してローカルで確認しました：`apps/web/src/pages/integrations/remote-download.tsx`、`apps/api/src/pages/api/remote-downloads/[id].ts`、`apps/api/src/lib/remote-download/durable-object.ts`。本番画面は引き続き`apps/web/src/router.tsx`と対応するAPIハンドラーでルーティングされています。未リリースの動作は記載していません。2026-12-18にapps/api/src/lib/remote-download/daily-cap.tsのプラン別リモートダウンロード上限に合わせて改訂しました。",
  "related": [
    "hc-remote-download",
    "hc-storage-usage"
  ],
  "keywords": [
    "リモートダウンロード キャンセル",
    "リモートダウンロードの操作",
    "dosyaヘルプ",
    "クラウドストレージ連携"
  ],
  "sourceRevision": 6,
  "sourceHash": "a6f2ad1329ac6b395892df84e79f0103405fc73b8281c1cd244a2abbc643691b"
}
---
リリース済みのRemote downloadの表では、Xには2つの意味があります。実行中の行では**ダウンロードをキャンセル**、完了、失敗、キャンセル済みの行では**リストから外す**です。確認ダイアログは表示されません。

<figure class="help-screenshot"><a class="workflow-map-link" href="/screenshots/remote-download-cancel-help-workflow-2026-10-14.webp" data-light-href="/screenshots/remote-download-cancel-help-workflow-2026-10-14.webp" data-dark-href="/screenshots/remote-download-cancel-help-workflow-2026-10-14-dark.webp"><picture class="workflow-map"><source data-theme-source="dark" media="not all" srcset="/screenshots/remote-download-cancel-help-workflow-2026-10-14-dark.webp" type="image/webp" /><img src="/screenshots/remote-download-cancel-help-workflow-2026-10-14.webp" alt="実行中のリモートダウンロードをキャンセルする4段階のフロー図。ファイル名と開始時刻で実行中の行を特定し、現在のワークスペースを確認します。行のXのツールチップがCancel downloadのときに1回だけ選択します。Cancelledなら保存先に部分ファイルが登録されていないことを確認します。Doneなら保存先のファイルを保持するか削除します。行を消しても履歴だけが消えます。" width="1200" height="675" loading="lazy" decoding="async" /></picture></a><figcaption>この図は、ファイル名と開始時刻で実行中の行を特定し、ワークスペースを確認するところから始まります。XのツールチップがCancel downloadのときに1回だけ選択します。Cancelledなら保存先に部分ファイルが登録されていないことを確認します。Doneなら保存先のファイルを保持するか削除します。行を消しても履歴だけが消えます。<a class="workflow-map-full" href="/screenshots/remote-download-cancel-help-workflow-2026-10-14.webp" data-light-href="/screenshots/remote-download-cancel-help-workflow-2026-10-14.webp" data-dark-href="/screenshots/remote-download-cancel-help-workflow-2026-10-14-dark.webp">スクリーンショットを原寸大で開く</a>。</figcaption></figure>

## 始める前に

ジョブを開始したものと同じdosyaアカウントを使用してください。他のワークスペースメンバーはワークスペースを表示できても、**Only the person who started this download can remove it**と表示されます。

キュー待ち、ダウンロード中、最終処理中のジョブは実行中です。キャンセルは定められた確定境界までのベストエフォートです。完了が先に確定した場合、行は**完了**のままとなり、登録されたファイルは保持されます。

## 手順

1. ジョブを送信したときに表示されていたワークスペースで**連携 → リモートダウンロード**を開き、ファイル名と開始時刻で行を特定します。
2. バッジが**待機中**、**ダウンロード中**、または**Finalizing**で、Xのツールチップが**ダウンロードをキャンセル**であることを確認します。
3. Xを1回選択します。追加の確認なしにキャンセルリクエストが直ちに送信されます。
4. 次の更新を待ち、キャンセルが間に合ったと決めつけず、結果のバッジを確認します。ページに実行中のジョブがある間は3秒ごとに更新されます。
5. バッジが**キャンセル済み**になった場合、選択したフォルダーにこのジョブの結果のファイルが登録されていないことを確認します。リモートダウンロードの部分データは削除されます。
6. 行が**完了**の場合、完了したファイルは別途保持するか削除してください。ジョブを非表示にする**リストから外す**を行う場合のみ、終了した行のXを選択します。

<figure class="help-screenshot"><a href="/screenshots/remote-downloads-overview-2026-10-13.webp"><img src="/screenshots/remote-downloads-overview-2026-10-13.webp" alt="ダウンロードのキャンセルに関する参考画面：dosyaのRemote Downloads概要ページ。" width="1200" height="630" loading="lazy" decoding="async" /></a><figcaption>ダウンロードのキャンセルに関する参考画面：dosyaのRemote Downloads概要ページ。<a href="/screenshots/remote-downloads-overview-2026-10-13.webp">スクリーンショットを原寸大で開く</a>。</figcaption></figure>

## 期待される結果

キャンセルが間に合うと転送が停止し、部分データが削除され、**キャンセル済み**の行が残ります。完了が先に確定すると**完了**のままとなり、ファイルは保持されます。どちらの終了した行を削除しても履歴が消えるだけです。完了したファイルは削除されず、直近24時間の件数に数えられた開始も戻りません。

**ダウンロードを外せませんでした。**と表示されたら、ワークスペースを再読み込みし、開始者としてサインインしていることを確認します。最終処理とキャンセルの競合が決着するまで繰り返しクリックしないでください。

## 関連ガイド

- [リモートURLをダウンロードする](/integrations/remote-download)
- [ストレージの制限を確認する](/uploading/storage-usage)
