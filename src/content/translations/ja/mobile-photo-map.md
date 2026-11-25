---
{
  "articleId": "hc-mobile-photo-map",
  "locale": "ja",
  "revision": 1,
  "title": "モバイルのマップで位置情報付き写真を探す",
  "summary": "モバイルの写真マップでワークスペース内のピンとクラスターを使い、位置から正しいファイルやフォルダーを開きます。データが5分間キャッシュされる仕組みも説明します。",
  "category": "files",
  "articleSlug": "mobile-photo-map",
  "status": "published",
  "lastReviewed": "2026-11-08",
  "verification": "2026-10-14にapps/mobile/app/map.tsx、apps/mobile/src/map/api.ts、apps/mobile/src/map/map-page/main.js、apps/mobile/src/map/mapHtml.generated.tsのコードをローカルで確認しました。本番環境での動作は検証しておらず、この改訂版は公開待ちです。",
  "related": [
    "hc-mobile-browse",
    "hc-review-duplicates"
  ],
  "keywords": [
    "モバイル 写真 マップ",
    "モバイル ファイルツール",
    "dosya ヘルプ",
    "クラウドストレージ"
  ],
  "sourceRevision": 5,
  "sourceHash": "f36fd3ad8acff0c2c94f5658dd4770913f8b5a1349e71fcb5959f6ca1e92b823"
}
---
モバイルの**マップ**には、座標を持つワークスペースのファイルとフォルダーが表示されます。ローカルのマップページに送られるのはID、経度、緯度、種類だけです。マーカーにファイル名や写真のサムネイルは含まれません。

<figure class="help-screenshot"><a class="workflow-map-link" href="/screenshots/mobile-photo-map-help-workflow-2026-10-14.webp" data-light-href="/screenshots/mobile-photo-map-help-workflow-2026-10-14.webp" data-dark-href="/screenshots/mobile-photo-map-help-workflow-2026-10-14-dark.webp"><picture class="workflow-map"><source data-theme-source="dark" media="not all" srcset="/screenshots/mobile-photo-map-help-workflow-2026-10-14-dark.webp" type="image/webp" /><img src="/screenshots/mobile-photo-map-help-workflow-2026-10-14.webp" alt="ワークスペースの選択、クラスターの展開または種類に応じた最初の項目への移動、マーカーを直接開く操作、ファイルまたはフォルダーの確認を示す写真マップの手順図。" width="1200" height="675" loading="lazy" decoding="async" /></picture></a><figcaption>写真マップの手順：ワークスペースを確認し、クラスターを展開するか、返された最初の項目を開きます。記録されたピンの種類に応じて、移動先がファイルかフォルダーかを確認します。<a class="workflow-map-full" href="/screenshots/mobile-photo-map-help-workflow-2026-10-14.webp" data-light-href="/screenshots/mobile-photo-map-help-workflow-2026-10-14.webp" data-dark-href="/screenshots/mobile-photo-map-help-workflow-2026-10-14-dark.webp">スクリーンショットを原寸大で開く</a>。</figcaption></figure>

ピンのクエリはキャッシュ済みデータを5分間新しいものとして扱います。これは再利用できる期間であり、定期更新の間隔ではありません。マップはワークスペースごとに1回だけピンが収まるよう自動調整され、その後データを再取得しても手動で設定した表示位置と拡大率が維持されます。

## 手順

1. 現在のワークスペースを確認し、**設定** → **マップ**を開いてください。
2. マップとピンのクエリを待ち、地点がある場合は**_N_件をマップに表示**バッジを確認してください。
3. 表示位置と拡大率を調整して目的の領域に移動してください。背景地図にラベルがない場合や背景地図自体がない場合も、クラスターをタップすると拡大できます。
4. クラスターが上限を超えて展開できない場合は、タップして返された最初の項目を開いてください。項目はファイルまたはフォルダーです。
5. 位置マーカーを1つタップして開いてください。dosyaは記録されたピンの種類に応じてファイルまたはフォルダーに移動します。
6. 操作する前に、ファイルならファイル名、プレビュー、詳細を、フォルダーなら名前と内容を確認してください。

### クラスターの動作

MapLibreは半径60ピクセル以内の近い座標をクラスターにまとめます。拡大率が高くても、座標が完全に同じ項目は別々の点に分かれません。その場合、タップするとクラスターの最初の項目が開き、記録された種類に応じて移動するため、移動先はファイルビューアーまたはフォルダーになります。他の項目を確認するにはマップに戻るか、ファイル一覧を使ってください。

画面に表示されるのは配置されたピンの数であり、サーバー側のGPS・概算・処理待ちの内訳ではありません。**位置情報付きの写真はまだありません**は、クエリが成功したもののピンが返されなかったことを示します。**マップを読み込めませんでした。もう一度お試しください。**は、ワークスペースまたはネットワークのリクエストが失敗したことを示し、**再試行**が表示されます。

### 背景地図や最近のアップロードが表示されない場合

dosyaは背景地図を別途確認します。タイルを利用できない場合は、明色または暗色の単色の背景を描画し、座標は引き続き表示します。新しくアップロードまたはスキャンされた位置情報によって5分のタイマーが開始されるわけではありません。キャッシュされたクエリが古くなった後、マップ画面が次にマウントされると再取得される場合があります。リクエストエラーの後は、**再試行**ですぐにピンのクエリを再実行します。

## 期待される結果

マップに現在のワークスペースの位置情報付き項目が表示され、通常のクラスターを展開できます。マーカーをタップすると対応するファイルまたはフォルダーに移動します。ラベル、サムネイル、タイルがなくてもピンから移動できます。

## 関連ガイド

- [モバイルでファイルを閲覧する](/files/mobile-browse-files)
- [重複を確認する](/files/review-duplicates)
