---
{
  "articleId": "hc-extension-save-folder",
  "locale": "ja",
  "revision": 1,
  "title": "ブラウザ拡張機能の保存先を選ぶ",
  "summary": "アクセスできるワークスペースとフォルダーを選び、新規フォルダーの作成場所を確認して、非公開の内容をキャプチャーする前に保存先をテストします。",
  "category": "extension",
  "articleSlug": "extension-save-folder",
  "status": "published",
  "lastReviewed": "2026-11-08",
  "verification": "apps/extension/src/entrypoints/popup/components/FolderPicker.tsx、DestinationRow.tsx、state.ts、lib/store/prefs.ts、lib/background/handlers.tsを基に、選択画面のラベル、最近の保存先5件、1時間のキャッシュ、作成先の親フォルダー、キャプチャーごとの保存先の紐付けを確認しました。ローカルリポジトリの証拠のみで、本番環境へのリクエストは行っていません。",
  "related": [
    "hc-extension-connect",
    "hc-extension-save",
    "hc-extension-destination-missing"
  ],
  "keywords": [
    "ブラウザ拡張機能 保存先フォルダー",
    "Saving to 保存先",
    "クラウドストレージ フォルダー 選択",
    "拡張機能 ワークスペース",
    "拡張機能 フォルダー作成"
  ],
  "sourceRevision": 6,
  "sourceHash": "81d9fa0be69670c1890e5c6c3b3cf38929e21384a6099d00556e3c028f355094"
}
---
**Saving to**の行で、新しくブラウザからキャプチャーするたびにアップロード先が決まります。キャプチャー前に保存先を選択してください。後から変更しても、キュー内や完了済みのファイルは移動しません。

<figure class="help-screenshot"><a class="workflow-map-link" href="/screenshots/extension-save-folder-workflow-map-2026-10-14.webp" data-light-href="/screenshots/extension-save-folder-workflow-map-2026-10-14.webp" data-dark-href="/screenshots/extension-save-folder-workflow-map-2026-10-14-dark.webp"><picture class="workflow-map"><source data-theme-source="dark" media="not all" srcset="/screenshots/extension-save-folder-workflow-map-2026-10-14-dark.webp" type="image/webp" /><img src="/screenshots/extension-save-folder-workflow-map-2026-10-14.webp" alt="Saving toの行、ワークスペースの選択、フォルダー検索、選択したdosyaフォルダーへのテストキャプチャーを示す手順図。" width="1200" height="675" loading="lazy" decoding="async" /></picture></a><figcaption><strong>Saving to</strong>を開いてワークスペースとフォルダーを選び、小さなキャプチャーを作成してその場所で見つかることを確認してください。<a class="workflow-map-full" href="/screenshots/extension-save-folder-workflow-map-2026-10-14.webp" data-light-href="/screenshots/extension-save-folder-workflow-map-2026-10-14.webp" data-dark-href="/screenshots/extension-save-folder-workflow-map-2026-10-14-dark.webp">スクリーンショットを原寸で開く</a>。</figcaption></figure>

## 選択画面の表示内容

拡張機能には、接続中のアカウントが利用できる通常のワークスペースが一覧表示されます。Vaultワークスペースは含まれません。通常のワークスペースを複数利用できる場合は、選択欄が表示されます。初回接続時は、フォルダーを選ぶまで、利用可能な最初のワークスペースのルートが保存先になります。

**Recent**には過去に選んだ保存先が新しい順に最大5件表示されます。**Folders**には現在のワークスペースのフォルダー構成が表示されます。**Search folders**では大文字と小文字を区別せずにフォルダー名を検索できます。フォルダーの結果は1時間キャッシュされる場合があるため、別の場所で作成したフォルダーが表示されるまで時間がかかることがあります。

## 手順：既存の保存先を選ぶ

1. ツールバーから**Save to dosya**のポップアップを開き、アカウントのメールアドレスを確認します。
2. **Saving to**の横にあるフォルダーボタンを選択します。
3. ワークスペースの選択欄がある場合は、目的のワークスペースを選びます。
4. **Search folders**に名前の一部を入力するか、**Folders**の一覧から探します。
5. 目的のフォルダーを選択します。選択画面が閉じ、保存先の行が`Workspace / Folder`に変わります。
6. 差し支えのないサンプルをキャプチャーし、**Recent saves**に緑のチェックが付くのを待ちます。完了した行を選び、保存されたファイルを開きます。

<figure class="help-screenshot"><a href="/screenshots/extension-save-controls-2026-10-10-r2.webp"><img src="/screenshots/extension-save-controls-2026-10-10-r2.webp" alt="キャプチャー操作の上に、選択中のワークスペースとフォルダーをSaving toで示すSave to dosyaのポップアップ。" width="360" height="560" loading="lazy" decoding="async" /></a><figcaption><strong>Saving to</strong>の横のパンくずリストは、次のスクリーンショット、選択したテキスト、画像の保存先です。<a href="/screenshots/extension-save-controls-2026-10-10-r2.webp">スクリーンショットを原寸で開く</a>。</figcaption></figure>

## 拡張機能からフォルダーを作成する

**New folder here**に名前を入力し、プラスボタンを選択します。アカウントのワークスペースのロールにフォルダー作成権限が必要です。

作成場所は選んだワークスペースによって異なります。

- 現在の保存先と同じワークスペースのままなら、新規フォルダーは現在の保存先フォルダー内に作成されます。
- 別のワークスペースに切り替えた後は、そのワークスペースのルートに作成されます。

新規フォルダーは直ちに**Saving to**の保存先になります。そのワークスペースのキャッシュが消去され、更新後の一覧に新規フォルダーを表示できるようになります。フォルダーを作成しても、それ以前のキャプチャーは移動しません。

## キュー内の項目の保存先

拡張機能はキャプチャー時にワークスペースとフォルダーを記録します。アップロードの待機中に保存先を切り替えても、既存の行は元のフォルダーにアップロードされます。新しい保存先が使われるのは、その後のキャプチャーのみです。

完了した項目にはファイル名の下にフォルダー名が表示されます。ポップアップには最新の行が最大10件表示されます。すべてのファイルを確認するには、**Open dosya**を使ってください。

## 完了時の状態

保存先のパンくずリストに、選択したワークスペースとフォルダーが表示されます。新しいサンプルはその場所に保存され、変更前にキャプチャーした項目は以前記録されたフォルダーに保存されます。

## フォルダーが表示されない、または使えない場合

**最近作成したフォルダーが表示されない場合。** 選択画面から作成した場合は、作成完了後に選択画面を閉じて開き直してください。別のクライアントで作成した場合、拡張機能のフォルダー構成のキャッシュが最大1時間残ることがあります。

**プラスボタンでフォルダーを作成できない場合。** ロールにフォルダー作成権限があるか確認してください。権限がない場合、サーバーは**You don't have permission to create folders**と返します。オーナーまたは管理者に権限を付与してもらうか、保存先を作成してもらってください。

**テスト行にYou don't have upload permission in this workspaceと表示される場合。** フォルダーが見えるだけでは、ファイルをアップロードする権限は得られません。ワークスペースの管理者にアップロード権限を依頼するか、権限のあるワークスペースを選んでください。

**アップロードにDestination folder not foundと表示される場合。** 選択したフォルダーが削除されたか、ロールから見えなくなったか、何らかの理由で利用できなくなっています。**Saving to**に戻って利用可能なフォルダーを選び、新たにキャプチャーしてください。古い行を再試行しても、記録済みの保存先が使われます。

**接続後に一覧が空の場合。** アカウントのメールアドレスを確認し、通常のワークスペースに所属しているか確認してください。Vaultのみのアカウントには、拡張機能で利用できる保存先がありません。

## 関連ガイド

- [ブラウザから画像、テキスト、スクリーンショットを保存する](/extension/save-from-browser)
- [拡張機能の保存先が見つからない場合](/extension/extension-destination-missing)
- [ファイルとフォルダーをアップロードする](/uploading/files-and-folders)