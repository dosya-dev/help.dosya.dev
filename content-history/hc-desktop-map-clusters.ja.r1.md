---
{
  "articleId": "hc-desktop-map-clusters",
  "locale": "ja",
  "revision": 1,
  "title": "デスクトップで写真のクラスターを展開する",
  "summary": "デスクトップのマップで密集したクラスターを開き、ズームレベル16の上限と件数バッジを確認し、同じ座標を持つファイルを扱います。",
  "category": "desktop",
  "articleSlug": "desktop-map-clusters",
  "status": "published",
  "lastReviewed": "2026-11-08",
  "verification": "2026-10-14にapps/desktop/src/renderer/pages/MapPage.tsx、apps/desktop/src/renderer/lib/map/map-cluster.ts、apps/desktop/src/renderer/lib/map/map-pins.ts、apps/desktop/tests/e2e/map.spec.tsのコードをローカルで確認しました。半径60ピクセル、クラスターの最大ズームレベル16、展開の動作、同一座標での代替動作、6件の代表サンプル、短縮された件数表示、表示範囲内のみのマーカーを確認しました。本番環境での動作は再テストしていません。",
  "related": [
    "hc-file-map",
    "hc-review-duplicates"
  ],
  "keywords": [
    "デスクトップ マップ クラスター",
    "デスクトップのマップ、重複、メディア",
    "dosyaヘルプ",
    "クラウドストレージ"
  ],
  "sourceRevision": 6,
  "sourceHash": "0c2661b46c2555955bba403bacd92d5ba237361fe1d69994e05b6f431aedbf1c"
}
---
デスクトップのマップは近くのピンをクラスターにまとめ、密集した場所も操作しやすくします。クラスター化には**半径60ピクセル**を使い、ズームレベル**16**まで適用されます。マップの移動やズームに合わせ、表示範囲に合わせて再計算されます。

<figure class="help-screenshot"><a class="workflow-map-link" href="/screenshots/desktop-map-clusters-workflow-map-2026-10-14.webp" data-light-href="/screenshots/desktop-map-clusters-workflow-map-2026-10-14.webp" data-dark-href="/screenshots/desktop-map-clusters-workflow-map-2026-10-14-dark.webp"><picture class="workflow-map"><source data-theme-source="dark" media="not all" srcset="/screenshots/desktop-map-clusters-workflow-map-2026-10-14-dark.webp" type="image/webp" /><img src="/screenshots/desktop-map-clusters-workflow-map-2026-10-14.webp" alt="デスクトップのマップでクラスターを個々のピンに展開し、同一座標の場合の代替動作を示す図。" width="1200" height="675" loading="lazy" decoding="async" /></picture></a><figcaption>クラスターを選択すると、ピンが分かれるまで拡大されるか、同一座標の場合は代替動作としてファイルが開きます。<a class="workflow-map-full" href="/screenshots/desktop-map-clusters-workflow-map-2026-10-14.webp" data-light-href="/screenshots/desktop-map-clusters-workflow-map-2026-10-14.webp" data-dark-href="/screenshots/desktop-map-clusters-workflow-map-2026-10-14-dark.webp">スクリーンショットを原寸で開く</a>。</figcaption></figure>

## はじめる前に

**マップ**を開き、位置情報のある近接した項目を2件以上表示してください。**おおよその保存場所を表示**が有効な場合、クラスターにはEXIFによる正確な位置とアップロード時のIPによるおおよその位置が含まれることがあります。

## 手順

1. 数字の付いたクラスターを探します。999以下の件数はすべて表示され、それを超えるバッジは千単位に短縮されます。例えば1,000は**1k**と表示されます。
2. クラスターを選択します。含まれる項目を分離できる場合、マップはSuperclusterの展開ズームまで滑らかに拡大します。
3. 個々のマーカーが表示されるまで繰り返します。ファイルのピンを選択するとビューアーが開き、フォルダーのピンを選択するとそのフォルダーに移動します。
4. マップを移動し、現在の表示範囲内のマーカーだけが描画されることを確認します。そのため、表示範囲やズームを変えるとクラスターも変わることがあります。

<figure class="help-screenshot"><a href="/screenshots/desktop-app-overview-2026-10-13.webp"><img src="/screenshots/desktop-app-overview-2026-10-13.webp" alt="クラスター化されたマーカーを調べるマップと、その周囲のdosyaデスクトップのワークスペース画面。" width="1200" height="630" loading="lazy" decoding="async" /></a><figcaption>個々のマーカーを選択すると、マップを離れ、対応するファイルのビューアーまたはフォルダーの一覧が開きます。<a href="/screenshots/desktop-app-overview-2026-10-13.webp">スクリーンショットを原寸で開く</a>。</figcaption></figure>

クラスターは内部で最大6件の代表項目を使用し、ラスター形式の写真がある場合は優先してカバーに使います。これらのサンプルはバッジに表示される件数を制限しません。

## 操作後の状態

通常のクラスターは、座標やファイルのメタデータを変更せずに個々のマーカーへと展開されます。マップの操作は読み取り専用です。

## トラブルシューティング

同じ座標を持つ項目は、最大ズームでも位置によって分離できません。そのようなクラスターにファイルが含まれる場合、最大まで展開して選択すると、代替動作として最初のファイルサンプルが開きます。

ズームやマップの移動後にクラスターが消えた場合は、以前の表示範囲に戻すか、有効なフォルダーや日付のフィルターを解除してください。おおよその位置を非表示にすると、アップロード時のIPによるクラスターの項目がすべて消えることもあります。

## 関連ガイド

- [マップを使う](/files/file-map)
- [重複を確認する](/files/review-duplicates)
