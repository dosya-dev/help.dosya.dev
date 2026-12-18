---
{
  "articleId": "hc-music-player",
  "locale": "ja",
  "revision": 1,
  "title": "ミュージックのプレーヤーと再生中の画面を使う",
  "summary": "ミュージックのプレーヤーバーで再生を操作し、再生中の画面でキューと歌詞を開きます。キーボードショートカットと、デスクトップとスマートフォンの違いも説明します。",
  "category": "files",
  "articleSlug": "music-player",
  "status": "published",
  "lastReviewed": "2026-12-18",
  "verification": "2026-12-18にapps/web/src/pages/music/*、apps/web/src/components/music/*、apps/web/src/components/audio/{lyrics-panel,use-audio-keys}.tsx、apps/web/src/stores/music-player.ts、apps/web/src/lib/music-upload.ts、apps/web/src/i18n/messages/en.json、apps/desktop/src/renderer/pages/music/*、apps/desktop/src/renderer/components/music/*、apps/mobile/app/music/*、apps/mobile/app/player.tsx、apps/api/src/lib/music/{gate,extract,library}.ts、apps/api/src/pages/api/music/*、apps/api/src/pages/api/internal/music-scan.ts、apps/api/src/pages/api/upload/[sessionId]/complete.tsを照合してローカルで確認しました。ロック画面とシステムのメディア操作はコード上でのみ確認しました。スマートフォンのプレーヤーで歌詞が表示されるかは確認していません。",
  "related": [
    "hc-music-get-started",
    "hc-music-playlists",
    "hc-audio-lyrics",
    "hc-audio-keyboard-controls"
  ],
  "keywords": [
    "再生中",
    "音楽プレーヤー",
    "次に再生",
    "再生キュー",
    "歌詞",
    "1曲リピート",
    "シャッフル",
    "音楽 キーボードショートカット",
    "ミニプレーヤー"
  ],
  "sourceRevision": 1,
  "sourceHash": "1d445b4fe74e384c06acf7838b94915ba6a3a0c0023d77545be7ecb859337dce"
}
---
ミュージックで曲を再生すると、ミュージックのすべてのページの下部にプレーヤーバーが表示されます。dosyaの別の場所に移動しても再生は続き、サイドバーのミュージックの行にイコライザーが表示されるので、すぐに戻れます。

<figure class="help-screenshot"><a class="workflow-map-link" href="/screenshots/music-player-help-workflow-2026-12-18.webp" data-light-href="/screenshots/music-player-help-workflow-2026-12-18.webp" data-dark-href="/screenshots/music-player-help-workflow-2026-12-18-dark.webp"><picture class="workflow-map"><source data-theme-source="dark" media="not all" srcset="/screenshots/music-player-help-workflow-2026-12-18-dark.webp" type="image/webp" /><img src="/screenshots/music-player-help-workflow-2026-12-18.webp" alt="4つのパネルで、プレーヤーバー、再生中の画面を開く、次に再生と歌詞の切り替え、リピートの使用を示しています。" width="1200" height="675" loading="lazy" decoding="async" /></picture></a><figcaption>プレーヤーバーはミュージックのすべてのページの下部に表示されます。再生中の画面ではキューと歌詞も見られます。<a class="workflow-map-full" href="/screenshots/music-player-help-workflow-2026-12-18.webp" data-light-href="/screenshots/music-player-help-workflow-2026-12-18.webp" data-dark-href="/screenshots/music-player-help-workflow-2026-12-18-dark.webp">スクリーンショットを原寸大で開く</a>。</figcaption></figure>

## プレーヤーバー

バーには**シャッフル**、**前へ**、**再生**または**一時停止**、**次へ**、**リピート**、シークバー、お気に入りのハート、**歌詞**、**キュー**、音量があります。リピートは、全曲リピート、1曲リピート、オフの順に切り替わります。3秒より長く再生している場合、**前へ**を選ぶと曲の最初に戻ります。

カバーを選択すると**再生中**の画面が開きます。

## 手順

1. ミュージックで曲、アルバム、プレイリストのいずれかを再生します。
2. プレーヤーバーのカバーを選択して**再生中**の画面を開きます。
3. **次に再生**タブを開いてキューを確認します。
4. **歌詞**タブを開いて歌詞を見ながら聴きます。
5. 15秒戻る・進むボタンや波形を使って、聴きたい位置に移動します。
6. **戻る**を選択し、プレーヤーバーで曲が再生され続けていることを確認します。

## 歌詞

歌詞は曲のファイル自体のタグから読み取ります。タイミング付きの歌詞は曲に合わせてスクロールし、タイミングのない歌詞はテキストとして表示されます。曲の隣に置いた別の.lrcファイルは使われません。**このファイルに歌詞はありません**と表示される場合、ファイルに歌詞が含まれていません。[同期された歌詞や埋め込み歌詞を表示する](/files/audio-lyrics)を参照してください。

## キーボードショートカット

ダイアログが開いていないときに、ミュージックのページで使えます。

| キー | 操作 |
|---|---|
| SpaceまたはK | 再生または一時停止 |
| 左矢印または右矢印 | 5秒戻るまたは進む |
| JまたはL | 15秒戻るまたは進む |
| Shift + 左矢印または右矢印 | 前の曲または次の曲 |
| M | ミュート |

## アプリでの違い

- **デスクトップアプリ：** プレーヤーバーはミュージックだけでなくすべてのページに表示され、**ミニプレーヤーを開く**で小さな別ウィンドウが開きます。再生中の画面や歌詞の表示はありません。シャッフルは一覧ページにあります。
- **スマートフォンのアプリ：** 全画面のプレーヤーでシャッフルとリピートを使えます。CarPlayを使えば車の中でも再生できます。

ブラウザで再生できない曲はスキップされます。ミュージックはワークスペースごとに分かれているため、ワークスペースを切り替えると再生が止まり、キューも消去されます。

## 期待される結果

ほかのページを見ている間も再生が続き、**次に再生**のキューは再生を始めた内容と一致し、ミュージックのページでショートカットが反応します。

## 関連ガイド

- [dosyaで音楽を聴く](/files/music-listen)
- [キーボードで音声再生を操作する](/files/audio-keyboard-controls)
