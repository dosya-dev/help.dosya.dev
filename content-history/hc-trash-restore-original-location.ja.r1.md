---
{
  "articleId": "hc-trash-restore-original-location",
  "locale": "ja",
  "revision": 1,
  "title": "項目を元の場所に復元する",
  "summary": "ファイルとフォルダーを記録された親に復元し、ワークスペースのルートに戻る場合と、ファイルのフォルダーがまだゴミ箱にある場合の対処を確認します。",
  "category": "files",
  "articleSlug": "trash-restore-original-location",
  "status": "published",
  "lastReviewed": "2026-11-08",
  "verification": "2026-10-14にapps/web/src/pages/files.tsx、apps/api/src/pages/api/files/[id]/index.ts、apps/api/src/pages/api/folders/[id]/index.ts、apps/api/src/lib/files/purge.tsを確認しました。本番環境の動作は照会しておらず、この改訂版は公開待ちです。",
  "related": [
    "hc-review-deleted-items",
    "hc-restore-deleted"
  ],
  "keywords": [
    "ゴミ箱から元の場所に復元",
    "削除済み項目の保持とクリーンアップ",
    "dosyaヘルプ",
    "クラウドストレージ"
  ],
  "sourceRevision": 5,
  "sourceHash": "27b3742cf1c36e9064f781c08d81febe734fe2491e450e7d53f36b9285d58f59"
}
---
復元は通常、記録された親の下で項目を再び利用可能にします。元の親フォルダーが通常の状態で存在しなくなった場合、フォルダーはワークスペースのルートに復元されることがあります。個々のファイルにはこの代替先は適用されません。

<figure class="help-screenshot"><a class="workflow-map-link" href="/screenshots/trash-restore-original-location-workflow-map-2026-10-14.webp" data-light-href="/screenshots/trash-restore-original-location-workflow-map-2026-10-14.webp" data-dark-href="/screenshots/trash-restore-original-location-workflow-map-2026-10-14-dark.webp"><picture class="workflow-map"><source data-theme-source="dark" media="not all" srcset="/screenshots/trash-restore-original-location-workflow-map-2026-10-14-dark.webp" type="image/webp" /><img src="/screenshots/trash-restore-original-location-workflow-map-2026-10-14.webp" alt="削除済み項目を選択して復元し、ルートへの復元メッセージを読み、通常の保存場所を確認する4段階のテーマ対応図。" width="1200" height="675" loading="lazy" decoding="async" /></picture></a><figcaption>ファイルとフォルダーで異なる復元先のルールを示しています。<a class="workflow-map-full" href="/screenshots/trash-restore-original-location-workflow-map-2026-10-14.webp" data-light-href="/screenshots/trash-restore-original-location-workflow-map-2026-10-14.webp" data-dark-href="/screenshots/trash-restore-original-location-workflow-map-2026-10-14-dark.webp">スクリーンショットを原寸で開く</a>。</figcaption></figure>

## 手順

1. **削除済み**を開き、正しいゴミ箱のルート項目を特定してください。削除されたフォルダーに含まれた子項目は、個別のルートではなく親を通じて復元されます。
2. 1行の**復元**を選択するか、複数のルートを選択して一括操作の**復元**を使用してください。
3. ファイルの場合は**元に戻しました。 — 「[name]」を元に戻しました。**を待ってください。親フォルダーがまだ削除されている場合は先にそのフォルダーを復元してください。ファイルのエンドポイントは、表示できない通常状態の行を作る代わりに409を返します。
4. フォルダーの場合は結果をよく読んでください。元の親が通常の状態でない場合、dosyaはフォルダーを**ルート（最上位）**に復元し、元のフォルダーもゴミ箱にあることを明示します。
5. 表示された復元先に移動してください。フォルダー名が競合した場合は利用可能な番号付きの名前になることがあるため、通知に表示された名前を使用してください。
6. キャッシュされた一覧が更新されていない場合は1回更新し、項目が開けることと、削除済みの最上位項目として表示されなくなったことを確認してください。

<figure class="help-screenshot"><a href="/screenshots/deleted-items-2026-10-12.webp"><img src="/screenshots/deleted-items-2026-10-12.webp" alt="ストレージ保持の通知の下に復元可能なファイルとフォルダーの行を表示する削除済み画面。" width="1440" height="1000" loading="lazy" decoding="async" /></a><figcaption>復元は削除済みの行から開始しますが、結果にはワークスペースのルートや競合を解決したフォルダー名が表示されることがあります。<a href="/screenshots/deleted-items-2026-10-12.webp">スクリーンショットを原寸で開く</a>。</figcaption></figure>

**ストレージとタイミング。** 復元可能な削除では容量が解放されていないため、復元によって課金対象のバイト数は増えません。UIは行の復元リクエスト中に操作を無効にし、使用量の計算を損なう可能性のある重複試行を防ぎます。

## 期待される結果

可能な場合、項目は記録された親の下で再び利用できるようになります。親が利用できないフォルダーは明示的な通知とともにワークスペースのルートに表示され、ファイルは削除された親が復元されるまで待ちます。

## 関連ガイド

- [復元可能な削除済み項目を確認する](/files/review-deleted-items)
- [標準の復元手順を使う](/files/restore-deleted)
