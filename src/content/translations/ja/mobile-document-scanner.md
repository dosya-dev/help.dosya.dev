---
{
  "articleId": "hc-mobile-document-scanner",
  "locale": "ja",
  "revision": 1,
  "title": "モバイルで書類をスキャンしてPDFにする",
  "summary": "モバイルアプリで1枚以上の書類をスキャンしてPDFにし、保存先フォルダーを選ぶ方法と、アップロードやスキャナーの項目がない場合の確認方法を説明します。",
  "category": "uploading",
  "articleSlug": "mobile-document-scanner",
  "status": "published",
  "lastReviewed": "2026-11-08",
  "verification": "2026-11-08にapps/mobile/src/orbit/OrbitSheet.tsx、apps/mobile/src/orbit/uploadTargetStore.ts、apps/mobile/src/upload/pickers.ts、apps/mobile/src/upload/startFromPicker.ts、apps/mobile/modules/dosya-document-scanner/index.ts、apps/mobile/modules/dosya-document-scanner/ios/DosyaDocumentScannerModule.swift、apps/mobile/modules/dosya-document-scanner/android/src/main/java/dev/dosya/docscanner/DosyaDocumentScannerModule.kt、apps/mobile/src/i18n/messages/en.jsonをローカルでソースレビューしました。実機テストは実施していません。カメラ撮影、スキャナーのページ操作、PDFのアップロード完了については実機テストが必要です。",
  "related": [
    "hc-upload-files",
    "hc-mobile-offline-files"
  ],
  "keywords": [
    "書類 スキャン",
    "モバイル PDF スキャナー",
    "複数ページ スキャン",
    "スキャン 保存先フォルダー"
  ],
  "sourceRevision": 1,
  "sourceHash": "34a445ae329493764e756d3622adf760e25718eb8a2420bacb2e87cebf5836f8"
}
---
**ドキュメントをスキャン**はスマートフォンの書類スキャナーで紙のページを1つのPDFに変換し、選択したワークスペースのフォルダーにアップロードします。アップロードを完了するには、そのフォルダーにファイルを追加する権限とインターネット接続が必要です。

## 手順：スキャンしてアップロード

1. **ファイル**で、PDFの保存先となるワークスペースとフォルダーを開いてください。ワークスペースのルートに保存する場合は、ルートのままにしてください。
2. 下部のタブバーにある丸い操作ボタンをタップしてください。転送や再生が行われていないときは**+**が表示されます。
3. **Add to**の見出しを確認してください。保存先のフォルダーまたはワークスペースが表示されます。違う場合はシートを閉じ、目的のフォルダーに移動して再び開いてください。
4. **ドキュメントをスキャン**を選択してください。
5. スマートフォンのスキャナーで最初のページを撮影してください。ページの端を確認し、必要なら撮り直してください。終了する前にスキャナーのページ操作でページを追加してください。操作方法はiPhoneとAndroidで異なります。
6. スキャナーでスキャンを終了して保存してください。dosyaが全ページを1つのPDFにまとめ、**Scan 2026-11-08 14.22.05.pdf**のような名前を付けてアップロードを開始します。
7. 丸い操作ボタンをもう一度開き、転送の進行状況を確認してください。アップロード後、保存先フォルダーでPDFを探して開き、ページを確認してください。

保存先はスキャナーを開く前に選択します。保存せずにスキャナーをキャンセルすると、アップロードは開始されません。

## スキャナーやPDFが見つからない場合

**メニューにScan documentがありません。** 現在のワークスペースにファイルを追加できることを確認してください。スキャナーの項目には対応するスマートフォンも必要です。AndroidにはGoogle Play services、iPhoneにはシステムの書類カメラへの対応が必要です。スキャナーを使用できない場合、この項目は表示されません。

**Androidでスキャナーが開きません。** 初回使用時にスキャナーのコンポーネントをダウンロードするため、インターネット接続が必要になることがあります。インターネット接続を確認し、Google Play servicesを最新の状態にして、再試行してください。アプリに**Couldn't open the picker**と表示された場合は、フォルダーに戻って再試行してください。

**PDFが表示されません。** 転送一覧と、そこに表示されているエラーを確認してください。エラーに対処した後、失敗したアップロードの**再試行**をタップしてください。ワークスペースのルールによってPDFや許容サイズを超えるファイルのアップロードが拒否されることがあります。また、ワークスペースに十分なストレージが必要です。スキャン前に別のフォルダーを表示していた場合は、**Add to**に示された保存先を確認してください。

スキャナーで保存するとアップロードが開始されますが、PDFがアカウントに届いたことにはなりません。紙の原本を処分する前に、アップロードしたPDFをフォルダーから開いてください。

## 操作後の状態

Add toに示されたフォルダーに1つのPDFが表示されます。開いて、スキャンしたすべてのページがあり、読める状態で、意図した順序になっていることを確認してください。

## 関連ガイド

- [ファイルとフォルダーをアップロード](/uploading/files-and-folders)
- [スマートフォンでファイルとフォルダーをオフラインで使う](/files/mobile-offline-files)
