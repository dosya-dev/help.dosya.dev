---
{
  "articleId": "hc-favourite-file",
  "locale": "ja",
  "revision": 1,
  "title": "ファイルをお気に入りに追加する",
  "summary": "ファイル画面から個人のお気に入りにショートカットを追加し、表示とワークスペースの制限を確認します。星や一覧が更新されない場合の対処も説明します。",
  "category": "files",
  "articleSlug": "favourite-file",
  "status": "published",
  "lastReviewed": "2026-11-08",
  "verification": "2026-10-14にapps/web/src/pages/files.tsx、apps/web/src/components/files-sidebar.tsx、apps/web/src/components/file-viewer.tsx、apps/mobile/src/files/FileActionsSheet.tsx、apps/mobile/src/files/mutationHooks.ts、apps/api/src/pages/api/favourites.ts、apps/api/src/pages/api/favourites.unit.test.tsを使ってローカルで確認しました。本番サービスでお気に入りの追加は行っていません。",
  "related": [
    "hc-organize-files",
    "hc-search-files"
  ],
  "keywords": [
    "ファイル お気に入り",
    "お気に入り グループ",
    "dosyaヘルプ",
    "クラウドストレージ",
    "ファイル管理"
  ],
  "sourceRevision": 6,
  "sourceHash": "df1f27526bb4c2e639856b3f79965dfc47634b7e889383120035fb4a0f48cf97"
}
---
お気に入りは既存のクラウドファイルを指す個人用の参照です。追加のストレージを消費せず、ファイルも移動しません。他のワークスペースメンバーにも共有されません。

<figure class="help-screenshot"><a class="workflow-map-link" href="/screenshots/favourite-file-workflow-map-2026-10-14.webp" data-light-href="/screenshots/favourite-file-workflow-map-2026-10-14.webp" data-dark-href="/screenshots/favourite-file-workflow-map-2026-10-14-dark.webp"><picture class="workflow-map"><source data-theme-source="dark" media="not all" srcset="/screenshots/favourite-file-workflow-map-2026-10-14-dark.webp" type="image/webp" /><img src="/screenshots/favourite-file-workflow-map-2026-10-14.webp" alt="ファイルの操作メニュー、お気に入りへの追加、塗りつぶされた星、サイドバーのショートカットを示す流れ。" width="1200" height="675" loading="lazy" decoding="async" /></picture></a><figcaption>ファイル自体から参照を追加し、塗りつぶされた星と個人用サイドバーの項目を確認してください。<a class="workflow-map-full" href="/screenshots/favourite-file-workflow-map-2026-10-14.webp" data-light-href="/screenshots/favourite-file-workflow-map-2026-10-14.webp" data-dark-href="/screenshots/favourite-file-workflow-map-2026-10-14-dark.webp">スクリーンショットを原寸大で開く</a>。</figcaption></figure>

## はじめる前に

- 目的のワークスペースを選択し、**ファイル**を開いてください。
- ロールに**ファイルへのアクセス**が必要です。1つのフォルダーに範囲が制限されたメンバーはお気に入りを利用できず、別のワークスペースに固定されたAPIキーは拒否されます。
- 削除されておらず表示可能なファイルを探してください。自分に非表示のファイルは「File not found」を返し、ロックを解除していない完全ロックのフォルダー内のファイルは「folder_locked」を返します。

## 手順

1. ブラウザでファイルの操作メニューを開き、**お気に入りに追加**を選択してください。グリッドのタイルやファイルビューアーの星ボタンも使えます。
2. モバイル版ではファイルの操作シートを開き、**お気に入りに追加**をタップしてください。音声プレーヤーでは同じ個人用参照に**お気に入りに追加**というアクセシビリティラベルを使います。
3. リクエストの完了を待ってください。ブラウザはサーバーが追加を受け付けた後に星を塗りつぶします。モバイル版は成功後にファイル一覧とお気に入りのクエリを更新します。
4. ブラウザの左サイドバーで**お気に入り**を展開し、ファイル名を探してください。モバイル版では**設定 → お気に入り**を開いてください。
5. 項目を開き、同じファイルID、名前、ワークスペース内の場所につながることを確認してください。

APIはユーザーとファイルの組み合わせにつきお気に入り行を1件だけ許可します。重複リクエストにはステータス409と「Already in favourites」が返されます。通常のクライアントでは成功後に操作項目が削除側に切り替わり、通常の操作では2回目の追加を防ぎます。

<figure class="help-screenshot"><a href="/screenshots/organize-create-group-2026-10-12.webp"><img src="/screenshots/organize-create-group-2026-10-12.webp" alt="お気に入りに追加したファイルが個人のFavouritesの見出しに表示されるファイル整理サイドバー。" width="1160" height="900" loading="lazy" decoding="async" /></a><figcaption>お気に入りの項目は元のデータを開きます。ファイルのコピーや新しい保存場所ではありません。<a href="/screenshots/organize-create-group-2026-10-12.webp">スクリーンショットを原寸大で開く</a>。</figcaption></figure>

## 操作後の状態

選択したファイルの星が塗りつぶされ、個人のお気に入り一覧に表示されます。フォルダーのパス、データ、バージョン、共有状態、コメント、ストレージ使用量は変わりません。

後からそのファイルが自分に非表示になった場合や、ロックを解除していない完全ロックのフォルダー内に置かれた場合、dosyaは保存済みのお気に入り行を削除せず、一覧からショートカットを除外します。アクセスが戻ると再び表示されることがあります。

## トラブルシューティング

**星が見当たりません。** フォルダーやゴミ箱内の項目ではなく、削除されていないファイルを開いてください。ブラウザの操作メニューからファイルをお気に入りに追加できます。

**お気に入りをアップデートできませんでした。**という通知が表示された場合、ブラウザは以前の状態を維持します。接続、ワークスペースのメンバー資格、ファイル画面へのアクセス、上位フォルダーのロックを確認して、一度再試行してください。

**サイドバーが変わりません。** ファイル画面を更新するか、ワークスペースを一度切り替えて戻してください。ページとサイドバーの状態は別々に管理され、リクエストが成功した後に同期します。

## 関連ガイド

- [ファイルを整理する](/files/organize-files)
- [ファイルを検索する](/files/search-files)
