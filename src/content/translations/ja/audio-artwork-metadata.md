---
{
  "articleId": "hc-audio-artwork-metadata",
  "locale": "ja",
  "revision": 1,
  "title": "音声のアートワークとメタデータを確認する",
  "summary": "ブラウザでタイトル、アーティスト、アルバム、アートワーク、ビットレート、サンプルレートを確認し、先頭256 KiBからのタグ読み取りと形式ごとの代替表示について説明します。",
  "category": "files",
  "articleSlug": "audio-artwork-metadata",
  "status": "published",
  "lastReviewed": "2026-11-08",
  "verification": "apps/web/src/components/audio/use-audio-tags.ts、apps/web/src/components/audio/audio-player.tsx、packages/audio-player/src/tags/parse.ts、packages/audio-player/src/tags/id3.ts、packages/audio-player/src/tags/mp4.tsをもとにローカルで確認しました。本番環境のメディアはテストしていません。",
  "related": [
    "hc-media-preview",
    "hc-audio-queue"
  ],
  "keywords": [
    "音声のアートワークとメタデータ",
    "高度な音声再生",
    "dosyaヘルプ",
    "クラウドストレージ"
  ],
  "sourceRevision": 5,
  "sourceHash": "736e287fa587d9c4e7797e096acf69af7af479598d8cca20b4df172de4eb2c7a"
}
---
Webプレーヤーは音声ファイルの先頭の256 KiBを読み取り、認識できる埋め込みタグをブラウザ内で解析します。タグをdosyaに書き戻すことはありません。

<figure class="help-screenshot"><a class="workflow-map-link" href="/screenshots/audio-artwork-metadata-help-workflow-2026-10-14.webp" data-light-href="/screenshots/audio-artwork-metadata-help-workflow-2026-10-14.webp" data-dark-href="/screenshots/audio-artwork-metadata-help-workflow-2026-10-14-dark.webp"><picture class="workflow-map"><source data-theme-source="dark" media="not all" srcset="/screenshots/audio-artwork-metadata-help-workflow-2026-10-14-dark.webp" type="image/webp" /><img src="/screenshots/audio-artwork-metadata-help-workflow-2026-10-14.webp" alt="音声メタデータの確認手順：Webプレーヤーを開き、タイトル、アーティスト、アルバム、アートワークを比較し、先頭256 KiBの読み取り制限と代替表示を確認します。" width="1200" height="675" loading="lazy" decoding="async" /></picture></a><figcaption>Webプレーヤーを開き、タイトル、アーティスト、アルバム、アートワークを比較して、先頭256 KiBの読み取り制限と代替表示を確認します。<a class="workflow-map-full" href="/screenshots/audio-artwork-metadata-help-workflow-2026-10-14.webp" data-light-href="/screenshots/audio-artwork-metadata-help-workflow-2026-10-14.webp" data-dark-href="/screenshots/audio-artwork-metadata-help-workflow-2026-10-14-dark.webp">スクリーンショットを原寸で開く</a>。</figcaption></figure>

### 対応するタグの種類

MP3の解析では、ID3v2.2、v2.3、v2.4のタイトル、アーティスト、アルバム、埋め込みアートワーク、歌詞、ビットレート、サンプルレートを認識します。MP4/M4Aの解析では、タイトル、アーティスト、アルバム、再生時間、アートワークを取得できますが、このプレーヤーでは歌詞、ビットレート、サンプルレートは取得できません。Webビューアーでは、タグとアートワークのデータ全体がファイルの先頭から取得した256 KiB以内に収まる必要があります。共通パーサーにさらにデータが渡された場合も、個々のJPEGまたはPNGアートワークが2 MiBを超えると除外されます。

## 手順

1. ブラウザのファイルビューアーで音声ファイルを開き、メタデータの範囲リクエストが完了するまで待ちます。
2. プレーヤーに大きく表示されるタイトルをdosyaのファイル名と比較します。埋め込みタイトルが見つからない場合は、拡張子を除いたファイル名が使われます。
3. アーティストとアルバムの行を確認します。値がない場合はその行が省略され、**Unknown artist**や**Unknown album**というラベルは作られません。
4. アートワークの領域を確認します。有効な埋め込みカバーアートがあれば表示され、なければ音声アイコンと拡張子が表示されます。
5. タイトルなどの下にあるチップを確認します。拡張子とファイル容量は常に表示され、ビットレートとサンプルレートは解析で取得できた場合にのみ表示されます。


### メタデータが正しくても表示されない理由

Webビューアーがリクエストするのは`0–262143`バイトだけです。先頭にある大きなアートワークがその範囲を占めると、後続のID3フレームやMP4の`moov`アトムは取得できません。パーサーの別の制限であるアートワークの上限2 MiBによって、Webの読み取り範囲256 KiBが広がることはありません。未対応のコンテナーの場合も、通知されずに代替表示になります。再生はできる可能性があるため、メタデータの解析エラーは表示されません。

元のタグを修正するには、信頼できるタグエディターでローカルコピーを編集し、修正したメディアを目的のファイルまたはバージョンとしてアップロードしてください。この操作はクラウドの内容を変更し、現在のバージョンを利用する人に影響する可能性があります。新しいデータの処理後にタイトルとアートワークを再確認してください。

## 期待される結果

読み取った先頭範囲内にある対応フィールドが表示されます。読み取れない場合は、ファイル名やアートワークの代替表示が使われます。メタデータの読み取りで新しいクラウドオブジェクトが作成されたり、音声ファイルが変更されたりすることはありません。

## 関連ガイド

- [メディアファイルをプレビューする](/files/media-preview-controls)
- [音声メタデータが表示されない場合](/files/audio-troubleshoot-missing-metadata)
