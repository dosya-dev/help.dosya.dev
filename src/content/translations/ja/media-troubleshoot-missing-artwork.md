---
{
  "articleId": "hc-media-troubleshoot-missing-artwork",
  "locale": "ja",
  "revision": 1,
  "title": "アルバムアートワークが表示されない場合",
  "summary": "再生による解析、対応するタグのコンテナ、50 MiBのファイル制限、2 MiBの画像上限を確認し、モバイルで表示されないアルバムアートワークに対処します。",
  "category": "files",
  "articleSlug": "media-troubleshoot-missing-artwork",
  "status": "published",
  "lastReviewed": "2026-11-09",
  "verification": "2026-10-14にapps/mobile/src/player/metadata/extract.ts、apps/mobile/src/player/metadata/id3.ts、apps/mobile/src/player/metadata/mp4.ts、apps/mobile/src/player/InfoSheet.tsxの実装をローカルで確認しました。本番環境の動作は試しておらず、この改訂版は公開待ちです。",
  "related": [
    "hc-preview-files",
    "hc-file-details"
  ],
  "keywords": [
    "メディア アートワーク 表示されない",
    "メディアメタデータの確認",
    "dosyaヘルプ",
    "クラウドストレージ"
  ],
  "sourceRevision": 5,
  "sourceHash": "975d1b153b783dde83c3b2daeec5ce66dbf747ca6da5ab487c7c3e292184c979"
}
---
アルバムアートワークは、モバイルプレーヤーが対応する埋め込み画像を抽出してローカルのメタデータキャッシュに書き込んだ場合にのみ表示されます。サーバー側にアートワークを更新するコマンドはありません。

<figure class="help-screenshot"><a class="workflow-map-link" href="/screenshots/media-troubleshoot-missing-artwork-help-workflow-2026-10-14.webp" data-light-href="/screenshots/media-troubleshoot-missing-artwork-help-workflow-2026-10-14.webp" data-dark-href="/screenshots/media-troubleshoot-missing-artwork-help-workflow-2026-10-14-dark.webp"><picture class="workflow-map"><source data-theme-source="dark" media="not all" srcset="/screenshots/media-troubleshoot-missing-artwork-help-workflow-2026-10-14-dark.webp" type="image/webp" /><img src="/screenshots/media-troubleshoot-missing-artwork-help-workflow-2026-10-14.webp" alt="現在のトラックを再生し、Track infoを確認し、埋め込みカバーを検証して修正版を確認するライトテーマの手順。" width="1200" height="675" loading="lazy" decoding="async" /></picture></a><figcaption>現在のトラック、Track info、埋め込みカバーを確認してから修正版を検証します。<a class="workflow-map-full" href="/screenshots/media-troubleshoot-missing-artwork-help-workflow-2026-10-14.webp" data-light-href="/screenshots/media-troubleshoot-missing-artwork-help-workflow-2026-10-14.webp" data-dark-href="/screenshots/media-troubleshoot-missing-artwork-help-workflow-2026-10-14-dark.webp">スクリーンショットを拡大</a>。</figcaption></figure>

**アートワークの要件**

再生を開始するとアプリが音声をキャッシュし、解析を開始します。対応するのはMP3のID3アートワークとMP4系コンテナのカバーアートです。タグを解析するには音声ファイル全体が50 MiB以下である必要があり、埋め込みアートワークはどちらの解析方式でも2 MiBを超えると無視されます。

## 手順

1. dosyaモバイルアプリで目的のトラックを再生してください。ファイル名、容量、更新日時が目的のバージョンと一致することを確認します。
2. **トラック情報**を開きます。タイトル、アーティスト、アルバムは表示されるのにアートワークがない場合、画像が存在しない、容量が大きすぎる、不正な形式である、またはローカルキャッシュに書き込めない可能性があります。
3. 信頼できるタグエディターで元の音声を確認してください。対応するコンテナにJPEGまたはPNGのカバーを1枚埋め込み、画像を2 MiB以下にします。
4. 修正した音声を新しいファイルまたは置き換えバージョンとしてアップロードします。使用できるアートワークが含まれていなかった古いバージョンを再生しても、元のデータは修復されません。
5. 現在のバージョンを再生し、**トラック情報**を開き直します。キャッシュキーにはファイルID、バイト数、更新日時、解析プログラムのバージョンが含まれるため、変更されたファイルは再解析されます。

<figure class="help-screenshot"><a href="/screenshots/preview-supported-image-2026-10-12.webp"><img src="/screenshots/preview-supported-image-2026-10-12.webp" alt="ブラウザのプレビューでCampaign overview.pngを表示し、File Detailsを開いた画面。" width="1440" height="1000" loading="lazy" decoding="async" /></a><figcaption>画像のブラウザパネルはファイルとバージョンの確認に役立ちます。アルバムアートワーク自体は再生後にモバイルの音声解析処理が生成します。<a href="/screenshots/preview-supported-image-2026-10-12.webp">スクリーンショットを拡大</a>。</figcaption></figure>

**音符の代替アイコンが残る場合**

50 MiBを超えるファイルはタグ全体の読み取りを意図的に省略します。未対応のコンテナも再生できることはありますが、埋め込みアートは取得されません。ローカルへのアートワーク書き込みが失敗してもテキストタグは保持されるため、代替アイコンとともにタイトルやアーティストが表示される場合があります。アプリの削除と再インストールでローカルキャッシュが消える場合はありますが、元ファイルにないアートワークは作成できません。

ブラウザのプレビュー画像にはアルバムアートの処理機能は表示されていません。モバイルプレーヤーに戻る前に現在のファイルとバージョンを特定するためだけに使用してください。

## 期待される結果

50 MiB以下の対応トラックで再生によるローカル解析が成功すると、2 MiB以下の埋め込みJPEGまたはPNGアートワークが表示されます。

## 関連ガイド

- [ファイルをプレビューする](/files/preview-files)
- [ファイルの詳細を確認する](/files/file-details)
