---
{
  "articleId": "hc-desktop-sync-review-first-plan",
  "locale": "ja",
  "revision": 1,
  "title": "デスクトップの初回同期計画を確認する",
  "summary": "開始前にフォルダー、モード、競合、除外設定、大きなフォルダーの推定件数を確認します。dosyaには予定操作の試行実行一覧はありません。",
  "category": "desktop",
  "articleSlug": "desktop-sync-review-first-plan",
  "status": "published",
  "lastReviewed": "2026-11-08",
  "verification": "2026-10-15にapps/desktop/src/renderer/pages/SyncPage.tsx、apps/desktop/src/main/sync/folder-estimate.ts、apps/desktop/src/main/sync/planner.tsのコードをローカルで確認しました。リリース済みの本番ウィザードは再実行していません。",
  "related": [
    "hc-desktop-sync-modes",
    "hc-desktop-sync-folder"
  ],
  "keywords": [
    "デスクトップ初回同期の計画確認",
    "デスクトップ同期の計画",
    "dosyaヘルプ",
    "デスクトップのクラウドストレージ"
  ],
  "sourceRevision": 6,
  "sourceHash": "f4162c94e71b965f3f206e55bfd12db0a064716ac47a38612e9c5f78f7a3670f"
}
---
dosyaには予定されるアップロード、ダウンロード、競合、削除をすべて一覧表示する試行実行画面はありません。**同期フォルダーを追加**ウィザードで安全に設定を確認し、制御された小規模な転送を最初に行います。

<figure class="help-screenshot"><a class="workflow-map-link" href="/screenshots/desktop-sync-review-first-plan-help-workflow-2026-10-14.webp" data-light-href="/screenshots/desktop-sync-review-first-plan-help-workflow-2026-10-14.webp" data-dark-href="/screenshots/desktop-sync-review-first-plan-help-workflow-2026-10-14-dark.webp"><picture class="workflow-map"><source data-theme-source="dark" media="not all" srcset="/screenshots/desktop-sync-review-first-plan-help-workflow-2026-10-14-dark.webp" type="image/webp" /><img src="/screenshots/desktop-sync-review-first-plan-help-workflow-2026-10-14.webp" alt="初回同期を確認する4段階の手順図。両方のフォルダーパス、モードの削除動作、除外設定を確認し、最初の操作をアクティビティで確認します。" width="1200" height="675" loading="lazy" decoding="async" /></picture></a><figcaption>**同期を開始**で処理を始める前に、パス、削除の動作、除外設定を確認します。開始後に、最初の操作をアクティビティで確認します。<a class="workflow-map-full" href="/screenshots/desktop-sync-review-first-plan-help-workflow-2026-10-14.webp" data-light-href="/screenshots/desktop-sync-review-first-plan-help-workflow-2026-10-14.webp" data-dark-href="/screenshots/desktop-sync-review-first-plan-help-workflow-2026-10-14-dark.webp">スクリーンショットを原寸で開く</a>。</figcaption></figure>

## はじめる前に

大切なローカルデータをバックアップし、内容を把握しているクラウドの保存場所を使ってください。ペア全体で転送や削除の負担が大きくなる場合は、小さなテスト用フォルダーを用意してください。

ファイルとフォルダーの推定件数は目安で、バイト数は予測しません。dosyaは50,000件以上のファイルを検出した場合やスキャンが途中で打ち切られた場合に警告し、**そのまま同期**を求めます。推定は200,000件または5秒で停止し、シンボリックリンクを無視し、読み取れないフォルダーを数えないため、表示件数は不完全な場合があります。

## 手順

1. **同期フォルダーを追加**で**クラウドフォルダー**と**ローカルフォルダー**を正確に確認します。クラウドの選択先が**ルート（ワークスペース全体）**かどうかも確認します。
2. モードを選び、続行前にその削除動作を確認します。選択肢は完全同期、クラウドにアップロード、保護してアップロード、クラウドからダウンロード、デバイスに保存です。
3. **完全同期**を使う場合、同じパスの独立したファイルには**両方のコピーを保持**を選び、タイムスタンプを信頼できる場合にのみ**最新の変更を優先**を選びます。
4. **除外するファイルとフォルダー**を確認し、生成データ、秘密情報、キャッシュなど除外するパスのパターンを追加します。
5. ファイルとフォルダーの推定件数を確認します。大規模なスキャンや途中で打ち切られたスキャンでは、**そのまま同期**を有効にする前にローカルのツリーを確認します。
6. 制御された範囲に対してのみ**同期を開始**を選び、**アクティビティ**と**問題**で実際の最初の操作を確認します。

<figure class="help-screenshot"><a href="/screenshots/desktop-sync-modes-2026-10-10.webp"><img src="/screenshots/desktop-sync-modes-2026-10-10.webp" alt="「デスクトップの初回同期計画を確認する」の参考画面。ローカルフォルダーとワークスペースの保存場所に対するdosyaデスクトップの同期モード選択画面です。" width="512" height="676" loading="lazy" decoding="async" /></a><figcaption>「デスクトップの初回同期計画を確認する」の参考画面。ローカルフォルダーとワークスペースの保存場所に対するdosyaデスクトップの同期モード選択画面です。<a href="/screenshots/desktop-sync-modes-2026-10-10.webp">スクリーンショットを原寸で開く</a>。</figcaption></figure>

このボタンはペアを作成し、すぐに処理を開始します。その間に承認する一覧はないため、大切なデータに適用する前に選んだモードを確実に確認するには、失っても構わないサンプルを使う必要があります。

## 期待される結果

最初のサンプルは選択した方向、削除ルール、競合ポリシー、除外設定に従います。アクティビティで開始後の処理を確認でき、問題には対応が必要な処理が表示されます。

推定件数が不自然に少ない場合は、一覧を完全なものと見なさず、アクセスできないフォルダーとシンボリックリンクを確認してください。転送が始まる前にウィザードをキャンセルし、選択するルートを絞ってください。

## 関連ガイド

- [同期モードを選ぶ](/desktop/sync-modes)
- [同期フォルダーを設定する](/desktop/sync-folder)
