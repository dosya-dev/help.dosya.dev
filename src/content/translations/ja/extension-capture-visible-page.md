---
{
  "articleId": "hc-extension-capture-visible-page",
  "locale": "ja",
  "revision": 2,
  "title": "拡張機能で表示中の画面をキャプチャ",
  "summary": "ブラウザの表示範囲をキャプチャし、50 MiBを超えたときに再開可能なアップロードを求めるエラーを確認し、完成したPNGをRecent savesから安全に確認します。",
  "category": "extension",
  "articleSlug": "extension-capture-visible-page",
  "status": "published",
  "lastReviewed": "2026-11-08",
  "verification": "2026-10-14にapps/extension/src/entrypoints/popup/components/Actions.tsx、apps/extension/src/lib/background/handlers.ts、apps/extension/src/lib/capture/screenshot.ts、apps/extension/src/lib/capture/filename.ts、apps/extension/src/lib/config.ts、apps/extension/src/entrypoints/background.ts、apps/api/src/pages/api/upload/file.tsのソースをローカルで確認しました。「拡張機能で表示中の画面をキャプチャ」の本番環境での動作は検証していません。この改訂版は公開待ちです。",
  "related": [
    "hc-extension-save",
    "hc-extension-save-folder"
  ],
  "keywords": [
    "拡張機能 表示中の画面をキャプチャ",
    "ブラウザ拡張機能のキャプチャ詳細",
    "dosyaヘルプ",
    "ブラウザからファイルをアップロード"
  ],
  "sourceRevision": 5,
  "sourceHash": "2dfa8bd9f4f17e039104da1de783b5621a53f1e6c4ed1f13785ff39552dcd2c6"
}
---
表示中の画面のキャプチャでは、**Save visible screenshot**を選択した瞬間のブラウザの表示範囲がそのまま記録されます。拡張機能はPNGをすぐにキューに追加するため、保存を始める前に画面を整えてください。

<figure class="help-screenshot"><a class="workflow-map-link" href="/screenshots/extension-capture-visible-page-help-workflow-2026-10-14.webp" data-light-href="/screenshots/extension-capture-visible-page-help-workflow-2026-10-14.webp" data-dark-href="/screenshots/extension-capture-visible-page-help-workflow-2026-10-14-dark.webp"><picture class="workflow-map"><source data-theme-source="dark" media="not all" srcset="/screenshots/extension-capture-visible-page-help-workflow-2026-10-14-dark.webp" type="image/webp" /><img src="/screenshots/extension-capture-visible-page-help-workflow-2026-10-14.webp" alt="4つのパネルで、表示範囲の準備、Saving toの確認、Save visible screenshotの選択、50 MiB超のファイルに対して再開可能なアップロードを求めるエラーの確認を示しています。" width="1200" height="675" loading="lazy" decoding="async" /></picture></a><figcaption>表示範囲と保存先を準備し、1回キャプチャして、サイズ超過による一括アップロードの拒否と完成したPNGを区別します。<a class="workflow-map-full" href="/screenshots/extension-capture-visible-page-help-workflow-2026-10-14.webp" data-light-href="/screenshots/extension-capture-visible-page-help-workflow-2026-10-14.webp" data-dark-href="/screenshots/extension-capture-visible-page-help-workflow-2026-10-14-dark.webp">スクリーンショットを原寸で開く</a>。</figcaption></figure>

## 手順

1. 画像に含めたくないメニュー、Cookieの通知、アカウント情報、プライベートなオーバーレイを閉じ、残したい表示範囲までページをスクロールしてください。
2. **Save to dosya**を開き、アカウントのメールアドレスと**Saving to**のワークスペース、フォルダーを確認してください。保存先が違う場合は、キャプチャ前に**Choose a folder**で変更してください。
3. **Save visible screenshot**を選択してください。ポップアップにはmacOSでは**Cmd Shift S**、それ以外では**Ctrl Shift S**と表示されますが、このショートカットは選択中のテキストを優先して保存します。ページ内でテキストを選択中の場合はボタンを使ってください。
4. 同じ表示範囲を再度キャプチャせず、キューの行が完了するまで待ってください。一括アップロードでは50 MiBを超えるPNGが拒否され、**Files over 50 MB use /api/upload/init and the resumable upload**と表示されます。制限されたブラウザページでは**This page cannot be captured**と表示されます。
5. **Recent saves**で生成されたPNGを探してください。名前は`<page title> YYYY-MM-DD HH.MM.png`の形式です。ファイル名に使えない文字はハイフンに置き換わり、使用できないタイトルは`untitled`になります。
6. 完了した行を開き、保存されたPNGと準備した表示範囲を比較してください。ブラウザの通知に**Saved to dosya**と表示されることもありますが、Safariではポップアップで確認します。

<figure class="help-screenshot"><a href="/screenshots/extension-save-controls-2026-10-10-r2.webp"><img src="/screenshots/extension-save-controls-2026-10-10-r2.webp" alt="保存先のSaving toと表示中の画面のスクリーンショット操作を示すSave to dosyaのポップアップ。" width="360" height="560" loading="lazy" decoding="async" /></a><figcaption>ポップアップは現在の表示範囲を直接キューに追加し、スクリーンショットのプレビューは別途表示しません。<a href="/screenshots/extension-save-controls-2026-10-10-r2.webp">スクリーンショットを原寸で開く</a>。</figcaption></figure>

## 結果

キャプチャ前に選択した保存先にある完成したPNGを**Recent saves**から開けます。PNGには表示範囲だけが含まれ、日時付きのファイル名が生成され、キューに1件の受領情報が記録されます。

行に**Waiting for network**と表示された場合は、キャプチャをキューに残してください。最終的に失敗した場合は、新たにキャプチャせず、その行の**Retry now**を使ってください。

## 関連ガイド

- [ブラウザから保存](/extension/save-from-browser)
- [保存先フォルダーを選択](/extension/extension-save-folder)
