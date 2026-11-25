---
{
  "articleId": "hc-extension-save-selection",
  "locale": "ja",
  "revision": 1,
  "title": "Webページで選択したテキストを保存する",
  "summary": "Webページで選択したテキストを、タイトルと元のURLを含むテキストファイルとして保存し、dosyaで確認します。テキストは1,000,000文字まで保存されます。",
  "category": "extension",
  "articleSlug": "extension-save-selection",
  "status": "published",
  "lastReviewed": "2026-11-08",
  "verification": "2026-10-14にapps/extension/src/entrypoints/popup/components/Actions.tsx、apps/extension/src/lib/background/menus.ts、apps/extension/src/lib/capture/selection.ts、apps/extension/src/lib/capture/filename.ts、apps/extension/src/lib/config.ts、apps/extension/src/lib/background/handlers.tsのローカルコードを確認しました。「Webページで選択したテキストを保存する」の本番環境での動作は検証していません。この改訂版は公開待ちです。",
  "related": [
    "hc-extension-connect",
    "hc-extension-save"
  ],
  "keywords": [
    "拡張機能 選択範囲を保存",
    "ブラウザ拡張機能の手順",
    "dosyaヘルプ",
    "クラウドストレージ"
  ],
  "sourceRevision": 6,
  "sourceHash": "a9ce9898daba4a2468f515579d5af46c88f6bb67dfbdf2122f99ebf1ecb3da54"
}
---
選択範囲の保存では、プレーンテキストとページのタイトル、元のURLを保存します。HTML、画像、色、ページの視覚的な書式は保持されません。

<figure class="help-screenshot"><a class="workflow-map-link" href="/screenshots/extension-save-selection-workflow-map-2026-10-14.webp" data-light-href="/screenshots/extension-save-selection-workflow-map-2026-10-14.webp" data-dark-href="/screenshots/extension-save-selection-workflow-map-2026-10-14-dark.webp"><picture class="workflow-map"><source data-theme-source="dark" media="not all" srcset="/screenshots/extension-save-selection-workflow-map-2026-10-14-dark.webp" type="image/webp" /><img src="/screenshots/extension-save-selection-workflow-map-2026-10-14.webp" alt="4つのパネルで、Webページのテキストを選択し、Save selectionを選び、テキストファイルの生成を待って、Title、Source、内容を確認する手順を示します。" width="1200" height="675" loading="lazy" decoding="async" /></picture></a><figcaption>選択したプレーンテキストをページの情報とともに保存し、生成されたテキストファイルをdosyaで確認します。保存できる文字数には上限があります。<a class="workflow-map-full" href="/screenshots/extension-save-selection-workflow-map-2026-10-14.webp" data-light-href="/screenshots/extension-save-selection-workflow-map-2026-10-14.webp" data-dark-href="/screenshots/extension-save-selection-workflow-map-2026-10-14-dark.webp">スクリーンショットを原寸で開く</a>。</figcaption></figure>

## 手順

1. 保存したい機密性のないWebページのテキストを選択します。空白だけの選択範囲は保存できません。
2. **「dosya」に保存**を開き、**Saving to**を確認して**Save selection**を選択します。その下に**Select text on the page first**と表示されます。
3. または、選択したテキストを右クリックし、**Save selection to dosya**を選択します。テキストが選択されていれば、グローバルショートカットでも保存できます。
4. 拡張機能に**Select some text first**と表示された場合は、対応するページで表示中のテキストを選び直し、1回再試行してください。
5. 生成された`<page title>.txt`の行の処理が完了するまで待ちます。選択内容は1,000,000文字で切り詰められます。
6. ファイルを開き、`Title: <document title>`、`Source: <page URL>`、空行、取得したテキストの順に並んでいることを確認します。

<figure class="help-screenshot"><a href="/screenshots/extension-save-controls-2026-10-10-r2.webp"><img src="/screenshots/extension-save-controls-2026-10-10-r2.webp" alt="Save selectionと選択した保存先を表示する英語版のSave to dosyaポップアップ。" width="360" height="560" loading="lazy" decoding="async" /></a><figcaption>Save selectionは、別途書式設定やプレビューを行わず、ページの情報を含むテキストファイルを作成します。<a href="/screenshots/extension-save-controls-2026-10-10-r2.webp">スクリーンショットを原寸で開く</a>。</figcaption></figure>

## 完了後の状態

dosyaで選択した保存先に、ページのタイトル、URL、選択したテキストを含む`.txt`ファイルが1件保存されます。内容はプレーンテキストで、1,000,000文字まで保存されます。

グローバルショートカットで選択範囲が見つからない場合は、代わりに表示中の画面のスクリーンショットが保存されます。保存する内容を明確にしたい場合は、**Save selection**を使ってください。

## 関連ガイド

- [拡張機能を接続する](/extension/install-and-connect)
- [ブラウザから保存する](/extension/save-from-browser)
