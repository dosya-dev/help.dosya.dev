---
{
  "articleId": "hc-file-map",
  "locale": "ja",
  "revision": 1,
  "title": "マップでファイルを探す",
  "summary": "dosyaのマップでEXIFまたはアップロード元の位置からファイルやフォルダーを探し、日付とフォルダーで絞り込みます。プライバシーとアクセスのルールも説明します。",
  "category": "files",
  "articleSlug": "file-map",
  "status": "published",
  "lastReviewed": "2026-11-09",
  "verification": "2026-10-14にapps/api/src/pages/api/map/pins.ts、apps/api/src/lib/location/origin.ts、apps/web/src/pages/map.tsx、apps/web/src/components/map-filter-panel.tsxとローカルで照合しました。本番環境のマップは個別に照会していません。2026-10-23にapps/api/src/lib/location/origin.tsとapps/api/src/lib/location/exif.tsを限定的に確認し、座標の検証ではNull Islandの組(0,0)を除外し、緯度または経度がゼロの有効な座標をすべて除外するわけではないことを確認しました。記事全体の元の確認日を保持しています。本番環境のマップは照会していません。",
  "related": [
    "hc-search-files",
    "hc-preview-files"
  ],
  "keywords": [
    "ファイルマップ",
    "位置情報付き写真",
    "位置メタデータ",
    "クラウドストレージ",
    "ファイル管理"
  ],
  "sourceRevision": 7,
  "sourceHash": "2c4e75f99da34f2c859372639f23daa01b33f9a9b3ecf89d28f1110b43da6539"
}
---
マップには、現在のワークスペースと割り当てられたフォルダー範囲にある、位置情報付きファイルとフォルダーのピンが表示されます。ファイルには画像のメタデータから抽出した正確なGPS座標、またはおおよそのアップロード元の座標が使われます。フォルダーの座標は常にアップロード元です。

<figure class="help-screenshot"><a class="workflow-map-link" href="/screenshots/file-map-workflow-map-2026-10-14.webp" data-light-href="/screenshots/file-map-workflow-map-2026-10-14.webp" data-dark-href="/screenshots/file-map-workflow-map-2026-10-14-dark.webp"><picture class="workflow-map"><source data-theme-source="dark" media="not all" srcset="/screenshots/file-map-workflow-map-2026-10-14-dark.webp" type="image/webp" /><img src="/screenshots/file-map-workflow-map-2026-10-14.webp" alt="EXIF GPSのピン、おおよそのアップロード元、スキャン待ち、フォルダーや日付のフィルターを区別するdosyaのマップの手順図。" width="1200" height="675" loading="lazy" decoding="async" /></picture></a><figcaption>マップ上の項目を開く前に、件数とフィルターを使って正確なEXIF位置とおおよそのアップロード場所を区別してください。<a class="workflow-map-full" href="/screenshots/file-map-workflow-map-2026-10-14.webp" data-light-href="/screenshots/file-map-workflow-map-2026-10-14.webp" data-dark-href="/screenshots/file-map-workflow-map-2026-10-14-dark.webp">スクリーンショットを原寸で開く</a>。</figcaption></figure>

## 位置データを使う前に

dosyaはアップロードリクエストに付随するネットワークの位置からアップロード元を取得します。これはおおよその位置であり、ファイルの作成場所ではなくVPNの出口、オフィスのゲートウェイ、モバイルネットワークを示す場合があります。後のスキャンでEXIF GPSが見つかると、ファイルのアップロード元はその正確な座標に置き換わります。フォルダーにはEXIFがないため、おおよそのアップロード元が保持されます。

ワークスペースのアップロード元の記録をオフにすると、IP由来のファイルとフォルダーのピンはマップから消えます。EXIFのピンは引き続き表示されることがあります。欠落した座標、範囲外の座標、座標の組`(0, 0)`は保存されません。赤道上や本初子午線上の有効な地点は、片方の座標がゼロというだけでは除外されません。位置データから移動や仕事に関する機微な情報が分かることがあるため、マップの内容を共有する前に位置の出所ラベルを確認してください。

## 手順

1. 対象のワークスペースで**マップ**を開きます。ワークスペースのロールでファイルページへのアクセスが許可されている必要があります。許可されていない場合、APIは`You don't have access to the files page`を返します。
2. ステータスの値を確認します。`located`はEXIF GPSのピン数、`approximate`はアップロード元のピン数、`scanning…`は位置の抽出を待っているファイルを示します。
3. ウェブまたはデスクトップでは、おおよそのアップロード元が必要な場合に**おおよその保存場所を表示**を選択します。概略のピンは標準で表示され、この切り替えで表示の有無を制御します。
4. ウェブでは**すべてのフォルダー**、デスクトップでは**すべての場所**を使ってフォルダーを選択します。選択にはそのフォルダーと配下のすべてが含まれます。フォルダー範囲が制限されたメンバーは、マップのフィルターで割り当てられた階層の外を選択できません。
5. 必要に応じて**から**または**まで**の日付を入力します。ウェブでは選択した各日をUTCの境界として扱い、デスクトップではローカルの日付の境界を使います。ファイルの絞り込みには撮影日時があればそれを使い、なければアップロード日時を使います。フォルダーには作成日時を使います。
6. 必要な範囲までマップを移動または拡大縮小し、マーカーまたはクラスターを選択して、ファイル名またはフォルダー名を確認してから進みます。

<figure class="help-screenshot"><a href="/screenshots/preview-supported-image-2026-10-12.webp"><img src="/screenshots/preview-supported-image-2026-10-12.webp" alt="マップのマーカーから開いた項目の識別情報と詳細を確認するためのdosyaファイルビューアーの参考画面。" width="1440" height="1000" loading="lazy" decoding="async" /></a><figcaption>マップからファイルを開いたら、近くの場所と混同しないよう、ビューアーの詳細と選択したマーカーを比較してください。<a href="/screenshots/preview-supported-image-2026-10-12.webp">スクリーンショットを原寸で開く</a>。</figcaption></figure>

## 完了後の状態

マップの座標は現在のワークスペースと割り当てられたフォルダー階層に限定されます。ファイルのピンには削除済み、非表示、ロック中のファイルは含まれません。フォルダーのピンには削除済みフォルダーは含まれず、同じ階層と日付のフィルターが適用されます。フォルダーのピンのクエリにはファイルの非表示やロックの条件は適用されません。ラスター画像にはサムネイルを、そのほかのファイルとフォルダーにはアイコンを使えます。ファイルのマーカーからビューアーが開き、フォルダーのマーカーからファイル画面のそのフォルダーが開きます。

マップのリクエストには`Cache-Control: no-store`が付いて返されます。一方、モバイルでは取得したピンのクエリを5分間有効な状態として保持し、ウェブやデスクトップのフィルターパネルはなく、シンプルなマーカーが表示されます。

## トラブルシューティング

- **`No geotagged photos yet`または`No files or folders with a location yet`が表示される場合。** ファイルにEXIF GPSが含まれるか、アップロード元の記録が有効か、スキャンがまだ待機中かを確認してください。
- **`All located items are approximate - enable the toggle above to see them.`が表示される場合。** **おおよその保存場所を表示**をオンにするか、EXIF GPSを含む画像をアップロードしてください。
- **絞り込み後に`No pins to show`が表示される場合。** より広いフォルダーを選ぶか、日付の境界を外すか、**選択を解除**を押してください。マップの**選択を解除**はフォルダー、**から**、**まで**をリセットします。概略位置の切り替えは変わりません。
- **モバイルで`Couldn't load your map.`と表示される場合。** 有効なワークスペースとネットワーク接続を確認し、**再試行**を押してください。

## 関連ガイド

- [ファイルを検索する](/files/search-files)
- [ファイルをプレビューする](/files/preview-files)
