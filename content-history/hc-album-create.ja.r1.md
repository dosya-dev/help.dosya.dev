---
{
  "articleId": "hc-album-create",
  "locale": "ja",
  "revision": 1,
  "title": "アルバムを作成して管理する",
  "summary": "ギャラリー、旅行、ストーリー、ボードのアルバムを作成し、写真を追加またはアップロードし、写真を安全に外し、ファイルを失わずにアルバムを削除します。",
  "category": "files",
  "articleSlug": "album-create",
  "status": "published",
  "lastReviewed": "2026-12-18",
  "verification": "2026-12-18にapps/web/src/pages/album/{layout,onboarding,albums,album-detail,photos,archive,people,places,place-trip,search-place,memories-settings}.tsx、apps/web/src/components/album/*、apps/web/src/components/files-sidebar.tsx、apps/web/src/lib/live-photos.ts、apps/web/src/i18n/messages/en.json、apps/api/src/lib/album/{gate,home-folder,search}.ts、apps/api/src/lib/album/memories/{build,curate}.ts、apps/api/src/lib/album/links/limits.ts、apps/api/src/lib/library/kinds.ts、apps/api/src/pages/api/albums/*、apps/api/src/pages/api/photos/archive.ts、apps/mobile/app/album/*、apps/desktop/src/renderer/pages/album/AlbumLayout.tsxを照合してローカルで確認しました。非公開のアルバムのフォルダーがファイルで他のメンバーにどう見えるかはコードでのみ確認し、実際のワークスペースでは確認していません。",
  "related": [
    "hc-album-get-started",
    "hc-album-share",
    "hc-album-places",
    "hc-restore-deleted"
  ],
  "keywords": [
    "アルバムを作成",
    "新しいアルバム",
    "フォトアルバム",
    "アルバムを削除",
    "アルバムから写真を外す",
    "アルバムの種類",
    "旅行アルバム",
    "ストーリーアルバム",
    "ボードアルバム"
  ],
  "sourceRevision": 1,
  "sourceHash": "fffb39a32e12dd3db7d46fb52afb69abb8f76dedbfb4314e125e0e23be200497"
}
---
アルバムは、ワークスペース内のあちこちにある写真や動画を、移動せずに1つにまとめます。旅行、イベント、プロジェクトごとに作成でき、見た目は後から変えられます。準備ができたら共有してください。

<figure class="help-screenshot"><a class="workflow-map-link" href="/screenshots/album-create-help-workflow-2026-12-18.webp" data-light-href="/screenshots/album-create-help-workflow-2026-12-18.webp" data-dark-href="/screenshots/album-create-help-workflow-2026-12-18-dark.webp"><picture class="workflow-map"><source data-theme-source="dark" media="not all" srcset="/screenshots/album-create-help-workflow-2026-12-18-dark.webp" type="image/webp" /><img src="/screenshots/album-create-help-workflow-2026-12-18.webp" alt="4つの図で、アルバムの種類の選択、名前の入力、ライブラリーからの写真の追加、完成したアルバムの確認を示しています。" width="1200" height="675" loading="lazy" decoding="async" /></picture></a><figcaption>写真を追加しても参照が作られるだけです。アルバムにアップロードしたファイルは、アルバム専用のフォルダーに保存されます。<a class="workflow-map-full" href="/screenshots/album-create-help-workflow-2026-12-18.webp" data-light-href="/screenshots/album-create-help-workflow-2026-12-18.webp" data-dark-href="/screenshots/album-create-help-workflow-2026-12-18-dark.webp">スクリーンショットを原寸大で開く</a>。</figcaption></figure>

## 種類を選ぶ

**新しいアルバム**を選択すると、アルバムの見た目を選ぶダイアログが開きます。**種類を変更**でいつでも変更でき、写真はそのまま残ります。

- **ギャラリー：** すべての写真を日付順にグリッドで表示します。
- **旅行：** ルートの地図と、場所ごとの写真を表示します。位置情報のない写真は、最後の「位置情報なし」にまとめられます。
- **ストーリー：** 大きな写真とキャプションを1日ずつ表示します。オーナーと編集者は、各写真に280文字までのキャプションを付けられます。
- **ボード：** 日付のないアイデアのモザイクで、最後にアップロードしたものが先頭に表示されます。

アルバムごとに専用のフォルダーが作られるため（下記参照）、アルバムの作成にはフォルダーを作成する権限が必要です。

## 手順

1. アルバムで**アルバム**タブを開き、**新しいアルバム**を選択してください。
2. ギャラリー、旅行、ストーリー、ボードのいずれかを選んでください。
3. **名前**（120文字まで）を入力し、必要に応じて説明も入力してください。
4. **ギャラリーを作成**などの作成ボタンを選択すると、アルバムが開きます。
5. ライブラリーから選ぶ場合は**写真を追加**を、このコンピューターから新しい写真をアップロードする場合は**アップロード**を選択してください。
6. ヘッダーの写真の枚数を確認し、写真を1枚開いて意図したものであることを確かめてください。

新しいアルバムは非公開です。ダイアログには**共有するまで、このアルバムはあなただけに表示されます**と表示されます。共有する方法は、[チームやリンクでアルバムを共有する](/files/album-share)をご覧ください。

## アルバムのフォルダー

各アルバムには、「ファイル」の**アルバム**の下にフォルダーがあります。アルバムが非公開の間、フォルダー名は単に「Album」となり、タイトルは表示されません。アルバムを初めて共有すると、フォルダーにアルバムの名前が付きます。

- **写真を追加**では、ファイルが移動やコピーされることはありません。アルバムは、写真が今ある場所を参照します。
- **アップロード**では、新しい写真がアルバムのフォルダーに保存されます。
- このフォルダーは通常のフォルダーです。「ファイル」で**アルバム**フォルダーを開けるメンバーは、アルバム自体が非公開の間でも、そこにアップロードした写真を見られます。非公開にしたい写真は制限付きのフォルダーに置き、そこからアルバムに追加してください。

## 写真を外す

アルバムで写真を選択し、**アルバムから削除**を選んでください。ファイルは「ファイル」に残ります。アルバム専用のフォルダーにある写真は、単に外すことはできません。**このアルバムのフォルダーに保存されています**というダイアログが開き、選んだフォルダーに移動する**このアルバムから移動**か、削除済みに移動する**削除**を選べます。

## アルバムを削除する

アルバムを削除できるのは、アルバムのオーナーだけです。ゴミ箱のアイコンを選択し、**アルバムを削除**を選んでください。**アルバムのフォルダーとファイルを残す**は最初からオンになっているため、写真は削除されません。フォルダーも削除済みに移動したい場合は、このチェックを外してください。アルバムの共有リンクはすべて使えなくなります。

## メンバーが退会した場合

オーナーと管理者には、アルバムタブに**退会したメンバーのアルバム**が表示されます。**引き継ぐ**を選択してアルバムのオーナーになると、名前の変更、共有、削除が再びできるようになります。

## 期待される結果

アルバムには選んだ写真が表示され、各写真は元のフォルダーから開けます。共有するまで、アルバムタブのカードには**このアルバムはあなただけに表示されます**と表示されます。

## 関連ガイド

- [アルバムで写真と動画を見る](/files/album-photos)
- [場所と旅行ごとに写真を見る](/files/album-places)
- [削除したファイルとフォルダーを復元する](/files/restore-deleted)
