---
{
  "articleId": "hc-share-investigate-unexpected-activity",
  "locale": "ja",
  "revision": 1,
  "title": "共有リンクの想定外のアクティビティを調べる",
  "summary": "最新のイベントの記録を保存し、匿名の訪問者と国の項目を正しく読み取り、リンクを無効化してアクセスが停止したことを確認します。",
  "category": "sharing",
  "articleSlug": "share-investigate-unexpected-activity",
  "status": "published",
  "lastReviewed": "2026-11-09",
  "verification": "2026-10-14に現在の実装の動作をローカルで確認しました。本番環境へのデプロイは確認していません。確認先：apps/web/src/pages/share-analytics.tsx、apps/api/src/pages/api/shares/[id]/analytics.ts、apps/api/src/pages/api/shares/[id]/revoke.ts、src/components/share/ShareShell.astro、src/pages/report-abuse.astro。",
  "related": [
    "hc-share-analytics",
    "hc-link-activity"
  ],
  "keywords": [
    "共有の想定外アクティビティ 調査",
    "共有分析の詳細",
    "dosyaヘルプ",
    "ファイル共有"
  ],
  "sourceRevision": 5,
  "sourceHash": "6352ed92c09cfd4da5a2beeff25bdaefefb66ed78bb83667fb02845a2ace05ee"
}
---
想定外の分析情報からリンクの閲覧やダウンロードがあったことは確認できますが、操作した人は特定できません。表示された記録を保存し、別の方法で誰が操作したか調べる前にリンクを無効化してください。

<figure class="help-screenshot"><a class="workflow-map-link" href="/screenshots/share-investigate-unexpected-activity-help-workflow-2026-10-14.webp" data-light-href="/screenshots/share-investigate-unexpected-activity-help-workflow-2026-10-14.webp" data-dark-href="/screenshots/share-investigate-unexpected-activity-help-workflow-2026-10-14-dark.webp"><picture class="workflow-map"><source data-theme-source="dark" media="not all" srcset="/screenshots/share-investigate-unexpected-activity-help-workflow-2026-10-14-dark.webp" type="image/webp" /><img src="/screenshots/share-investigate-unexpected-activity-help-workflow-2026-10-14.webp" alt="リンクの設定とイベントの記録を保存し、URLを恒久的に無効化して、プライベートウィンドウでLink revokedを確認する4段階の手順。" width="1200" height="675" loading="lazy" decoding="async" /></picture></a><figcaption>まずプライバシー上の制限があるアクティビティの記録を保存し、対象のトークンを無効化して恒久的な無効化の応答を確認してください。<a class="workflow-map-full" href="/screenshots/share-investigate-unexpected-activity-help-workflow-2026-10-14.webp" data-light-href="/screenshots/share-investigate-unexpected-activity-help-workflow-2026-10-14.webp" data-dark-href="/screenshots/share-investigate-unexpected-activity-help-workflow-2026-10-14-dark.webp">スクリーンショットを原寸で開く</a>。</figcaption></figure>

## 手順

1. **共有** → **自分が作成**からリンクを開き、**リンクの管理**でURL、アクセスルール、パスワードの状態、有効期限、**ダウンロード**の設定を確認してください。
2. 該当する7日、30日、90日の期間を選び、**開封**または**ダウンロード**で最新のログ行を絞り込んでください。日時、匿名の訪問者ラベル、デバイスのラベル、国または`-`を記録してください。
3. 制限付きリンクでは**確認済み**の受信者行を別に照合してください。確認済みのアドレスは受信箱にアクセスできたことを示しますが、個々のアクセスログの行をその人に結び付けることはできません。
4. 証拠の範囲を記録してください。テーブルには最新25件が読み込まれ、再訪問は初回閲覧の行に追加されず、公開リンクの訪問者は匿名です。リーチは5,000人の異なる訪問者を超えると切り詰められる場合があります。
5. **招待を取り消す**（共有リンクの無効化）を選び、**リンクを無効化**で確定して**無効化済み**の時刻を保存してください。無効化は取り消せず、URLを直ちに閉じますが、分析記録は残ります。
6. プライベートウィンドウでURLを開き、**Link turned off**を確認してください。対象の受信者とは別の経路で連絡してください。コンテンツまたはURLが不正な場合、公開ページの**Report abuse**リンクから、その共有URLが入力済みのフォームを開けます。

<figure class="help-screenshot"><a href="/screenshots/share-activity-overview-2026-10-12.webp"><img src="/screenshots/share-activity-overview-2026-10-12.webp" alt="受信者のアクセスとダウンロードのイベントを示す共有アクティビティの概要。" width="1440" height="1000" loading="lazy" decoding="async" /></a><figcaption>対象のURLを恒久的に無効化する前に、アクティビティの概要でイベント時刻、訪問者ラベル、位置情報の有無、デバイスを記録してください。<a href="/screenshots/share-activity-overview-2026-10-12.webp">スクリーンショットを原寸で開く</a>。</figcaption></figure>

## 確認できること

疑わしいURLは恒久的に使用できなくなり、利用可能なイベントの記録は分析情報に残ります。誰が操作したかについての結論はdosyaが記録するデータの範囲内にとどまります。

**パスワードはモバイルの編集画面で変更できますが、アクセスの継続を許容できない場合は無効化が確実な対応です。**
**同じコンテンツへの他の有効なリンクは個別に確認する必要があります。**

## 関連ガイド

- [共有の分析を確認する](/sharing/analytics)
- [リンクのアクティビティを確認する](/sharing/link-activity)
