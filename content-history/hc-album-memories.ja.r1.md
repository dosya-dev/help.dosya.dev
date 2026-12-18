---
{
  "articleId": "hc-album-memories",
  "locale": "ja",
  "revision": 1,
  "title": "メモリーを見る、保存する、オフにする",
  "summary": "メモリーがどの写真を選ぶかを理解し、メモリーを再生してアルバムとして保存する方法、メモリー、日、写真を非表示にする方法、メモリーをオフにする方法を説明します。",
  "category": "files",
  "articleSlug": "album-memories",
  "status": "published",
  "lastReviewed": "2026-12-18",
  "verification": "2026-12-18にapps/web/src/pages/album/{layout,onboarding,albums,album-detail,photos,archive,people,places,place-trip,search-place,memories-settings}.tsx、apps/web/src/components/album/*、apps/web/src/components/files-sidebar.tsx、apps/web/src/lib/live-photos.ts、apps/web/src/i18n/messages/en.json、apps/api/src/lib/album/{gate,home-folder,search}.ts、apps/api/src/lib/album/memories/{build,curate}.ts、apps/api/src/lib/album/links/limits.ts、apps/api/src/lib/library/kinds.ts、apps/api/src/pages/api/albums/*、apps/api/src/pages/api/photos/archive.ts、apps/mobile/app/album/*、apps/desktop/src/renderer/pages/album/AlbumLayout.tsxを照合してローカルで確認しました。毎日の選定はキュレーションのコードと照合しました。複数年にわたる実際のライブラリーでのメモリーは確認していません。",
  "related": [
    "hc-album-get-started",
    "hc-album-archive",
    "hc-album-create"
  ],
  "keywords": [
    "メモリー",
    "今日の思い出",
    "何年前の写真",
    "メモリーを非表示",
    "メモリーをオフにする",
    "メモリーをアルバムとして保存",
    "写真のハイライト"
  ],
  "sourceRevision": 1,
  "sourceHash": "e98dc9a2dbfb745daf5c7d19dff7fadd32ec0ac89b4ee0b069ae99bfafcf5900"
}
---
メモリーは、過去の同じ日の写真、最近の旅行、先月の写真を振り返らせてくれます。アルバムの**写真**タブの上部に、カードの列として表示されます。メモリーは自分にだけ表示され、メモリーについてメールやプッシュ通知を送ることはありません。

<figure class="help-screenshot"><a class="workflow-map-link" href="/screenshots/album-memories-help-workflow-2026-12-18.webp" data-light-href="/screenshots/album-memories-help-workflow-2026-12-18.webp" data-dark-href="/screenshots/album-memories-help-workflow-2026-12-18-dark.webp"><picture class="workflow-map"><source data-theme-source="dark" media="not all" srcset="/screenshots/album-memories-help-workflow-2026-12-18-dark.webp" type="image/webp" /><img src="/screenshots/album-memories-help-workflow-2026-12-18.webp" alt="4つの図で、写真のメモリーの列、メモリーの再生、日の非表示、メモリーの設定を開くことを示しています。" width="1200" height="675" loading="lazy" decoding="async" /></picture></a><figcaption>メモリーは個人ごとのものです。自分のために作られたメモリーは自分にだけ表示されます。<a class="workflow-map-full" href="/screenshots/album-memories-help-workflow-2026-12-18.webp" data-light-href="/screenshots/album-memories-help-workflow-2026-12-18.webp" data-dark-href="/screenshots/album-memories-help-workflow-2026-12-18-dark.webp">スクリーンショットを原寸大で開く</a>。</figcaption></figure>

## メモリーの種類

| カード | 必要な写真の枚数 |
|---|---|
| 「{n}年前」または「今週、{n}年前」 | 3枚以上 |
| 「{場所}、{n}年前」 | 8枚以上 |
| 旅行の終了から3～14日後の「{場所}への旅行」 | 10枚以上 |
| 毎月1日～7日に表示される先月の「{月}のハイライト」 | 20枚以上 |

メモリーは1日に最大6件で、それぞれ最大30枚の写真が含まれます。スクリーンショット、ほぼ同じ写真、連写の余分な写真は除かれ、お気に入りが優先されます。アーカイブした写真が使われることはありません。

## 手順

1. アルバムで**写真**を開き、**メモリー**の列を見てください。
2. カードを選択すると全画面で再生されます。各写真は5秒間表示されます。
3. **一時停止**、**次の写真**、**前の写真**を使って進めてください。
4. **⋯**メニューを開いて**アルバムとして保存**を選ぶと、非公開のストーリーアルバムとして残せます。
5. または、**このメモリーを非表示**、**この写真をメモリーに表示しない**、**この日のメモリーを表示しない**のいずれかを選んでください。
6. 結果を確認してください。保存したメモリーには**アルバムを開く**が表示され、非表示にしたメモリーは列から消えます。

## メモリーをオフにする、または元に戻す

列の横にある歯車のアイコンを選択すると、**メモリーの設定**が開きます。

- **メモリーを表示**をオフにすると、自分にはメモリーが表示されなくなります。ほかのメンバーのメモリーはそのままです。
- **非表示のメモリー**、**非表示の日**、**非表示の写真**で**再表示**を選択すると、非表示を取り消せます。

列に**今日のメモリーはありません**と表示される場合、過去の年の同じ日の写真が足りません。新しいライブラリーではよくあることで、写真の期間が長くなるにつれて列が埋まっていきます。

列がまったく表示されない場合は、ワークスペースでメモリーがオフになっている可能性があります。サポートにご連絡いただければ、こちらで確認します。

## 期待される結果

列には今も開ける写真だけが表示され、非表示にしたものは**再表示**を選択しない限り戻りません。

## 関連ガイド

- [アルバムで写真と動画を見る](/files/album-photos)
- [写真をアーカイブしてタイムラインを整理する](/files/album-archive)
