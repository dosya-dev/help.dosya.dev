---
{
  "articleId": "hc-trash-delete-selected-permanently",
  "locale": "ja",
  "revision": 1,
  "title": "選択したテスト項目を完全に削除する",
  "summary": "選択したゴミ箱のルート項目を完全に削除し、フォルダー処理の進行状況とキャンセル、一部だけ完了した結果を確認して、復旧できないことを把握します。",
  "category": "files",
  "articleSlug": "trash-delete-selected-permanently",
  "status": "published",
  "lastReviewed": "2026-11-08",
  "verification": "2026-10-14にapps/web/src/pages/files.tsx、apps/api/src/pages/api/files/[id]/index.ts、apps/api/src/pages/api/folders/[id]/index.ts、apps/api/src/lib/files/purge.tsを確認しました。本番環境の動作は照会しておらず、この改訂版は公開待ちです。",
  "related": [
    "hc-review-deleted-items",
    "hc-restore-deleted"
  ],
  "keywords": [
    "選択したゴミ箱の項目を完全に削除",
    "削除済み項目の保持とクリーンアップ",
    "dosyaヘルプ",
    "クラウドストレージ"
  ],
  "sourceRevision": 5,
  "sourceHash": "e0080d47ac0b0a8ea8ceb3c83e30dd897288a539b29e9d71d8095dc60d3f1cb0"
}
---
**完全に削除**は選択したゴミ箱のルート項目と保存されたバイトデータを削除します。この操作は元に戻せません。大きなフォルダーは件数を制限した複数回のリクエストで中身が削除され、最後にフォルダーの行が消える場合があります。

<figure class="help-screenshot"><a class="workflow-map-link" href="/screenshots/trash-delete-selected-permanently-workflow-map-2026-10-14.webp" data-light-href="/screenshots/trash-delete-selected-permanently-workflow-map-2026-10-14.webp" data-dark-href="/screenshots/trash-delete-selected-permanently-workflow-map-2026-10-14-dark.webp"><picture class="workflow-map"><source data-theme-source="dark" media="not all" srcset="/screenshots/trash-delete-selected-permanently-workflow-map-2026-10-14-dark.webp" type="image/webp" /><img src="/screenshots/trash-delete-selected-permanently-workflow-map-2026-10-14.webp" alt="ゴミ箱のルート項目を選択し、完全削除の警告を読み、消去の進行状況と完了または一部完了の結果を確認する4段階のテーマ対応図。" width="1200" height="675" loading="lazy" decoding="async" /></picture></a><figcaption>取り消せない確認と、フォルダーの処理が一部だけ進む可能性を示しています。<a class="workflow-map-full" href="/screenshots/trash-delete-selected-permanently-workflow-map-2026-10-14.webp" data-light-href="/screenshots/trash-delete-selected-permanently-workflow-map-2026-10-14.webp" data-dark-href="/screenshots/trash-delete-selected-permanently-workflow-map-2026-10-14-dark.webp">スクリーンショットを原寸で開く</a>。</figcaption></figure>

## 手順

1. **ファイル**を開いて**削除済み**を選択してください。選択した各行が削除済みの最上位項目であることを確認してください。削除されたフォルダーに含まれる子孫は、その親を通じて処理されます。
2. 使い捨てのファイルとフォルダーを選択してください。確認画面でファイルとフォルダーのそれぞれの件数を比較し、Live Photoの関連ファイルの件数も確認してください。
3. **完全に削除**を選択してください。`This cannot be undone.`を読んでください。選択したフォルダーの中にまだあるものもすべて完全に削除されます。
4. **完全に削除**を1回確定してください。個々のファイルの消去は同時実行数を制限して行われます。フォルダーの消去ではサーバーによる繰り返しの処理中に`N files removed so far…`が表示されることがあります。
5. 時間のかかる一括完全削除を止めるには、進行状況ダイアログのキャンセル操作を使用してください。送信済みのリクエストは完了する場合があり、一部が空になったフォルダーは削除済みに残ります。
6. 他の項目を選択する前に結果の通知を確認してください。完了した項目、失敗した項目、未完了のフォルダー、失敗やキャンセル前にすでに削除されたファイルが区別されます。

<figure class="help-screenshot"><a href="/screenshots/deleted-items-2026-10-12.webp"><img src="/screenshots/deleted-items-2026-10-12.webp" alt="ストレージ使用量の通知の下に終了済みキャンペーンのフォルダー、アーカイブZIP、レンダラーPNGがある削除済み画面。" width="1440" height="1000" loading="lazy" decoding="async" /></a><figcaption>削除済みの項目は、この完全消去が完了するまで表示され、ストレージ使用量に含まれます。<a href="/screenshots/deleted-items-2026-10-12.webp">スクリーンショットを原寸で開く</a>。</figcaption></figure>

**よくある拒否の原因。** ロックされたファイルや子孫、非表示の範囲、削除権限の欠如、別のフォルダーの一部として削除されたフォルダー、またはフォルダー内にアクセス範囲を限定されたメンバーによって完全消去が妨げられる場合があります。最後の場合は、再試行する前にそのメンバーのフォルダーへのアクセスを変更してください。

## 期待される結果

完了したファイルの行と完全に空になったフォルダーのルートは削除済みから消え、復元できません。キャンセル、未完了、拒否されたルートは残りの内容とともに表示されたままになり、正確な結果を確認できます。

## 関連ガイド

- [削除済み項目を確認する](/files/review-deleted-items)
- [削除済み項目を復元する](/files/restore-deleted)
