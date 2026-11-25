---
{
  "articleId": "hc-upload-test-one-file",
  "locale": "ja",
  "revision": 1,
  "title": "1件のファイルでアップロードを事前確認する",
  "summary": "他と重ならない名前を付けたサンプルを最終的なフォルダーにアップロードし、完了を待ってから、ファイル表示と詳細で保存先、名前、サイズを確認します。",
  "category": "uploading",
  "articleSlug": "upload-test-one-file",
  "status": "published",
  "lastReviewed": "2026-11-08",
  "verification": "2026-10-15にローカルコードを確認しました。この改訂版の本番環境での動作は検証していません。照合先： apps/web/src/router.tsx、apps/web/src/pages/uploads.tsx、apps/web/src/lib/upload-runner.ts、apps/api/src/lib/upload/init-gates.ts、apps/api/src/lib/upload/body-pipeline.ts、apps/web/src/components/file-detail-panel.tsx。",
  "related": [
    "hc-upload-files",
    "hc-upload-states"
  ],
  "keywords": [
    "1件のファイルでアップロードをテスト",
    "アップロードの準備と事前確認",
    "dosyaヘルプ",
    "ファイルのアップロード"
  ],
  "sourceRevision": 5,
  "sourceHash": "93d09dc9f537b292895d1a27f65eb4862ae97bc45affadfb89cabcabbf4f5d8b"
}
---
1件のファイルによる事前確認では、大量のアップロードの前に実際のワークスペース、フォルダー、ロール、ストレージの制限、拡張子のポリシー、転送経路を確認し、完了を示す表示も確認します。固有の名前を付けた小さな代表ファイルを使ってください。保存先で名前が完全に重複すると、既存の項目の新しいバージョンが作成される場合があります。

**アップロード**の画面を開くには`access_upload`、アップロード領域を使うには`upload_files`が必要です。ワークスペースの設定では、拡張子、サイズ、メンバーごとのストレージ、同時アップロード、保存先フォルダーも制限できます。50 MiBを超えるファイルは再開可能な10 MiBのパートに分けて転送されるため、小さなテストではこの分割転送の経路を確認できません。

<figure class="help-screenshot"><a class="workflow-map-link" href="/screenshots/upload-test-one-file-help-workflow-2026-10-14.webp" data-light-href="/screenshots/upload-test-one-file-help-workflow-2026-10-14.webp" data-dark-href="/screenshots/upload-test-one-file-help-workflow-2026-10-14-dark.webp"><picture class="workflow-map"><source data-theme-source="dark" media="not all" srcset="/screenshots/upload-test-one-file-help-workflow-2026-10-14-dark.webp" type="image/webp" /><img src="/screenshots/upload-test-one-file-help-workflow-2026-10-14.webp" alt="4段階の1件のファイルによる事前確認。名前が重複しないサンプル、最終的なFolderの選択、QueuedからDoneまでの監視、保存先パスとダウンロードしたバイト列の確認を示します。" width="1200" height="675" loading="lazy" decoding="async" /></picture></a><figcaption>最終的な保存先で代表ファイルを1件使い、Errorが表示されたら停止します。対象を増やす前に、保存されたパスとダウンロードしたバイト列の両方を確認します。<a class="workflow-map-full" href="/screenshots/upload-test-one-file-help-workflow-2026-10-14.webp" data-light-href="/screenshots/upload-test-one-file-help-workflow-2026-10-14.webp" data-dark-href="/screenshots/upload-test-one-file-help-workflow-2026-10-14-dark.webp">スクリーンショットを原寸で開く</a>。</figcaption></figure>

## 手順

1. 大きなバッチと同じ拡張子で、保存先に既に存在しない名前の小さな元ファイルを作成または選択します。
2. **アップロード**を開いて現在のワークスペースを確認し、**アップロードのオプション**の**フォルダー**を最終的な保存先に正確に設定します。
3. **ファイルを選択**を選択し、サンプルだけを追加して、**アップロードキュー**に予想した名前とサイズのファイルが1件表示されることを確認します。
4. タブを開いたまま、行が**待機中**から進捗率を経て**完了**に変わるのを待ちます。さらにファイルを追加する前に**エラー**を調べてください。
5. 完了した行で**ファイルを表示**を選び、**ファイルの詳細**を開いて、保存された名前と表示サイズをローカルのサンプルと比較します。
6. **保存場所を開く**を選んでファイルが最終フォルダーにあることを確認します。バイト列の取得も確認する必要がある場合は、ダウンロードして開いてください。

<figure class="help-screenshot"><a href="/screenshots/files-upload-2026-10-10.webp"><img src="/screenshots/files-upload-2026-10-10.webp" alt="1件のファイルによる事前確認前に、保存先の内容と強調表示されたUploadボタンが見える英語版dosyaのファイル画面。" width="1440" height="520" loading="lazy" decoding="async" /></a><figcaption>強調表示された<strong>Upload</strong>を使う前に、保存先に同じ名前がないか確認します。<a href="/screenshots/files-upload-2026-10-10.webp">スクリーンショットを原寸で開く</a>。</figcaption></figure>

## 完了後の状態

サンプルが**完了**になり、完了した行から開けます。選択したワークスペースのフォルダーに、予想した名前とサイズで表示されます。ローカルの元ファイルは変更されません。

**現在のロールではファイルをアップロードできません。**は、ページは表示できるものの`upload_files`がないことを意味します。オーナーまたは管理者に確認してください。ワークスペースのファイルサイズや拡張子による拒否では、該当する設定が示されます。小さなファイルで成功すれば通常の1件のファイルの転送経路、保存先、権限を確認できますが、1ファイルあたり50 MiBを超える本番バッチでは、無人で転送する前に大きな分割転送のサンプルも1件試してください。

## 関連ガイド

- [dosyaにファイルとフォルダーをアップロードする](/uploading/files-and-folders)
- [サンプルファイルのキュー状態を確認する](/uploading/progress-and-states)
