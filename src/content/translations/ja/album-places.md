---
{
  "articleId": "hc-album-places",
  "locale": "ja",
  "revision": 1,
  "title": "場所と旅行ごとに写真を見る",
  "summary": "場所タブで、位置情報のある写真を旅行ごとにまとめて表示し、旅行をルートの地図で開き、写真が表示されない理由を確認します。",
  "category": "files",
  "articleSlug": "album-places",
  "status": "published",
  "lastReviewed": "2026-12-18",
  "verification": "2026-12-18にapps/web/src/pages/album/{layout,onboarding,albums,album-detail,photos,archive,people,places,place-trip,search-place,memories-settings}.tsx、apps/web/src/components/album/*、apps/web/src/components/files-sidebar.tsx、apps/web/src/lib/live-photos.ts、apps/web/src/i18n/messages/en.json、apps/api/src/lib/album/{gate,home-folder,search}.ts、apps/api/src/lib/album/memories/{build,curate}.ts、apps/api/src/lib/album/links/limits.ts、apps/api/src/lib/library/kinds.ts、apps/api/src/pages/api/albums/*、apps/api/src/pages/api/photos/archive.ts、apps/mobile/app/album/*、apps/desktop/src/renderer/pages/album/AlbumLayout.tsxを照合してローカルで確認しました。旅行のまとめ方はグループ化のコードと照合し、大規模な実際の写真ライブラリーでは確認していません。",
  "related": [
    "hc-album-get-started",
    "hc-album-search",
    "hc-map-missing-photo",
    "hc-album-create"
  ],
  "keywords": [
    "場所",
    "写真 旅行",
    "地図で写真を見る",
    "GPS 写真",
    "旅行アルバム",
    "位置情報で写真を表示",
    "位置情報がない写真"
  ],
  "sourceRevision": 1,
  "sourceHash": "942386f5fdbc7d3910c2707ad79a276c28824c514da3f6a9388135d6ab787024"
}
---
場所では、カメラやスマートフォンが各ファイルに保存した位置情報をもとに、写真と動画を旅行ごとにまとめます。旅行のカードには、いくつかのカバー写真、小さなルートの地図、日付、項目の数が表示されます。

<figure class="help-screenshot"><a class="workflow-map-link" href="/screenshots/album-places-help-workflow-2026-12-18.webp" data-light-href="/screenshots/album-places-help-workflow-2026-12-18.webp" data-dark-href="/screenshots/album-places-help-workflow-2026-12-18-dark.webp"><picture class="workflow-map"><source data-theme-source="dark" media="not all" srcset="/screenshots/album-places-help-workflow-2026-12-18-dark.webp" type="image/webp" /><img src="/screenshots/album-places-help-workflow-2026-12-18.webp" alt="4つの図で、場所を開くこと、旅行のカードを選ぶこと、ルートの地図をたどること、場所のない写真を確認することを示しています。" width="1200" height="675" loading="lazy" decoding="async" /></picture></a><figcaption>場所に表示されるのは、実際の位置情報を持つ写真と動画だけです。<a class="workflow-map-full" href="/screenshots/album-places-help-workflow-2026-12-18.webp" data-light-href="/screenshots/album-places-help-workflow-2026-12-18.webp" data-dark-href="/screenshots/album-places-help-workflow-2026-12-18-dark.webp">スクリーンショットを原寸大で開く</a>。</figcaption></figure>

## 旅行のまとめ方

- 対象になるのは、EXIFの詳細に実際のGPSデータがある項目だけです。位置情報のない写真がここに表示されることはありません。
- 項目どうしの間隔が2日を超えない限り、同じ旅行にまとめられます。1つの旅行は最長でおよそ1か月です。
- 各旅行には、「Kaş · Kalkan +2」のように、最も近い町の名前が付きます。
- アーカイブした写真は含まれません。[写真をアーカイブしてタイムラインを整理する](/files/album-archive)をご覧ください。
- 位置情報のある項目が20,000件を超える場合、まとめられるのは新しい20,000件だけで、ページにその旨が表示されます。

## 手順

1. アルバムで**場所**タブを開いてください。
2. 旅行のカードをスクロールしてください。見出しには、見つかった旅行の数が表示されます。
3. 旅行を選択すると、場所ごとに番号の付いたセクションがあるルートの地図が開きます。
4. 写真を開くか、右クリックして**アルバムに追加**または**アーカイブ**を選んでください。
5. 旅行を残しておきたい場合は、タイムラインでその写真を選択して**旅行**アルバムに追加してください。同じ種類のルートの地図が表示されます。
6. 目的の写真があるか確認してください。見当たらない場合は、「ファイル」でその写真の詳細を開き、位置情報があるか確認してください。

## 写真が場所に表示されない場合

- **ファイルに位置情報がない。** 多くのアプリは、写真を共有やエクスポートするときに位置情報を取り除きます。代わりに元の写真をアップロードしてください。
- **アーカイブされている。** **アーカイブ**タブでアーカイブを解除してください。
- **その写真を開く権限がない。** 場所は「ファイル」と同じアクセスルールに従います。

開いた旅行に**この旅行はもう見つかりません。**と表示される場合、一覧が作られた後に写真が移動、アーカイブ、または削除されています。**場所**に戻って、現在の旅行を確認してください。

## 期待される結果

開ける写真のうち位置情報のあるものはすべて、いずれか1つの旅行に含まれ、旅行は新しい順に表示されます。

## 関連ガイド

- [人物、場所、日付で写真を検索する](/files/album-search)
- [アルバムを作成して管理する](/files/album-create)
