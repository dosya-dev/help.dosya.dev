---
{
  "articleId": "hc-audio-troubleshoot-lyrics-timing",
  "locale": "ja",
  "revision": 1,
  "title": "再生と合わない歌詞を修正する",
  "summary": "対応するタイムスタンプの書式、歌詞キューの並び、現在の再生時間、時刻なしの場合の表示を確認し、ブラウザプレーヤーの歌詞のハイライトを修正します。",
  "category": "files",
  "articleSlug": "audio-troubleshoot-lyrics-timing",
  "status": "published",
  "lastReviewed": "2026-11-08",
  "verification": "packages/audio-player/src/lyrics/lrc.ts、apps/web/src/components/audio/use-lyrics.ts、apps/web/src/components/audio/lyrics-panel.tsxとその単体テストを使ってローカルで検証しました。本番環境の歌詞のタイミングは再テストしていません。",
  "related": [
    "hc-audio-queue",
    "hc-audio-lyrics-troubleshoot"
  ],
  "keywords": [
    "音声 歌詞 タイミング トラブル",
    "音声再生のトラブルシューティング",
    "dosyaヘルプ",
    "クラウドストレージ"
  ],
  "sourceRevision": 5,
  "sourceHash": "15c38616a6d99924550b3c85e62b6fa8d9855da65232150ad67ab32125a2ec6f"
}
---
ウェブプレーヤーは、解析された歌詞キューのうち、現在の再生位置以前で最も遅いものをハイライトします。その歌詞キューが中央付近に来るようにスクロールします。動きを減らす設定が有効な場合は、滑らかな動きを使わずに移動します。

<figure class="help-screenshot"><a class="workflow-map-link" href="/screenshots/audio-troubleshoot-lyrics-timing-help-workflow-2026-10-14.webp" data-light-href="/screenshots/audio-troubleshoot-lyrics-timing-help-workflow-2026-10-14.webp" data-dark-href="/screenshots/audio-troubleshoot-lyrics-timing-help-workflow-2026-10-14-dark.webp"><picture class="workflow-map"><source data-theme-source="dark" media="not all" srcset="/screenshots/audio-troubleshoot-lyrics-timing-help-workflow-2026-10-14-dark.webp" type="image/webp" /><img src="/screenshots/audio-troubleshoot-lyrics-timing-help-workflow-2026-10-14.webp" alt="歌詞のタイミングを修正する流れ：再生時間と有効な歌詞キューを比較し、対応するタイムスタンプの書式を確認して、修正したテストファイルを別にアップロードし、歌詞キューの境界をまたいでシークします。" width="1200" height="675" loading="lazy" decoding="async" /></picture></a><figcaption>歌詞のタイミングを修正する流れ：再生時間と有効な歌詞キューを比較し、対応するタイムスタンプの書式を確認して、修正したテストファイルを別にアップロードし、歌詞キューの境界をまたいでシークします。 <a class="workflow-map-full" href="/screenshots/audio-troubleshoot-lyrics-timing-help-workflow-2026-10-14.webp" data-light-href="/screenshots/audio-troubleshoot-lyrics-timing-help-workflow-2026-10-14.webp" data-dark-href="/screenshots/audio-troubleshoot-lyrics-timing-help-workflow-2026-10-14-dark.webp">スクリーンショットを原寸大で開く</a>。</figcaption></figure>

### 対応するタイミングの書式

時刻付きの行は`[mm:ss]`、`[mm:ss.xx]`、`[mm:ss:xx]`のいずれかで始める必要があります。分は1〜3桁、秒は必ず2桁です。1行の歌詞の前に複数のタイムスタンプを置くこともできます。dosyaはそれぞれの歌詞キューを作成し、すべての歌詞キューを時刻順に並べます。時刻付き歌詞キューが1つでも解析されると、有効なタイムスタンプで始まらない行とメタデータヘッダーは表示結果から除かれます。

## 手順

1. ブラウザでMP3を開き、**歌詞**を選択してください。はっきり識別できる行から再生を始めます。
2. 表示された経過時間と現在の歌詞を比べてください。歌詞キューの直前と直後にシークすると、タイムスタンプの誤りと音声エンコードの遅延を区別できます。
3. ローカルコピーに埋め込まれた歌詞フレームを確認してください。括弧の欠落、1桁の秒、非対応の時フィールド、小数点のカンマ、テキストの後に置かれたタイムスタンプがないか調べます。
4. 歌詞が対応するID3の`USLT`/`ULT`フレームか、許可された`TXXX`/`TXX`の説明にあり、先頭256 KiB以内で読み取れることを確認してください。
5. ローカルでタイムスタンプを修正し、テスト用ファイルを別にアップロードしてください。元のファイルを置き換える前に、再び開いて複数の歌詞キューの境界をまたいでシークします。


### 時刻なしの場合とずれ

時刻なしの代替表示は、すべての行が対象になるか、まったく対象にならないかのどちらかです。時刻付き歌詞キューが1つも解析されない場合、書式が不正な行やヘッダーのような行を含む、空でないすべての元の行が時刻ゼロにハイライトなしで表示されます。1つでも解析されると、有効な時刻付き歌詞キューだけが表示され、時刻のない行は残りません。解析処理は順不同の歌詞キューを並べ替えますが、全体のオフセットを推測したり、音楽の前にエンコードされた無音を補正したりはしません。

すべての歌詞キューが一律に早い、または遅い場合は、元の歌詞のタイムスタンプを調整してください。dosyaにはアプリ内の歌詞エディターはありません。修正したメディアをアップロードするとクラウド上のデータが変わり、現在のファイルを使う共有に影響する場合があります。テスト結果を確認するまで元のファイルを残してください。

## 期待される結果

時刻付きの入力では、再生が解析された時刻を通過するたびに有効な歌詞キューが現在の行になり、歌詞キューでない行は表示されません。歌詞キューがまったく解析されない場合は、空でないすべての行を同期なしで読めます。テストやシークによって保存済みの音声は変更されません。

## 関連ガイド

- [同期された音声の歌詞を表示する](/files/audio-lyrics)
- [歌詞が表示されない場合の対処](/files/audio-lyrics-troubleshoot)
