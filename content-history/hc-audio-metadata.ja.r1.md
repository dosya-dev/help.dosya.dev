---
{
  "articleId": "hc-audio-metadata",
  "locale": "ja",
  "revision": 1,
  "title": "音声のタイトルとアーティストのメタデータを確認する",
  "summary": "Web、デスクトップ、モバイルで読み取れる音声タグ、ファイル名が代わりに表示される理由、メタデータがない場合の安全な確認方法を説明します。",
  "category": "files",
  "articleSlug": "audio-metadata",
  "status": "published",
  "lastReviewed": "2026-11-08",
  "verification": "2026-10-14にapps/web/src/components/audio/use-audio-tags.ts、packages/audio-player/src/tags/parse.ts、packages/audio-player/src/tags/id3.ts、packages/audio-player/src/tags/mp4.ts、apps/mobile/src/player/metadata/extract.ts、apps/mobile/src/player/metadata/metadataStore.tsをもとにローカルで確認しました。この改訂では本番環境での再生は行っていません。",
  "related": [
    "hc-media-preview",
    "hc-preview-files"
  ],
  "keywords": [
    "音声メタデータ",
    "メディアとドキュメントのプレビュー",
    "dosyaヘルプ",
    "クラウドストレージ",
    "ファイル管理"
  ],
  "sourceRevision": 6,
  "sourceHash": "013d33fbd81c62ae7e7ac336b1ef7c46bff92fee970d590471b1c89d51256d3c"
}
---
dosyaはファイルを開くクライアントで埋め込み音声タグを読み取ります。メタデータの読み取りによってファイルが変更されたり、修正済みのタグが書き込まれたり、タグの値がファイルレコードに送り返されたりすることはありません。

<figure class="help-screenshot"><a class="workflow-map-link" href="/screenshots/audio-metadata-workflow-map-2026-10-14.webp" data-light-href="/screenshots/audio-metadata-workflow-map-2026-10-14.webp" data-dark-href="/screenshots/audio-metadata-workflow-map-2026-10-14-dark.webp"><picture class="workflow-map"><source data-theme-source="dark" media="not all" srcset="/screenshots/audio-metadata-workflow-map-2026-10-14-dark.webp" type="image/webp" /><img src="/screenshots/audio-metadata-workflow-map-2026-10-14.webp" alt="音声メタデータの確認手順。開いたトラック、埋め込みタグの項目、ファイル名の代替表示、プラットフォームごとの読み取り制限を示します。" width="1200" height="675" loading="lazy" decoding="async" /></picture></a><figcaption>埋め込みのタイトル、アーティスト、アルバム、アートワークから、タグを読み取れない場合にdosyaが表示する代替情報までを確認します。<a class="workflow-map-full" href="/screenshots/audio-metadata-workflow-map-2026-10-14.webp" data-light-href="/screenshots/audio-metadata-workflow-map-2026-10-14.webp" data-dark-href="/screenshots/audio-metadata-workflow-map-2026-10-14-dark.webp">スクリーンショットを原寸で開く</a>。</figcaption></figure>

## dosyaが読み取れる内容

Webとデスクトップアプリでは、ファイルの先頭262,144バイト（256 KiB）だけをリクエストします。MP3のID3v2.2、ID3v2.3、ID3v2.4タグと、`.m4a`、`.mp4`、`.m4b`ファイルのMP4系メタデータを認識します。MP3の解析ではタイトル、アーティスト、アルバム、カバーアート、歌詞、再生時間、ビットレート、サンプルレートを取得できます。MP4の解析ではタイトル、アーティスト、アルバム、再生時間、カバーアートを取得できます。ID3タグ付きMP3とMP4系ファイルのいずれも、2 MiBを超える埋め込みアートワークは無視されます。

モバイルアプリはタグをリクエストせず、ローカルにキャッシュされたコピーを読み取ります。MP4系に加えて`.aac`と`.alac`に対応しますが、キャッシュされたファイルが50 MiBを超える場合はタグ解析を行いません。抽出データはファイルID、容量、更新日時をもとにキャッシュされるため、変更または再アップロードされたバージョンは再び読み取られます。

埋め込みタイトルがない場合、すべてのクライアントで拡張子を除いたファイル名が代わりに使われます。Webとデスクトップでは値のないアーティストやアルバムの行が省略されます。モバイルプレーヤーの再生キューでは、代わりのアーティスト名として親フォルダー名や元の名前が使われることがあります。モバイルのファイルプレビューでは、プレーヤーによる抽出後にのみキャッシュされたアートワークとタグが表示されます。

## 手順

1. **ファイル**を開き、自分のロールで読み取れる音声ファイルを選択します。ファイル全体がロックされている場合は先にロックを解除します。
2. 音声のプレビューまたはプレーヤーを開きます。表示されたタイトル、アーティスト、アルバムをファイル名だけでなく元ファイルのタグと比較します。
3. Webまたはデスクトップでは、タイトルの下のチップを確認します。大文字の拡張子、ファイル容量、MP3タグから取得できたビットレートとサンプルレートが表示されます。
4. モバイルのプレビューにファイル名または汎用の音声アートワークしか表示されない場合は、キャッシュされたファイルを一度再生します。抽出が終わったらプレビューに戻ります。
5. 項目がない場合は、上記のプラットフォームの制限を確認します。大きなID3ブロック、先頭256 KiBより後にあるMP4メタデータ、2 MiBを超えるアートワーク、モバイルで50 MiBを超えるファイルでは、ファイルが正常でもファイル名が代わりに表示されることがあります。

<figure class="help-screenshot"><a href="/screenshots/preview-supported-image-2026-10-12.webp"><img src="/screenshots/preview-supported-image-2026-10-12.webp" alt="表示された音声メタデータを比較する前に、ファイルビューアーとファイルの詳細を確認するためのdosyaプレビュー。" width="1440" height="1000" loading="lazy" decoding="async" /></a><figcaption>ここに示すファイルビューアーを開き、音声プレーヤーのタグ項目をそのトラックの既知の元メタデータと比較してください。<a href="/screenshots/preview-supported-image-2026-10-12.webp">スクリーンショットを原寸で開く</a>。</figcaption></figure>

## 期待される結果

対応する埋め込み値があり、読み取れる場合はプレーヤーに表示されます。タグがない、または読み取れない場合は代替表示になり、保存された音声ファイルは変更されません。デコードできない問題はメタデータの欠落とは別です。日本語のWebでは「このブラウザではこの音声形式をデコードできません。ファイルをダウンロードし、別のアプリで再生してください。」、デスクトップでは「このアプリではこの音声形式をデコードできません。ファイルをダウンロードして別のアプリで再生してください。」と表示されます。英語のメッセージはそれぞれ`This browser can't decode this audio format. Download the file to play it in another app.`と`This app can't decode this audio format. Download the file to play it in another app.`です。

## トラブルシューティング

- **タイトルの代わりにファイル名が表示される。** 元ファイルに対応するタイトルタグがあり、プラットフォームの読み取り範囲内にあることを確認してください。
- **テキストタグは表示されるがアートワークがない。** ID3タグ付きMP3またはMP4系ファイルの埋め込み画像を確認し、2 MiB以下にしてください。
- **モバイルで古いメタデータが表示される。** アップロードしたファイルの容量または更新日時が変わったことを確認してください。これらの値が変わるとモバイルのメタデータキャッシュが無効になります。
- **ファイルを再生できない。** 上記のデコードメッセージが表示された場合は、ファイルをダウンロードして別のアプリを使ってください。タグを変更してもコーデックへの対応は追加されません。

## 関連ガイド

- [メディアプレビューの操作](/files/media-preview-controls)
- [ファイルをプレビューする](/files/preview-files)
