---
{
  "articleId": "hc-share-delivery-audit",
  "locale": "ja",
  "revision": 1,
  "title": "機密性の高いファイルの送付を監査する",
  "summary": "機密性の高い共有1件について、対象者、パスワード、有効期限、ダウンロードポリシー、受信者の確認状況、イベントの記録、最終的な無効化状態を確認します。",
  "category": "sharing",
  "articleSlug": "audit-delivery",
  "status": "published",
  "lastReviewed": "2026-11-09",
  "verification": "ローカルの共有一覧、分析、無効化ルート、公開リンクの解決処理、認可テストと照合しました：apps/web/src/pages/shared.tsx；apps/web/src/pages/share-analytics.tsx；apps/api/src/pages/api/shares/[id]/analytics.ts；apps/api/src/pages/api/shares/[id]/revoke.ts；apps/api/src/lib/repo/contract/shares.contract.unit.test.ts。本番環境の送付は変更していません。",
  "related": [
    "hc-link-activity",
    "hc-named-recipients",
    "hc-revoke-link"
  ],
  "keywords": [
    "送付の監査",
    "機密性の高い共有",
    "リンクのアクセス確認",
    "ファイル共有"
  ],
  "sourceRevision": 6,
  "sourceHash": "52e2003fe93a1694655f05e863ad6fe436bb1ddda30fdcfe0ddf07f923870e5b"
}
---
送付の監査では、リンク1件の現在の設定とdosyaが保持する記録を照合します。制限付き共有でアドレスの確認が行われたことや、閲覧・ダウンロードが発生したことは確認できますが、誰がデバイスを使ったかを特定したり、ダウンロード済みのコピーを回収したりすることはできません。

<figure class="help-screenshot"><a class="workflow-map-link" href="/screenshots/audit-delivery-workflow-map-2026-10-14.webp" data-light-href="/screenshots/audit-delivery-workflow-map-2026-10-14.webp" data-dark-href="/screenshots/audit-delivery-workflow-map-2026-10-14-dark.webp"><picture class="workflow-map"><source data-theme-source="dark" media="not all" srcset="/screenshots/audit-delivery-workflow-map-2026-10-14-dark.webp" type="image/webp" /><img src="/screenshots/audit-delivery-workflow-map-2026-10-14.webp" alt="リンクの識別、受信者の制限、セキュリティ設定、イベントの制限、最終的な無効化を確認する機密送付の監査手順。" width="1200" height="675" loading="lazy" decoding="async" /></picture></a><figcaption>1件のリンクを基準に設定と観測されたイベントを区別し、証拠と業務上の判断に基づいて必要な場合にのみアクセスを終了してください。<a class="workflow-map-full" href="/screenshots/audit-delivery-workflow-map-2026-10-14.webp" data-light-href="/screenshots/audit-delivery-workflow-map-2026-10-14.webp" data-dark-href="/screenshots/audit-delivery-workflow-map-2026-10-14-dark.webp">スクリーンショットを原寸で開く</a>。</figcaption></figure>

## 手順

1. ブラウザで**共有 → 自分が作成**を開き、対象の送付を探してください。ファイル名、リージョン、有効期限、状態を照合し、行の**閲覧数**セルから全期間の閲覧数とダウンロード数を記録してください。似た名前がある場合は、`/shared/{link_id}`のパスまたは表示された共有URLを監査の識別子として控えてください。
2. 行を選択し、ヘッダーの項目、作成者、作成からの経過時間を確認してください。URLが**URLを知っている全員に公開**か**招待したN件のメールアドレスに限定**かを確認してください。機密資料の場合、パスワードを別途伝えていても公開リンクから対象者を特定することはできません。
3. **リンクの管理**を確認してください。終了時刻または有効期限、**パスワード**の状態、**アクセス**のモード、**ダウンロード**の値を記録してください。**閲覧のみ**は受信者向け画面でダウンロードできないこと、**許可**は許可されることを示します。分析画面には設定された最大回数、残り回数、**共有**で記録した全期間の回数は表示されません。
4. 制限付き共有では、**招待された人**リストを承認済みアドレスと照合してください。**確認済み**は、ファイルのデータが提供される前にそのアドレスでワンタイムコードが少なくとも1回確認されたことを示します。**未開封**は確認が記録されていないことを示し、招待メールが届いたか読まれたかを保証するものではありません。
5. **時間別のアクセス**で該当する**7d**、**30d**、**90d**を設定してください。グラフはその期間内の日ごとの初回閲覧とダウンロードを示します。初回閲覧は重複排除され、選択期間は他の分析パネルには適用されないため、**共有**で記録した全期間の回数の代わりにしないでください。
6. **アクセスログ**を確認してください。新しい順に最大25行が返され、**全Y件中X件のイベントを表示**で古い記録が画面から省かれているか分かります。非公開の監査メモに必要な時刻、**開封済み**または**ダウンロード済み**のイベント、8文字の匿名の訪問者ラベル、国情報の有無、解析されたデバイスラベルを記録してください。
7. 受信者の確認状況とイベントは区別してください。データベースは招待先メールアドレスを閲覧・ダウンロード行に結び付けないため、個々のイベントからどの受信者が操作したかは証明できません。公開リンクでは、異なる訪問者のリーチは元に戻せないIPハッシュから算出されるため、個人を特定する情報はさらに限られます。
8. 想定外の結果を有効期限、ダウンロードポリシー、受信者の想定時刻と照合してください。古いアクセスや位置を特定できないアクセスでは国情報がない場合があります。同じハッシュの再訪問は初回閲覧に加算されず、国別集計は読み込み済みのアクセス行だけを対象とします。結論にはこれらの制限を併記してください。
9. 送付を引き続き利用可能にする場合はリンクを変更せず、現在の状態を記録してください。終了する場合は**招待を取り消す**（共有リンクの無効化）を選び、**このリンクを無効化**を開いて確認内容を読んでください。確定するとリンクを持つ人は直ちにアクセスできなくなり、アクセスログは保持され、**この操作は取り消せません。**
10. **リンクを無効化**で確定してください。成功すると**共有リンクを無効化しました。 — 共有リンクは使用できなくなりました。**と表示されます。公開URLは`410 Gone`を返し、分析記録は権限のある確認者に引き続き表示されます。無効化しても受信者のデバイスに保存済みのファイルは回収できません。

<figure class="help-screenshot"><a href="/screenshots/share-activity-overview-2026-10-12.webp"><img src="/screenshots/share-activity-overview-2026-10-12.webp" alt="受信者の確認状況、匿名イベント、現在の設定、無効化後に保持される履歴を比較する送付情報の概要。" width="1440" height="1000" loading="lazy" decoding="async" /></a><figcaption>結果とともに証拠の範囲を記録してください。確認状況はアドレスを示しますが、個々の閲覧・ダウンロード行は匿名のままです。<a href="/screenshots/share-activity-overview-2026-10-12.webp">スクリーンショットを原寸で開く</a>。</figcaption></figure>

## ロールとエラー

確認者はメンバーであり、割り当てられたフォルダー階層の範囲内にいる必要があります。**view_own_shares**はそのメンバーが作成したリンク、**view_all_shares**は別のメンバーの送付を対象とします。非表示または削除された対象には、アクセスできないコンテンツを明かさず、**Share link not found**または**Associated resource not found**が返されます。

無効化にも同じ範囲と作成者のルールが適用され、共有権限も必要です。拒否されたリクエストには**You don't have permission to revoke this share link**が表示される場合があります。画面で失敗すると**無効化できませんでした。**とAPIメッセージまたは**共有リンクを無効化できませんでした。**が表示されます。古いボタン表示を完了と誤認しないよう、再試行前に分析画面を開き直してください。

## 確認できること

監査によって正確な送付を特定し、設定と制限を明記した証拠を記録して、有効、期限切れ、無効化済みの状態を明確に残せます。無効化した場合、受信者のアクセスは恒久的に終了しますが、過去のログ行は権限のある確認者が確認できます。

## 関連ガイド

- [共有リンクの分析を確認する](/sharing/analytics)
- [受信者を指定する](/sharing/named-recipients)
- [ダウンロードイベントを確認する](/sharing/share-review-download-events)
- [共有リンクを無効化する](/sharing/revoke-link)
