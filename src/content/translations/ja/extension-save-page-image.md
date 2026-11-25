---
{
  "articleId": "hc-extension-save-page-image",
  "locale": "ja",
  "revision": 1,
  "title": "ウェブページの特定の画像をdosyaに保存する",
  "summary": "先に保存先を選び、ウェブページでSave image to dosyaを使います。求められた場合のみオリジンへの権限を設定し、保存された画像を見比べます。",
  "category": "extension",
  "articleSlug": "extension-save-page-image",
  "status": "published",
  "lastReviewed": "2026-11-08",
  "verification": "2026-10-14にapps/extension/src/lib/background/menus.ts、apps/extension/src/lib/capture/capture.ts、apps/extension/src/entrypoints/page.content.ts、apps/extension/src/lib/capture/filename.ts、apps/extension/src/lib/config.ts、apps/extension/src/entrypoints/popup/components/PermissionBanner.tsxを基にローカルでソースを確認しました。このガイドの本番環境での動作は確認しておらず、この改訂版は公開待ちです。",
  "related": [
    "hc-extension-save",
    "hc-extension-save-folder"
  ],
  "keywords": [
    "拡張機能 ページ画像 保存",
    "ブラウザ拡張機能 キャプチャー",
    "dosya ヘルプ",
    "ブラウザ ファイル アップロード"
  ],
  "sourceRevision": 5,
  "sourceHash": "058be25f21659fed0234c32be4ea70a47baafd291fb0bd0bdf0483bbc22ef655"
}
---
ウェブページの画像は、右クリックメニューから保存します。保存先にはポップアップに設定済みの場所が使われます。このメニュー操作中は、拡張機能に画像のプレビューや保存先の選択画面は表示されません。

<figure class="help-screenshot"><a class="workflow-map-link" href="/screenshots/extension-save-page-image-help-workflow-2026-10-14.webp" data-light-href="/screenshots/extension-save-page-image-help-workflow-2026-10-14.webp" data-dark-href="/screenshots/extension-save-page-image-help-workflow-2026-10-14-dark.webp"><picture class="workflow-map"><source data-theme-source="dark" media="not all" srcset="/screenshots/extension-save-page-image-help-workflow-2026-10-14-dark.webp" type="image/webp" /><img src="/screenshots/extension-save-page-image-help-workflow-2026-10-14.webp" alt="保存先の設定、Save image to dosyaの選択、権限バナーの全ホストの確認、完成した画像の比較を示す4つの画面。" width="1200" height="675" loading="lazy" decoding="async" /></picture></a><figcaption>コンテキストメニューを使う前に保存先を選び、まとめて表示されたブロック対象のホストをすべて確認してから、保存された画像を確認してください。<a class="workflow-map-full" href="/screenshots/extension-save-page-image-help-workflow-2026-10-14.webp" data-light-href="/screenshots/extension-save-page-image-help-workflow-2026-10-14.webp" data-dark-href="/screenshots/extension-save-page-image-help-workflow-2026-10-14-dark.webp">スクリーンショットを原寸で開く</a>。</figcaption></figure>

## 手順

1. **Save to dosya**を開き、**Saving to**で保存先を設定してからウェブページに戻ります。
2. 目的の画像を右クリックし、**Save image to dosya**を選択します。ブラウザは直ちにバックグラウンドで画像の取得とキューへの追加を指示します。
3. 直接取得がブロックされた場合は、ポップアップを開き直し、**A site blocked saving an image**にカンマ区切りで表示されたホストをすべて確認します。**Allow**はバナーに表示中のHTTP(S)オリジンすべての権限をまとめて求めます。心当たりのないホストがあれば**Not now**で閉じてください。
4. 既存の行のアップロードを待ちます。キューの上限である50 MiBを超える画像は**Larger than 50 MB**と表示されて停止します。**Not now**を選ぶと、ブロックされた行は失敗したままになります。
5. 自動生成されたファイル名を確認します。dosyaは画像URLの末尾を使用できる場合はそれを優先し、使えない場合はページのタイトルとコンテンツタイプから推定した拡張子を組み合わせます。
6. **Recent saves**の完了した行を開き、画像の寸法と見た目を選択した元画像と比較します。

<figure class="help-screenshot"><a href="/screenshots/extension-save-controls-2026-10-10-r2.webp"><img src="/screenshots/extension-save-controls-2026-10-10-r2.webp" alt="ウェブページの画像をコンテキストメニューから保存する前に選んだ保存先を示すSave to dosyaのポップアップ。" width="360" height="560" loading="lazy" decoding="async" /></a><figcaption>保存先はポップアップの設定から、画像の取得元はウェブページのコンテキストメニューから指定されます。<a href="/screenshots/extension-save-controls-2026-10-10-r2.webp">スクリーンショットを原寸で開く</a>。</figcaption></figure>

## 完了時の状態

完了した行から、事前に選んだ保存先にある1件の画像ファイルが開きます。追加の権限を許可した場合、その対象はバナーで確認したホストのみで、インストール時にすべてのサイトを許可したわけではありません。

保存されたファイルがページ上の画像と異なる場合、サイトが画面に応じた画像や保護された画像を配信している可能性があります。削除や再キャプチャーの前に、実際に保存されたファイルを比較してください。

## 関連ガイド

- [ブラウザから保存する](/extension/save-from-browser)
- [保存先フォルダーを選ぶ](/extension/extension-save-folder)