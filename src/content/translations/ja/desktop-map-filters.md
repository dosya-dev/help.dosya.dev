---
{
  "articleId": "hc-desktop-map-filters",
  "locale": "ja",
  "revision": 1,
  "title": "デスクトップの写真マップを絞り込む",
  "summary": "フォルダーとその配下、または開始日と終了日を含むローカル日付の範囲でマップを絞り込み、マーカーの即時更新とクリアによる検索条件のリセットを確認します。",
  "category": "desktop",
  "articleSlug": "desktop-map-filters",
  "status": "published",
  "lastReviewed": "2026-11-08",
  "verification": "2026-10-14にapps/desktop/src/renderer/components/map/MapFilterPanel.tsx、apps/desktop/src/renderer/pages/MapPage.tsx、apps/desktop/src/renderer/lib/map/map-pins.ts、apps/desktop/tests/e2e/map.spec.tsのコードをローカルで確認しました。すべての場所とフォルダーの操作、再帰的なフォルダー範囲、両端を含むローカル日付の境界、撮影日時がない場合の代替、即時検索、クリアの動作、おおよその位置の独立性を確認しました。本番環境での動作は再テストしていません。",
  "related": [
    "hc-file-map",
    "hc-review-duplicates"
  ],
  "keywords": [
    "デスクトップ マップ フィルター",
    "デスクトップのマップ、重複、メディア",
    "dosyaヘルプ",
    "クラウドストレージ"
  ],
  "sourceRevision": 6,
  "sourceHash": "4258fc5e2ec132db0ce48be460a97e5ecd66f37eaa8f63e78ed43d4a052834da"
}
---
デスクトップのマップは、フォルダーと**から**／**まで**の日付範囲で絞り込めます。ファイル形式のフィルターや適用ボタンはありません。操作項目を変更すると、該当するピンが直ちに取得され、画面に収まるよう表示されます。

<figure class="help-screenshot"><a class="workflow-map-link" href="/screenshots/desktop-map-filters-workflow-map-2026-10-14.webp" data-light-href="/screenshots/desktop-map-filters-workflow-map-2026-10-14.webp" data-dark-href="/screenshots/desktop-map-filters-workflow-map-2026-10-14-dark.webp"><picture class="workflow-map"><source data-theme-source="dark" media="not all" srcset="/screenshots/desktop-map-filters-workflow-map-2026-10-14-dark.webp" type="image/webp" /><img src="/screenshots/desktop-map-filters-workflow-map-2026-10-14.webp" alt="すべての場所または許可されたフォルダー配下と、両端を含む開始日と終了日を指定するデスクトップのマップフィルター。" width="1200" height="675" loading="lazy" decoding="async" /></picture></a><figcaption>クリアすると選択したフォルダーと日付が解除されます。フォルダーに制限されたロールの範囲は、割り当てられたフォルダー配下のままです。<a class="workflow-map-full" href="/screenshots/desktop-map-filters-workflow-map-2026-10-14.webp" data-light-href="/screenshots/desktop-map-filters-workflow-map-2026-10-14.webp" data-dark-href="/screenshots/desktop-map-filters-workflow-map-2026-10-14-dark.webp">スクリーンショットを原寸で開く</a>。</figcaption></figure>

## はじめる前に

対象のワークスペースで**マップ**を開きます。フォルダー選択には、アクセス可能なフォルダーが表示されます。**すべての場所**を選ぶと、さらに範囲を狭めるためのフォルダー選択が解除されます。1つのフォルダーに制限されたメンバーの場合、APIは引き続き割り当てられたフォルダーとその配下を検索対象とします。フィルターは現在のマップ検索だけを変更します。

## 手順

1. フォルダー選択を開き、フォルダーを選びます。配下のフォルダーもすべて含まれるため、その中にある位置情報付きの項目も対象になります。
2. **から**を設定すると、そのローカル日付の00:00:00以降の記録が含まれます。
3. **まで**を設定すると、選択したローカル日付の23:59:59までの記録が含まれます。写真に撮影日時がある場合はそれを使い、ない場合はアップロード日時を使います。
4. 操作項目を変更するたびにマーカーが更新されることを確認します。アップロード時のIPによるピンを含める場合は、別途**おおよその保存場所を表示**を使います。
5. **クリア**を選択すると、選択したフォルダーと両方の日付が解除されます。このボタンは3つの操作項目のうち少なくとも1つが有効なときだけ表示されます。フォルダーに制限されたメンバーは割り当てられた範囲に戻り、ワークスペース全体を表示できるようにはなりません。

<figure class="help-screenshot"><a href="/screenshots/desktop-app-overview-2026-10-13.webp"><img src="/screenshots/desktop-app-overview-2026-10-13.webp" alt="マップの検索対象となるフォルダー配下を選ぶ際のdosyaデスクトップのワークスペース画面。" width="1200" height="630" loading="lazy" decoding="async" /></a><figcaption>現在のワークスペースによって、選択できるフォルダーと絞り込み対象の位置情報が決まります。<a href="/screenshots/desktop-app-overview-2026-10-13.webp">スクリーンショットを原寸で開く</a>。</figcaption></figure>

絞り込みによって保存済みのメタデータが書き換わることはありません。日付の境界はローカル時刻に基づくため、同じ日付を選んでもシステムのタイムゾーンによってUnixタイムスタンプが異なる場合があります。

## 操作後の状態

選択したフォルダー配下と、開始日と終了日を含む日付範囲内のピンだけが残ります。クリアすると、おおよその位置の切り替えはそのままに、ロールで許可された最も広い範囲の検索に戻ります。フォルダーに制限されたアクセスは割り当て範囲内のままです。

## トラブルシューティング

写真が想定した日付の範囲外に表示される場合は、撮影日時があるか確認してください。撮影日時がない項目にはアップロード日時が使われます。日付の境界を比較する前に、コンピューターの現在のタイムゾーンも確認してください。

親フォルダーを選んでも配下の項目が表示されない場合は、日付欄をクリアし、その項目に使用可能なGPSまたはおおよその位置情報があるか確認してください。**表示するピンはありません**は、残りのピンがすべておおよその位置で、その切り替えがオフになっていることを示す場合もあります。

## 関連ガイド

- [マップを使う](/files/file-map)
- [重複を確認する](/files/review-duplicates)
