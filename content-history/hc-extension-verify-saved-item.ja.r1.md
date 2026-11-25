---
{
  "articleId": "hc-extension-verify-saved-item",
  "locale": "ja",
  "revision": 1,
  "title": "拡張機能で保存したファイルをdosyaで確認する",
  "summary": "完了したRecent savesの行から正確なファイルIDで開き、生成された名前、保存先、形式、内容を確認します。",
  "category": "extension",
  "articleSlug": "extension-verify-saved-item",
  "status": "published",
  "lastReviewed": "2026-11-09",
  "verification": "2026-10-14にapps/extension/src/entrypoints/popup/components/RecentSaves.tsx、apps/extension/src/lib/background/handlers.ts、apps/extension/src/lib/store/items.ts、apps/extension/src/lib/capture/selection.tsのローカルコードを確認しました。本番環境での動作は検証していません。この改訂版は公開待ちです。",
  "related": [
    "hc-extension-save",
    "hc-extension-save-folder"
  ],
  "keywords": [
    "拡張機能 保存 確認",
    "拡張機能 ブラウザ",
    "dosyaヘルプ",
    "ブラウザ アップロード"
  ],
  "sourceRevision": 5,
  "sourceHash": "c129ddfe8645624a268e195e75f53a1a0bbdd03e92b305545f2b8ac6f03752bd"
}
---
完了した**Recent saves**の行からは、アップロード時に返されたファイルIDでdosyaのファイルを直接開けます。拡張機能で保存を確認する最も確かな方法です。

<figure class="help-screenshot"><a class="workflow-map-link" href="/screenshots/extension-verify-saved-item-help-workflow-2026-10-14.webp" data-light-href="/screenshots/extension-verify-saved-item-help-workflow-2026-10-14.webp" data-dark-href="/screenshots/extension-verify-saved-item-help-workflow-2026-10-14-dark.webp"><picture class="workflow-map"><source data-theme-source="dark" media="not all" srcset="/screenshots/extension-verify-saved-item-help-workflow-2026-10-14-dark.webp" type="image/webp" /><img src="/screenshots/extension-verify-saved-item-help-workflow-2026-10-14.webp" alt="完了した行を探し、正確なファイルIDで開き、画像を比較してから共有する4つのパネル。" width="1200" height="675" loading="lazy" decoding="async" /></picture></a><figcaption>リンクをコピーしたりファイルを利用したりする前に、完了したRecent savesの行から保存内容を確認します。<a class="workflow-map-full" href="/screenshots/extension-verify-saved-item-help-workflow-2026-10-14.webp" data-light-href="/screenshots/extension-verify-saved-item-help-workflow-2026-10-14.webp" data-dark-href="/screenshots/extension-verify-saved-item-help-workflow-2026-10-14-dark.webp">スクリーンショットを原寸で開く</a>。</figcaption></figure>

## 手順

1. ポップアップを開き、**Recent saves**で目的のファイル名を探します。完了した行には再試行のメッセージではなく、緑色のチェックが表示されます。
2. フォルダー名と保存からの経過時間を確認し、行の本体を選択します。dosyaでそのファイルを指定する`app.dosya.dev/files?view=<fileId>`が開きます。
3. 保存先と生成されたファイル名を確認します。スクリーンショットは`.png`、選択範囲は`.txt`で終わります。Webページの画像には、元の形式または推定された形式が使われます。
4. スクリーンショットの場合は、保存された画像をキャプチャー時の表示領域と比較します。PNGには元のURLが別途記録されません。
5. 選択範囲の場合は、`Title:`、`Source:`、区切りの空行、選択したテキストを確認します。画像の場合は、実際に保存された画像のサイズと内容を比較します。
6. すべて一致していればファイルを保持します。**Copy link**は確認後に使ってください。共有リンクの作成やコピーでは、保存されたデータの内容は検証されません。

<figure class="help-screenshot"><a href="/screenshots/extension-save-controls-2026-10-10-r2.webp"><img src="/screenshots/extension-save-controls-2026-10-10-r2.webp" alt="Save to dosyaのRecent savesに完了したアップロードと保存先が表示されたポップアップ。" width="360" height="560" loading="lazy" decoding="async" /></a><figcaption>完了した行はファイルをIDで開くため、同じ名前や生成された名前のファイルを区別できます。<a href="/screenshots/extension-save-controls-2026-10-10-r2.webp">スクリーンショットを原寸で開く</a>。</figcaption></figure>

## 完了後の状態

完了した行から、名前、形式、フォルダー、内容がキャプチャー方法と一致するファイルが1件開きます。ファイルIDを指定したリンクがアップロードの確認に役立ちます。

ポップアップには最新の10件だけが表示されます。ローカルの項目記録は30日間保持されますが、失敗した行に添付されたデータは7日後に削除されます。

## 関連ガイド

- [ブラウザから保存する](/extension/save-from-browser)
- [保存先フォルダーを選ぶ](/extension/extension-save-folder)