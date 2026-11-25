---
{
  "articleId": "hc-remote-download-quota-locked",
  "locale": "ja",
  "revision": 1,
  "title": "リモートダウンロードの容量不足や保存先のロックを解決する",
  "summary": "ストレージ上限とロックされたバックアップ保存先の問題を解決し、完了時の容量確認を考慮して、書き込み可能なフォルダーに再試行します。",
  "category": "integrations",
  "articleSlug": "remote-download-quota-locked",
  "status": "published",
  "lastReviewed": "2026-11-08",
  "verification": "「リモートダウンロードの容量不足や保存先のロックを解決する」について、2026-10-14にリリース済みの実装と照合してローカルで確認しました：`apps/web/src/pages/integrations/remote-download.tsx`、`apps/api/src/pages/api/remote-downloads/index.ts`、`apps/api/src/lib/remote-download/durable-object.ts`、`apps/api/src/lib/ingest/register.ts`。本番画面は引き続き`apps/web/src/router.tsx`と対応するAPIハンドラーでルーティングされています。未リリースの動作は記載していません。",
  "related": [
    "hc-remote-download-errors",
    "hc-remote-download-start"
  ],
  "keywords": [
    "リモートダウンロード 容量 ロック",
    "リモートダウンロードの失敗の詳細",
    "dosyaヘルプ",
    "クラウドストレージ連携"
  ],
  "sourceRevision": 5,
  "sourceHash": "c65cbcfde3b99dffc9e34324e1bb05e0fd7fe909b86be0e549c1575270e2165c"
}
---
リモートダウンロードでは開始前、**Finalizing**に入ったとき、ファイル登録中のアトミックな予約時にストレージの容量を確認します。そのため、転送中に他の処理で容量が使われると、最後に**ストレージが不足しています**が表示されることがあります。

<figure class="help-screenshot"><a class="workflow-map-link" href="/screenshots/remote-download-quota-locked-help-workflow-2026-10-14.webp" data-light-href="/screenshots/remote-download-quota-locked-help-workflow-2026-10-14.webp" data-dark-href="/screenshots/remote-download-quota-locked-help-workflow-2026-10-14-dark.webp"><picture class="workflow-map"><source data-theme-source="dark" media="not all" srcset="/screenshots/remote-download-quota-locked-help-workflow-2026-10-14-dark.webp" type="image/webp" /><img src="/screenshots/remote-download-quota-locked-help-workflow-2026-10-14.webp" alt="リモートダウンロードの容量不足や保存先のロックを解決する4段階のフロー図。保存先の空き容量とジョブのサイズを比較し、同時アップロードの余裕を確保します。稼働中のロックされたバックアップ階層の外を選択します。ロックされたフォルダーでは登録できません。容量やロックを解決して新しいジョブを作成します。失敗した行は再開できません。Finalizingが終わるのを待ってDoneを確認し、保存された全バイト数を確認します。" width="1200" height="675" loading="lazy" decoding="async" /></picture></a><figcaption>この図は、保存先の空き容量とジョブのサイズを比較し、同時アップロードの余裕を確保するところから始まります。稼働中のロックされたバックアップ階層の外を選択します。ロックされたフォルダーでは登録できません。容量やロックを解決して新しいジョブを作成します。失敗した行は再開できません。Finalizingが終わるのを待ってDoneを確認し、保存された全バイト数を確認します。<a class="workflow-map-full" href="/screenshots/remote-download-quota-locked-help-workflow-2026-10-14.webp" data-light-href="/screenshots/remote-download-quota-locked-help-workflow-2026-10-14.webp" data-dark-href="/screenshots/remote-download-quota-locked-help-workflow-2026-10-14-dark.webp">スクリーンショットを原寸大で開く</a>。</figcaption></figure>

完了時の別の確認によりWordPressのバックアップ階層が保護されます。選択したフォルダーにバックアップのロックがかかっている場合、行に**保存先がロック中のバックアップです**と表示され、そこにファイルは登録されません。

## 始める前に

保存先のワークスペース、フォルダー、転送元のサイズ、失敗した行の正確なラベルを記録してください。オーナーのプランの上限、ワークスペースの上限、ファイルサイズや拡張子のポリシー、アップロードのロールによってリクエストが拒否される場合があります。Remote downloadの表ではストレージ上限による失敗が**ストレージが不足しています**にまとめられます。

## 手順

1. 保存先ワークスペースのストレージ画面を開き、他の実行中のアップロード分の余裕も考慮して、空き容量と失敗したジョブの合計バイト数を比較します。
2. 不要なデータを削除するか該当する容量を増やし、新しい空き容量が表示されるまで更新します。
3. 行に**保存先がロック中のバックアップです**と表示された場合、そのバックアップ階層の外のフォルダーを選ぶか、ロックが解除されるのを待ちます。同じロック中のフォルダーにジョブを再送信しても再び失敗します。
4. **連携 → リモートダウンロード**に戻り、現在のワークスペースと書き込み可能であることを確認したフォルダーを選び直します。
5. 直接URLを新しいジョブとして送信します。失敗したジョブは再開や保存先の変更ができず、終了後のXは一覧から行を消すだけです。
6. **Finalizing**が終わるのを待って**完了**を確認し、選択したフォルダー内のファイルの全バイト数を確認してから失敗した行を消します。

<figure class="help-screenshot"><a href="/screenshots/remote-downloads-overview-2026-10-13.webp"><img src="/screenshots/remote-downloads-overview-2026-10-13.webp" alt="リモートダウンロードの容量不足や保存先のロックに関する参考画面：dosyaのRemote Downloads概要ページ。" width="1200" height="630" loading="lazy" decoding="async" /></a><figcaption>リモートダウンロードの容量不足や保存先のロックに関する参考画面：dosyaのRemote Downloads概要ページ。<a href="/screenshots/remote-downloads-overview-2026-10-13.webp">スクリーンショットを原寸大で開く</a>。</figcaption></figure>

## 期待される結果

代わりのジョブは開始時と完了時の確認、および最後のアトミックな予約を通過します。ロックされていない保存先にファイルが1回登録され、失敗したジョブは削除可能な履歴としてのみ残ります。

容量が十分にあるように見える場合は、ワークスペースのファイルサイズと拡張子のポリシーを確認し、現在のメンバー権限でアップロードできることを確認してください。終了した行には短いストレージのラベルが表示されますが、最初のAPIトーストには容量制限の詳細な文が表示されます。

## 関連ガイド

- [リモートダウンロードの問題を解決する](/integrations/remote-download-errors)
- [リモートダウンロードを開始する](/integrations/remote-download-start)
