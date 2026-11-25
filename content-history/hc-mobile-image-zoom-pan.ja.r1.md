---
{
  "articleId": "hc-mobile-image-zoom-pan",
  "locale": "ja",
  "revision": 1,
  "title": "モバイルで画像を拡大・移動する",
  "summary": "モバイルで画像全体を確認します。ピンチによる拡大と移動は実装されていないため、細部の確認にはダウンロードや共有先を利用します。",
  "category": "files",
  "articleSlug": "mobile-image-zoom-pan",
  "status": "published",
  "lastReviewed": "2026-11-08",
  "verification": "2026-10-14にapps/mobile/app/(tabs)/(files)/file/[id].tsx、apps/mobile/src/viewer/stages/ImageStage.tsx、apps/mobile/src/viewer/ViewerChrome.tsx、apps/mobile/src/files/saveToDevice.tsのコードをローカルで確認しました。本番環境での動作は検証しておらず、この改訂版は公開待ちです。2026-10-23のフッターラベルの限定確認：apps/mobile/src/viewer/ViewerActions.tsx:61はapps/mobile/src/files/downloadModel.ts:171のringLabelを使用し、画像ビューアーの待機時の操作はDownloadです。ImageStageに別のSaveフォールバックはありません。動作に変更はありません。",
  "related": [
    "hc-media-preview",
    "hc-mobile-download-file"
  ],
  "keywords": [
    "モバイル 画像 拡大 移動",
    "モバイル メディア表示",
    "dosya ヘルプ",
    "クラウドストレージ"
  ],
  "sourceRevision": 6,
  "sourceHash": "a0e84f235c37b0f93a85ab03be601eadd15bc8d02b797a8b817e1ee1ec4551d9"
}
---
現在のモバイル画像表示領域は`contain`を使い、画像全体をビューアー内に収めます。ピンチによる拡大やドラッグによる移動は実装されていないため、これらのジェスチャーでdosya内の細部を確認することはできません。

<figure class="help-screenshot"><a class="workflow-map-link" href="/screenshots/mobile-image-zoom-pan-help-workflow-2026-10-14.webp" data-light-href="/screenshots/mobile-image-zoom-pan-help-workflow-2026-10-14.webp" data-dark-href="/screenshots/mobile-image-zoom-pan-help-workflow-2026-10-14-dark.webp"><picture class="workflow-map"><source data-theme-source="dark" media="not all" srcset="/screenshots/mobile-image-zoom-pan-help-workflow-2026-10-14-dark.webp" type="image/webp" /><img src="/screenshots/mobile-image-zoom-pan-help-workflow-2026-10-14.webp" alt="画像全体に合わせたプレビュー、操作部分を隠すタップ、ピンチ拡大がないこと、DownloadまたはShare via、別のアプリでの確認を示すモバイル画像確認の手順図。" width="1200" height="675" loading="lazy" decoding="async" /></picture></a><figcaption>モバイル画像確認の手順：画像全体に合わせたプレビューを開き、操作部分を隠して表示領域を広げ、現在の拡大の制限を確認します。許可されていれば書き出し、別の場所で細部を確認します。<a class="workflow-map-full" href="/screenshots/mobile-image-zoom-pan-help-workflow-2026-10-14.webp" data-light-href="/screenshots/mobile-image-zoom-pan-help-workflow-2026-10-14.webp" data-dark-href="/screenshots/mobile-image-zoom-pan-help-workflow-2026-10-14-dark.webp">スクリーンショットを原寸大で開く</a>。</figcaption></figure>

ネイティブの画像ローダーが正常に読み込むと、ビューアーに表示画像の固有寸法がピクセル単位で表示されます。制限のない画像はディスクにキャッシュできますが、閲覧のみの画像と完全にロックされた画像はメモリにのみキャッシュされます。

## 手順

1. 画像を開き、ファイル名、種類、容量、ロックバッジを確認してください。
2. スピナーが消えるまで待ち、メタデータ行に表示される計測寸法を確認してください。
3. 表示領域を1回タップしてビューアーの上下の操作部分を隠し、画面に収まる最大の領域を使ってください。
4. ピンチやドラッグには頼らないでください。公開済みの表示領域には拡大や移動の操作が実装されていません。
5. ダウンロードが許可されている場合は**ダウンロード**または**その他** → **共有…**を使い、詳細な拡大に対応する写真アプリでローカルコピーを開いてください。
6. クラウド上のファイルを操作する前に、確認した細部を元のファイル名と寸法に照らし合わせてください。

### 画像をデコードできない場合

ビューアーは転送の失敗と、デコーダーが対応していない場合を区別します。バイトデータを取得できなかった場合は**再試行**が表示されます。端末でデコードできない形式は、繰り返し再試行せずに保存して対応アプリで開いてください。例えばAndroidでは、dosyaが画像として認識していても、TIFFや古いHEICのデコードに対応していない場合があります。

**閲覧のみ**では**ダウンロード**と**共有…**が意図的に無効になります。縮小プレビューは表示され、スクリーンショットも撮影できます。完全にロックされた画像は、バイトデータにアクセスする前にロック解除が必要です。

### スワイプはファイル間の移動です

フォルダー一覧から開いた場合、横方向のスワイプで隣のファイルに移動します。現在の画像内を移動する操作ではありません。両隣の画像は先読みされる場合がありますが、完全なビューアー画面の読み込みが行われるのは現在のページだけです。下部シートまたはファイル名で現在のファイルを確認してください。

## 期待される結果

dosyaは画像全体を切り取らずに表示し、デコードに成功すると寸法を表示します。細部を拡大するには、許可された**ダウンロード**または**共有…**で外部ビューアーに渡す必要があります。制限されたファイルは書き出し操作なしで表示できます。

## 関連ガイド

- [メディアプレビューを使う](/files/media-preview-controls)
- [モバイルでダウンロードする](/files/mobile-download-file)
