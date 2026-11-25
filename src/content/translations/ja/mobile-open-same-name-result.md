---
{
  "articleId": "hc-mobile-open-same-name-result",
  "locale": "ja",
  "revision": 1,
  "title": "モバイル検索で同名の結果を安全に開く",
  "summary": "フォルダーのパスが表示されないことを踏まえ、ワークスペース、容量、日付、プレビュー、詳細を使ってモバイル検索の同名の結果を見分けます。",
  "category": "files",
  "articleSlug": "mobile-open-same-name-result",
  "status": "published",
  "lastReviewed": "2026-11-08",
  "verification": "2026-10-14にapps/mobile/app/search.tsx、apps/mobile/src/files/search-view.ts、apps/mobile/src/files/FileRow.tsx、apps/mobile/app/(tabs)/(files)/file/[id].tsx、apps/mobile/src/viewer/viewerModel.tsのコードをローカルで確認しました。本番環境での動作は検証していません。この改訂は公開待ちです。",
  "related": [
    "hc-mobile-browse",
    "hc-mobile-switch-account"
  ],
  "keywords": [
    "モバイル 同名 検索結果を開く",
    "モバイルのナビゲーションと検索の詳細",
    "dosyaヘルプ",
    "クラウドストレージ"
  ],
  "sourceRevision": 5,
  "sourceHash": "f5e9699c6c3619e1373b0df48a7db897b15114ae4dd5c22ce60343ff2f2399ed"
}
---
モバイル検索の対象はアクティブなワークスペースです。ファイルの行にはファイル名、容量、追加日、ロックと共有の表示がありますが、保存先フォルダーのパスは表示されません。

<figure class="help-screenshot"><a class="workflow-map-link" href="/screenshots/mobile-open-same-name-result-help-workflow-2026-10-14.webp" data-light-href="/screenshots/mobile-open-same-name-result-help-workflow-2026-10-14.webp" data-dark-href="/screenshots/mobile-open-same-name-result-help-workflow-2026-10-14-dark.webp"><picture class="workflow-map"><source data-theme-source="dark" media="not all" srcset="/screenshots/mobile-open-same-name-result-help-workflow-2026-10-14-dark.webp" type="image/webp" /><img src="/screenshots/mobile-open-same-name-result-help-workflow-2026-10-14.webp" alt="アクティブなワークスペースの確認、Filesでの絞り込みと並べ替え、容量と日付の比較、プレビューの確認、展開したファイル詳細を示す同名検索の手順図。" width="1200" height="675" loading="lazy" decoding="async" /></picture></a><figcaption>同名検索の手順：ワークスペースを確認し、**Files**に絞り込みます。候補を並べ替え、容量と日付を比較し、プレビューと詳細を調べてから操作してください。<a class="workflow-map-full" href="/screenshots/mobile-open-same-name-result-help-workflow-2026-10-14.webp" data-light-href="/screenshots/mobile-open-same-name-result-help-workflow-2026-10-14.webp" data-dark-href="/screenshots/mobile-open-same-name-result-help-workflow-2026-10-14-dark.webp">スクリーンショットを原寸で開く</a>。</figcaption></figure>

並べ替えはアプリ内で取得した検索結果のページに適用されます。**名前（A-Z）**、**名前（Z-A）**、**新しい順**、**古い順**から選べます。**すべて**タブではフォルダーがファイルより先に表示されます。

## 手順

1. **検索**を開く前に、ヘッダーでワークスペースを確認してください。
2. 結果を絞り込めるだけのファイル名を入力し、**ファイル**タブを選んでください。
3. 追加日が最もわかりやすい判断材料になる場合は、**新しい順**または**古い順**を使ってください。
4. 同名の各行の容量、日付、ロックアイコン、有効なリンクのアイコンを比較してください。
5. 候補を1件開いてプレビューを調べ、**ファイルの詳細**を展開してください。種類、タイムスタンプ、アップロード者、リージョン、バージョン、リンク、拡張子が表示される場合は確認してください。
6. 検索に戻って内容が一致するまで繰り返してください。一致を確認してから保存、共有、名前の変更、移動、ゴミ箱への移動を行ってください。

### モバイル検索の結果に表示されない情報

検索結果の行にも展開したファイル詳細にも、親フォルダーのパスは表示されません。**保存場所**はストレージリージョンの都市であり、フォルダーではありません。フォルダーの場所が決め手になる場合は、わかっているフォルダー階層から探すか、その情報を表示する別のdosyaクライアントを使ってください。

検索結果を直接開いた場合は、フォルダーのビューアーにある隣接ファイルの一覧もありません。そのため、同じフォルダー内の近くのファイルをスワイプして比較する方法は信頼できません。

### エラーと古い手がかり

有効な共有リンクのアイコンでは内容を識別できません。ファイルに1件以上のリンクがあることを示すだけです。バージョン番号はバージョン1より大きい場合のみ表示され、変更日時は追加日時と異なる場合のみ表示されます。プレビューできない場合は**再試行**が表示されますが、同名ファイルが目的のものではない証拠とは見なさないでください。

## 期待される結果

操作するファイルの内容と確認可能なメタデータが、確認済みのワークスペース内で目的のものと一致します。モバイルではフォルダーパスが表示されず候補を見分けられない場合は、操作を止めてフォルダー階層から確認してください。

## 関連ガイド

- [モバイルでファイルを閲覧](/files/mobile-browse-files)
- [モバイルアカウントを切り替え](/account/mobile-switch-account)
