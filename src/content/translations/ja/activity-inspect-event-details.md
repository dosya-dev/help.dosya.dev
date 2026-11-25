---
{
  "articleId": "hc-activity-inspect-event-details",
  "locale": "ja",
  "revision": 1,
  "title": "アクティビティのイベント詳細を確認",
  "summary": "ワークスペースのアクティビティ行を展開し、非表示の名前を表示せずに日時、発生元、結果、リソース、デバイス、利用可能な識別子を確認します。",
  "category": "workspaces",
  "articleSlug": "activity-inspect-event-details",
  "status": "published",
  "lastReviewed": "2026-11-08",
  "verification": "2026-10-14にapps/web/src/pages/activity.tsx、apps/api/src/pages/api/activity.ts、packages/test-harness/tests/activity.int.test.tsを基にローカルで確認しました。本番環境の動作は変更していません。",
  "related": [
    "hc-workspace-activity",
    "hc-workspace-roles"
  ],
  "keywords": [
    "アクティビティ イベント詳細 確認",
    "ワークスペース アクティビティログ",
    "dosya ヘルプ",
    "チーム クラウドストレージ"
  ],
  "sourceRevision": 5,
  "sourceHash": "20f64e8ef9cbffc5afc868464a6ad5d312f0e346f8a16ef55885dd6ee1bd6d24"
}
---
アクティビティの行を展開すると調査に役立つ情報を確認できます。APIは閲覧する権限のないフィールドやリソース名を返しません。

<figure class="help-screenshot"><a class="workflow-map-link" href="/screenshots/activity-inspect-event-details-help-workflow-2026-10-14.webp" data-light-href="/screenshots/activity-inspect-event-details-help-workflow-2026-10-14.webp" data-dark-href="/screenshots/activity-inspect-event-details-help-workflow-2026-10-14-dark.webp"><picture class="workflow-map"><source data-theme-source="dark" media="not all" srcset="/screenshots/activity-inspect-event-details-help-workflow-2026-10-14-dark.webp" type="image/webp" /><img src="/screenshots/activity-inspect-event-details-help-workflow-2026-10-14.webp" alt="フィルター権限、展開した日時、返された調査用フィールド、現在のリソース状態との比較を示す4段階のアクティビティ確認図。" width="1200" height="675" loading="lazy" decoding="async" /></picture></a><figcaption>イベント一覧を絞り込み、選んだ行を展開して、dosyaが返したフィールドだけを記録します。過去の結果を書き換えずに現在のリソースと比較します。<a class="workflow-map-full" href="/screenshots/activity-inspect-event-details-help-workflow-2026-10-14.webp" data-light-href="/screenshots/activity-inspect-event-details-help-workflow-2026-10-14.webp" data-dark-href="/screenshots/activity-inspect-event-details-help-workflow-2026-10-14-dark.webp">スクリーンショットを原寸で開く</a>。</figcaption></figure>

## 始める前に

- 対象のワークスペースを選び、**アクティビティログ**を開いてください。
- ロールに**アクティビティログを表示**が必要です。フォルダーに制限されたメンバーはワークスペース全体のページを開けません。
- おおよその時刻、実行者、アクション、リソース名のいずれかを確認しておいてください。各ページに30行が読み込まれます。

## 手順

1. **カテゴリー**、**メンバー**、**アクション**でイベント一覧を絞り込んでください。フィルターを変更すると1ページ目に戻ります。
2. 実行者、相対時刻、アクションの説明、表示されているリソース名が一致する行を選択してください。
3. 行を展開し、ローカルの日時と経過時間を示す**日時**を確認してください。
4. **発生元**、**デバイス**、**ソース**、**結果**は表示された場合のみ記録してください。表示されない情報はクライアントが補完しません。
5. 実際に表示されている**リソース**または**セッション**の値をコピーしてください。IPとセッションの値は非公開にしてください。
6. リンク先のリソースを開ける場合は、結論を出す前に現在の状態と記録された結果を比較してください。

<figure class="help-screenshot"><a href="/screenshots/workspace-activity-log-2026-10-12.webp"><img src="/screenshots/workspace-activity-log-2026-10-12.webp" alt="「アクティビティのイベント詳細を確認」の参考画面。カテゴリー、メンバー、アクションのフィルターを備えたdosyaワークスペースのアクティビティログ。" width="1440" height="1000" loading="lazy" decoding="async" /></a><figcaption>「アクティビティのイベント詳細を確認」の参考画面。カテゴリー、メンバー、アクションのフィルターを備えたdosyaワークスペースのアクティビティログ。<a href="/screenshots/workspace-activity-log-2026-10-12.webp">スクリーンショットを原寸で開く</a>。</figcaption></figure>

## 展開した行に表示される情報

**発生元**には記録された送信元IPと、利用可能な場合はおおよその都市や国が表示されます。**デバイス**はユーザーエージェント文字列から抽出されます。**結果**には理由が含まれる場合があり、失敗や拒否にはバッジも表示されます。すべてのイベントにすべてのフィールドがあるわけではありません。

他のメンバーのイベントでは、閲覧者に必要なアクティビティへのアクセス権がない限り、サーバーは機密性の高い調査用フィールドを除外します。非表示またはロックされたリソースは、イベント自体が残っていても名前が表示されない場合があります。監査行にはリクエストの結果が記録されます。監査ログはファイルのスナップショットやパケット追跡、復旧ツールではありません。

## 確認できる結果

選択したイベントを実行者、アクション、実際の日時、権限のある情報で特定できます。制限された名前や調査用の値は表示されず、現在のリソースは別途確認します。

## トラブルシューティング

**アクティビティログを読み込めませんでした。** **アクティビティログを表示**を確認し、権限のある管理者にフォルダーの制限を解除してもらってから、**再試行**を選択してください。

**アクティビティは見つかりませんでした。** **フィルターをクリア**を選択し、ページを戻って古い結果を確認してください。

**リソース名が空欄です。** 使用中またはゴミ箱内の対象が非表示か、ロックされたフォルダー内にある可能性があります。完全に削除されたファイルやフォルダーのイベントには記録された名前が残ります。特定できないリンクやグループの対象は安全のため除外されます。

## 関連ガイド

- [ワークスペースのアクティビティを確認](/workspaces/activity)
- [ワークスペースのロールについて](/workspaces/roles)
