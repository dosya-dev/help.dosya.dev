---
{
  "articleId": "hc-audio-lyrics",
  "locale": "ja",
  "revision": 1,
  "title": "同期された歌詞や埋め込み歌詞を表示する",
  "summary": "dosyaでMP3の埋め込み歌詞を表示し、タイミング付きLRCと通常の歌詞の違いや、ファイルを変更せずに歌詞タブが表示されない原因を調べる方法を説明します。",
  "category": "files",
  "articleSlug": "audio-lyrics",
  "status": "published",
  "lastReviewed": "2026-11-08",
  "verification": "apps/web/src/components/audio/use-audio-tags.ts、apps/web/src/components/audio/use-lyrics.ts、apps/web/src/components/audio/lyrics-panel.tsx、packages/audio-player/src/tags/id3.tsをもとにローカルで確認しました。本番環境の音声タグは変更しておらず、本番操作も行っていません。",
  "related": [
    "hc-media-preview",
    "hc-preview-files"
  ],
  "keywords": [
    "音声の歌詞",
    "メディアとドキュメントのプレビュー",
    "dosyaヘルプ",
    "クラウドストレージ",
    "ファイル管理"
  ],
  "sourceRevision": 6,
  "sourceHash": "feee6348c42ad140f27efec00dc51234bcacce4e51269d6235d4a66420826579"
}
---
Webプレーヤーは保存された音声の先頭262,144バイトを1回の範囲リクエストで読み取ります。MP3ファイルではID3のUSLTフレームまたは歌詞を示すTXXXフレームを抽出できます。dosyaは別のLRCファイルをフォルダー内で探しません。

<figure class="help-screenshot"><a class="workflow-map-link" href="/screenshots/audio-lyrics-workflow-map-2026-10-14.webp" data-light-href="/screenshots/audio-lyrics-workflow-map-2026-10-14.webp" data-dark-href="/screenshots/audio-lyrics-workflow-map-2026-10-14-dark.webp"><picture class="workflow-map"><source data-theme-source="dark" media="not all" srcset="/screenshots/audio-lyrics-workflow-map-2026-10-14-dark.webp" type="image/webp" /><img src="/screenshots/audio-lyrics-workflow-map-2026-10-14.webp" alt="埋め込み歌詞の表示手順。256 KiBのタグ読み取り、条件付きの歌詞タブ、タイミングに合わせた強調表示、通常のテキストへの代替表示を示します。" width="1200" height="675" loading="lazy" decoding="async" /></picture></a><figcaption>現在のファイルに歌詞タブが表示された場合に使えます。対応する歌詞タグが見つからない場合、タブは非表示になります。<a class="workflow-map-full" href="/screenshots/audio-lyrics-workflow-map-2026-10-14.webp" data-light-href="/screenshots/audio-lyrics-workflow-map-2026-10-14.webp" data-dark-href="/screenshots/audio-lyrics-workflow-map-2026-10-14-dark.webp">スクリーンショットを原寸で開く</a>。</figcaption></figure>

## 始める前に

- 歌詞メタデータを埋め込んだMP3を使ってください。共通パーサーはファイル先頭のID3、またはMP3拡張子によってID3を認識します。現在、MP4とM4Aのメタデータ解析ではタイトル、アーティスト、アルバム、再生時間、アートワークが返されますが、歌詞は返されません。
- 歌詞ブロックはファイル自体のタグヘッダー内にある必要があります。Webビューアーはsong.lrcのような別ファイルを読み込みません。
- 歌詞を開く操作は読み取り専用です。歌詞テキストがアップロード、編集、または外部の検索サービスに送信されることはありません。

## 手順

1. **ファイル**でMP3を開き、タグのリクエストが完了するまで待ちます。タイトルのメタデータがない場合、プレーヤーにはファイル名が表示されます。
2. **次の再生**で始まる見出しの横に**歌詞**があるか確認します。解析されたタグに空でない歌詞行が1行以上ある場合にのみタブが表示されます。
3. **歌詞**を選択して再生を開始します。タイミング付きの歌詞では、行頭に**[mm:ss]**、**[mm:ss.xx]**、**[mm:ss:xxx]**の形式を使用できます。1行の先頭に複数のタイムスタンプを付けることもできます。
4. 再生が指定時刻に達すると現在の行が太字になることを確認します。パネルはその行が中央に来るよう滑らかにスクロールします。視差効果を減らす設定が有効な場合はアニメーションなしで移動します。
5. タイミングのないテキストでは、空でない各行が順番に表示されることを確認します。再生時刻の指定がないため、行は静止したままです。
6. トラックを切り替えてタブを再確認します。新しいトラックに歌詞がない場合、前のファイルの歌詞タブは自動的に閉じます。

<figure class="help-screenshot"><a href="/screenshots/preview-supported-image-2026-10-12.webp"><img src="/screenshots/preview-supported-image-2026-10-12.webp" alt="埋め込み歌詞を読む前に、再生中の音声ファイル名を確認するdosyaのファイルビューアー。" width="1440" height="1000" loading="lazy" decoding="async" /></a><figcaption>各トラックのタグデータは個別に取得、解析されるため、歌詞と再生中のファイル名を照合してください。<a href="/screenshots/preview-supported-image-2026-10-12.webp">スクリーンショットを原寸で開く</a>。</figcaption></figure>

## 歌詞が表示されない場合

タブがない場合、先頭256 KiBに対応する歌詞がなかった、タグのリクエストが失敗した、またはコンテナーパーサーが歌詞を返さない可能性があります。**[ar:...]**などのメタデータヘッダーや、タイムスタンプ付きの空行は除外されます。通常の歌詞テキストの後にあるタイムスタンプは、時刻指定ではなくテキストとして扱われます。

パネルには**このファイルに歌詞はありません**と表示される状態がありますが、解析結果に行がない場合、プレーヤーは通常歌詞タブを非表示にします。歌詞がなくても再生と再生キューは続きます。メタデータを確認または追加するには、元ファイルをダウンロードして専用エディターでタグを調べてください。dosyaの外で編集した内容をここに表示するには、新しいバージョンとしてアップロードする必要があります。

## 期待される結果

対応する埋め込みタグがあるトラックには歌詞タブが表示されます。タイミング付きの行は再生に追従し、通常の行はそのまま読めます。メタデータがなくても音声は中断されず、保存されたファイルも変更されません。

## 関連ガイド

- [メディアプレビューの操作](/files/media-preview-controls)
- [ファイルをプレビューする](/files/preview-files)
