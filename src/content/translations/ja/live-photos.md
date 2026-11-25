---
{
  "articleId": "hc-live-photos",
  "locale": "ja",
  "revision": 1,
  "title": "Live Photosとペアメディアを扱う",
  "summary": "dosyaのLive Photosのペアを識別して動きを安全に再生し、両方のファイルを移動またはコピーして、削除やダウンロード時に静止画と動画を分離しないようにします。",
  "category": "files",
  "articleSlug": "live-photos",
  "status": "published",
  "lastReviewed": "2026-11-09",
  "verification": "apps/api/src/lib/repo/repo-d1/live-pairs.ts、apps/web/src/components/live-photo-stage.tsx、apps/web/src/lib/live-photos.ts、apps/web/src/pages/files.tsxをローカルで確認しました。本番環境のメディアの移動や削除などの操作は行っていません。",
  "related": [
    "hc-preview-files",
    "hc-download-files",
    "hc-move-rename"
  ],
  "keywords": [
    "Live Photos ペア",
    "ペアメディア",
    "HEIC 動画",
    "クラウドストレージ",
    "ファイル管理"
  ],
  "sourceRevision": 6,
  "sourceHash": "f0d1f9d0a8ef7e0bb96ceea34af02c26f2674dd09e6986f2fa5d45e52779c8f0"
}
---
dosyaはHEIC、HEIF、JPG、JPEGの静止画とMOVまたはMP4が同じフォルダーにあり、拡張子を除くファイル名が大文字小文字を区別せず一致すると、Live Photosのペアとして扱います。動画は40 MiB以下である必要があります。ペアは永続的に保存されるのではなく、現在の一覧から再計算されます。

<figure class="help-screenshot"><a class="workflow-map-link" href="/screenshots/live-photos-workflow-map-2026-10-14.webp" data-light-href="/screenshots/live-photos-workflow-map-2026-10-14.webp" data-dark-href="/screenshots/live-photos-workflow-map-2026-10-14-dark.webp"><picture class="workflow-map"><source data-theme-source="dark" media="not all" srcset="/screenshots/live-photos-workflow-map-2026-10-14-dark.webp" type="image/webp" /><img src="/screenshots/live-photos-workflow-map-2026-10-14.webp" alt="拡張子を除く名前によるペア化、動きの再生、ペアの移動、個別ダウンロード、動画も削除するチェックボックスを示すLive Photoの手順。" width="1200" height="675" loading="lazy" decoding="async" /></picture></a><figcaption>どちらかを移動、ダウンロード、削除する前に、ペアの動画の名前と容量を確認してください。<a class="workflow-map-full" href="/screenshots/live-photos-workflow-map-2026-10-14.webp" data-light-href="/screenshots/live-photos-workflow-map-2026-10-14.webp" data-dark-href="/screenshots/live-photos-workflow-map-2026-10-14-dark.webp">スクリーンショットを拡大</a>。</figcaption></figure>

## 始める前に

- IMG_0042.HEICとIMG_0042.MOVのように、両方を同じフォルダーに置き、拡張子を除く名前を一致させてください。片方だけの名前変更や移動は、次の一覧取得時にペアを解除します。
- 同じ名前部分を持つ対象動画が複数ある場合、最も小さいファイルIDが選ばれます。41,943,040バイトを超える動画は通常の動画のままで、動きとして紐付きません。
- ペアは2つの独立したファイルとしてストレージを使用します。静止画のダウンロードでは動画は自動的にダウンロードされません。

## 手順

1. **Live Photos**バッジの付いた静止画を探します。グリッドとビューアーのフィルムストリップではペアを1項目にまとめ、一覧表示では静止画の直下に動画の行を残して**Live Photosの動画**と表示します。
2. 静止画を開きます。Webではポインターを重ねるとミュートされた動きが1回再生され、**Live Photosを再生**を選択しても再生できます。表示領域から離れると一時停止して先頭に戻ります。モーションを減らす設定が有効な場合は明示的なボタンだけで再生されます。
3. モバイルでは400 ms長押しすると押している間再生され、**Live**をタップすると最後まで再生されます。動画はミュートされ、繰り返しません。
4. **詳細**を開き、**Live Photosの動画**を探します。名前と容量を確認し、完全なローカルのペアが必要ならその行の**ダウンロード**と静止画の通常の**ダウンロード**をそれぞれ使用します。
5. 静止画を移動またはコピーすると、dosyaは動画も別のリクエストで移動またはコピーします。静止画の成功後に2つ目のリクエストが失敗する場合があるため、移動先の両方の行を確認してください。
6. 通常の削除では「併せて削除 _動画名_」を選択したままにすると両方がゴミ箱に移動します。動画を残す意図がある場合にのみ選択を外してください。

<figure class="help-screenshot"><a href="/screenshots/preview-supported-image-2026-10-12.webp"><img src="/screenshots/preview-supported-image-2026-10-12.webp" alt="Live Photoの動画の下に静止画を表示するdosyaの画像ビューアー。" width="1440" height="1000" loading="lazy" decoding="async" /></a><figcaption>動画の再生が終わった後やペアの動画を読み込めない場合も静止画は表示されたままです。<a href="/screenshots/preview-supported-image-2026-10-12.webp">スクリーンショットを拡大</a>。</figcaption></figure>

## 失敗時と元に戻せない操作

動画を読み込めない場合は**Live Photosを再生**が**動画を利用できません。**とともに無効になり、静止画は引き続き使用できます。コピー時に**コピーしました。**と「写真はコピーしましたが、ペアの動画はコピーできませんでした。」、削除時に**削除しました。**と「写真は削除しましたが、ペアの動画は削除できませんでした。」が表示される場合があります。どちらかが部分的に成功した場合は両方のフォルダーを確認してください。

ゴミ箱の一覧にはペアの情報が表示されないため、完全削除では記憶されたペアが自動的に一緒に削除されることはありません。削除する各ファイルを明示的に完全削除してください。この操作は元に戻せません。通常の削除では各ファイルはゴミ箱に残り、完全削除までストレージを使用します。

## 期待される結果

静止画は1つのLive Photosとして表示され、ペアのファイルから動きが再生されます。指定した場合は両方が目的のフォルダーまたはゴミ箱に移動します。個別にダウンロードしたものは端末上で別々のファイルのままです。

## 関連ガイド

- [ファイルをプレビューする](/files/preview-files)
- [ファイルをダウンロードする](/uploading/download-files)
- [ファイルを移動する](/files/move-and-rename)
