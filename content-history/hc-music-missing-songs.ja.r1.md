---
{
  "articleId": "hc-music-missing-songs",
  "locale": "ja",
  "revision": 1,
  "title": "ミュージックで曲が見つからない、または正しくまとまらない場合の対処",
  "summary": "曲がミュージックにない、不明なアーティストと表示される、別のアルバムに入ってしまう理由を調べ、タグなしの一覧とファイルのタグを使って直します。",
  "category": "files",
  "articleSlug": "music-missing-songs",
  "status": "published",
  "lastReviewed": "2026-12-18",
  "verification": "2026-12-18にapps/web/src/pages/music/*、apps/web/src/components/music/*、apps/web/src/components/audio/{lyrics-panel,use-audio-keys}.tsx、apps/web/src/stores/music-player.ts、apps/web/src/lib/music-upload.ts、apps/web/src/i18n/messages/en.json、apps/desktop/src/renderer/pages/music/*、apps/desktop/src/renderer/components/music/*、apps/mobile/app/music/*、apps/mobile/app/player.tsx、apps/api/src/lib/music/{gate,extract,library}.ts、apps/api/src/pages/api/music/*、apps/api/src/pages/api/internal/music-scan.ts、apps/api/src/pages/api/upload/[sessionId]/complete.tsを照合してローカルで確認しました。曲の新しいバージョンで置き換えた場合に、タグが読み直されるかどうかは確認していません。",
  "related": [
    "hc-music-get-started",
    "hc-music-albums",
    "hc-audio-troubleshoot-missing-metadata",
    "hc-restore-deleted"
  ],
  "keywords": [
    "ミュージックに曲がない",
    "不明なアーティスト",
    "不明なアルバム",
    "タグなし",
    "アルバムが違う",
    "音楽が表示されない",
    "曲が表示されない"
  ],
  "sourceRevision": 1,
  "sourceHash": "1ddb7a7eea39e3cd85eb6e7e4e8fc28de0dffe653f6942cca5749b1166c95ea0"
}
---
ミュージックは、「ファイル」にあるファイルとその中のタグからライブラリを作ります。曲が見つからない、または違う場所に入っている場合、原因はほとんどが以下のいずれかです。

<figure class="help-screenshot"><a class="workflow-map-link" href="/screenshots/music-missing-songs-help-workflow-2026-12-18.webp" data-light-href="/screenshots/music-missing-songs-help-workflow-2026-12-18.webp" data-dark-href="/screenshots/music-missing-songs-help-workflow-2026-12-18-dark.webp"><picture class="workflow-map"><source data-theme-source="dark" media="not all" srcset="/screenshots/music-missing-songs-help-workflow-2026-12-18-dark.webp" type="image/webp" /><img src="/screenshots/music-missing-songs-help-workflow-2026-12-18.webp" alt="4つのパネルで、ファイル形式の確認、タグなしの表示、タグを直して再アップロード、曲の検索を示しています。" width="1200" height="675" loading="lazy" decoding="async" /></picture></a><figcaption>曲が見つからない場合やアルバムが分かれる場合、原因の多くはファイル内のタグです。<a class="workflow-map-full" href="/screenshots/music-missing-songs-help-workflow-2026-12-18.webp" data-light-href="/screenshots/music-missing-songs-help-workflow-2026-12-18.webp" data-dark-href="/screenshots/music-missing-songs-help-workflow-2026-12-18-dark.webp">スクリーンショットを原寸大で開く</a>。</figcaption></figure>

## 曲がミュージックにまったく表示されない

- **形式に対応していない。** ミュージックで再生できるのはMP3、M4A、AAC、FLAC、WAV、OGG、Opus、AIFF、WMA、MKAです。それ以外の音声ファイルは「ファイル」にだけ残ります。
- **削除済みに入っている。** 復元すると、プレイリストも含めて元に戻ります。[削除したファイルやフォルダーを元に戻す](/files/restore-deleted)を参照してください。
- **自分では開けない。** ミュージックは「ファイル」でのアクセス権に従います。制限付きのフォルダー、ロックされたフォルダー、非表示のファイルにある曲は、ライブラリに入りません。
- **追加されたばかり。** dosyaからアップロードした曲は数秒で表示されます。同期、SFTP、WebDAV、S3、インポートで追加したファイルは、数分以内に読み込まれます。
- **ライブラリが非常に大きい。** 1つのワークスペースで使われるのは、新しいものから最大10,000曲です。

## 手順

1. 「ファイル」で曲を開き、拡張子が上の一覧にあるか確認します。
2. ミュージックで**曲**を開き、**曲を検索**にタイトルかファイル名の一部を入力します。
3. **タグなし**のフィルターを選択し、タグが見つからなかった曲や読み取れなかった曲を表示します。
4. コンピューターのタグエディター（音楽アプリに付いているものなど）でタグを直します。
5. 修正したファイルをもう一度アップロードし、ミュージックに新しいタグを読み取らせます。
6. もう一度**曲**を検索し、タイトル、アーティスト、アルバムが正しいことを確認します。

ミュージックがファイル内のタグを変更することはありません。**アルバムを編集**でも変更されません。

## 不明なアーティストまたは不明なアルバム

アーティストのタグがない曲は、**曲**には表示されますが、**アーティスト**には表示されません。名前が必要なカードやページには、**不明なアーティスト**または**不明なアルバム**と表示されます。ファイルに足りないタグを追加すると直ります。

## 1つのアルバムが複数に分かれる

曲が1つのアルバムにまとまるのは、アルバム名とアルバムアーティストが一致する場合だけです。1曲だけにゲストアーティストがいたり、アルバム名が少し違ったりすると、別のアルバムができます。すべてのトラックに同じ**アルバムアーティスト**のタグ（メインのバンド名など）と同じアルバム名を設定してください。大文字と小文字の違いや余分なスペースは関係ありません。

## カバーや歌詞が表示されない

カバーと歌詞はファイルの中から読み取ります。タグエディターでアートワークや歌詞を埋め込み、ファイルをもう一度アップロードしてください。[音声のメタデータが表示されない場合の対処](/files/audio-troubleshoot-missing-metadata)を参照してください。

## 期待される結果

曲が**曲**に表示され、正しいアルバムとアーティストに入り、**タグなし**には表示されなくなります。

## 関連ガイド

- [dosyaで音楽を聴く](/files/music-listen)
- [ミュージックでアルバムを作る、またはタグから作られたアルバムを使う](/files/music-albums)
