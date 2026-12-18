---
{
  "articleId": "hc-music-get-started",
  "locale": "ja",
  "revision": 1,
  "title": "dosyaで音楽を聴く",
  "summary": "ミュージックを開いて「ファイル」に保存している曲を再生します。アルバムとアーティストは曲のタグから作られます。対象になる形式とフォルダーも説明します。",
  "category": "files",
  "articleSlug": "music-listen",
  "status": "published",
  "lastReviewed": "2026-12-18",
  "verification": "2026-12-18にapps/web/src/pages/music/*、apps/web/src/components/music/*、apps/web/src/components/audio/{lyrics-panel,use-audio-keys}.tsx、apps/web/src/stores/music-player.ts、apps/web/src/lib/music-upload.ts、apps/web/src/i18n/messages/en.json、apps/desktop/src/renderer/pages/music/*、apps/desktop/src/renderer/components/music/*、apps/mobile/app/music/*、apps/mobile/app/player.tsx、apps/api/src/lib/music/{gate,extract,library}.ts、apps/api/src/pages/api/music/*、apps/api/src/pages/api/internal/music-scan.ts、apps/api/src/pages/api/upload/[sessionId]/complete.tsを照合してローカルで確認しました。ミュージックを初めて開いたあと、既存の大きなライブラリが表示されるまでにかかる時間は本番環境では測定していません。",
  "related": [
    "hc-music-playlists",
    "hc-music-albums",
    "hc-music-player",
    "hc-music-missing-songs",
    "hc-carplay-browse-library"
  ],
  "keywords": [
    "ミュージック",
    "音楽ライブラリ",
    "自分の音楽を再生",
    "dosyaで音楽を聴く",
    "音楽プレーヤー",
    "今すぐ聴く",
    "対応している音声形式"
  ],
  "sourceRevision": 1,
  "sourceHash": "ae090654d5ebcf165d87b3b1ee2c9f5ba3886860c8de5d1f837b6dba7e044b1a"
}
---
ミュージックは、ファイルから作られる音楽プレーヤーです。dosyaに保存している曲を見つけ、タグをもとにアルバムとアーティストを作るため、手作業で整理する必要はありません。曲は「ファイル」の元の場所にそのまま残ります。

<figure class="help-screenshot"><a class="workflow-map-link" href="/screenshots/music-listen-help-workflow-2026-12-18.webp" data-light-href="/screenshots/music-listen-help-workflow-2026-12-18.webp" data-dark-href="/screenshots/music-listen-help-workflow-2026-12-18-dark.webp"><picture class="workflow-map"><source data-theme-source="dark" media="not all" srcset="/screenshots/music-listen-help-workflow-2026-12-18-dark.webp" type="image/webp" /><img src="/screenshots/music-listen-help-workflow-2026-12-18.webp" alt="4つのパネルで、ファイルのサイドバーからミュージックを開く、紹介画面を読む、「今すぐ聴く」を見る、曲を再生する、の流れを示しています。" width="1200" height="675" loading="lazy" decoding="async" /></picture></a><figcaption>ミュージックは「ファイル」にすでにある曲を見つけ、タグごとにまとめます。<a class="workflow-map-full" href="/screenshots/music-listen-help-workflow-2026-12-18.webp" data-light-href="/screenshots/music-listen-help-workflow-2026-12-18.webp" data-dark-href="/screenshots/music-listen-help-workflow-2026-12-18-dark.webp">スクリーンショットを原寸大で開く</a>。</figcaption></figure>

## 始める前に

- ミュージックは、エンドツーエンド暗号化されていないすべてのワークスペースで使えます。**このワークスペースではミュージックを利用できません。**と表示される場合は、そのワークスペースでオフになっています。サポートにご連絡いただければ、こちらで確認します。
- ロールに**ミュージックへのアクセス**の権限が必要です。組み込みのオーナー、管理者、メンバー、閲覧者のロールにはこの権限があります。
- ミュージックはWebアプリ、デスクトップアプリ、スマートフォンのアプリで使えます。プレイリストはどのアプリでも共通で、CarPlayを使えば車の中でも聴けます。

## 表示される曲

- **形式：** MP3、M4A、AAC、FLAC、WAV、OGG、Opus、AIFF、WMA、MKA。
- **フォルダー：** 削除済みを除く、ワークスペース内のすべてのフォルダーにある音声ファイル。表示されるのは、「ファイル」で開ける曲だけです。
- **タグ：** タイトル、アーティスト、アルバム、アルバムアーティスト、トラック番号とディスク番号、年、ジャンル、埋め込まれたカバー画像を読み取ります。タイトルのタグがない曲は、ファイル名で表示されます。
- **ライブラリの大きさ：** 1つのワークスペースにつき最大10,000曲です。それを超える場合は、新しくアップロードされた曲が使われます。

## 手順

1. ファイルのサイドバーで**ミュージック**を選択します。アルバムのすぐ下にあります。
2. 紹介画面の**すべての音楽を1か所に**で、**今すぐ聴く**を選択します。まだ音楽がない場合は、先に**曲を追加**を選択してください。
3. タブを使います：**今すぐ聴く**、**プレイリスト**、**アルバム**、**アーティスト**、**曲**。
4. 曲、アルバム、プレイリストのいずれかを選択して再生を始めます。
5. 画面下部のプレーヤーバーを確認します。再生中は、サイドバーのミュージックの行に小さなイコライザーが表示されます。
6. 「今すぐ聴く」の**続きを聴く**を確認します。再生した曲が先頭に表示されているはずです。

**曲を追加**は音声ファイルだけをアップロードし、フォルダーを作成できる権限がある場合は、最上位の**Music**フォルダーに保存します。それ以外のファイルはスキップされ、**曲ではないファイルは除外しました。**と表示されます。新しくアップロードした曲は数秒で読み込まれます。同期やSFTPなど別の方法で追加された曲は、数分以内に表示されます。

## 今すぐ聴く

- **続きを聴く：** 最近再生した6件。
- **あなたへのおすすめ：** **お気に入り**、**最近追加**（過去30日）、**よく聴く曲**（自分の過去30日）、**タグなし**。
- **プレイリスト**、**自分のアルバム**、**曲のタグから**。それぞれに**すべて表示**があります。

再生回数は、30秒聴いた時点か、それより短い曲では最後まで聴いた時点で数えられます。

## 期待される結果

曲が**曲**の下に表示され、タグごとにアルバムとアーティストにまとめられ、ミュージックのどのページからでも再生できます。

## 関連ガイド

- [プレイリストの作成、共有、並べ替え](/files/music-playlists)
- [ミュージックのプレーヤーと再生中の画面を使う](/files/music-player)
- [ミュージックで曲が見つからない、または正しくまとまらない場合の対処](/files/music-missing-songs)
- [車内でdosyaの音声ライブラリを閲覧する](/files/carplay-browse-library)
