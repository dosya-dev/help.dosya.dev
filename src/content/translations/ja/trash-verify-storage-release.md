---
{
  "articleId": "hc-trash-verify-storage-release",
  "locale": "ja",
  "revision": 1,
  "title": "完全削除後のストレージを確認する",
  "summary": "ゴミ箱も容量枠を使用することを確認し、把握している項目を完全に消去します。60秒の容量枠キャッシュが無効化された後、解放された容量を確認します。",
  "category": "files",
  "articleSlug": "trash-verify-storage-release",
  "status": "published",
  "lastReviewed": "2026-11-08",
  "verification": "2026-10-14にapps/web/src/pages/files.tsx、apps/api/src/pages/api/files/[id]/index.ts、apps/api/src/pages/api/folders/[id]/index.ts、apps/api/src/lib/files/purge.tsを確認しました。本番環境の動作は照会しておらず、この改訂版は公開待ちです。",
  "related": [
    "hc-review-deleted-items",
    "hc-restore-deleted"
  ],
  "keywords": [
    "ゴミ箱の容量解放を確認",
    "削除済み項目の保持とクリーンアップ",
    "dosyaヘルプ",
    "クラウドストレージ"
  ],
  "sourceRevision": 5,
  "sourceHash": "9902e4d11586814e0eae042456f9c9bc58e83534eec3de3c25b428293cdbcbc1"
}
---
コンテンツを削除済みに移動しても`storage_used_bytes`は減りません。完全消去が完了して初めて、保持されたファイルのバイトデータが削除され、ワークスペースのカウンターに反映されます。

<figure class="help-screenshot"><a class="workflow-map-link" href="/screenshots/trash-verify-storage-release-workflow-map-2026-10-14.webp" data-light-href="/screenshots/trash-verify-storage-release-workflow-map-2026-10-14.webp" data-dark-href="/screenshots/trash-verify-storage-release-workflow-map-2026-10-14-dark.webp"><picture class="workflow-map"><source data-theme-source="dark" media="not all" srcset="/screenshots/trash-verify-storage-release-workflow-map-2026-10-14-dark.webp" type="image/webp" /><img src="/screenshots/trash-verify-storage-release-workflow-map-2026-10-14.webp" alt="ストレージを記録し、把握している項目を完全に削除し、完了を待って解放された容量枠を確認する4段階のテーマ対応図。" width="1200" height="675" loading="lazy" decoding="async" /></picture></a><figcaption>取り消せない操作の前からストレージを確認し、キャッシュされた容量枠の表示も考慮します。<a class="workflow-map-full" href="/screenshots/trash-verify-storage-release-workflow-map-2026-10-14.webp" data-light-href="/screenshots/trash-verify-storage-release-workflow-map-2026-10-14.webp" data-dark-href="/screenshots/trash-verify-storage-release-workflow-map-2026-10-14-dark.webp">スクリーンショットを原寸で開く</a>。</figcaption></figure>

## 手順

1. ワークスペースのストレージ表示と、削除済みの使い捨てファイルの正確なバイト容量を記録してください。フォルダーの表示容量には多数の子孫が集計される場合があるため、ファイル1件で確認すると分かりやすくなります。
2. 項目がすでに**削除済み**にあることを確認してください。バナーには次のように表示されます。`Items in the trash still count against your storage. Delete them permanently to free up space.` 日本語表示は「ゴミ箱内の項目もストレージを使用します。空き容量を増やすには、完全に削除してください。」です。
3. **完全に削除**を選び、元に戻せないという警告を読んで確定してください。必要なコンテンツの唯一のコピーでこのテストを行わないでください。
4. 成功または一部完了の通知を待ってください。大きなフォルダーでは受け付け済みでも未完了の進行状況が返る場合があり、すべてのバイトデータがなくなるには全処理の完了が必要です。
5. 完全消去の完了後にストレージ表示を再読み込みしてください。サーバーはキャッシュされたワークスペースの容量枠を無効化します。無効化されない場合、キャッシュ値の有効期間は60秒です。
6. テスト中に行われた他のアップロード、復元、バージョン変更、同時の消去も考慮して新しい数値を比較してください。丸められたUIの数値が目に見えて変わらない場合は、項目の正確なバイト数を使ってください。

<figure class="help-screenshot"><a href="/screenshots/deleted-items-2026-10-12.webp"><img src="/screenshots/deleted-items-2026-10-12.webp" alt="ゴミ箱もストレージ使用量に含まれ、容量を解放するには完全削除が必要と説明する通知がある削除済みページ。" width="1440" height="1000" loading="lazy" decoding="async" /></a><figcaption>この確認で検証する容量枠のルールが製品のバナーに表示されています。<a href="/screenshots/deleted-items-2026-10-12.webp">スクリーンショットを原寸で開く</a>。</figcaption></figure>

**バージョンのストレージも確認してください。** ファイルを完全に消去すると、その行と保存されているすべてのバージョンのオブジェクトが削除されます。そのため解放量は一覧に表示される現在のバージョンの容量を超える場合があります。失敗またはキャンセルされたフォルダーの消去でも、一部のバイトデータはすでに解放され、残りがゴミ箱に残る場合があります。

## 期待される結果

完全削除が完了して表示が更新されると、課金対象のストレージには消去したファイルとそのバージョンが含まれなくなります。復元可能な削除だけでは減少せず、フォルダーの一部だけが処理された場合は実際に削除された容量だけが解放されます。

## 関連ガイド

- [削除済みに残っている項目を確認する](/files/review-deleted-items)
- [ストレージを解放せずにコンテンツを復元する](/files/restore-deleted)
