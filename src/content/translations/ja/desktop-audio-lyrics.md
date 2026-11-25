---
{
  "articleId": "hc-desktop-audio-lyrics",
  "locale": "ja",
  "revision": 1,
  "title": "デスクトップの音声プレーヤーで歌詞を表示する",
  "summary": "デスクトップの音声プレビューで埋め込み歌詞を読み、再生中にタイムスタンプ付きの行を追い、歌詞タブが表示されない原因を確認します。",
  "category": "desktop",
  "articleSlug": "desktop-audio-lyrics",
  "status": "published",
  "lastReviewed": "2026-11-08",
  "verification": "2026-10-14にapps/desktop/src/renderer/components/files/audio/AudioPlayer.tsx、apps/desktop/src/renderer/components/files/audio/LyricsPanel.tsx、apps/desktop/src/renderer/components/files/audio/useLyrics.ts、apps/desktop/src/renderer/components/files/audio/useAudioTags.ts、packages/audio-player/src/lyrics/lrc.ts、packages/audio-player/src/tags/parse.ts、apps/desktop/tests/e2e/audio-viewer.spec.tsと実装を照合しました。先頭256 KiBの読み取り、ID3のみからの歌詞抽出、時刻付きと時刻なしの表示、現在の行へのスクロール、タブがない場合の動作を確認しました。本番環境での動作は再テストしていません。",
  "related": [
    "hc-media-preview",
    "hc-audio-queue"
  ],
  "keywords": [
    "デスクトップ 音声 歌詞",
    "デスクトップ メディア再生",
    "dosyaヘルプ",
    "デスクトップ クラウドストレージ"
  ],
  "sourceRevision": 5,
  "sourceHash": "db1e6958d75fcfde8bcb6ffba1e0c376d18325fedbb3b492df56e8b53fa2aebe"
}
---
dosyaは音声ファイルの先頭付近にあるID3歌詞フレームから歌詞を表示します。同じフォルダーの`.lrc`ファイルの検索、外部サービスからの歌詞の取得、MP4/M4Aメタデータからの歌詞の抽出は行いません。

<figure class="help-screenshot"><a href="/screenshots/desktop-audio-lyrics-help-workflow-2026-10-14.webp"><img src="/screenshots/desktop-audio-lyrics-help-workflow-2026-10-14.webp" alt="音声プレーヤーの歌詞タブに、再生位置に合わせて進む埋め込みの時刻付き歌詞が表示されています。" width="1200" height="675" loading="lazy" decoding="async" /></a><figcaption>歌詞タブは曲自体の歌詞タグを読み取ります。時刻付きの行は再生に合わせて強調表示され、スクロールします。<a href="/screenshots/desktop-audio-lyrics-help-workflow-2026-10-14.webp">スクリーンショットを原寸で開く</a>。</figcaption></figure>

## 始める前に

歌詞データが先頭の**256 KiB**に収まる、ID3タグ付きの曲を選択してください。デスクトッププレーヤーは認証済みのraw URLを通じて先頭部分を1回、範囲を指定して読み取ります。大きなタグがこの範囲で切れると、メタデータの一部しか取得できないか、取得できない場合があります。MP4/M4Aのパーサーはタイトル、アーティスト、アルバム、アートワークを返せますが、歌詞は返しません。解析したタグはクラウドストレージに書き戻されません。

## 手順

1. **ファイル**で曲を開き、メタデータの読み込みを待ってください。
2. **次の再生**の隣にある**歌詞**タブを選択してください。このタブは空でない埋め込み歌詞が見つかった場合にのみ表示されます。
3. 再生を開始してください。歌詞タグ内のタイムスタンプ付きLRC形式の行は、その行の時刻になると強調表示され、パネルの中央に向かってスクロールします。
4. タイムスタンプのない歌詞は、表示された行を順に読んでください。時刻のないテキストでは、再生位置に合わせて行は切り替わりません。

<figure class="help-screenshot"><a href="/screenshots/desktop-app-overview-2026-10-13.webp"><img src="/screenshots/desktop-app-overview-2026-10-13.webp" alt="歌詞メタデータを埋め込んだ曲を選択するためのdosyaデスクトップのファイル画面。" width="1200" height="630" loading="lazy" decoding="async" /></a><figcaption>ここでタグ付きの曲を選択してください。音声パネルは別のサイドカー歌詞ファイルを読み取りません。<a href="/screenshots/desktop-app-overview-2026-10-13.webp">スクリーンショットを原寸で開く</a>。</figcaption></figure>

強調表示される歌詞は音声の現在の再生位置に従います。前後にシークすると現在の行が再計算されます。視差効果を減らす設定では、自動スクロールが滑らかな動きから即時の移動に変わります。

## 確認できる結果

元のファイルを変更せずに埋め込み歌詞が表示されます。同期された行は再生位置に従い、時刻のタグがない歌詞は固定された一覧として表示されます。

## トラブルシューティング

**歌詞**がない場合、先頭256 KiBの読み取りで使用可能なID3歌詞テキストが見つかりませんでした。別のタグエディターでID3対応ファイルに歌詞を追加し、必要に応じて変更したファイルをアップロードして開き直してください。MP4/M4Aの歌詞フィールドや同じフォルダーの`.lrc`ファイルは、このパネルに表示されません。

プレーヤーのデコードの問題は歌詞の解析とは別です。dosyaに**「このアプリではこの音声形式をデコードできません。ファイルをダウンロードして別のアプリで再生してください。」**と表示された場合は、曲をダウンロードし、そのコーデックに対応したソフトウェアで再生してください。

## 関連ガイド

- [メディアプレビューを使う](/files/media-preview-controls)
- [再生キューを管理する](/files/audio-queue)
