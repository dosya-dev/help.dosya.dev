---
{
  "articleId": "hc-trash-identify-item",
  "locale": "ja",
  "revision": 1,
  "title": "正しい削除済み項目を特定する",
  "summary": "復元や完全削除の前に、種類、容量、削除時刻、アップロードした人、元、フォルダーの情報から削除済みの行を特定します。",
  "category": "files",
  "articleSlug": "trash-identify-item",
  "status": "published",
  "lastReviewed": "2026-11-08",
  "verification": "2026-10-14にapps/web/src/pages/files.tsx、apps/api/src/pages/api/files/[id]/index.ts、apps/api/src/pages/api/folders/[id]/index.ts、apps/api/src/lib/files/purge.tsを確認しました。本番環境の動作は照会しておらず、この改訂版は公開待ちです。",
  "related": [
    "hc-review-deleted-items",
    "hc-restore-deleted"
  ],
  "keywords": [
    "削除済み項目を特定",
    "削除済み項目の保持とクリーンアップ",
    "dosyaヘルプ",
    "クラウドストレージ"
  ],
  "sourceRevision": 5,
  "sourceHash": "413ea96e5029635e00a06fb790efa1a55156682621dfda28dba46debe1cd69ea"
}
---
削除済みには同じファイル名が複数含まれる場合があります。操作する前に行の現在のメタデータとゴミ箱のルート項目を確認してください。現在のWeb一覧には削除済みファイルごとの専用の「元のパス」欄はありません。

<figure class="help-screenshot"><a class="workflow-map-link" href="/screenshots/trash-identify-item-workflow-map-2026-10-14.webp" data-light-href="/screenshots/trash-identify-item-workflow-map-2026-10-14.webp" data-dark-href="/screenshots/trash-identify-item-workflow-map-2026-10-14-dark.webp"><picture class="workflow-map"><source data-theme-source="dark" media="not all" srcset="/screenshots/trash-identify-item-workflow-map-2026-10-14-dark.webp" type="image/webp" /><img src="/screenshots/trash-identify-item-workflow-map-2026-10-14.webp" alt="Deletedを開き、名前で絞り込み、表示されたメタデータを比較して、確認済みの1行を選択する4段階のテーマ対応図。" width="1200" height="675" loading="lazy" decoding="async" /></picture></a><figcaption>現在の削除済みテーブルに実際に表示される項目を使って特定する手順です。<a class="workflow-map-full" href="/screenshots/trash-identify-item-workflow-map-2026-10-14.webp" data-light-href="/screenshots/trash-identify-item-workflow-map-2026-10-14.webp" data-dark-href="/screenshots/trash-identify-item-workflow-map-2026-10-14-dark.webp">スクリーンショットを原寸で開く</a>。</figcaption></figure>

## 手順

1. ファイル画面の**削除済み**を選択してください。一覧は現在の並び順でゴミ箱の結果を表示し、必ず表示される**削除済み**列には通常の更新日時ではなく`deleted_at`が表示されます。
2. ファイル名を検索し、リスト表示に切り替えてください。必要に応じて**列**で容量、種類、拡張子、アップロードした人、リージョン、元、バージョン、共有、コメントを表示してください。
3. まず**削除済み**の日時と容量を比較してください。フォルダーの場合はファイル数を比較してください。子孫はその削除済みルートで表されます。
4. アップロードした人と元は補助的な情報として使ってください。元は取り込みに使ったクライアントを示し、以前のフォルダーや完全な管理履歴を示すものではありません。
5. Live Photoの静止画の場合は、関連する動画もあるか確認してください。1行を復元または完全削除した場合と、両方を操作した場合ではペアへの影響が異なることがあります。
6. メタデータが目的の項目と一致してから選択してください。**復元**または**完全に削除**の前に**N件を選択中**のバッジをもう一度確認してください。

<figure class="help-screenshot"><a href="/screenshots/deleted-items-2026-10-12.webp"><img src="/screenshots/deleted-items-2026-10-12.webp" alt="フォルダー、ZIP、PNGの各行にName、Size、Created、Deleted、Originの列がある削除済みテーブル。" width="1440" height="1000" loading="lazy" decoding="async" /></a><figcaption>表示された削除日時、種類のアイコン、容量、元は、似たゴミ箱の項目を区別するのに役立ちます。<a href="/screenshots/deleted-items-2026-10-12.webp">スクリーンショットを原寸で開く</a>。</figcaption></figure>

**メタデータだけでは不十分な場合。** 安全に行える場合は不明なファイルを復元して通常のフォルダーで確認し、必要なら再度削除してください。同じファイル名だけを根拠に完全削除しないでください。この操作は元に戻せません。

## 期待される結果

種類、容量、削除時刻、補助的なメタデータが目的の項目と一致するゴミ箱の行を1件確認できます。削除済みテーブルに元のパスが表示されるとは想定しません。

## 関連ガイド

- [削除済み項目の画面を確認する](/files/review-deleted-items)
- [確認したコンテンツを安全に復元する](/files/restore-deleted)
