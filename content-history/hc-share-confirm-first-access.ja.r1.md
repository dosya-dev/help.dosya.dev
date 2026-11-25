---
{
  "articleId": "hc-share-confirm-first-access",
  "locale": "ja",
  "revision": 1,
  "title": "受信者の初回アクセスを確認する",
  "summary": "共有の分析情報から初回閲覧を確認します。ハッシュ化された訪問者、受信者の確認状況、ダウンロード行を、特定の受信者がアクセスした証拠と混同しないようにします。",
  "category": "sharing",
  "articleSlug": "share-confirm-first-access",
  "status": "published",
  "lastReviewed": "2026-11-09",
  "verification": "2026-10-14に現在の実装の動作をローカルで確認しました。本番環境へのデプロイは確認していません。確認先：apps/web/src/pages/share-analytics.tsx、apps/api/src/pages/api/shares/[id]/analytics.ts、apps/api/src/pages/api/share/[token].ts、apps/api/src/pages/api/share/[token]/verify-code.ts。",
  "related": [
    "hc-create-link",
    "hc-share-delivery-audit"
  ],
  "keywords": [
    "共有の初回アクセスを確認",
    "共有リンクの送付から終了まで",
    "dosyaヘルプ",
    "ファイル共有"
  ],
  "sourceRevision": 5,
  "sourceHash": "bdb71f5f8a08bc827ec911c8dee7d7a4137d9d12745c5ab34ed6058bc78adf5c"
}
---
分析情報では初回閲覧、ダウンロード、受信者の確認状況を区別します。それぞれの情報を正しく使ってください。個々のイベント行を指定された招待先アドレスに結び付けることはできません。

<figure class="help-screenshot"><a class="workflow-map-link" href="/screenshots/share-confirm-first-access-help-workflow-2026-10-14.webp" data-light-href="/screenshots/share-confirm-first-access-help-workflow-2026-10-14.webp" data-dark-href="/screenshots/share-confirm-first-access-help-workflow-2026-10-14-dark.webp"><picture class="workflow-map"><source data-theme-source="dark" media="not all" srcset="/screenshots/share-confirm-first-access-help-workflow-2026-10-14-dark.webp" type="image/webp" /><img src="/screenshots/share-confirm-first-access-help-workflow-2026-10-14.webp" alt="管理側の分析を開き、期間を選択し、制限付きリンクの受信者の確認状況を調べ、匿名イベントを個人に結び付けない4段階の手順。" width="1200" height="675" loading="lazy" decoding="async" /></picture></a><figcaption>dosyaが表示する情報でアクセスを確認し、招待先アドレスの確認状況と匿名の閲覧・ダウンロード行を区別してください。<a class="workflow-map-full" href="/screenshots/share-confirm-first-access-help-workflow-2026-10-14.webp" data-light-href="/screenshots/share-confirm-first-access-help-workflow-2026-10-14.webp" data-dark-href="/screenshots/share-confirm-first-access-help-workflow-2026-10-14-dark.webp">スクリーンショットを原寸で開く</a>。</figcaption></figure>

## 手順

1. **共有** → **自分が作成**を開き、リンクを選択してください。分析ページは管理側の画面であり、受信者にはワークスペース全体のカウンターは表示されません。
2. **時間別のアクセス**で**7d**、**30d**、**90d**を選択してください。公開リンクへの初回閲覧は通常1分以内に表示されます。同じハッシュ化されたIPからの再訪問は別の初回閲覧としてカウントされません。
3. 公開リンクでは、最新の**開封済み**行とその時刻、8文字の匿名の訪問者ラベル、判明している場合は国、デバイスのラベルを確認してください。これらの項目から個人を特定することはできません。
4. 制限付きリンクでは、**招待された人**で**確認済み**を確認してください。その時刻は招待先アドレスでワンタイムコードの確認が完了したことを示しますが、個々の閲覧時刻ではありません。
5. 個々の**開封済み**または**ダウンロード済み**イベントを招待先アドレスに結び付けないでください。イベントテーブルに受信者の項目はなく、受信者のアクセス許可Cookieもどのアドレスが確認されたかを示しません。
6. 想定した時刻と連絡経路を、別の会話で受信者と照合してください。説明できないアクティビティがある場合は、表示された行を保存してリンクを無効化してください。

<figure class="help-screenshot"><a href="/screenshots/share-created-2026-10-10.webp"><img src="/screenshots/share-created-2026-10-10.webp" alt="対象の受信者に送付した正確なURLをコピーするための共有作成確認画面。" width="454" height="331" loading="lazy" decoding="async" /></a><figcaption>作成したURLを送付記録とともに保存し、そのリンクの管理側の分析情報を受信者からの確認と照合してください。<a href="/screenshots/share-created-2026-10-10.webp">スクリーンショットを原寸で開く</a>。</figcaption></figure>

## 確認できること

一致する初回閲覧または確認の情報が表示されます。指定受信者の確認結果は、匿名のアクセスイベントやダウンロード数と区別して扱います。

UIは最新25件のイベント行を読み込みます。**全Y件中N件のイベントを表示**は、古い行が現在のテーブルに表示されていない場合にそれを示します。
国別の集計は読み込まれたイベントだけに基づき、国を特定できない場合は**不明なユーザー**と表示されます。これは国が不明であることを示します。

## 関連ガイド

- [リンクを作成する](/sharing/create-link)
- [送付を監査する](/sharing/audit-delivery)
