---
{
  "articleId": "hc-media-verify-video-duration",
  "locale": "ja",
  "revision": 1,
  "title": "動画の再生時間とファイルの詳細を確認する",
  "summary": "モバイルプレーヤーの読み込み後に動画の再生時間を確認し、タイムラインと比較します。デコーダーのメタデータと保存されたファイルの詳細を区別します。",
  "category": "files",
  "articleSlug": "media-verify-video-duration",
  "status": "published",
  "lastReviewed": "2026-11-08",
  "verification": "2026-10-14にapps/mobile/src/viewer/stages/VideoStage.tsx、apps/mobile/src/viewer/stages/VlcVideoStage.tsx、apps/mobile/src/viewer/viewerModel.ts、apps/mobile/src/files/download.tsを照合し、ローカルでコードを確認しました。本番環境での動作は検証していません。この改訂版は公開待ちです。",
  "related": [
    "hc-preview-files",
    "hc-file-details"
  ],
  "keywords": [
    "メディア 動画 再生時間 確認",
    "メディアのメタデータと詳細の確認",
    "dosyaヘルプ",
    "クラウドストレージ"
  ],
  "sourceRevision": 5,
  "sourceHash": "746921cfdecbab37258c5914ce9eda6002e15f6aa0068fdee8f82233006c737a"
}
---
dosyaのモバイルビューアーに表示される動画の再生時間は、メディアの状態が読み込まれた後、使用中のプレーヤーから取得されます。一般的なファイルレコードに保存された再生時間のフィールドではありません。

<figure class="help-screenshot"><a href="/screenshots/media-verify-video-duration-help-workflow-2026-10-14.webp"><img src="/screenshots/media-verify-video-duration-help-workflow-2026-10-14.webp" alt="動画ファイル、ビューアーの操作、再生時間の比較、再生の確認、再読み込みを示す暗色の4段階の手順図。" width="1200" height="675" loading="lazy" decoding="async" /></a><figcaption>カードには、動画を開き、再生時間、ファイル容量、形式を比較し、区間を指定して再生してから結果を開き直す流れが示されています。<a href="/screenshots/media-verify-video-duration-help-workflow-2026-10-14.webp">スクリーンショットを原寸大で開く</a>。</figcaption></figure>

**値を比較する前に**

正確なファイル名、容量、現在のバージョンを確認してください。作成や更新のタイムスタンプは日時であり、再生時間ではありません。モバイルビューアーは署名付きメディアURLを取得し、選択したプラットフォームがコンテンツをデコードできる場合、ネイティブプレーヤーまたは代替のVLCから再生時間を取得します。

## 手順

1. dosyaのモバイルアプリで**ファイル**から動画を開いてください。読み込み直後の状態で判断せず、最初のフレームと再生操作が表示されるまで待ってください。
2. ビューアーのメタデータ行に追加される再生時間が正の値になったら確認してください。シークタイムラインの終点と比較してください。
3. 終点近くにシークし、短い区間を再生してください。表示された再生時間と再生可能なタイムラインが現在の同じバージョンを示していることを確認できます。
4. ファイルの詳細に戻り、ファイル名、保存されたバイト容量、種類、バージョンを比較してください。一般的な詳細画面にデコーダーから得た再生時間が表示されることを期待しないでください。
5. プラットフォームがファイルをデコードできない場合は、許可されている保存操作を使い、対応するプレーヤーでローカルコピーを確認してください。保存すると端末に別のコピーが作成され、クラウド上のファイルは変更されません。

<figure class="help-screenshot"><a href="/screenshots/preview-supported-image-2026-10-12.webp"><img src="/screenshots/preview-supported-image-2026-10-12.webp" alt="Campaign overview.pngのブラウザ画像プレビューでDetailsパネルを開いた画面。" width="1440" height="1000" loading="lazy" decoding="async" /></a><figcaption>このスクリーンショットには一般的なプレビューとDetailsの画面が表示されています。動画の再生時間は、デコードが始まった後にモバイルプレーヤーから取得されます。<a href="/screenshots/preview-supported-image-2026-10-12.webp">スクリーンショットを原寸大で開く</a>。</figcaption></figure>

**再生時間が表示されない場合**

接続の遅さ、期限切れのメディアアクセス権、非対応のコーデック、デコーダーの問題によって、読み込み完了の状態にならない場合があります。モバイルビューアーは最初のフレームを15秒間待ってから**読み込み中**を表示します。安定した接続で再試行し、ロックされていない現在のバージョンにアクセスできることを確認してください。

ファイルの拡張子が認識されても、端末がそのコーデックに対応しているとは限りません。ここに示すブラウザプレビューには一般的なファイルのメタデータが表示されますが、この手順で確認する再生時間はモバイルの再生画面から取得する必要があります。

## 期待される結果

プレーヤーに、現在の動画のシークタイムラインと一致する、有限の再生時間が表示されます。この確認でクラウド上のファイルが変更されたり、バージョンが作成されたりすることはありません。

## 関連ガイド

- [ファイルをプレビューする](/files/preview-files)
- [ファイルの詳細を表示する](/files/file-details)
