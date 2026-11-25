---
{
  "articleId": "hc-share-review-download-events",
  "locale": "ja",
  "revision": 1,
  "title": "共有のファイルダウンロードイベントを確認する",
  "summary": "最新25件のアクセス行からダウンロードを絞り込み、選択期間のグラフと共有一覧の回数を比較して、匿名の記録を正しく読み取ります。",
  "category": "sharing",
  "articleSlug": "share-review-download-events",
  "status": "published",
  "lastReviewed": "2026-11-09",
  "verification": "ローカルの分析フィルター、エンドポイントの上限、ダウンロード数の集計、バンドル名、リポジトリのテストと照合しました：apps/web/src/pages/share-analytics.tsx；apps/api/src/pages/api/shares/[id]/analytics.ts；apps/api/src/lib/share/downloads.ts；apps/api/src/lib/repo/repo-d1/shares.ts；apps/api/src/lib/repo/contract/shares.contract.unit.test.ts。本番環境のダウンロードは確認していません。",
  "related": [
    "hc-share-analytics",
    "hc-link-activity"
  ],
  "keywords": [
    "共有 ダウンロードイベント 確認",
    "共有 ダウンロードログ",
    "ダウンロード アクティビティ",
    "ファイル共有"
  ],
  "sourceRevision": 5,
  "sourceHash": "56a393f95bd154b3a02c941e26d566d7f5f27a37e5028b4fd6ded193287da5ae"
}
---
**ダウンロード**イベントフィルターは、1件のリンクの最新25件のアクセス行からダウンロードを表示します。ファイルや受信者で絞り込むことはできず、行にはダウンロードした人の名前は表示されません。

<figure class="help-screenshot"><a href="/screenshots/share-review-download-events-help-workflow-2026-10-14.webp"><img src="/screenshots/share-review-download-events-help-workflow-2026-10-14.webp" alt="共有一覧の全期間の回数と期間別グラフ、最新25件のフィルター、匿名のイベント項目を結び付けるダウンロード確認の手順。" width="1200" height="675" loading="lazy" decoding="async" /></a><figcaption>分析を開く前に一覧の回数を記録し、それぞれ異なる範囲を持つグラフと読み込み済みのダウンロード行を確認してください。<a href="/screenshots/share-review-download-events-help-workflow-2026-10-14.webp">スクリーンショットを原寸で開く</a>。</figcaption></figure>

## 手順

1. Webアプリで**共有 → 自分が作成**を選び、対象のリンクを探してください。**閲覧数**セルには全期間の閲覧数とその下にダウンロード数が表示されます。分析を開く前にダウンロード数を記録してください。バンドルの行は最初のファイル名で表示されるため、リンクのURLまたはIDもレビュー用メモに控えてください。
2. **リンクの管理 → ダウンロード**を確認してください。**許可**は現在のポリシーで受信者がダウンロードできること、**閲覧のみ**は受信者画面にその操作がないことを示します。過去のポリシーが許可でも、期限切れまたは無効化されたURLから新しくダウンロードすることはできません。
3. 分析の詳細には全期間のダウンロード数、最大ダウンロード数の設定、`downloads_left`は表示されません。全期間の数を再確認するには選択した**共有**の行に戻ってください。
4. **時間別のアクセス**で**7d**、**30d**、**90d**を選択してください。**ダウンロード**の棒グラフはその期間のダウンロードイベントを示します。初回閲覧と異なり、ダウンロードは訪問者による重複排除がありません。古いイベントがある場合、一覧行の全期間の数と異なることがあります。
5. **アクセスログ**に移動して**ダウンロード**を選択してください。ブラウザはページに取得された最新25行だけを絞り込みます。「すべてのダウンロード」をサーバーに要求する機能や次ページの操作はありません。**全Y件中X件のイベントを表示**で、関連する古いダウンロードが画面外にあるか分かります。
6. 表示された各行の**日時**、**イベント**、**訪問者**、**国**、**デバイス**を確認してください。イベントは**ダウンロード済み**です。訪問者は元に戻せないIPハッシュの先頭8文字または`unknown`、国は利用可能な場合のエッジのコード、デバイスはユーザーエージェントから解析された情報です。
7. イベントを招待先メールに結び付けないでください。制限付き共有の**招待された人 → 確認済み**はワンタイムコードを完了したアドレスを示しますが、アクセスログにはイベントとアドレスの関連が保存されません。受信者によるフィルターや受信者別のダウンロードレポートはありません。
8. **ダウンロード**を選んだ後に行がない場合は、「読み込まれた25行にはない」と「一度もない」を区別してください。選択期間のタイムラインと**共有**のダウンロード数を比較してください。古いダウンロード行は現在のアクセスログの範囲外になっている場合があります。
9. 想定外のダウンロードは、時刻とおおよそのデバイス・国情報を、リンクの有効期限、パスワード、対象者のモード、**許可**または**閲覧のみ**のポリシーと照合してください。今後のアクセスを停止する必要がある場合はリンクを無効化してください。すでにダウンロードされたコピーは削除できません。

<figure class="help-screenshot"><a href="/screenshots/share-activity-overview-2026-10-12.webp"><img src="/screenshots/share-activity-overview-2026-10-12.webp" alt="選択期間のダウンロードの棒グラフ、AllowedまたはView onlyのポリシー、絞り込まれた匿名行を区別するリンク別のアクティビティ概要。" width="1200" height="630" loading="lazy" decoding="async" /></a><figcaption>分析グラフは最近のダウンロード時刻、操作欄はポリシー、テーブルは読み込み済みイベントだけの詳細を示します。<a href="/screenshots/share-activity-overview-2026-10-12.webp">スクリーンショットを原寸で開く</a>。</figcaption></figure>

## アクセスとエラー

ワークスペースのロールには自分が作成したリンクの場合**view_own_shares**、別の作成者のリンクの場合**view_all_shares**が必要です。フォルダーの範囲が制限されたメンバーはその階層内の対象だけを確認でき、非表示の対象には存在しないリンクと同じ見つからない旨の応答が返されます。

分析を読み込めない場合は**この共有リンクは利用できません。**と表示され、**Share link not found**、**Associated resource not found**、**You don't have permission to view share links**、**You don't have permission to view this share link**が表示されることがあります。**共有に戻る**を使って表示可能な行を選び直してください。

## 確認できること

選択した共有で表示されているダウンロード行を特定し、選択期間の棒グラフや**共有**の全期間の数との違いを説明できます。確認内容は匿名で、イベントの合計が25件を超えると不完全な場合があります。

## 関連ガイド

- [共有リンクの分析を確認する](/sharing/analytics)
- [共有アクセスイベントを確認する](/sharing/share-access-event)
- [訪問者数を確認する](/sharing/share-read-visitors)
- [機密性の高い送付を監査する](/sharing/audit-delivery)
