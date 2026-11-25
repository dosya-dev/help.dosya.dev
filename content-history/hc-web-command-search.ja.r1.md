---
{
  "articleId": "hc-web-command-search",
  "locale": "ja",
  "revision": 1,
  "title": "Command-KまたはCtrl-Kでdosyaを検索する",
  "summary": "キーボードから全体検索を開き、ファイル、設定、連携、ヘルプを探します。ワークスペースを確認しながら、適切な結果グループを選びます。",
  "category": "files",
  "articleSlug": "search-with-command-k",
  "status": "published",
  "lastReviewed": "2026-11-09",
  "verification": "2026-10-15にapps/web/src/components/layout/global-search.tsxと現行のコンポーネントテストで、ショートカット、ファイル検索の2文字以上の条件、結果数の上限、キーボード操作、ワークスペース切り替え時のリセット、最近使った項目、ヘルプセンターへのリンクを確認しました。本番環境で検索は行っていません。",
  "related": [
    "hc-search-files",
    "hc-search-exact-file-name",
    "hc-navigate-web-app",
    "hc-image-editor"
  ],
  "keywords": [
    "Command K 検索",
    "Ctrl K 検索",
    "dosya 全体検索",
    "クラウド ファイル 検索",
    "設定 検索",
    "ヘルプセンター 検索"
  ],
  "sourceRevision": 1,
  "sourceHash": "8cb89d908cbeefd66c66894c07d8836be8d74c1e4b2ea5a1912e7511718ce973"
}
---
ヘッダーの大きな**ファイル、設定、連携、ヘルプを検索**欄がdosyaの全体検索です。macOSでは**Command-K**、WindowsとLinuxでは**Ctrl-K**を押すと、この欄にフォーカスが移ります。別の入力欄にフォーカスがない場合は`/`でも同じ欄を開けます。

全体検索には、移動先、連携、ヘルプ記事に加え、使用中のワークスペースのファイルやフォルダーの一致結果が表示されます。現在のファイル画面を絞り込む小さな**ファイルを検索…**とは異なります。

<figure class="help-screenshot"><a class="workflow-map-link" href="/screenshots/web-command-search-workflow-map-2026-10-15.webp" data-light-href="/screenshots/web-command-search-workflow-map-2026-10-15.webp" data-dark-href="/screenshots/web-command-search-workflow-map-2026-10-15-dark.webp"><picture class="workflow-map"><source data-theme-source="dark" media="not all" srcset="/screenshots/web-command-search-workflow-map-2026-10-15-dark.webp" type="image/webp" /><img src="/screenshots/web-command-search-workflow-map-2026-10-15.webp" alt="ショートカットで全体検索を開き、検索語を入力して結果グループを選び、移動先を確認するキーボード操作の手順図。" width="1200" height="675" loading="lazy" decoding="async" /></picture></a><figcaption>キーボードからヘッダーの検索を開き、結果グループを見分け、ファイルを開く前に使用中のワークスペースを確認します。<a class="workflow-map-full" href="/screenshots/web-command-search-workflow-map-2026-10-15.webp" data-light-href="/screenshots/web-command-search-workflow-map-2026-10-15.webp" data-dark-href="/screenshots/web-command-search-workflow-map-2026-10-15-dark.webp">スクリーンショットを原寸で開く</a>。</figcaption></figure>

## 手順：キーボードから検索する

1. ファイルやフォルダーを探す場合は、使用中のワークスペースを確認します。ファイルの結果はそのワークスペースから取得されます。
2. **Command-K**または**Ctrl-K**を押します。`/`は、入力欄やリッチテキストエディターにフォーカスがない場合だけ使えます。
3. **2文字以上**入力すると、ファイルとフォルダーの検索リクエストが始まります。入力を止めてから250ミリ秒待って送信されます。
4. 結果の見出し**ファイルとフォルダー**、**移動先**、**連携**、**ヘルプ**を確認します。一致度の高い移動先が先頭で選択された状態になる場合があります。
5. 下矢印または上矢印で移動してEnterを押すか、ポインターで行を選びます。短い一覧では足りない場合は、ファイルまたはヘルプの横にある**すべて表示**を選びます。
6. 移動後に、移動先、ワークスペース、フォルダー、またはヘルプセンターのアドレスを確認します。結果を開かずに一覧を閉じるには**Escape**を押します。

## 検索結果の動作

短い一覧にはファイルが最大5件、フォルダーが最大3件表示されます。ファイルの横の**すべて表示**を選ぶと、同じ検索語を使った検索ページ全体が開きます。ヘルプの結果は別のブラウザタブでhelp.dosya.devを開き、ヘルプの横の**すべて表示**ではヘルプセンターの一致結果の一覧が開きます。

検索語が空の場合、この欄にはサインイン中のユーザーと使用中のワークスペースに対応する、ヘルプ以外の最近の移動先が表示されます。ファイル、フォルダー、設定、連携を選ぶと最近使った項目に記録されます。ヘルプ記事は記録されません。

行が選択されていない状態でEnterを押すと、検索語を使って`/search`が開きます。一致度の高い結果があらかじめ選択されている場合は、その結果が開きます。矢印キーは末尾から先頭、先頭から末尾へ循環します。

ワークスペースを切り替えると、検索語が消去され、メニューが閉じ、以前のファイル結果が削除され、処理中のリクエストが無効になります。これにより、前のワークスペースから遅れて届いた結果が新しいワークスペースに表示されるのを防ぎます。

## 操作後の確認

ショートカットで全体検索にフォーカスが移り、一覧が目的別に結果を分けて表示します。選択した結果が、正しいワークスペースまたは別タブのヘルプセンターで開きます。

## うまくいかないとき

**1文字ではファイルが見つからない場合：** 2文字以上入力してください。固定の移動先はそれより早く表示される場合がありますが、ファイル検索APIは2文字未満では実行されません。

**文章の編集中にショートカットで検索を開けない場合：** リッチテキスト欄ではCommand-KとCtrl-Kがその欄のリンク操作に使われます。エディターの外をクリックするか、ヘッダーの検索欄を直接選んでください。

**「ファイルを検索できませんでした。」と表示された場合：** 設定、連携、ローカルで読み込んだヘルプの結果は表示される場合があります。接続を確認して再試行し、ワークスペースの検索リクエストが引き続き失敗する場合はファイルの検索ページ全体を使ってください。

**見覚えのあるファイルが見つからない場合：** まずワークスペースを確認します。全体検索のファイル結果にはメンバーシップと表示制限が適用され、すべてのワークスペースの非公開コンテンツがまとめて表示されることはありません。

**Enterで検索ページ全体ではなく別のページが開いた場合：** 一致度の高い先頭の結果が選択されています。下矢印で別の行に移る、**すべて表示**をクリックする、または検索語を絞り込んでください。

## 関連ガイド

- [正しいワークスペースでファイルを検索する](/files/search-files)
- [ファイル名を正確に指定して検索する](/files/search-exact-file-name)
- [Webアプリの使い方](/account/navigate-web-app)
- [Webアプリで画像を編集する](/files/edit-image)
