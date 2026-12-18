---
{
  "articleId": "hc-music-albums",
  "locale": "ja",
  "revision": 1,
  "title": "ミュージックでアルバムを作る、またはタグから作られたアルバムを使う",
  "summary": "ミュージックにある2種類のアルバムの違いを理解し、カバーと詳細を設定して自分のアルバムを作ります。アルバムを編集しても曲のファイルは変わりません。",
  "category": "files",
  "articleSlug": "music-albums",
  "status": "published",
  "lastReviewed": "2026-12-18",
  "verification": "2026-12-18にapps/web/src/pages/music/*、apps/web/src/components/music/*、apps/web/src/components/audio/{lyrics-panel,use-audio-keys}.tsx、apps/web/src/stores/music-player.ts、apps/web/src/lib/music-upload.ts、apps/web/src/i18n/messages/en.json、apps/desktop/src/renderer/pages/music/*、apps/desktop/src/renderer/components/music/*、apps/mobile/app/music/*、apps/mobile/app/player.tsx、apps/api/src/lib/music/{gate,extract,library}.ts、apps/api/src/pages/api/music/*、apps/api/src/pages/api/internal/music-scan.ts、apps/api/src/pages/api/upload/[sessionId]/complete.tsを照合してローカルで確認しました。アルバム削除時の選択肢はデスクトップとモバイルのソースから読み取ったもので、デスクトップとスマートフォンのダイアログは開いていません。",
  "related": [
    "hc-music-get-started",
    "hc-music-playlists",
    "hc-music-missing-songs",
    "hc-audio-metadata"
  ],
  "keywords": [
    "音楽 アルバム",
    "タグからアルバム",
    "アルバムを作る",
    "アルバムを編集",
    "アルバムのカバー",
    "EP",
    "シングル",
    "自分のアルバム"
  ],
  "sourceRevision": 1,
  "sourceHash": "3348e9251e55f7e6996cdbc8ff037a600f075390de121dafdb5ff659d7ff0d44"
}
---
ミュージックの**アルバム**タブには2つのセクションがあります。見た目は似ていますが、仕組みが異なります。

<figure class="help-screenshot"><a class="workflow-map-link" href="/screenshots/music-albums-help-workflow-2026-12-18.webp" data-light-href="/screenshots/music-albums-help-workflow-2026-12-18.webp" data-dark-href="/screenshots/music-albums-help-workflow-2026-12-18-dark.webp"><picture class="workflow-map"><source data-theme-source="dark" media="not all" srcset="/screenshots/music-albums-help-workflow-2026-12-18-dark.webp" type="image/webp" /><img src="/screenshots/music-albums-help-workflow-2026-12-18.webp" alt="4つのパネルで、アルバムタブ、アルバムの作成、曲の追加、アルバムの詳細の確認を示しています。" width="1200" height="675" loading="lazy" decoding="async" /></picture></a><figcaption>タグから作られたアルバムは自動で用意されます。自分のアルバムは自分で作成し、編集するものです。<a class="workflow-map-full" href="/screenshots/music-albums-help-workflow-2026-12-18.webp" data-light-href="/screenshots/music-albums-help-workflow-2026-12-18.webp" data-dark-href="/screenshots/music-albums-help-workflow-2026-12-18-dark.webp">スクリーンショットを原寸大で開く</a>。</figcaption></figure>

- **曲のタグから**のアルバムは、ファイルに含まれるアルバムとアルバムアーティストのタグから自動で作られます。編集、共有、並べ替えはできません。変更するには、ファイル自体のタグを変更してください。
- **自分のアルバム**は、自分またはチームのメンバーが**新しいアルバム**で作成したアルバムです。カバー、詳細、曲、表示できる人を自分で決められます。

## タグのアルバムのまとめ方

アルバム名とアルバムアーティスト（アルバムアーティストがない場合はアーティスト）が同じ曲は、1つのアルバムにまとめられます。大文字と小文字の違いや余分なスペースは無視されます。トラックはディスク番号とトラック番号の順に並びます。アルバムのタグがない曲はどのタグのアルバムにも入りませんが、**曲**には表示されます。[ミュージックで曲が見つからない、または正しくまとまらない場合の対処](/files/music-missing-songs)を参照してください。

## 手順

1. ミュージックで**今すぐ聴く**または**アルバム**を開き、**新しいアルバム**を選択します。グレー表示になっている場合、ロールにフォルダーの作成権限がないため、アルバムを作成できません。
2. カバー、タイトル、アーティストを追加します。
3. 種類をアルバム、EP、シングル、ライブ、ミックステープ、コンピレーションから選び、必要に応じてリリース日、ジャンル、説明を追加します。
4. 曲を追加し、表示できる人を自分だけ、選んだ人、ワークスペースの全員から選びます。
5. 保存し、**自分のアルバム**からアルバムを開きます。
6. トラックの順番を確認し、**再生**を選択して最初の曲を確かめます。

## 編集で変わるもの

**アルバムを編集**で変わるのは、dosya上のアルバムだけです。曲のファイル内のタグはそのまま残るため、曲は元のタグのアルバムにも引き続きまとめられます。アルバムの名前を変更すると、そのフォルダーの名前も変わります。

自分で作成したアルバムには、「ファイル」の**Music**の下に、アルバム名のフォルダーがそれぞれ作られます。

## アルバムを削除する

- **Webアプリ：** アルバムを削除しても、フォルダーとその中の曲は残ります。
- **デスクトップアプリとスマートフォンのアプリ：** **アルバムを削除（フォルダは残す）**か**アルバムとフォルダを削除**を選びます。後者を選ぶと、フォルダーとその中の曲は削除済みに移動し、そこから復元できます。

## 期待される結果

アルバムが設定したカバーと順番で**自分のアルバム**に表示され、タグのアルバムは引き続きファイルのタグと一致します。

## 関連ガイド

- [dosyaで音楽を聴く](/files/music-listen)
- [プレイリストの作成、共有、並べ替え](/files/music-playlists)
- [音声のタイトルとアーティストのメタデータを確認する](/files/audio-metadata)
