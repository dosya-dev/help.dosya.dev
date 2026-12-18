---
{
  "articleId": "hc-album-archive",
  "locale": "ja",
  "revision": 1,
  "title": "写真をアーカイブしてタイムラインを整理する",
  "summary": "レシート、スクリーンショットなどの不要な写真を、削除せずに自分のアルバムのタイムラインから非表示にし、後でアーカイブを解除します。",
  "category": "files",
  "articleSlug": "album-archive",
  "status": "published",
  "lastReviewed": "2026-12-18",
  "verification": "2026-12-18にapps/web/src/pages/album/{layout,onboarding,albums,album-detail,photos,archive,people,places,place-trip,search-place,memories-settings}.tsx、apps/web/src/components/album/*、apps/web/src/components/files-sidebar.tsx、apps/web/src/lib/live-photos.ts、apps/web/src/i18n/messages/en.json、apps/api/src/lib/album/{gate,home-folder,search}.ts、apps/api/src/lib/album/memories/{build,curate}.ts、apps/api/src/lib/album/links/limits.ts、apps/api/src/lib/library/kinds.ts、apps/api/src/pages/api/albums/*、apps/api/src/pages/api/photos/archive.ts、apps/mobile/app/album/*、apps/desktop/src/renderer/pages/album/AlbumLayout.tsxを照合してローカルで確認しました。Personasでのアーカイブした写真の扱いは確認していません。",
  "related": [
    "hc-album-get-started",
    "hc-album-memories",
    "hc-trash-file"
  ],
  "keywords": [
    "写真をアーカイブ",
    "タイムラインから写真を非表示",
    "アーカイブ解除",
    "アルバム アーカイブ",
    "スクリーンショットを非表示",
    "写真を整理"
  ],
  "sourceRevision": 1,
  "sourceHash": "10531dcbb04e6ae70ea771342a6b851654cca29fe9cc3634b144e9da6bae785c"
}
---
アーカイブすると、写真や動画を削除せずに**写真**のタイムラインから外せます。レシート、ホワイトボードの写真、ミームなど、残しておきたいけれど普段は見なくてよいものに使ってください。

<figure class="help-screenshot"><a class="workflow-map-link" href="/screenshots/album-archive-help-workflow-2026-12-18.webp" data-light-href="/screenshots/album-archive-help-workflow-2026-12-18.webp" data-dark-href="/screenshots/album-archive-help-workflow-2026-12-18-dark.webp"><picture class="workflow-map"><source data-theme-source="dark" media="not all" srcset="/screenshots/album-archive-help-workflow-2026-12-18-dark.webp" type="image/webp" /><img src="/screenshots/album-archive-help-workflow-2026-12-18.webp" alt="4つの図で、写真で不要なものを選ぶこと、アーカイブを選ぶこと、アーカイブタブを開くこと、アーカイブ解除を選ぶことを示しています。" width="1200" height="675" loading="lazy" decoding="async" /></picture></a><figcaption>アーカイブで変わるのは自分のタイムラインだけです。ファイルはすべての人にとって元の場所に残ります。<a class="workflow-map-full" href="/screenshots/album-archive-help-workflow-2026-12-18.webp" data-light-href="/screenshots/album-archive-help-workflow-2026-12-18.webp" data-dark-href="/screenshots/album-archive-help-workflow-2026-12-18-dark.webp">スクリーンショットを原寸大で開く</a>。</figcaption></figure>

## アーカイブでできること、できないこと

アーカイブタブには、はっきりと**アーカイブした写真は、あなたの写真タイムラインからのみ非表示になります。ほかのメンバーには引き続き表示されます。**と書かれています。

- ファイルは、自分にとってもほかの人にとっても、「ファイル」の同じフォルダーに残ります。
- すでに入っているアルバムからも外れません。
- アルバムの検索には「アーカイブ済み」の印付きで引き続き表示されます。
- **場所**と**メモリー**には表示されません。
- ストレージの使用量には引き続き含まれます。容量を空けたい場合は、削除済みに移動してください。[ファイルを削除済みに移動する](/files/trash-file)をご覧ください。

## 手順

1. アルバムで**写真**を開き、しまっておきたい写真や動画を選択してください。
2. 下部のバーで**アーカイブ**を選んでください。写真を1枚右クリックするか、ビューアーのボタンを使うこともできます。
3. 選んだ項目がタイムラインから消えたことを確認してください。
4. **アーカイブ**タブを開き、**写真**または**動画**のチップを使って探してください。
5. 元に戻すには、項目を選択して**アーカイブ解除**を選んでください。
6. **写真**に戻り、元の日付の位置に戻っていることを確認してください。

## 知っておきたいこと

- アーカイブは個人ごとの設定です。2人が同じワークスペースを使っている場合、それぞれが自分のアーカイブを持ちます。
- アーカイブはプライバシーを守るための機能ではありません。ほかのメンバーに写真を見せたくない場合は、制限付きのフォルダーやロックされたフォルダーに移動してください。[パスワードでフォルダーをロックする](/files/lock-folder)をご覧ください。
- アーカイブタブに**アーカイブはまだありません**と表示される場合、このワークスペースで自分がアーカイブしたものはありません。

## 期待される結果

アーカイブした項目は自分の**アーカイブ**にだけ表示され、**アーカイブ解除**を選ぶと元の日付のまま写真に戻ります。

## 関連ガイド

- [アルバムで写真と動画を見る](/files/album-photos)
- [メモリーを見る、保存する、オフにする](/files/album-memories)
