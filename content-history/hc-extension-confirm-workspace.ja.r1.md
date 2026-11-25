---
{
  "articleId": "hc-extension-confirm-workspace",
  "locale": "ja",
  "revision": 1,
  "title": "拡張機能のアカウントとワークスペースを確認",
  "summary": "キャプチャ前にサインイン中のメールアドレスとSaving toの保存先を確認し、ブラウザからキューに追加するアイテムのワークスペースとフォルダーを確かめます。",
  "category": "extension",
  "articleSlug": "extension-confirm-workspace",
  "status": "published",
  "lastReviewed": "2026-11-08",
  "verification": "2026-10-14にapps/extension/src/entrypoints/popup/components/Header.tsx、apps/extension/src/entrypoints/popup/components/DestinationRow.tsx、apps/extension/src/entrypoints/popup/components/FolderPicker.tsx、apps/extension/src/entrypoints/popup/state.ts、apps/extension/src/lib/store/prefs.ts、apps/extension/src/lib/background/handlers.ts、apps/extension/src/lib/api/routes.tsのソースをローカルで確認しました。「拡張機能のアカウントとワークスペースを確認」の本番環境での動作は検証していません。この改訂版は公開待ちです。",
  "related": [
    "hc-extension-save",
    "hc-extension-save-folder"
  ],
  "keywords": [
    "拡張機能 ワークスペース 確認",
    "ブラウザ拡張機能のキャプチャ詳細",
    "dosyaヘルプ",
    "ブラウザからファイルをアップロード"
  ],
  "sourceRevision": 5,
  "sourceHash": "6e3de61f49598016215fec4a7ffc7b1f33ad5be4b9405b0ff7bd8fa558def376"
}
---
拡張機能ではアカウントと保存先を2か所に表示します。ヘッダーのアカウントボタンにはサインイン中のメールアドレスが表示され、**Saving to**には次のキャプチャで使うワークスペースとフォルダーが表示されます。

<figure class="help-screenshot"><a class="workflow-map-link" href="/screenshots/extension-confirm-workspace-help-workflow-2026-10-14.webp" data-light-href="/screenshots/extension-confirm-workspace-help-workflow-2026-10-14.webp" data-dark-href="/screenshots/extension-confirm-workspace-help-workflow-2026-10-14-dark.webp"><picture class="workflow-map"><source data-theme-source="dark" media="not all" srcset="/screenshots/extension-confirm-workspace-help-workflow-2026-10-14-dark.webp" type="image/webp" /><img src="/screenshots/extension-confirm-workspace-help-workflow-2026-10-14.webp" alt="4つのパネルで、Accountのメールアドレスの確認、Saving toの確認、目的の保存先の選択、完了したテスト行の確認を示しています。" width="1200" height="675" loading="lazy" decoding="async" /></picture></a><figcaption>ブラウザのプロファイルとAccountのメールアドレスを照合し、キューに追加したキャプチャが確認済みのワークスペースとフォルダーを使ったことを確かめます。<a class="workflow-map-full" href="/screenshots/extension-confirm-workspace-help-workflow-2026-10-14.webp" data-light-href="/screenshots/extension-confirm-workspace-help-workflow-2026-10-14.webp" data-dark-href="/screenshots/extension-confirm-workspace-help-workflow-2026-10-14-dark.webp">スクリーンショットを原寸で開く</a>。</figcaption></figure>

## 手順

1. キャプチャを保存するブラウザのプロファイルで**Save to dosya**を開き、**Account**ボタンに表示されるメールアドレスを確認してください。
2. **Saving to**の値を確認してください。`<workspace> / <folder>`の形式で表示されます。保存先が保存されていない場合、ボタンには**Choose a folder**と表示されます。
3. 保存先の行を選択してください。**Choose a folder**で選択欄が表示された場合はワークスペースを切り替え、フォルダー一覧を検索して目的のフォルダーを選んでください。
4. アカウントに保存済みの選択がない場合は、自動選択されたルートをよく確認してください。拡張機能は対象となる暗号化されていない最初のワークスペースを選びます。Vaultワークスペースは選択できません。
5. 機密情報を含まないテスト用アイテムを1件キャプチャしてください。その後**Saving to**を変更しても、変更は以降のキャプチャに適用され、キューに追加済みのテストは移動しません。
6. 完了したテストの**Recent saves**の行を開き、フォルダーの表示が手順3で選んだワークスペースとフォルダーに一致することを確認してください。

<figure class="help-screenshot"><a href="/screenshots/extension-save-controls-2026-10-10-r2.webp"><img src="/screenshots/extension-save-controls-2026-10-10-r2.webp" alt="サインイン中のアカウント欄、Saving toの行、キャプチャ操作を示すSave to dosyaのポップアップ。" width="360" height="560" loading="lazy" decoding="async" /></a><figcaption>メールアドレスはdosyaアカウントを示し、Saving toに表示された組み合わせは保存先を示します。<a href="/screenshots/extension-save-controls-2026-10-10-r2.webp">スクリーンショットを原寸で開く</a>。</figcaption></figure>

## 結果

ポップアップに目的のメールアドレスと`<workspace> / <folder>`が表示され、完了したテストをその保存先で開けます。ポップアップを閉じて開き直しても選択は保持されます。

最近の保存先は5件のみ保持されます。対象のワークスペースが1つの場合、フォルダー選択画面にワークスペースの選択欄は表示されません。

## 関連ガイド

- [ブラウザから保存](/extension/save-from-browser)
- [保存先フォルダーを選択](/extension/extension-save-folder)
