---
{
  "articleId": "hc-mobile-search-correct-scope",
  "locale": "ja",
  "revision": 1,
  "title": "モバイルで正しい範囲を検索する",
  "summary": "モバイルで使用中のワークスペースを検索し、ファイルとフォルダーを絞り込んで、端末上で4種類の並べ替えから選びます。検索は開いていたフォルダー内だけに限定されません。",
  "category": "files",
  "articleSlug": "mobile-search-correct-scope",
  "status": "published",
  "lastReviewed": "2026-11-08",
  "verification": "2026-10-14にapps/mobile/app/search.tsx、apps/mobile/src/files/search-view.ts、apps/mobile/src/files/api.ts、apps/api/src/lib/listing/file-search-core.tsと照合し、ローカルでソースを確認しました。本番環境での動作は試しておらず、このリビジョンは公開待ちです。",
  "related": [
    "hc-mobile-browse",
    "hc-mobile-switch-account"
  ],
  "keywords": [
    "モバイル 検索 範囲",
    "モバイル ナビゲーション 検索の詳細",
    "dosyaヘルプ",
    "クラウドストレージ"
  ],
  "sourceRevision": 5,
  "sourceHash": "ac9d29a50e13e4fb0d1ae993a55abf95d3ca5266d0b1d3ae8e155e61734987d0"
}
---
モバイルの**検索**は使用中のワークスペースを検索します。検索前に開いていたフォルダーだけに限定されないため、正しいワークスペースを選ぶことで検索範囲を指定します。

<figure class="help-screenshot"><a class="workflow-map-link" href="/screenshots/mobile-search-correct-scope-help-workflow-2026-10-14.webp" data-light-href="/screenshots/mobile-search-correct-scope-help-workflow-2026-10-14.webp" data-dark-href="/screenshots/mobile-search-correct-scope-help-workflow-2026-10-14-dark.webp"><picture class="workflow-map"><source data-theme-source="dark" media="not all" srcset="/screenshots/mobile-search-correct-scope-help-workflow-2026-10-14-dark.webp" type="image/webp" /><img src="/screenshots/mobile-search-correct-scope-help-workflow-2026-10-14.webp" alt="モバイルの検索範囲を確認する手順図。ワークスペースを確認し、ファイル名またはフォルダー名を入力してAll、Files、Foldersで絞り込み、行の詳細を確認してから結果を開きます。" width="1200" height="675" loading="lazy" decoding="async" /></picture></a><figcaption>モバイルの検索範囲を確認する手順です。ワークスペースを確認し、ファイル名またはフォルダー名を入力してAll、Files、Foldersで絞り込み、行の詳細を確認してから結果を開きます。<a class="workflow-map-full" href="/screenshots/mobile-search-correct-scope-help-workflow-2026-10-14.webp" data-light-href="/screenshots/mobile-search-correct-scope-help-workflow-2026-10-14.webp" data-dark-href="/screenshots/mobile-search-correct-scope-help-workflow-2026-10-14-dark.webp">スクリーンショットを原寸で開く</a>。</figcaption></figure>

画面には**すべて**、**ファイル**、**フォルダー**があります。並べ替え画面には**名前（A-Z）**、**名前（Z-A）**、**新しい順**、**古い順**があり、取得した結果ページに適用されます。フォルダーはファイルより上に表示されます。APIは名前の部分一致で検索し、メンバーシップ、ファイルアクセス、非表示項目、上位フォルダーのロック、アクセスを制限されたフォルダーのルールを適用します。

## 手順

1. モバイルのメインタブに戻り、**検索**を開く前にヘッダーのワークスペース名を確認してください。
2. **ファイルとフォルダーを検索**にファイル名またはフォルダー名の特徴的な部分を入力してください。
3. ファイルとフォルダーが混在する**すべて**一覧で分かりにくい場合は、**ファイル**または**フォルダー**を選択してください。
4. **検索結果を並べ替え**を開き、表示された4種類の順序から1つ選んで現在の結果ページに適用してください。
5. 開く前に結果の名前と行のメタデータを確認してください。モバイルの結果にはフォルダーのパンくずリスト全体は表示されません。
6. 項目がない場合は、その項目が属するワークスペースに切り替えて再検索してください。タブや並べ替え順を変えてもワークスペースの検索範囲は広がりません。

フォルダーにアクセス範囲が限定されたメンバーには、検索がワークスペース全体を対象としていても許可されたフォルダー階層のみが表示されます。非表示の子項目やロックされた上位フォルダー内の項目は、現在の閲覧者に表示が許可されていない限り表示されません。モバイル検索にはフォルダー範囲を指定する別のチップはありません。

## 確認できる結果

結果はモバイルのヘッダーに表示されたワークスペースから取得され、メンバーがアクセスできるフォルダー階層に従います。タブと並べ替えは取得したページを見やすくするもので、検索対象が別のワークスペースや直前に開いていたフォルダーだけに変わるわけではありません。

## 関連ガイド

- [モバイルでファイルを閲覧する](/files/mobile-browse-files)
- [モバイルのアカウントを切り替える](/account/mobile-switch-account)
