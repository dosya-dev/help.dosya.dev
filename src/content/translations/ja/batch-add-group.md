---
{
  "articleId": "hc-batch-add-group",
  "locale": "ja",
  "revision": 1,
  "title": "複数のファイルをグループに追加する",
  "summary": "ファイルを1件ずつ操作してdosyaのグループに追加します。重複やアクセス範囲に関する制限と、一括操作ができないことを確認します。",
  "category": "files",
  "articleSlug": "batch-add-group",
  "status": "published",
  "lastReviewed": "2026-11-08",
  "verification": "apps/web/src/pages/files.tsx、apps/mobile/src/groups/AddToGroupSheet.tsx、apps/api/src/pages/api/groups/[id].ts、apps/api/src/pages/api/groups/index.tsを使ってローカルで確認しました。本番環境でのグループ更新は再テストしていません。",
  "related": [
    "hc-organize-files",
    "hc-move-rename"
  ],
  "keywords": [
    "一括 グループ 追加",
    "ファイル 一括操作",
    "dosyaヘルプ",
    "クラウドストレージ"
  ],
  "sourceRevision": 6,
  "sourceHash": "edf204b1deedbe58097288b121c03bc1b8f04eb95742cf76b2358f0d76b50d52"
}
---
現在dosyaには**グループに追加**の一括操作はありません。Web版とモバイル版では1回のリクエストにつき`file_id`または`folder_id`を1件送信するため、複数のファイルは個別に追加します。

<figure class="help-screenshot"><a class="workflow-map-link" href="/screenshots/batch-add-group-workflow-map-2026-10-14.webp" data-light-href="/screenshots/batch-add-group-workflow-map-2026-10-14.webp" data-dark-href="/screenshots/batch-add-group-workflow-map-2026-10-14-dark.webp"><picture class="workflow-map"><source data-theme-source="dark" media="not all" srcset="/screenshots/batch-add-group-workflow-map-2026-10-14-dark.webp" type="image/webp" /><img src="/screenshots/batch-add-group-workflow-map-2026-10-14.webp" alt="項目のグループへの追加画面を開いてグループを選び、追加の成功を確認します。項目ごとに繰り返し、サイドバーでグループに含まれていることを確認します。" width="1200" height="675" loading="lazy" decoding="async" /></picture></a><figcaption>項目のグループへの追加画面を開き、グループを選んで追加の成功を確認します。項目ごとに繰り返し、サイドバーでグループに含まれていることを確認してください。<a class="workflow-map-full" href="/screenshots/batch-add-group-workflow-map-2026-10-14.webp" data-light-href="/screenshots/batch-add-group-workflow-map-2026-10-14.webp" data-dark-href="/screenshots/batch-add-group-workflow-map-2026-10-14-dark.webp">スクリーンショットを原寸大で開く</a>。</figcaption></figure>

### はじめる前に

- 同じワークスペースに追加先のグループを作成してください。グループ名は100文字以内です。
- ワークスペースに所属し、対象を閲覧でき、追加先のユーザー単位のグループを自分が所有している必要があります。フォルダーに範囲が制限されたメンバーは、割り当てられたフォルダーとその配下だけを対象にできます。
- 項目の追加は整理用のメタデータの変更です。クラウド上のデータの移動、コピー、名前の変更、共有、削除は行いません。

## 手順

1. Web版の**ファイル**で最初の項目のコンテキストメニューを開き、**グループに追加**を選択してください。複数行を選んでもグループへの一括追加はできません。
2. **グループに追加**ダイアログで、**「名前」のグループを選択**という項目を確認し、目的のグループを選択してください。名前には選択した項目名が入ります。
3. **グループに追加しました。**と、**ファイルをグループ名に追加しました。**という詳細が表示されるのを待ってください。グループ名には選択したグループの名前が入ります。
4. 追加するファイルを確認し、それぞれについて同じ操作を繰り返してください。リクエストごとに成功または失敗するため、チェックリストを用意してください。
5. サイドバーからグループを開き、所属する項目をチェックリストと比べてください。結果が不確かな場合は、再試行前に更新してください。
6. モバイル版では1件の項目のシートを開き、**「名前」をグループに追加**を選択して既存のグループまたは**新しいグループ**を選んでください。対象は1件のままです。

<figure class="help-screenshot"><a href="/screenshots/organize-files-overview-2026-10-12.webp"><img src="/screenshots/organize-files-overview-2026-10-12.webp" alt="Acme Studioのdosyaファイル一覧。グループのサイドバーと、2件の項目を含むQ4 Launchグループが表示されています。" width="1160" height="900" loading="lazy" decoding="async" /></a><figcaption>表示されている**Q4 Launch**グループとサイドバーで、1件ずつ追加した2件の項目を確認できます。<a href="/screenshots/organize-files-overview-2026-10-12.webp">スクリーンショットを原寸大で開く</a>。</figcaption></figure>

### エラーと一部だけ完了した場合

グループがない場合、Web版には**グループはありません。**と**グループはまだありません。サイドバーで作成してください。**が表示されます。一覧の読み込みに失敗すると**問題が発生しました。**と**グループを読み込めませんでした。もう一度お試しください。**が表示されます。追加に失敗すると**ファイルをグループに追加できませんでした。**と表示されます。重複した場合、APIは409と`File already in this group`を返しますが、Web版には一般的な通知が表示されることがあります。

ファイルごとに別のリクエストを送るため、中断すると一部だけ追加された状態になることがあります。成功した追加は残るので、グループを確認し、未追加の項目だけを追加してください。後で所属を解除してもグループ一覧が変わるだけで、保存済みファイルは変わりません。

## 操作後の状態

リクエストが成功したファイルは、選択したグループに重複せずに含まれます。元の項目はすべて元のフォルダーに残り、データと権限は変わりません。

## 関連ガイド

- [ファイルを整理する](/files/organize-files)
- [複数のファイルを選択する](/files/select-multiple-files)
