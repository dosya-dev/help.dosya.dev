---
{
  "articleId": "hc-audio-lyrics-troubleshoot",
  "locale": "ja",
  "revision": 1,
  "title": "音声の歌詞が表示されない場合",
  "summary": "MP3のID3フレーム、先頭256 KiB内の配置、文字エンコーディング、MP4/M4Aの非対応を確認し、dosyaでファイルを編集せずに歌詞タブの表示を調べます。",
  "category": "files",
  "articleSlug": "audio-lyrics-troubleshoot",
  "status": "published",
  "lastReviewed": "2026-11-08",
  "verification": "apps/web/src/components/audio/use-audio-tags.ts、apps/web/src/components/audio/use-lyrics.ts、packages/audio-player/src/tags/id3.ts、packages/audio-player/src/tags/mp4.ts、packages/audio-player/src/lyrics/lrc.tsをもとにローカルで確認しました。本番環境のタグはテストしていません。",
  "related": [
    "hc-media-preview",
    "hc-audio-queue"
  ],
  "keywords": [
    "音声の歌詞のトラブルシューティング",
    "高度な音声再生",
    "dosyaヘルプ",
    "クラウドストレージ"
  ],
  "sourceRevision": 5,
  "sourceHash": "c63137cff10462c3e91772a5af787c35047f4ac6d5f4df72db35ac992241ff67"
}
---
Webプレーヤーはメタデータの解析で空でない歌詞テキストが見つかった場合にのみ**歌詞**を表示します。対応フレームが読み取られなかった場合、手動で表示できる歌詞タブはありません。

<figure class="help-screenshot"><a class="workflow-map-link" href="/screenshots/audio-lyrics-troubleshoot-help-workflow-2026-10-14.webp" data-light-href="/screenshots/audio-lyrics-troubleshoot-help-workflow-2026-10-14.webp" data-dark-href="/screenshots/audio-lyrics-troubleshoot-help-workflow-2026-10-14-dark.webp"><picture class="workflow-map"><source data-theme-source="dark" media="not all" srcset="/screenshots/audio-lyrics-troubleshoot-help-workflow-2026-10-14-dark.webp" type="image/webp" /><img src="/screenshots/audio-lyrics-troubleshoot-help-workflow-2026-10-14.webp" alt="歌詞が表示されない場合の確認手順：対応するMP3の歌詞フレームを調べ、先頭256 KiB内に収め、別のテストコピーをアップロードして歌詞を開き直します。" width="1200" height="675" loading="lazy" decoding="async" /></picture></a><figcaption>対応するMP3の歌詞フレームを調べ、先頭256 KiB内に収め、別のテストコピーをアップロードして歌詞を開き直します。<a class="workflow-map-full" href="/screenshots/audio-lyrics-troubleshoot-help-workflow-2026-10-14.webp" data-light-href="/screenshots/audio-lyrics-troubleshoot-help-workflow-2026-10-14.webp" data-dark-href="/screenshots/audio-lyrics-troubleshoot-help-workflow-2026-10-14-dark.webp">スクリーンショットを原寸で開く</a>。</figcaption></figure>

### 始める前に

- この確認にはブラウザのプレーヤーを使ってください。クライアントによって機能が異なる場合があります。
- dosyaがタグを読み取るのは音声ファイルの先頭256 KiBだけです。
- 歌詞はMP3のID3フレームから解析されます。現在のMP4/M4Aパーサーは歌詞を返さず、プレーヤーは同じ場所にある`.lrc`ファイルも探しません。

## 手順

1. 対象のMP3をdosyaで開き、**次の再生**で始まる見出しなどのプレーヤーセクションの横に**歌詞**があるか確認します。
2. 信頼できるタグエディターでローカルコピーを調べます。ID3の`USLT`/`ULT`、または説明が`USLT`、`LYRICS`、`UNSYNCEDLYRICS`である`TXXX`/`TXX`フィールドを探します。
3. フレームとテキストが先頭262,144バイト内の読み取り可能なタグデータに収まっていることを確認します。先頭の大きなアートワークにより、後のフレームがdosyaの読み取り範囲外になることがあります。
4. UTFテキストと対応する歌詞フレームを1つ含む小さなテストコピーを保存します。既存のバージョンを置き換える前に、明らかに異なる名前でアップロードします。
5. テストファイルを開き直します。**歌詞**が表示されたら、必要な元ファイルを保存してから、元のタグをローカルで修正し、修正済みのデータをアップロードします。


### タイミング付きテキストの解釈

`[mm:ss]`、`[mm:ss.xx]`、`[mm:ss:xx]`で始まる行は、タイミング付きの歌詞として扱われることがあります。分は1〜3桁、秒はちょうど2桁を使用できます。タイミング付きの行が1つ以上解析されると、dosyaは解析できた行だけを返します。タイミングのないテキスト、不正なタイムスタンプの行、メタデータのヘッダーは省略されます。タイミング付きの行が1つも解析されない場合は、ヘッダーに見える行も含め、空でないすべての元の行がタイミングなしのテキストとして表示されます。

dosyaにはアプリ内で音声タグを編集する機能はありません。修正したファイルやバージョンを再アップロードするとクラウドの内容が変わり、共有先に影響することがあります。その後の元ファイルの削除は別の操作です。

## 期待される結果

対応するID3の歌詞フレームが読み取り可能な範囲にあると、ブラウザで**歌詞**セクションを利用できます。タグが未対応の場合や歌詞がない場合は表示されませんが、再生やファイル名の代替表示は引き続き利用できます。

## 関連ガイド

- [同期された音声の歌詞を表示する](/files/audio-lyrics)
- [音声のアートワークとメタデータを確認する](/files/audio-artwork-metadata)
