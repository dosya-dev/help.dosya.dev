---
{
  "articleId": "hc-map-filter-files",
  "locale": "ja",
  "revision": 1,
  "title": "マップ上のファイルを絞り込む",
  "summary": "ファイルのメタデータやファイル一覧を変更せず、Webマップをフォルダー、両端を含むUTCの日付範囲、おおよその場所の切り替えで絞り込みます。",
  "category": "files",
  "articleSlug": "map-filter-files",
  "status": "published",
  "lastReviewed": "2026-11-08",
  "verification": "2026-10-14にapps/web/src/components/map-filter-panel.tsx、apps/web/src/pages/map.tsx、apps/api/src/pages/api/map/pins.ts、apps/api/src/lib/location/origin.tsと照合してローカルでコードを確認しました。本番環境での動作は試していません。この改訂版は公開待ちです。",
  "related": [
    "hc-file-map",
    "hc-preview-files"
  ],
  "keywords": [
    "マップ ファイル 絞り込み",
    "写真マップの操作",
    "dosyaヘルプ",
    "クラウドストレージ"
  ],
  "sourceRevision": 6,
  "sourceHash": "983869d7744a6da7e03d75bffc408b90b290186cbe95b6d35a8f77461bbffbc3"
}
---
ブラウザのマップではフォルダーと日付でピンを絞り込み、おおよその場所を別途表示または非表示にできます。これらのフィルターはマップのレスポンスだけに影響し、ファイルや**ファイル**ページは変更しません。

<figure class="help-screenshot"><a class="workflow-map-link" href="/screenshots/map-filter-files-workflow-map-2026-10-14.webp" data-light-href="/screenshots/map-filter-files-workflow-map-2026-10-14.webp" data-dark-href="/screenshots/map-filter-files-workflow-map-2026-10-14-dark.webp"><picture class="workflow-map"><source data-theme-source="dark" media="not all" srcset="/screenshots/map-filter-files-workflow-map-2026-10-14-dark.webp" type="image/webp" /><img src="/screenshots/map-filter-files-workflow-map-2026-10-14.webp" alt="明るいテーマの4段階の手順図。マップ、対応する日付フィルター、該当マーカーの確認、再読み込みを示しています。" width="1200" height="675" loading="lazy" decoding="async" /></picture></a><figcaption>手順図は、マップを開き、対応する日付フィルターを選択し、マーカーの変化を確認して、画面を開き直す流れを示しています。<a class="workflow-map-full" href="/screenshots/map-filter-files-workflow-map-2026-10-14.webp" data-light-href="/screenshots/map-filter-files-workflow-map-2026-10-14.webp" data-dark-href="/screenshots/map-filter-files-workflow-map-2026-10-14-dark.webp">スクリーンショットを原寸で開く</a>。</figcaption></figure>

**フィルターの動作**

ファイルページへのアクセスが必要です。アクセスできない場合、APIは**You don't have access to the files page**を返します。割り当てられたフォルダーに制限されたメンバーは、アクセス可能なその階層内だけを絞り込めます。フォルダーを選択すると、その配下も含まれます。**から**と**まで**にはUTCの暦日が両端を含めて適用されます。その境界はローカルの真夜中とは異なる場合があります。

## 手順

1. Webアプリで**マップ**を開き、現在の**保存場所あり**の件数、**おおよその保存場所**の件数、表示されている場合は**スキャン中…**を確認します。
2. **すべてのフォルダー**を選択して**フォルダーでマップを絞り込み**を開きます。アクセス可能なフォルダーを選び、**フォルダーを適用**を選択します。フォルダーの絞り込みにはその配下の階層も含まれます。
3. 必要に応じて**から**または**まで**を設定します。期間を指定するには両方を使います。サーバーは指定した両端の日付を含め、UTCで判定します。
4. 埋め込まれたGPS座標だけを表示するには**おおよその保存場所を表示**をオフにします。アップロード元の場所はおおよその位置で、撮影地点ではなくVPNやゲートウェイを示す場合があります。
5. キャッシュされないマップのレスポンスが更新されるのを待ち、ピンの件数を目的のフォルダーと日付範囲に照らして確認します。


**解除と確認**

**選択を解除**はフォルダー、開始日、終了日のフィールドをリセットします。**おおよその保存場所を表示**はリセットされないため、切り替えを別途確認してください。位置が特定された項目がすべておおよその場所で、その切り替えがオフの場合、マップには**表示するピンはありません**と**保存場所はすべておおよその位置です。上の切り替えをオンにすると表示できます。**が表示されます。

削除済み、非表示、ロック中のファイルのピンは除外されます。フォルダーのピンには別の表示ルールが適用されるため、配下のファイルをすべて読めることを示すものではありません。スキャン待ちの間は、一時的に**保存場所のあるファイルやフォルダーはまだありません**と**ファイルの保存場所をスキャン中…**が表示されることがあります。フィルターは元に戻せます。座標、撮影日、所属フォルダー、保存されたデータは変更されません。

## 期待される結果

Webマップには、選択したアクセス可能なフォルダー階層と両端を含むUTCの日付範囲内のピンだけが表示されます。おおよその場所のピンは別の切り替えで表示または非表示になります。

## 関連ガイド

- [マップでファイルを探す](/files/file-map)
- [ファイルをプレビューする](/files/preview-files)
