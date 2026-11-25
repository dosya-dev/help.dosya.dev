---
{
  "articleId": "hc-extension-edit-save-name",
  "locale": "ja",
  "revision": 1,
  "title": "ブラウザから保存した項目の名前を変更する",
  "summary": "拡張機能が生成したファイル名で保存し、完了した項目をdosyaで開いて、拡張子を残したまま名前を変更します。",
  "category": "extension",
  "articleSlug": "extension-edit-save-name",
  "status": "published",
  "lastReviewed": "2026-11-08",
  "verification": "2026-10-14にapps/extension/src/lib/capture/filename.ts、apps/extension/src/entrypoints/popup/components/RecentSaves.tsx、apps/web/src/pages/files.tsx、apps/api/src/pages/api/files/[id]/rename.tsを参照してローカルでコードを確認しました。「ブラウザから保存した項目の名前を変更する」の本番環境での動作は確認していません。この改訂版は公開待ちです。",
  "related": [
    "hc-extension-save",
    "hc-extension-save-folder"
  ],
  "keywords": [
    "拡張機能 保存名を編集",
    "ブラウザ拡張機能 キャプチャーの詳細",
    "dosyaヘルプ",
    "ブラウザからファイルをアップロード"
  ],
  "sourceRevision": 5,
  "sourceHash": "0903815c4e959d07599e1862bb3d3a46e2be8187d5b0f449cf8fcb10dac13038"
}
---
拡張機能にはアップロード前にファイル名を入力する欄がありません。生成された名前で項目を保存し、完了した保存情報をdosyaで開いて名前を変更してください。

<figure class="help-screenshot"><a class="workflow-map-link" href="/screenshots/extension-edit-save-name-help-workflow-2026-10-14.webp" data-light-href="/screenshots/extension-edit-save-name-help-workflow-2026-10-14.webp" data-dark-href="/screenshots/extension-edit-save-name-help-workflow-2026-10-14-dark.webp"><picture class="workflow-map"><source data-theme-source="dark" media="not all" srcset="/screenshots/extension-edit-save-name-help-workflow-2026-10-14-dark.webp" type="image/webp" /><img src="/screenshots/extension-edit-save-name-help-workflow-2026-10-14.webp" alt="生成されたファイル名の使用、完了したファイルIDを開く操作、dosyaでの名前変更、変更後のファイルの確認を示す4つのパネル。" width="1200" height="675" loading="lazy" decoding="async" /></picture></a><figcaption>元の名前は拡張機能が生成します。完了したファイルをdosyaで名前変更し、拡張子、内容、保存場所を確認してください。<a class="workflow-map-full" href="/screenshots/extension-edit-save-name-help-workflow-2026-10-14.webp" data-light-href="/screenshots/extension-edit-save-name-help-workflow-2026-10-14.webp" data-dark-href="/screenshots/extension-edit-save-name-help-workflow-2026-10-14-dark.webp">スクリーンショットを原寸で開く</a>。</figcaption></figure>

## 手順

1. 拡張機能で保存場所を選び、スクリーンショット、選択範囲、ウェブページの画像を1回保存してください。保存前にタイトルを入力する欄はありません。
2. **Recent saves**で生成された名前を確認してください。スクリーンショットにはページタイトルとローカルの日時が含まれ、選択範囲にはページタイトルと`.txt`が使われます。画像には元のファイル名が優先されます。
3. 行に完了のチェックが表示されるまで待ち、行を選択して、該当するファイルをIDからdosyaで開いてください。
4. ファイルの操作メニューを開き、**名前を変更**を選択してください。この操作にはワークスペースの`rename_files`権限が必要です。
5. 適切な拡張子を残して新しい名前を入力し、**名前を変更**ダイアログで確定してください。ウェブアプリに**名前を変更しました**または**名前を変更できませんでした。**と表示されます。
6. ブラウザで新たにキャプチャーせず、ファイルを開き直して新しい名前、拡張子、プレビュー、保存場所を確認してください。

<figure class="help-screenshot"><a href="/screenshots/extension-save-controls-2026-10-10-r2.webp"><img src="/screenshots/extension-save-controls-2026-10-10-r2.webp" alt="ファイル名の入力欄がなく、保存場所とキャプチャー操作が表示されたSave to dosyaのポップアップ。" width="360" height="560" loading="lazy" decoding="async" /></a><figcaption>ポップアップは名前を自動生成するため、アップロード後にdosyaで名前を変更します。<a href="/screenshots/extension-save-controls-2026-10-10-r2.webp">スクリーンショットを原寸で開く</a>。</figcaption></figure>

## 想定される結果

拡張機能でアップロードした元のファイルは1件のままで、**名前を変更**が成功するとdosyaに入力した名前が表示されます。内容と保存場所は変わりません。

**名前を変更**が表示されない場合やAPIから権限エラーが返された場合は、ワークスペースの管理者に`rename_files`権限のあるロールを依頼するか、生成された名前をそのまま使ってください。

## 関連ガイド

- [ブラウザから保存する](/extension/save-from-browser)
- [保存場所フォルダーを選ぶ](/extension/extension-save-folder)
