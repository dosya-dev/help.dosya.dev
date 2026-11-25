---
{
  "articleId": "hc-mobile-live-photo-view",
  "locale": "ja",
  "revision": 1,
  "title": "モバイルでLive Photosを表示する",
  "summary": "モバイルでペアになったLive Photosをタップまたは400ミリ秒の長押しで再生する方法を説明します。無音で1回再生される動作や、ペア情報がない場合の確認方法も紹介します。",
  "category": "files",
  "articleSlug": "mobile-live-photo-view",
  "status": "published",
  "lastReviewed": "2026-11-08",
  "verification": "2026-10-14にapps/mobile/app/(tabs)/(files)/file/[id].tsx、apps/mobile/src/viewer/stages/LivePhotoStage.tsx、apps/mobile/src/files/livePhotos.ts、apps/mobile/src/files/FileRow.tsxのコードをローカルで確認しました。本番環境での動作は検証しておらず、この改訂版は公開待ちです。",
  "related": [
    "hc-media-preview",
    "hc-mobile-download-file"
  ],
  "keywords": [
    "モバイル Live Photos 表示",
    "モバイル メディア表示",
    "dosya ヘルプ",
    "クラウドストレージ"
  ],
  "sourceRevision": 5,
  "sourceHash": "70fc52239f115fc537bf6e5455c3a3f8a3cbd139c94507e78d1714d5829335c5"
}
---
dosyaはファイル一覧の行で静止画像とペアの動画を特定できる場合にのみLive Photosを表示します。静止画像はすぐに表示され、動きのレイヤーは再生中のみ表示されます。

<figure class="help-screenshot"><a class="workflow-map-link" href="/screenshots/mobile-live-photo-view-help-workflow-2026-10-14.webp" data-light-href="/screenshots/mobile-live-photo-view-help-workflow-2026-10-14.webp" data-dark-href="/screenshots/mobile-live-photo-view-help-workflow-2026-10-14-dark.webp"><picture class="workflow-map"><source data-theme-source="dark" media="not all" srcset="/screenshots/mobile-live-photo-view-help-workflow-2026-10-14-dark.webp" type="image/webp" /><img src="/screenshots/mobile-live-photo-view-help-workflow-2026-10-14.webp" alt="FilesのLiveバッジ、静止画像の表示領域、400ミリ秒の長押しまたはLIVEボタンのタップ、無音の動き、ペアの確認を示すLive Photosの表示手順図。" width="1200" height="675" loading="lazy" decoding="async" /></picture></a><figcaption>Live Photosの表示手順：ファイル一覧から静止画像を開き、**Live**バッジを確認します。400ミリ秒長押しするか**LIVE**をタップして無音の動きを見た後、ペアを確認します。<a class="workflow-map-full" href="/screenshots/mobile-live-photo-view-help-workflow-2026-10-14.webp" data-light-href="/screenshots/mobile-live-photo-view-help-workflow-2026-10-14.webp" data-dark-href="/screenshots/mobile-live-photo-view-help-workflow-2026-10-14-dark.webp">スクリーンショットを原寸大で開く</a>。</figcaption></figure>

グリッド表示ではペアの動画は静止画像の下に隠れます。リスト表示では静止画像に**Live**バッジが付き、その直下にインデントされた**Live Photosの動画**行が表示されます。

## 手順

1. 対象のワークスペースで**ファイル**を開き、**Live**が付いた静止画像を探してください。
2. ビューアーがペアの動画IDを受け取れるように、その一覧から静止画像を開いてください。
3. 静止画像が読み込まれるのを待ち、画像を400ミリ秒長押ししてください。
4. 押し続けると無音の動きを見られます。指を離すとすぐに一時停止します。
5. または、**ライブ**バッジをタップすると最初から1回再生されます。
6. リスト表示に戻り、静止画像とその**Live Photosの動画**行が目的のペアであることを確認してください。

### 再生の動作

動きは無音で、繰り返されず、再生のたびに先頭から始まります。ネイティブプレーヤーが終了を検知し、自動的に静止画像に戻ります。動画には`contain`を使用するため、静止画像も動画も表示領域を埋めるために切り取られることはありません。

ディープリンク、通知、検索結果からファイルを開くと、フォルダー一覧のペア情報が渡されない場合があります。その場合、詳細エンドポイントには`live_video_id`が含まれないため、サーバー上の別の場所にペアがあっても、dosyaは通常の画像表示領域を表示します。

### 動きが表示されない、または正しくない場合

**Live**バッジとペアの動画行がない場合は、両方のファイルがワークスペースにあることを確認し、フォルダー一覧から静止画像を開いてください。短い動画を別途アップロードするだけでは不十分です。APIでファイルIDがペアになっている必要があります。

ビューアーから静止画像をゴミ箱に移動すると、**写真を削除しますか？**と**Live Photosの動画も削除しますか？**の確認画面が表示されます。**動画を残す**または**両方を削除**を慎重に選択してください。削除の選択は再生とは別の操作です。

## 期待される結果

静止画像がすぐに開き、400ミリ秒の長押しまたは**ライブ**のタップでペアの動きが無音で1回再生されます。指を離すか再生が終了すると静止画像に戻ります。ペアがない場合やペア情報なしで開いた場合は、通常の画像プレビューになります。

## 関連ガイド

- [メディアプレビューを使う](/files/media-preview-controls)
- [モバイルでダウンロードする](/files/mobile-download-file)
