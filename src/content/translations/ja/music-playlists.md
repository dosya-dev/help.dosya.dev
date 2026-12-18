---
{
  "articleId": "hc-music-playlists",
  "locale": "ja",
  "revision": 1,
  "title": "プレイリストの作成、共有、並べ替え",
  "summary": "ミュージックでプレイリストを作り、「ファイル」から曲を追加し、並べ替えや削除をします。ワークスペースのメンバーと共有する方法と、曲を失わずにプレイリストを削除する方法も説明します。",
  "category": "files",
  "articleSlug": "music-playlists",
  "status": "published",
  "lastReviewed": "2026-12-18",
  "verification": "2026-12-18にapps/web/src/pages/music/*、apps/web/src/components/music/*、apps/web/src/components/audio/{lyrics-panel,use-audio-keys}.tsx、apps/web/src/stores/music-player.ts、apps/web/src/lib/music-upload.ts、apps/web/src/i18n/messages/en.json、apps/desktop/src/renderer/pages/music/*、apps/desktop/src/renderer/components/music/*、apps/mobile/app/music/*、apps/mobile/app/player.tsx、apps/api/src/lib/music/{gate,extract,library}.ts、apps/api/src/pages/api/music/*、apps/api/src/pages/api/internal/music-scan.ts、apps/api/src/pages/api/upload/[sessionId]/complete.tsを照合してローカルで確認しました。削除済みから復元した曲がプレイリストに戻るかどうかはクエリから推測したもので、テストはしていません。",
  "related": [
    "hc-music-get-started",
    "hc-music-albums",
    "hc-music-player",
    "hc-mobile-offline-files"
  ],
  "keywords": [
    "プレイリスト",
    "プレイリストを作成",
    "プレイリストを共有",
    "プレイリストの並べ替え",
    "プレイリストを削除",
    "プレイリストに曲を追加",
    "共同編集プレイリスト"
  ],
  "sourceRevision": 1,
  "sourceHash": "ce51ff5a5ba80608db2e18a73d348ead50ccdd21b9c7b7d0f42810a3e4088d3d"
}
---
プレイリストは、ワークスペース内のどこにある曲でも集められる自分だけのリストです。曲は「ファイル」の元の場所に残ります。リストは曲を参照しているだけなので、ファイルを移動したり名前を変更したりしても壊れません。

<figure class="help-screenshot"><a class="workflow-map-link" href="/screenshots/music-playlists-help-workflow-2026-12-18.webp" data-light-href="/screenshots/music-playlists-help-workflow-2026-12-18.webp" data-dark-href="/screenshots/music-playlists-help-workflow-2026-12-18-dark.webp"><picture class="workflow-map"><source data-theme-source="dark" media="not all" srcset="/screenshots/music-playlists-help-workflow-2026-12-18-dark.webp" type="image/webp" /><img src="/screenshots/music-playlists-help-workflow-2026-12-18.webp" alt="4つのパネルで、プレイリストの作成、「ファイル」からの曲の追加、ロールを指定した共有、曲の順番の確認を示しています。" width="1200" height="675" loading="lazy" decoding="async" /></picture></a><figcaption>プレイリストは曲を参照しているだけで、ファイルは「ファイル」の元の場所に残ります。<a class="workflow-map-full" href="/screenshots/music-playlists-help-workflow-2026-12-18.webp" data-light-href="/screenshots/music-playlists-help-workflow-2026-12-18.webp" data-dark-href="/screenshots/music-playlists-help-workflow-2026-12-18-dark.webp">スクリーンショットを原寸大で開く</a>。</figcaption></figure>

## 手順

1. ミュージックの「今すぐ聴く」または「プレイリスト」タブで、**新しいプレイリスト**を選択します。
2. 名前（最大120文字）と、必要に応じて説明を入力し、**作成**を選択します。新しいプレイリストが開きます。
3. **曲を追加**を選択します。**ファイル内の音声**の一覧を検索し、曲にチェックを入れるか**すべて選択**を使ってから、追加ボタンを選択します。
4. 行をドラッグして順番を変えるか、行のメニューにある**上へ移動**と**下へ移動**を使います。
5. 曲を外すには、その行のメニューを開いて**プレイリストから外す**を選びます。
6. **再生**または**シャッフル**を選択し、最初の曲が想定どおりか確認します。

すでにプレイリストにある曲には「追加済み」と表示され、二重には追加できません。1つのプレイリストに入れられるのは最大5,000曲で、上限に達すると**プレイリストがいっぱいです**と表示されます。

## プレイリストを共有する

新しいプレイリストは非公開です。ダイアログには**共有するまで、このプレイリストは自分だけに表示されます。**と表示されます。ワークスペースのオーナーや管理者も、他人の非公開プレイリストは見られません。

1. プレイリストを開き、**共有**を選択します。共有できるのはプレイリストのオーナーだけです。
2. 名前かメールアドレスで相手を追加するか、**このワークスペースの全員**をオンにします。
3. 相手ごとに**再生できる**、**曲を追加できる**、**編集できる**のいずれかを設定します。

1つのプレイリストは最大100人と共有できます。プレイリストには公開リンクはありません。「ファイル」で開けない曲は相手には表示されず、非表示になっている曲の数がプレイリストに示されます。

2人が同時に同じプレイリストを変更すると、**このプレイリストが変更されました。再読み込みしたので、もう一度お試しください。**と表示されることがあります。更新されたプレイリストで、もう一度変更してください。

## 名前の変更と削除

プレイリストの**その他の操作**を開きます。**名前を変更**はオーナーと**編集できる**権限を持つ人が使えます。**プレイリストを削除**はオーナーだけが使え、先に**よろしいですか？**と確認されます。プレイリストを削除しても、曲のファイルが削除されることはありません。

## スマートフォンとデスクトップ

- **スマートフォンのアプリ：** 「上へ移動」と「下へ移動」で並べ替えます。**オフライン用に保存**を使うと、プレイリストをスマートフォンに保存できます。
- **デスクトップアプリ：** プレイリストで**このMacに保存**をオンにすると、接続がなくても再生できます。保存した曲は**このMac内**に一覧表示されます。

## 期待される結果

プレイリストに曲が指定した順番で表示され、共有した相手には正しい操作が表示され、曲のファイルはそのまま残ります。

## 関連ガイド

- [dosyaで音楽を聴く](/files/music-listen)
- [ミュージックでアルバムを作る、またはタグから作られたアルバムを使う](/files/music-albums)
