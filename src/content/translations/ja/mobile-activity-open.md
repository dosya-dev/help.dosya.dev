---
{
  "articleId": "hc-mobile-activity-open",
  "locale": "ja",
  "revision": 1,
  "title": "モバイルでワークスペースのアクティビティを開く",
  "summary": "権限のあるワークスペースの監査履歴をモバイルで開き、イベントの詳細を確認します。結果を30行ずつ表示し、プライバシーによる絞り込みを確認します。",
  "category": "account",
  "articleSlug": "mobile-activity-open",
  "status": "published",
  "lastReviewed": "2026-11-08",
  "verification": "2026-10-14にapps/mobile/app/activity.tsx、apps/mobile/src/activity/ActivityEntry.tsx、apps/mobile/src/activity/api.ts、apps/api/src/pages/api/activity.ts、apps/api/src/lib/paging.tsを使ってローカルで確認しました。本番のワークスペースや監査記録にはアクセスしていません。",
  "related": [
    "hc-mobile-permissions",
    "hc-notification-troubleshoot"
  ],
  "keywords": [
    "モバイル アクティビティを開く",
    "モバイルのアクティビティと通知",
    "dosyaヘルプ",
    "安全なクラウドストレージ"
  ],
  "sourceRevision": 5,
  "sourceHash": "d3d0b094fd3d8630494108b20aeda258e889a232ffe9d2fc786e1f2e412bd302"
}
---
**アクティビティ**を使って、ワークスペースで誰が何を操作し、どの対象が関係したか、いつ行われたかを確認できます。フィードはワークスペース全体を対象とし、`view_activity`が必要です。個人の端末ログではありません。

<figure class="help-screenshot"><a href="/screenshots/mobile-activity-open-help-workflow-2026-10-14.webp"><img src="/screenshots/mobile-activity-open-help-workflow-2026-10-14.webp" alt="ワークスペースの選択、イベントのページ送り、展開された監査の詳細を示すモバイルのアクティビティ手順。" width="1200" height="675" loading="lazy" decoding="async" /></a><figcaption>イベントをその場で開き、現在のロールで受け取ることが許可された項目を確認してください。<a href="/screenshots/mobile-activity-open-help-workflow-2026-10-14.webp">スクリーンショットを原寸大で開く</a>。</figcaption></figure>

## 手順

1. モバイル画面のヘッダーでワークスペース名を確認してください。目的のものと違う場合は、ワークスペース選択画面を開いて選び直してから続けてください。
2. **設定 → アクティビティ**を開いてください。ヘッダーには最初に**読み込み中…**が表示され、その後、合計が**1件のアクティビティ**や**N件のアクティビティ**と表示されます。
3. 各行で実行者、操作内容、対象、相対時刻を確認してください。成功以外の結果、モバイルやCLIからの操作、変更前後の名前、メール、ファイル数、代理操作の対象などのバッジも確認できます。
4. 行をタップしてその場で展開してください。詳細には**日時**、**アクセス元**、**デバイス**、**ソース**、**結果**、**リソース**、**アカウント**、**セッション**の項目があります。**日時**にはローカルの日時と相対時刻の両方が含まれます。
5. **以前の通知を読み込み**を選択して次のページを取得してください。モバイルでは**1ページあたり30行の監査記録**を要求します。サーバーは10〜100行を受け付けますが、この画面では標準値を使用します。

<figure class="help-screenshot"><a href="/screenshots/mobile-app-overview-2026-10-13.webp"><img src="/screenshots/mobile-app-overview-2026-10-13.webp" alt="展開可能なワークスペースの監査記録を表示するアプリについてのdosyaモバイルの利用案内。" width="1200" height="630" loading="lazy" decoding="async" /></a><figcaption>リリース済みのモバイルアプリでは、権限のあるメンバーが設定からアクティビティを開けます。<a href="/screenshots/mobile-app-overview-2026-10-13.webp">スクリーンショットを原寸大で開く</a>。</figcaption></figure>

オーナーと管理者は、他のメンバーの調査用の詳細情報を受け取れます。アクティビティにアクセスできる他のロールは自分の全項目を見られますが、他のメンバーの送信元IP、端末・ユーザーエージェント、場所、セッション、リクエストID、許可されていないメタデータはAPIによって除外されます。閲覧者が開けないファイルやフォルダーの名前も除外されます。これらのプライバシー制限はスマートフォンの画面だけでなく、サーバーで適用されます。

## 期待される結果

閲覧が許可された最新のイベントが先頭に表示されます。行を展開すると、このアカウントが受け取れる詳細だけが表示されます。未使用のワークスペースでは**ここではまだ何も起きていません。**と表示されます。

## トラブルシューティング

**「Not a member」と表示される。** ワークスペースが削除された、メンバー資格が終了した、またはアカウントのアクセスが1つのフォルダーに限定されている可能性があります。別の有効なワークスペースを選ぶか、オーナーにメンバー資格の確認を依頼してください。

**対象名や調査用の項目が表示されない。** 意図された動作の場合があります。非表示、ロック中、またはアクセスできない対象の名前は除外されます。また、オーナーや管理者以外の閲覧者には、他のメンバーの機密性の高いリクエスト情報は提供されません。

**エラーでページ送りが止まった。** 読み込み済みのページは一覧に残ります。接続を回復してから**さらに読み込めませんでした。もう一度お試しください。**の下にある**再試行**を押してください。

## 関連ガイド

- [監査記録を読む前にモバイルのアクセスを確認する](/account/mobile-permissions)
- [アクティビティに関する通知の欠落を調べる](/troubleshooting/notifications)
