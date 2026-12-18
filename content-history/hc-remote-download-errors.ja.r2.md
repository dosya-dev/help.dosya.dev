---
{
  "articleId": "hc-remote-download-errors",
  "locale": "ja",
  "revision": 2,
  "title": "失敗したリモートダウンロードの問題を解決する",
  "summary": "開始時のトーストや失敗した行の理由を正確に確認し、URL、サイズ、容量、ロック、転送元、HTTP、ネットワークの問題を切り分けてから新しいジョブを作成します。",
  "category": "integrations",
  "articleSlug": "remote-download-errors",
  "status": "published",
  "lastReviewed": "2026-12-18",
  "verification": "「失敗したリモートダウンロードの問題を解決する」について、2026-10-14にリリース済みの実装と照合してローカルで確認しました：`apps/web/src/pages/integrations/remote-download.tsx`、`apps/api/src/pages/api/remote-downloads/index.ts`、`apps/api/src/lib/remote-download/types.ts`、`apps/api/src/lib/remote-download/durable-object.ts`。本番画面は引き続き`apps/web/src/router.tsx`と対応するAPIハンドラーでルーティングされています。未リリースの動作は記載していません。2026-12-18にapps/api/src/lib/remote-download/daily-cap.tsのプラン別リモートダウンロード上限に合わせて改訂しました。",
  "related": [
    "hc-remote-download",
    "hc-storage-usage"
  ],
  "keywords": [
    "リモートダウンロード エラー",
    "リモートダウンロードの操作",
    "dosyaヘルプ",
    "クラウドストレージ連携"
  ],
  "sourceRevision": 6,
  "sourceHash": "ce576076e0adbd17aa26e23f6617e03a7135591906f6053a0521198b56482025"
}
---
リモートダウンロードの問題は送信前かジョブ作成後に発生します。開始時の拒否は**ダウンロードを開始できませんでした。**のトーストに表示され、転送の失敗は具体的な理由とともに**失敗**の行に残ります。

<figure class="help-screenshot"><a class="workflow-map-link" href="/screenshots/remote-download-errors-help-workflow-2026-10-14.webp" data-light-href="/screenshots/remote-download-errors-help-workflow-2026-10-14.webp" data-dark-href="/screenshots/remote-download-errors-help-workflow-2026-10-14-dark.webp"><picture class="workflow-map"><source data-theme-source="dark" media="not all" srcset="/screenshots/remote-download-errors-help-workflow-2026-10-14-dark.webp" type="image/webp" /><img src="/screenshots/remote-download-errors-help-workflow-2026-10-14.webp" alt="失敗したリモートダウンロードの問題を解決する4段階のフロー図。開始時のトーストとジョブの失敗を区別します。作成が拒否された場合、ジョブの行はありません。再開可能な転送元のサイズと検証情報を確認し、範囲リクエストと強いETagを必須とします。再試行可能な転送元またはネットワークの原因を修正して新しいジョブを作成します。Doneと保存先のバイト数を確認し、ファイル確認後に履歴を消します。" width="1200" height="675" loading="lazy" decoding="async" /></picture></a><figcaption>この図は、開始時のトーストとジョブの失敗を区別するところから始まります。作成が拒否された場合、ジョブの行はありません。再開可能な転送元のサイズと検証情報を確認し、範囲リクエストと強いETagを必須とします。再試行可能な転送元またはネットワークの原因を修正して新しいジョブを作成します。Doneと保存先のバイト数を確認し、ファイル確認後に履歴を消します。<a class="workflow-map-full" href="/screenshots/remote-download-errors-help-workflow-2026-10-14.webp" data-light-href="/screenshots/remote-download-errors-help-workflow-2026-10-14.webp" data-dark-href="/screenshots/remote-download-errors-help-workflow-2026-10-14-dark.webp">スクリーンショットを原寸大で開く</a>。</figcaption></figure>

| リリース済みのメッセージ | 意味 |
| --- | --- |
| **このアドレスは許可されていません。** | URLまたはリダイレクトが公開HTTPSアドレスのルールに違反しています。 |
| **ファイルへの直接リンクではありません** | 事前確認でHTMLまたはXHTMLを受信しました。 |
| **ファイルサイズ不明** | `Content-Range`または`Content-Length`から安全に扱える正の合計サイズを取得できませんでした。 |
| **ファイルが大きすぎます。** | 転送元が再開可能な範囲モードでは1 TB、ストリームモードでは10 GiBを超えています。 |
| **ストレージが不足しています** | 送信時または完了時に保存先の容量を予約できませんでした。 |
| **ダウンロード元のサーバーでファイルが変更されました** | 事前確認後に検証情報またはバイト数が変わりました。 |
| **ダウンロード元に接続できませんでした。** | ネットワークの再試行回数を使い切りました。 |
| **保存先がロック中のバックアップです** | 最終登録の対象がロックされたWordPressバックアップ階層でした。 |
| **ダウンロード元がHTTP Nを返しました** | 転送元がその終了ステータスを返しました。 |

## 始める前に

失敗した行を表示したままにし、ファイル名、開始時刻、バイト単位の進捗、正確な理由を記録してください。表には非表示にしていない最新のジョブが最大50件表示されます。

## 手順

1. エラーが開始時のトーストと作成済みジョブの行のどちらに表示されたかを確認します。それによって転送や日次上限の記録が存在するかどうかが決まります。
2. URLのエラーでは、HTTPSで直接アクセスできること、公開DNS、リダイレクト、レスポンスのコンテンツタイプ、信頼できる正のサイズを確認します。
3. **ファイルが大きすぎます。**の場合、1 TB以下のファイルには範囲リクエストと強いETagに対応する転送元を使用します。それ以外の場合、1回のストリーム転送の上限は10 GiBです。
4. 容量またはロックの問題では、再試行前に空き容量を確保するかロックされていないフォルダーを選択します。同じ失敗したジョブに再試行の操作はありません。
5. ネットワークまたはHTTPの問題では、まず転送元を修正します。再試行可能な`429`と`5xx`のレスポンスでは5、10、20、40、80秒の間隔で再試行し、6回目の失敗で終了します。
6. 代わりのジョブを1件開始し、3秒ごとのページ更新を見守ります。**完了**と保存先のファイルを確認してから古い行を消します。

<figure class="help-screenshot"><a href="/screenshots/remote-downloads-overview-2026-10-13.webp"><img src="/screenshots/remote-downloads-overview-2026-10-13.webp" alt="失敗したリモートダウンロードの問題解決に関する参考画面：dosyaのRemote Downloads概要ページ。" width="1200" height="630" loading="lazy" decoding="async" /></a><figcaption>失敗したリモートダウンロードの問題解決に関する参考画面：dosyaのRemote Downloads概要ページ。<a href="/screenshots/remote-downloads-overview-2026-10-13.webp">スクリーンショットを原寸大で開く</a>。</figcaption></figure>

## 期待される結果

修正したリクエストによって新しいジョブがキューに追加されるか、残っている制限の正確なメッセージが表示されます。失敗した行は再開されず、再送信によって対応します。

上限はワークスペースのオーナーのプランによって決まります。無料プラン、または支払いが滞っている有料プランでは、ワークスペースごとに同時に3件のダウンロードを実行でき、直近24時間に20件のジョブを作成できます。有料プランとトライアルでは、ワークスペースごとに同時に30件を実行でき、ワークスペース単位の1日の件数はありません。どのプランでも、1つのアカウントが所有するすべてのワークスペースを合わせて、直近24時間に作成できるジョブは最大1,000件です。それ以上必要な場合は、別の上限についてご相談に応じます。リンク入力欄の下の帯に、適用される件数と使用済みの数が表示されます。終了した行を消しても非表示になるだけで、これらの件数からは除外されません。

## 関連ガイド

- [リモートURLをダウンロードする](/integrations/remote-download)
- [ストレージの制限を確認する](/uploading/storage-usage)
