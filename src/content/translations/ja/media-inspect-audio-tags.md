---
{
  "articleId": "hc-media-inspect-audio-tags",
  "locale": "ja",
  "revision": 1,
  "title": "モバイルで音声のタイトルとアーティストのメタデータを確認する",
  "summary": "モバイルで音声のタイトル、アーティスト、アルバム、再生時間、ビットレート、サンプルレートを確認します。パーサーの対応形式、50 MiBの上限、代替表示についても説明します。",
  "category": "files",
  "articleSlug": "media-inspect-audio-tags",
  "status": "published",
  "lastReviewed": "2026-11-08",
  "verification": "2026-10-14にapps/mobile/src/player/metadata/extract.ts、apps/mobile/src/player/metadata/id3.ts、apps/mobile/src/player/metadata/mp4.ts、apps/mobile/src/player/InfoSheet.tsxを照合し、ローカルでコードを確認しました。本番環境での動作は検証していません。この改訂版は公開待ちです。",
  "related": [
    "hc-preview-files",
    "hc-file-details"
  ],
  "keywords": [
    "メディア 音声 タグ 確認",
    "メディアのメタデータと詳細の確認",
    "dosyaヘルプ",
    "クラウドストレージ"
  ],
  "sourceRevision": 5,
  "sourceHash": "1e7da2ee0b2a0215164bc4814351f1219b18187a9d1f85b2a28b88e9a849f3b3"
}
---
dosyaは端末上で、ローカルにキャッシュされたバイトデータから音声タグを抽出します。一般的なファイルの詳細を開くだけでは音声パーサーは実行されないため、結果を確認する前に再生を開始してください。

<figure class="help-screenshot"><a href="/screenshots/media-inspect-audio-tags-help-workflow-2026-10-14.webp"><img src="/screenshots/media-inspect-audio-tags-help-workflow-2026-10-14.webp" alt="音声ファイル、音声ビューアーの詳細、タグの確認、再読み込みを示す暗色の4段階の手順図。" width="1200" height="675" loading="lazy" decoding="async" /></a><figcaption>図には、音声ファイルを開き、ビューアーの詳細を調べ、タイトルとアーティストの値を確認して結果を開き直す流れが示されています。<a href="/screenshots/media-inspect-audio-tags-help-workflow-2026-10-14.webp">スクリーンショットを原寸大で開く</a>。</figcaption></figure>

**対応するメタデータの取得方法**

モバイルのパーサーは、ID3タグ付きMP3と、M4A、M4B、MP4、AAC、ALACなどのMP4系ファイルを認識します。拡張子が誤っている場合は、代わりにバイトデータを調べて判別します。ファイル全体を読み込むのは、保存容量が50 MiB以下の場合だけです。それより大きなトラックは、大きなbase64コピーをメモリに読み込まないよう、埋め込みタグなしで解析済みと記録されます。

## 手順

1. dosyaのモバイルプレーヤーで、ロックされていない目的の音声ファイルを再生し、再生が始まるまで待ってください。メタデータの抽出にはローカルのキャッシュコピーが使われ、タグの内容が別のサーバー上のパーサーに送信されることはありません。
2. **トラック情報**ボタンを押してください。シートには常に**サイズ**、**種類**、**変更日時**が表示されます。
3. **アーティスト**、**アルバム**、**再生時間**がある場合は、元のファイルと比較してください。MP3の解析では、kbps単位の**ビットレート**とkHz単位の**サンプルレート**も追加される場合があります。
4. プレーヤーの見出しを比較してください。埋め込みタイトルがない場合、dosyaは拡張子を除いたファイル名を使用します。埋め込みアーティストがない場合、キューには元のフォルダー名が使用されます。
5. トラックを置き換えた後は、現在のバージョンをもう一度再生してください。キャッシュされたメタデータは、ファイルID、バイト容量、更新タイムスタンプ、パーサーのバージョンがすべて一致する場合にのみ使用されます。

<figure class="help-screenshot"><a href="/screenshots/preview-supported-image-2026-10-12.webp"><img src="/screenshots/preview-supported-image-2026-10-12.webp" alt="Campaign overview.pngのブラウザプレビューにFile Detailsパネルを表示した画面。" width="1440" height="1000" loading="lazy" decoding="async" /></a><figcaption>この画像はブラウザのプレビュー画面のみを示しています。埋め込み音声タグは、モバイルプレーヤーの**トラック情報**で確認します。<a href="/screenshots/preview-supported-image-2026-10-12.webp">スクリーンショットを原寸大で開く</a>。</figcaption></figure>

**タグがない、または一部しか表示されない場合**

非対応のコンテナー、不正な形式のタグ、または50 MiBを超えるファイルでは、シートにファイルのプロパティだけが表示される場合があります。タグパーサーが理解できない形式でも、再生によって再生時間が得られる場合があります。ID3付きMP3ではより多くの技術情報が得られますが、MP4系の解析ではビットレートやサンプルレートが得られるとは限りません。

ブラウザのスクリーンショットには、モバイルの**トラック情報**シートではなく、共通のプレビューとDetailsの画面が示されています。そのブラウザパネルには、埋め込み音声の項目が表示されるとは限りません。

## 期待される結果

モバイルの**トラック情報**シートには、キャッシュされた音声のバイトデータから見つかった対応タグがそれぞれ表示されます。保存されたトラックは変更されません。必要に応じてファイル名やフォルダー名が代わりに使用されます。

## 関連ガイド

- [ファイルをプレビューする](/files/preview-files)
- [ファイルの詳細を表示する](/files/file-details)
