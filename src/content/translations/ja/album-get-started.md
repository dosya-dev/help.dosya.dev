---
{
  "articleId": "hc-album-get-started",
  "locale": "ja",
  "revision": 1,
  "title": "アルバムで写真と動画を見る",
  "summary": "アルバムを開き、ワークスペース内のすべての写真と動画を月別、日別に表示します。タイムラインを絞り込み、選んだ写真をアルバムに追加する方法も説明します。",
  "category": "files",
  "articleSlug": "album-photos",
  "status": "published",
  "lastReviewed": "2026-12-18",
  "verification": "2026-12-18にapps/web/src/pages/album/{layout,onboarding,albums,album-detail,photos,archive,people,places,place-trip,search-place,memories-settings}.tsx、apps/web/src/components/album/*、apps/web/src/components/files-sidebar.tsx、apps/web/src/lib/live-photos.ts、apps/web/src/i18n/messages/en.json、apps/api/src/lib/album/{gate,home-folder,search}.ts、apps/api/src/lib/album/memories/{build,curate}.ts、apps/api/src/lib/album/links/limits.ts、apps/api/src/lib/library/kinds.ts、apps/api/src/pages/api/albums/*、apps/api/src/pages/api/photos/archive.ts、apps/mobile/app/album/*、apps/desktop/src/renderer/pages/album/AlbumLayout.tsxを照合してローカルで確認しました。非常に大きなワークスペースでのタイムラインの読み込み速度と、スマートフォン幅でのWebレイアウトはテストしていません。",
  "related": [
    "hc-album-create",
    "hc-album-search",
    "hc-album-archive",
    "hc-live-photos",
    "hc-google-takeout-import"
  ],
  "keywords": [
    "アルバム",
    "写真 タイムライン",
    "すべての写真を見る",
    "写真を日付順に表示",
    "写真タブ",
    "スクリーンショットで絞り込む",
    "動画で絞り込む",
    "フォトギャラリー"
  ],
  "sourceRevision": 1,
  "sourceHash": "788b56b1aed2e86c3cd04a55110ac2762c89a158f954dd9a0e073609a8453c0f"
}
---
アルバムは、ワークスペース内のすべての写真と動画を、日付、人物、場所ごとに1か所で表示します。表示するのは、「ファイル」にすでに保存しているファイルです。フォルダーはそのまま変わらず、何もコピーされません。

<figure class="help-screenshot"><a class="workflow-map-link" href="/screenshots/album-photos-help-workflow-2026-12-18.webp" data-light-href="/screenshots/album-photos-help-workflow-2026-12-18.webp" data-dark-href="/screenshots/album-photos-help-workflow-2026-12-18-dark.webp"><picture class="workflow-map"><source data-theme-source="dark" media="not all" srcset="/screenshots/album-photos-help-workflow-2026-12-18-dark.webp" type="image/webp" /><img src="/screenshots/album-photos-help-workflow-2026-12-18.webp" alt="4つの図で、「ファイル」のサイドバーからアルバムを開くこと、写真に移動すること、タイムラインを絞り込むこと、選択した写真をアルバムに追加することを示しています。" width="1200" height="675" loading="lazy" decoding="async" /></picture></a><figcaption>アルバムはフォルダーにすでにある写真を表示します。何も移動やコピーはされません。<a class="workflow-map-full" href="/screenshots/album-photos-help-workflow-2026-12-18.webp" data-light-href="/screenshots/album-photos-help-workflow-2026-12-18.webp" data-dark-href="/screenshots/album-photos-help-workflow-2026-12-18-dark.webp">スクリーンショットを原寸大で開く</a>。</figcaption></figure>

## 始める前に

- アルバムは、エンドツーエンド暗号化されていないすべてのワークスペースで使えます。**このワークスペースではアルバムを利用できません。**と表示される場合は、そのワークスペースでアルバムがオフになっています。サポートにご連絡いただければ、こちらで確認します。
- ワークスペースのロールに**アルバムへのアクセス**の権限が必要です。オーナー、管理者、メンバー、閲覧者には最初からこの権限があります。[組み込みロールとカスタムロールを選ぶ](/workspaces/roles)をご覧ください。
- 表示されるのは、「ファイル」で開ける写真です。フォルダーの制限、ロックされたフォルダー、非表示の項目はそのまま適用されるため、メンバーによってタイムラインの内容が異なることがあります。

## アルバムの場所

- **Webとデスクトップアプリ：** 「ファイル」のサイドバーで**アルバム**を選択します。画像とPersonasの下にあります。タブはアルバム、写真、人物、場所、アーカイブです。
- **スマートフォンのアプリ：** 「ファイル」のメニューを開き、**アルバム**をタップします。スマートフォンでは写真が最初のタブです。

ブラウザで初めてアルバムを開くと、**写真の居場所ができました**というウェルカム画面が表示され、見つかった写真の数が示されます。**写真を見る**を選択するとタイムラインに移動します。同じ画面から、写真のアップロード、写真をバックアップするためのスマートフォンのアプリの入手、Googleフォトからの移行の開始もできます。

## 写真に表示されるもの

写真には、写真と動画が新しい順に、月ごと、さらに日ごとにまとめて表示されます。画面が広い場合は、右側の年と月のスクロールバーで時期を移動できます。

- **写真：** JPG、PNG、HEIC、HEIF、WebP、AVIF、GIF、SVG、BMP、TIFF。
- **動画：** MP4、MOV、M4V、WebM、MKV、AVI、3GP、MPG、WMV。
- DNGやCR2などのカメラのRAWファイルはタイムラインに表示されません。これらは「ファイル」に残ります。
- Live Photosは、静止画と短い動画が同じ名前で同じフォルダーにある場合、1つのタイルとして表示されます。[Live Photosとペアのメディアを扱う](/files/live-photos)をご覧ください。

タイムラインの上にあるチップで表示を絞り込めます：**すべて**、**お気に入り**、**動画**、**Live**、**スクリーンショット**。スクリーンショットは、名前が「screenshot」または「screen shot」で始まるPNGファイルです。

## 手順

1. 「ファイル」のサイドバーで**アルバム**を選択し、**写真**タブを開いてください。
2. タイムラインをスクロールするか、年と月のスクロールバーを使って目的の日に移動してください。
3. 一部の項目だけを見たい場合は、**動画**や**お気に入り**などのチップを選んでください。
4. 写真を1枚以上選択してください。下部のバーに選択した数が表示されます。
5. **アルバムに追加**を選び、アルバムを選ぶか、**新しいアルバム**に名前を入力して**作成**を選択してください。
6. アルバム名が書かれた通知を確認し、そのアルバムを開いて写真が入っていることを確かめてください。

同じバーには**アーカイブ**、**お気に入りに追加**、**選択を解除**もあります。写真を右クリックすると、「ファイル」の通常のメニューに加えて**アルバムに追加**と**アーカイブ**が表示されます。

## 期待される結果

タイムラインには、「ファイル」で開けるものから、アーカイブしたものを除いた内容が表示されます。アルバムに追加した写真は元のフォルダーに残り、アルバムはそれを参照するだけです。

## 関連ガイド

- [アルバムを作成して管理する](/files/album-create)
- [人物、場所、日付で写真を検索する](/files/album-search)
- [写真をアーカイブしてタイムラインを整理する](/files/album-archive)
- [Google Takeoutから写真とファイルをインポートする](/integrations/google-takeout-import)
