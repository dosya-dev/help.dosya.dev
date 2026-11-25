---
{
  "articleId": "hc-version-compare-details",
  "locale": "ja",
  "revision": 1,
  "title": "ファイルのバージョン履歴を比較する",
  "summary": "復元する前にバージョン番号、最新の状態、正確な日時、容量、アップロードした人、プレビューの内容を比較し、履歴に表示されない情報を確認します。",
  "category": "files",
  "articleSlug": "version-compare-details",
  "status": "published",
  "lastReviewed": "2026-11-08",
  "verification": "2026-10-14にapps/web/src/components/file-viewer.tsx、apps/web/src/pages/files.tsx、apps/api/src/pages/api/files/[id]/versions.ts、apps/api/src/pages/api/files/[id]/versions/restore.tsを確認しました。本番環境の動作は照会しておらず、この改訂版は公開待ちです。2026-10-23の限定的な実装確認では、apps/api/src/pages/api/files/[id]/versions.tsとversions.folder-lock.unit.test.tsで祖先フォルダーのロックによる制限と、ファイル自体の完全ロックによるメタデータへの個別の制限がないことを確認し、履歴メタデータとバイトデータへのアクセスを区別しました。元の記事全体の確認日は維持し、本番環境での操作は行っていません。",
  "related": [
    "hc-version-history",
    "hc-file-details"
  ],
  "keywords": [
    "バージョンの詳細を比較",
    "バージョン履歴の操作",
    "dosyaヘルプ",
    "クラウドストレージ"
  ],
  "sourceRevision": 6,
  "sourceHash": "9c94e90000fbdae2d96afa2999e6823a3cb4ce2f8cf0df75191c72a656b270d7"
}
---
ビューアーの**バージョン**タブには新しい順に行が表示されます。各行にはバージョン番号、バイト容量、ローカルの日時、情報がある場合はアップロードした人が表示されます。現在の先頭行だけに**最新**が付きます。

<figure class="help-screenshot"><a class="workflow-map-link" href="/screenshots/version-compare-details-workflow-map-2026-10-14.webp" data-light-href="/screenshots/version-compare-details-workflow-map-2026-10-14.webp" data-dark-href="/screenshots/version-compare-details-workflow-map-2026-10-14-dark.webp"><picture class="workflow-map"><source data-theme-source="dark" media="not all" srcset="/screenshots/version-compare-details-workflow-map-2026-10-14-dark.webp" type="image/webp" /><img src="/screenshots/version-compare-details-workflow-map-2026-10-14.webp" alt="Versionsを開き、番号付きの行を比較し、以前の版をプレビューして、復元せずにLatestに戻る4段階のテーマ対応図。" width="1200" height="675" loading="lazy" decoding="async" /></picture></a><figcaption>現在のインスペクタにあるメタデータとプレビューの操作を使って比較します。<a class="workflow-map-full" href="/screenshots/version-compare-details-workflow-map-2026-10-14.webp" data-light-href="/screenshots/version-compare-details-workflow-map-2026-10-14.webp" data-dark-href="/screenshots/version-compare-details-workflow-map-2026-10-14-dark.webp">スクリーンショットを原寸で開く</a>。</figcaption></figure>

## 手順

1. ファイルのプレビューを開き、インスペクタが表示されていることを確認してください。スマートフォン幅の画面では、インスペクタの下部シートを開いてください。
2. **バージョン**を選択してください。変更されていないファイルに過去のデータベース行がなくても、件数には暗黙の最初のバージョンが含まれます。
3. `vN`、容量、日時、アップロードした人を比較してください。変更内容の要約、チェックサム、版ごとのファイル名、並べて表示する差分はパネルに表示されません。
4. 以前の行を選択して、そのバイトデータをプレビューしてください。複数のバージョンがある場合は↑と↓を使えます。選択した行は強調表示されます。
5. プレビュー内容を**最新**と比較してください。コメントにはバージョンを関連付けられますが、バージョンの行自体にはコメントの要約は表示されません。
6. 比較だけが目的の場合は、先頭の**最新**の行に戻ってください。以前のバイトデータから新しい現在のバージョンを作成する場合に限り**復元**を選択してください。

<figure class="help-screenshot"><a href="/screenshots/file-versions-2026-10-10.webp"><img src="/screenshots/file-versions-2026-10-10.webp" alt="meeting-notes.txtのバージョンのインスペクタ。v3 Latestとv2、v1の行に容量、日時、アップロードした人、Restoreボタンが表示されています。" width="400" height="560" loading="lazy" decoding="async" /></a><figcaption>3つの版から選ぶために利用できるすべての項目をインスペクタのスクリーンショットに示しています。<a href="/screenshots/file-versions-2026-10-10.webp">スクリーンショットを原寸で開く</a>。</figcaption></figure>

**アクセスのルール。** 履歴の一覧にはワークスペースのメンバーシップ、ファイルページへのアクセス、フォルダーの範囲、表示権限が必要です。完全にロックされた祖先フォルダーがある場合、要求者がそのフォルダーのロックを解除するまで履歴は表示できません。バージョン一覧のルートはファイル自体の完全ロックによってメタデータを個別に制限しませんが、バイトデータのプレビューやダウンロードには引き続きバイトアクセスのルールが適用されます。

## 期待される結果

バージョン番号、日時、容量、アップロードした人、実際にプレビューした内容で目的の版を特定できます。明示的に復元するまでは最新のバージョンは変わりません。

## 関連ガイド

- [バージョン履歴の手順を確認する](/files/version-history)
- [現在のファイルのメタデータを確認する](/files/file-details)
