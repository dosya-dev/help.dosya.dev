---
{
  "articleId": "hc-mobile-video-playback",
  "locale": "ja",
  "revision": 1,
  "title": "モバイルビューアーで動画を再生する",
  "summary": "モバイル端末のネイティブ操作で動画を再生・シークし、ストリームURLの1時間の有効期限と15秒間の停止状態、非対応コーデックへの対処方法を確認します。",
  "category": "files",
  "articleSlug": "mobile-video-playback",
  "status": "published",
  "lastReviewed": "2026-11-08",
  "verification": "2026-10-14にapps/mobile/src/viewer/stages/VideoStage.tsx、apps/mobile/src/viewer/stages/VlcVideoStage.tsx、apps/mobile/src/viewer/videoSupport.ts、apps/mobile/src/viewer/useFilePreview.tsと照合し、ローカルでソースを確認しました。本番環境の動作は試しておらず、このリビジョンは公開待ちです。",
  "related": [
    "hc-media-preview",
    "hc-mobile-download-file"
  ],
  "keywords": [
    "モバイル 動画 再生",
    "モバイル メディア閲覧",
    "dosyaヘルプ",
    "クラウドストレージ"
  ],
  "sourceRevision": 5,
  "sourceHash": "91b9c7fddcb1e96efdc7127a4528551dd3c49bc344a632a413e4ac9a5bab59d2"
}
---
モバイルで動画を再生する際、対応するコンテナーでは端末のネイティブ操作を使います。iOSで非対応と分かっているコンテナーには、モジュールが利用可能な場合に内蔵のlibVLC画面を使います。有効期間が1時間のストリームURLを要求するため、以前の5分の期限を超えて長時間再生できます。

<figure class="help-screenshot"><a class="workflow-map-link" href="/screenshots/mobile-video-playback-help-workflow-2026-10-14.webp" data-light-href="/screenshots/mobile-video-playback-help-workflow-2026-10-14.webp" data-dark-href="/screenshots/mobile-video-playback-help-workflow-2026-10-14-dark.webp"><picture class="workflow-map"><source data-theme-source="dark" media="not all" srcset="/screenshots/mobile-video-playback-help-workflow-2026-10-14-dark.webp" type="image/webp" /><img src="/screenshots/mobile-video-playback-help-workflow-2026-10-14.webp" alt="モバイル動画の手順。動画を開いて最初のフレームを待ち、libVLCを使う場合はシークし、デコードできない形式は許可されていれば保存し、映像と音声の両方を確認します。" width="1200" height="675" loading="lazy" decoding="async" /></picture></a><figcaption>モバイル動画の手順：動画を開いて最初のフレームを待ち、libVLCを使う場合はシークし、デコードできない形式は許可されていれば保存して、映像と音声の両方を確認してください。<a class="workflow-map-full" href="/screenshots/mobile-video-playback-help-workflow-2026-10-14.webp" data-light-href="/screenshots/mobile-video-playback-help-workflow-2026-10-14.webp" data-dark-href="/screenshots/mobile-video-playback-help-workflow-2026-10-14-dark.webp">スクリーンショットを原寸で開く</a>。</figcaption></figure>

ネイティブ画面は全画面表示とピクチャインピクチャに対応しています。iOSではMKV、WebM、AVI、WMV、FLV、OGV、MPG、MPEG、RMVB、TSはAVPlayer以外で処理されます。Androidではまず端末のプレーヤーで再生を試みます。libVLCは認証ヘッダーを付けられないため、閲覧のみのソースを渡すことはできません。

## 手順

1. **ファイル**から動画を開き、最初の黒い画面で判断せずフレームが表示されるまで待ってください。
2. ネイティブの再生、一時停止、シーク、全画面表示、ピクチャインピクチャの操作が表示されたら使ってください。
3. libVLC画面では再生ボタンを使い、再生時間が検出された後にシークバーをタップしてください。
4. 最初のフレームが表示されないまま15秒が経過して**読み込み中**が表示されたら、安定した接続で**再試行**を選択してください。
5. 端末が形式をデコードできない場合は、**スマートフォンに保存**を選んで対応するプレーヤーで開いてください。閲覧のみのファイルでは保存操作が表示されない場合があります。
6. この端末でファイルを使えると判断する前に、選んだシーク位置を超えて再生できることと音声が聞こえることを確認してください。

15秒後のメッセージはファイルが破損していることを示すものではありません。接続状態が悪い場合と、デコーダーがフレームを生成できない場合の両方で表示されます。libVLCで再生できない場合は**この動画を再生できませんでした。**と表示され、許可されていれば再試行または保存を選べます。保存すると端末にコピーが作成されますが、クラウド上のオリジナルは変わりません。

## 期待される結果

対応ファイルでは映像と音声が再生され、選択した位置にシークでき、ネイティブの表示モードを利用できます。非対応の場合や再生が停止した場合は、黒い画面が続く代わりに、再試行または保存の操作が提示されます。

## 関連ガイド

- [メディアプレビューを使う](/files/media-preview-controls)
- [モバイルでダウンロードする](/files/mobile-download-file)
