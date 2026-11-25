---
{
  "articleId": "hc-remove-favourite",
  "locale": "ja",
  "revision": 1,
  "title": "お気に入りから項目を外す",
  "summary": "元のファイルを移動または削除せずに個人用ショートカットをお気に入りから外し、サイドバーと元のファイルの状態を確認します。",
  "category": "files",
  "articleSlug": "remove-favourite",
  "status": "published",
  "lastReviewed": "2026-11-08",
  "verification": "2026-10-14にapps/web/src/components/files-sidebar.tsx、apps/web/src/pages/files.tsx、apps/web/src/components/file-viewer.tsx、apps/mobile/src/player/useFavourite.ts、apps/mobile/src/files/mutations.ts、apps/api/src/pages/api/favourites.tsのコードをローカルで確認しました。本番環境での削除操作は意図的に実行していません。",
  "related": [
    "hc-organize-files",
    "hc-search-files"
  ],
  "keywords": [
    "お気に入りから外す",
    "お気に入りとグループ",
    "dosyaヘルプ",
    "クラウドストレージ",
    "ファイル管理"
  ],
  "sourceRevision": 6,
  "sourceHash": "4675f4ad802a4bd037822ab603b0dfca129e93ac86525afa4522818c100a415d"
}
---
お気に入りから外すと、自分のショートカットの行だけが削除されます。元のファイルはゴミ箱に移動せず、バージョンの削除、共有の取り消し、他のメンバーの一覧への影響もありません。

<figure class="help-screenshot"><a class="workflow-map-link" href="/screenshots/remove-favourite-workflow-map-2026-10-14.webp" data-light-href="/screenshots/remove-favourite-workflow-map-2026-10-14.webp" data-dark-href="/screenshots/remove-favourite-workflow-map-2026-10-14-dark.webp"><picture class="workflow-map"><source data-theme-source="dark" media="not all" srcset="/screenshots/remove-favourite-workflow-map-2026-10-14-dark.webp" type="image/webp" /><img src="/screenshots/remove-favourite-workflow-map-2026-10-14.webp" alt="サイドバーのXまたはファイルの塗りつぶされた星からお気に入りを外し、Files内の元ファイルが変わらず残るまでの流れ。" width="1200" height="675" loading="lazy" decoding="async" /></picture></a><figcaption>個人用の参照を外した後、元のフォルダーに戻り、保存されたファイルが残っていることを確認します。<a class="workflow-map-full" href="/screenshots/remove-favourite-workflow-map-2026-10-14.webp" data-light-href="/screenshots/remove-favourite-workflow-map-2026-10-14.webp" data-dark-href="/screenshots/remove-favourite-workflow-map-2026-10-14-dark.webp">スクリーンショットを原寸で開く</a>。</figcaption></figure>

## 始める前に

- ショートカットを外す操作と内容の削除を区別できるよう、ファイルの元のフォルダーと名前を控えてください。
- ブラウザでは**お気に入り**セクションを展開したままにしてください。行にポインターを合わせるとXボタンが表示され、ツールチップに**お気に入りから外す**と表示されます。
- ファイルの操作メニューには**お気に入りから外す**、グリッドとビューアーの星ボタンには**お気に入りから外す**と表示される場合があります。いずれもそのユーザーのお気に入りの行を外します。

## 手順

1. 次のいずれかの操作を選びます。
   - ブラウザのサイドバーのお気に入りにポインターを合わせ、Xボタンを選択します。
   - ファイルメニューを開き、**お気に入りから外す**を選択します。
   - グリッドまたはビューアーで**お気に入りから外す**と表示された塗りつぶしの星を選択します。
   - モバイルの音声プレーヤーで**お気に入りから外す**をタップします。
2. リクエストの完了を待ちます。ブラウザの操作は成功時のみ表示が更新されます。モバイルプレーヤーはキャッシュされたお気に入りをすぐに外し、リクエストが失敗すると元に戻します。エラーメッセージはブラウザの操作によって異なるため、サイドバーのXと星・メニューのどちらを使ったか控えてください。
3. お気に入りを更新するか開き直し、ショートカットが表示されなくなったことを確認します。
4. 控えたフォルダーに移動してファイルを開きます。名前、容量、現在のバージョン、コメントが残っていることを確認します。

削除エンドポイントは自分のショートカットに対して冪等です。すでに存在しないお気に入りを外しても成功が返り、誤解を招く削除イベントは発生しません。サーバーは常にサインイン中のユーザーに削除を紐付けるため、別のアカウントのお気に入りを外すことはできません。

<figure class="help-screenshot"><a href="/screenshots/organize-create-group-2026-10-12.webp"><img src="/screenshots/organize-create-group-2026-10-12.webp" alt="外したショートカットと残っている元ファイルを比較するためのお気に入り一覧とFilesの整理画面。" width="1160" height="900" loading="lazy" decoding="async" /></a><figcaption>ショートカットは個人のナビゲーション一覧から消えますが、元のファイルは通常のパスで引き続き利用できます。<a href="/screenshots/organize-create-group-2026-10-12.webp">スクリーンショットを原寸で開く</a>。</figcaption></figure>

## 操作後の状態

お気に入り一覧にそのファイルは表示されなくなり、ファイルは元のフォルダーに保存されたままです。ストレージ使用量とワークスペースの権限は変わりません。

元に戻す必要がある破壊的な変更はありません。ショートカットを復元するには、元のファイルを開き、もう一度**お気に入りに追加**を使ってください。

## トラブルシューティング

**サイドバーのXが表示されない場合** お気に入りの行にポインターを合わせるか、ファイルの塗りつぶされた星を使ってください。

**サイドバーのXで「Remove failed.」と表示される場合** 詳細には**お気に入りから外すことができませんでした。**と表示されます。 ショートカットはサイドバーに残ります。ネットワーク接続を復旧し、もう一度Xを使ってください。

**グリッド、メニュー、ビューアーの星で「Something went wrong.」と表示される場合** 詳細には**お気に入りをアップデートできませんでした。**と表示されます。 星は選択されたままです。接続が戻ってから再試行してください。**削除**は内容に対する別の操作です。

**外す前にショートカットが消えた場合** 非表示ルールや、開いていない完全ロックの親フォルダーによってお気に入りから除外されることがあります。保存された参照を変更する前に、許可されたパスからファイルを探すか、アクセスを回復してください。

## 関連ガイド

- [ファイルを整理する](/files/organize-files)
- [ファイルを検索する](/files/search-files)
