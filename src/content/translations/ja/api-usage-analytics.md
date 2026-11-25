---
{
  "articleId": "hc-api-usage-analytics",
  "locale": "ja",
  "revision": 1,
  "title": "dosya APIの利用状況を確認する",
  "summary": "アカウント単位のAPI分析をキーと期間で絞り込み、リクエストとエラーの合計を確認し、RESTとS3のアクティビティログを50件ずつ表示します。",
  "category": "developers",
  "articleSlug": "api-usage-analytics",
  "status": "published",
  "lastReviewed": "2026-11-08",
  "verification": "2026-10-15にapps/web/src/pages/api-analytics.tsx、apps/api/src/pages/api/me/api-analytics/series.ts、apps/api/src/pages/api/me/api-analytics/logs.ts、apps/api/src/lib/api-analytics.tsをもとにローカルで確認しました。本番環境での分析は開いていません。",
  "related": [
    "hc-rest-api-connect",
    "hc-webhook-deliveries"
  ],
  "keywords": [
    "API 利用状況 分析",
    "開発者向け操作",
    "dosyaヘルプ",
    "クラウドストレージAPI"
  ],
  "sourceRevision": 5,
  "sourceHash": "339b2dfc32758b730c5c8875a7410c25cfb5a295e33b5d8beeb4e2081eca1898"
}
---
API分析はアカウント単位で、現在のワークスペースに限られません。プロフィールのAPIキーカードから分析を開き、所有するすべてのキーまたは1つのキーを選択してください。

<figure class="help-screenshot"><a class="workflow-map-link" href="/screenshots/api-usage-analytics-help-workflow-2026-10-14.webp" data-light-href="/screenshots/api-usage-analytics-help-workflow-2026-10-14.webp" data-dark-href="/screenshots/api-usage-analytics-help-workflow-2026-10-14-dark.webp"><picture class="workflow-map"><source data-theme-source="dark" media="not all" srcset="/screenshots/api-usage-analytics-help-workflow-2026-10-14-dark.webp" type="image/webp" /><img src="/screenshots/api-usage-analytics-help-workflow-2026-10-14.webp" alt="API Analyticsを開き、アカウントが所有するキー、期間、合計を選び、最近のリクエストをページごとに表示する流れを4つのパネルで示しています。" width="1200" height="675" loading="lazy" decoding="async" /></picture></a><figcaption>API Analyticsを開き、アカウントが所有するキー、期間、合計を選び、最近のリクエストをページごとに表示する流れを図で示しています。 <a class="workflow-map-full" href="/screenshots/api-usage-analytics-help-workflow-2026-10-14.webp" data-light-href="/screenshots/api-usage-analytics-help-workflow-2026-10-14.webp" data-dark-href="/screenshots/api-usage-analytics-help-workflow-2026-10-14-dark.webp">スクリーンショットを原寸大で開く</a>。</figcaption></figure>

## 始める前に

- ブラウザからサインインしてください。このページではリクエストにAPIキーではなくWebセッションを使用します。
- 最近のアクティビティが表示されるまで1〜2分待ってください。
- 調査期間を選んでください。24時間は1時間、7日は6時間、30日は1日ごとに集計されます。

## 手順

1. **プロフィール**を開き、該当するAPIキーカードを探して**分析**を選択してください。1つのキーについて開いた場合、ページのURLには`?key=`が含まれます。
2. アカウント全体を見るには**すべてのキー**を選ぶか、所有するキーを1つ選択してください。ワークスペースを変更しても、アカウント単位の所有キーのフィルターは変わりません。
3. **24時間**、**7日**、**30日**のいずれかを設定し、**リクエスト**と**エラー**を確認してください。エラーにはステータスが400以上のレスポンスが数えられます。
4. 期間に対応する集計間隔で**リクエスト数の推移**を確認してください。急増の原因が特定のルートにあると判断する前にデプロイ時刻と比較します。
5. **最近のリクエスト**を確認してください。各行には時刻、キー（表示される場合）、操作、発信元、ステータス、IP、国、クライアントが表示されます。公開チケットにIPの詳細をコピーしないでください。
6. **さらに読み込む**でログをさらに50行取得してください。選択したキー、期間、タイムスタンプ、ステータス、操作を調査の記録として保存します。

<figure class="help-screenshot"><a href="/screenshots/developer-api-overview-2026-10-13.webp"><img src="/screenshots/developer-api-overview-2026-10-13.webp" alt="APIとSDKへのリンクがあるdosyaの開発者向け概要画面です。" width="1200" height="630" loading="lazy" decoding="async" /></a><figcaption>開発者向け概要画面には、このガイドで参照するAPIとSDKへのリンクがあります。 <a href="/screenshots/developer-api-overview-2026-10-13.webp">スクリーンショットを原寸大で開く</a>。</figcaption></figure>

## 期待される結果

合計、時系列、ページ分割されたリクエストの行に、選択したアカウント単位のキーのフィルターと期間が反映されます。最近の呼び出しは通常の1〜2分の取り込み遅延後に表示される場合があります。

## トラブルシューティング

**ページに`Analytics temporarily unavailable`と表示される場合** 内部のリクエストが502を返しました。動作中のキーをローテーションせずに、後でもう一度お試しください。

**リクエストが表示されない場合** 2分待ち、アカウントが選択したキーを所有していることを確認して、期間を広げ、さらに行を読み込んでください。

**1つのワークスペースの件数と異なる場合** ダッシュボードはワークスペースをまたいでアカウント所有のキーを対象にします。そのワークスペースで使用したキーに絞り込んでください。

## 関連ガイド

- [REST APIクイックスタート](/developers/rest-api-quickstart)
- [Webhookの配信を確認する](/developers/webhook-deliveries)
