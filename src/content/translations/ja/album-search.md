---
{
  "articleId": "hc-album-search",
  "locale": "ja",
  "revision": 1,
  "title": "人物、場所、日付で写真を検索する",
  "summary": "アルバムの写真を検索で、名前を付けた人物、町や国、日付、カメラ、アルバム、写っているものから写真を探します。",
  "category": "files",
  "articleSlug": "album-search",
  "status": "published",
  "lastReviewed": "2026-12-18",
  "verification": "2026-12-18にapps/web/src/pages/album/{layout,onboarding,albums,album-detail,photos,archive,people,places,place-trip,search-place,memories-settings}.tsx、apps/web/src/components/album/*、apps/web/src/components/files-sidebar.tsx、apps/web/src/lib/live-photos.ts、apps/web/src/i18n/messages/en.json、apps/api/src/lib/album/{gate,home-folder,search}.ts、apps/api/src/lib/album/memories/{build,curate}.ts、apps/api/src/lib/album/links/limits.ts、apps/api/src/lib/library/kinds.ts、apps/api/src/pages/api/albums/*、apps/api/src/pages/api/photos/archive.ts、apps/mobile/app/album/*、apps/desktop/src/renderer/pages/album/AlbumLayout.tsx、apps/web/src/components/album/photo-search.tsxを照合してローカルで確認しました。写真に写っているものでの検索がどのプランに含まれるかは確認していないため、このガイドではアプリ内のメッセージを説明しています。",
  "related": [
    "hc-album-get-started",
    "hc-album-places",
    "hc-personas",
    "hc-smart-search"
  ],
  "keywords": [
    "写真を検索",
    "場所で写真を探す",
    "人物で写真を探す",
    "日付で写真を検索",
    "カメラの機種で検索",
    "アルバム 検索"
  ],
  "sourceRevision": 1,
  "sourceHash": "6e2371763ef1a83d3db1f35aca855f1c10ce013cac0c631a1f06e2ec0fc72831"
}
---
アルバムには、写真タブの上部に専用の検索ボックス**写真を検索**があります。対象は写真と動画だけで、ファイル名以外の情報でも検索できます。

<figure class="help-screenshot"><a class="workflow-map-link" href="/screenshots/album-search-help-workflow-2026-12-18.webp" data-light-href="/screenshots/album-search-help-workflow-2026-12-18.webp" data-dark-href="/screenshots/album-search-help-workflow-2026-12-18-dark.webp"><picture class="workflow-map"><source data-theme-source="dark" media="not all" srcset="/screenshots/album-search-help-workflow-2026-12-18-dark.webp" type="image/webp" /><img src="/screenshots/album-search-help-workflow-2026-12-18.webp" alt="4つの図で、写真を検索への入力、場所とアルバムの行の確認、場所を開くこと、結果の確認を示しています。" width="1200" height="675" loading="lazy" decoding="async" /></picture></a><figcaption>アルバムの検索は、名前、場所、日付、カメラ、アルバムのタイトルを対象にします。<a class="workflow-map-full" href="/screenshots/album-search-help-workflow-2026-12-18.webp" data-light-href="/screenshots/album-search-help-workflow-2026-12-18.webp" data-dark-href="/screenshots/album-search-help-workflow-2026-12-18-dark.webp">スクリーンショットを原寸大で開く</a>。</figcaption></figure>

## 入力できるもの

- このデバイスのPersonasで名前を付けた**人物**。例：「Ayla」。
- **場所：** 「Lisbon」や「Japan」などの町や国。
- **日付：** 年、月、日。
- **カメラ**のメーカーや機種。例：「iPhone 15」や「X-T5」。
- **アルバム**のタイトルやファイル名。
- 「beach」や「cake」など、**写真に写っているもの**。ワークスペースでこの種類の検索がオンになっている場合に使えます。

## 手順

1. アルバムで**写真**を開き、**写真を検索**を選択してください。スマートフォンのアプリでは、写真の検索アイコンをタップします。
2. 町の名前などの言葉を入力してください。
3. 結果の上にある行を確認してください。一致する**場所**と**アルバム**が先に表示されます。
4. 場所のカードを選択すると、その町や国のすべての写真が表示されます。
5. 上部の**写真**を選択すると、検索内容を保ったまま戻れます。
6. 目的の写真を開き、詳細で日付と場所を確認してください。

アーカイブした写真も「アーカイブ済み」の印付きで結果に表示されます。

## 一致するものがない場合

入力した言葉とともに**「…」に一致する写真はありません**と表示される場合は、別の言葉、場所、人物で試してください。名前で検索できるのはPersonasで名前を付けた人物だけで、場所で検索できるのは位置情報を持つ写真だけです。

写真に写っているものでの検索は、プランとワークスペースのAI検索の設定によって変わります。次のいずれかが表示されることがあります。

- **写真の内容で検索**と設定へのリンク。オンにできる場合に表示されます。
- **まだ…枚の写真を読み取り中**と写真の枚数。新しくアップロードされた写真の読み取りが追いつくまで表示されます。
- **現在、写真の内容では検索できない**という表示。利用できない場合に表示されます。名前、場所、日付での検索は引き続き使えます。

## 期待される結果

探していた写真が結果に表示され、その詳細が検索した場所や日付と一致します。

## 関連ガイド

- [Personasで人物を見つけて名前を付ける](/files/personas)
- [場所と旅行ごとに写真を見る](/files/album-places)
- [アルバムで写真と動画を見る](/files/album-photos)
