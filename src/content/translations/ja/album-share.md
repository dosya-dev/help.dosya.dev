---
{
  "articleId": "hc-album-share",
  "locale": "ja",
  "revision": 1,
  "title": "チームやリンクでアルバムを共有する",
  "summary": "ワークスペースのメンバーにアルバムの閲覧者、投稿者、エディターのアクセス権を付与するか、パスワード、有効期限、コメント付きの公開アルバムリンクを送ります。",
  "category": "files",
  "articleSlug": "album-share",
  "status": "published",
  "lastReviewed": "2026-12-18",
  "verification": "2026-12-18にapps/web/src/pages/album/{layout,onboarding,albums,album-detail,photos,archive,people,places,place-trip,search-place,memories-settings}.tsx、apps/web/src/components/album/*、apps/web/src/components/files-sidebar.tsx、apps/web/src/lib/live-photos.ts、apps/web/src/i18n/messages/en.json、apps/api/src/lib/album/{gate,home-folder,search}.ts、apps/api/src/lib/album/memories/{build,curate}.ts、apps/api/src/lib/album/links/limits.ts、apps/api/src/lib/library/kinds.ts、apps/api/src/pages/api/albums/*、apps/api/src/pages/api/photos/archive.ts、apps/mobile/app/album/*、apps/desktop/src/renderer/pages/album/AlbumLayout.tsxを照合してローカルで確認しました。訪問者が見る公開アルバムページとコメントのメール通知のタイミングは、本番環境では確認していません。",
  "related": [
    "hc-album-create",
    "hc-password-link",
    "hc-link-expiry",
    "hc-revoke-link"
  ],
  "keywords": [
    "アルバムを共有",
    "アルバムのリンク",
    "家族と写真を共有",
    "アルバムの権限",
    "投稿者",
    "アルバムのコメント",
    "アルバムのリンクを無効化"
  ],
  "sourceRevision": 1,
  "sourceHash": "0547652e9e064569fdc384a0ef71121d3b97e9312cf3c3eb76ec83382a9f4ac3"
}
---
アルバムの共有方法は2つあります。ワークスペースのメンバーにはアルバムのロールを付与でき、メンバーは**自分に共有されたスペース**でアルバムを見つけられます。ワークスペースでリンクがオンになっている場合は、ワークスペース外の人もリンクからアルバムを開けます。

<figure class="help-screenshot"><a class="workflow-map-link" href="/screenshots/album-share-help-workflow-2026-12-18.webp" data-light-href="/screenshots/album-share-help-workflow-2026-12-18.webp" data-dark-href="/screenshots/album-share-help-workflow-2026-12-18-dark.webp"><picture class="workflow-map"><source data-theme-source="dark" media="not all" srcset="/screenshots/album-share-help-workflow-2026-12-18-dark.webp" type="image/webp" /><img src="/screenshots/album-share-help-workflow-2026-12-18.webp" alt="4つの図で、アルバムで共有を開くこと、メンバーとロールを選ぶこと、リンクを作成すること、アクセスできる人を確認することを示しています。" width="1200" height="675" loading="lazy" decoding="async" /></picture></a><figcaption>メンバーはdosyaの中でアルバムを見られます。リンクを使えば、ワークスペース外の人も閲覧できます。<a class="workflow-map-full" href="/screenshots/album-share-help-workflow-2026-12-18.webp" data-light-href="/screenshots/album-share-help-workflow-2026-12-18.webp" data-dark-href="/screenshots/album-share-help-workflow-2026-12-18-dark.webp">スクリーンショットを原寸大で開く</a>。</figcaption></figure>

## メンバーのロール

- **閲覧者：** アルバムとその写真を見られます。
- **投稿者：** さらに、写真の追加とアルバムへのアップロードができます。
- **エディター：** さらに、名前の変更、種類の変更、写真を外すこと、キャプションの入力、共有ができます。

アルバムを削除できるのはオーナーだけです。ワークスペースのオーナーと管理者にも、ほかのメンバーの非公開アルバムは表示されません。見せるには共有するしかありません。

## 手順

1. アルバムを開き、**共有**を選択してください。アルバムのオーナーかエディターである必要があります。
2. すべてのメンバーと共有する場合は**このワークスペースの全員**をオンにし、特定のメンバーと共有する場合はそのメンバーにチェックを入れてください。
3. 各メンバーに**閲覧者**、**投稿者**、**エディター**のいずれかのロールを付与してください。
4. 保存し、アルバムのカードを確認してください。「共有中」と人数が表示されます。
5. 共有した相手の1人に、**アルバム**を開いて**自分に共有されたスペース**を選択してもらってください。
6. 相手に意図したロールでアルバムが表示されていることを確認してください。たとえば、閲覧者には**写真を追加**ボタンが表示されません。

アルバムは最大100件の相手と共有できます。自分のロールではメンバーリストを表示できない場合はダイアログにその旨が表示されますが、ワークスペースの全員との共有は引き続きできます。

## リンクで共有する

ワークスペースでアルバムのリンクが許可されている場合、共有リンクを作成できるオーナーとエディターには、アルバムの**⋯**メニューに**リンクで共有…**が表示されます。**このアルバムをリンクで共有**ダイアログでは、次を選べます。

- **ダウンロードを許可**または**閲覧のみ**
- **パスワード**と、1時間から90日まで、または無期限の**有効期限**
- **ダウンロード回数の制限**
- **写真のメタデータを削除**。最初からオンになっており、ダウンロードされるファイルからカメラと位置の情報を取り除きます。
- **場所を表示**。メタデータの削除がオフの場合に使えます。
- 訪問者からの**コメント**と**ハート**、および**新しいコメントを通知**

各リンクには**リンクをコピー**、**QRコード**、**リンクを無効化**があります。無効化したリンクは二度と使えません。1つのアルバムには同時に20件までリンクを作成できます。**リンクのアクティビティ**にはコメントが一覧表示されます。**訪問者をブロック**を使うと、その訪問者に知らせることなく、そのコメントをほかの全員から非表示にできます。コメントのメールは、アルバムごとに1時間に1回までしか届きません。

アルバムのフォルダーが削除済みにある間は、フォルダーが復元されるまでリンクが一時停止します。

## 期待される結果

選んだ相手には適切な操作が付いたアルバムが表示され、リンクは設定したパスワードがある場合にのみ、設定した有効期限まで開けます。

## 関連ガイド

- [アルバムを作成して管理する](/files/album-create)
- [共有リンクを無効化する](/sharing/revoke-link)
