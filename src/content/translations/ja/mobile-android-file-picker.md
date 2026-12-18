---
{
  "articleId": "hc-mobile-android-file-picker",
  "locale": "ja",
  "revision": 1,
  "title": "Androidのファイル選択画面でdosyaを使う",
  "summary": "Androidのシステムのファイル選択画面でdosya.devを選び、ほかのアプリからワークスペースのファイルを開く、保存する、編集する方法と、アプリロックの影響を説明します。",
  "category": "files",
  "articleSlug": "mobile-android-file-picker",
  "status": "published",
  "lastReviewed": "2026-12-18",
  "verification": "2026-12-18にapps/mobile/modules/dosya-files-provider/android/src/main/AndroidManifest.xml、java/dev/dosya/filesprovider/{DosyaDocumentsProvider,Catalog,Rows,ApiClient,Uploader,Names,AppLock,UploadFailureNotice}.kt、apps/mobile/src/filesProvider/{link,appLock}.ts、apps/mobile/src/auth/authStore.tsと照合してローカルで確認しました。実際のAndroidスマートフォンではテストしていません。ファイル選択画面のメニューはAndroidのバージョンやメーカーによって異なり、名前の変更、移動、削除ができるかどうかは各アプリによって異なります。",
  "related": [
    "hc-mobile-biometric-lock",
    "hc-restore-deleted",
    "hc-mobile-signout",
    "hc-vault-overview"
  ],
  "keywords": [
    "dosya Android ファイル選択",
    "Android 別のアプリからdosyaのファイルを開く",
    "Android dosyaに保存",
    "Android ファイル dosya.dev",
    "Storage Access Framework dosya",
    "Unlock the dosya.dev app to continue",
    "was not saved to dosya.dev"
  ],
  "sourceRevision": 1,
  "sourceHash": "2099c499cbc5d7e8d063c667a8bba9eda5eaf19fbebcc6a1c1718ab21052adc4"
}
---
Androidでは、dosyaのアプリがシステムのファイル選択画面に**dosya.dev**を追加します。ファイル選択画面は、ほかのアプリで書類を開いたり保存したりするときに表示される画面です。そこからアプリは、ワークスペースのファイルを読み込む、新しいファイルをワークスペースに保存する、変更を上書き保存する、といった操作ができます。有効にする操作は必要ありません。dosyaのアプリをインストールすると表示され、サインインしている間は使えます。

<figure class="help-screenshot"><a class="workflow-map-link" href="/screenshots/mobile-android-file-picker-help-workflow-2026-12-18.webp" data-light-href="/screenshots/mobile-android-file-picker-help-workflow-2026-12-18.webp" data-dark-href="/screenshots/mobile-android-file-picker-help-workflow-2026-12-18-dark.webp"><picture class="workflow-map"><source data-theme-source="dark" media="not all" srcset="/screenshots/mobile-android-file-picker-help-workflow-2026-12-18-dark.webp" type="image/webp" /><img src="/screenshots/mobile-android-file-picker-help-workflow-2026-12-18.webp" alt="4つのパネルで、ほかのアプリからファイル選択画面を開く、dosya.devを選ぶ、ワークスペースを開く、保存したファイルをdosyaで確認する様子を示しています。" width="1200" height="675" loading="lazy" decoding="async" /></picture></a><figcaption>ほかのアプリは、ファイル選択画面を通じて1つずつ書類を扱い、ワークスペースにアクセスします。<a class="workflow-map-full" href="/screenshots/mobile-android-file-picker-help-workflow-2026-12-18.webp" data-light-href="/screenshots/mobile-android-file-picker-help-workflow-2026-12-18.webp" data-dark-href="/screenshots/mobile-android-file-picker-help-workflow-2026-12-18-dark.webp">スクリーンショットを原寸大で開く</a>。</figcaption></figure>

## ファイル選択画面に表示されるもの

**dosya.dev**の下には、参加している各ワークスペースがフォルダーとして表示されます。Vaultのワークスペースは、dosyaのアプリでしか復号できないため表示されません。サインアウトしている間は、項目に「Open the dosya.dev app to sign in」と表示されます。

- フォルダーロックの対象になっているフォルダーは表示されません。個別にロックされたファイルは一覧に表示されますが、ほかのアプリから開いたり編集したりはできません。
- ここではワークスペースの作成、名前の変更、削除はできません。保存する前にワークスペースを開いてください。

## 読み込み、保存、編集

- **開く：** 初回はファイルがdosyaのアプリのキャッシュにダウンロードされ、ファイルが変更されるまではそのコピーから開きます。サインアウトするとキャッシュは消去されます。
- **新規保存：** ワークスペースのフォルダーに保存すると、ファイルがアップロードされます。同じ名前がすでにある場合は、「Notes 2.txt」のようにdosyaが番号を付けます。
- **編集：** 変更は、ほかのアプリがファイルを閉じたあとにアップロードされます。その間に別の人が新しいバージョンを保存していた場合、自分の編集は競合コピーとしてその横に別に保存されます。
- **アップロードの失敗：** 編集をアップロードできなかった場合は、「（ファイル名） was not saved to dosya.dev」という通知が届きます。Android 13以降では、dosyaに通知の権限が必要です。オンラインに戻ったら、ファイルをもう一度保存してください。
- **名前の変更、移動、削除：** これらの操作を備えたファイルマネージャーでは使えます。移動は同じワークスペースの中に限られ、削除するとdosyaの削除済みに移動します。

## 手順

1. Androidスマートフォンでdosyaのアプリにサインインします。
2. ほかのアプリで、ファイルを開く、添付する、保存するのいずれかを選び、システムのファイル選択画面を表示します。
3. ファイル選択画面のサイドメニューを開き、**dosya.dev**を選択します。
4. ワークスペースを選び、目的のフォルダーに移動します。
5. ファイルを選択して開くか、書類をこのフォルダーに保存します。
6. dosyaのアプリで同じフォルダーを開き、ファイルがあることを確認します。

## アプリロックがオンの場合

dosyaで**アプリロック**を設定している場合、ファイル選択画面もそれに従います。dosyaがロックされている間は、dosya.devの項目はメニューに残ったまま「Unlock the dosya.dev app to continue」と表示され、一覧表示、開く、保存、名前の変更、移動、削除はどれもできません。すでに引き渡されたアップロードは最後まで完了します。dosyaのアプリのロックを解除してから、ファイル選択画面に戻ってください。

## 期待される結果

ファイル選択画面に**dosya.dev**とワークスペースが表示され、ほかのアプリで選んだファイルを開いたり保存したりでき、dosyaのアプリでも同じフォルダーにそのファイルが表示されます。

## 関連ガイド

- [iPhoneのファイルアプリでdosyaを使う](/files/mobile-files-app-iphone)
- [モバイルアプリのPINを設定して生体認証でのロック解除を有効にする](/account/mobile-biometric-lock)
- [削除したファイルやフォルダーを元に戻す](/files/restore-deleted)
- [サインアウトしてモバイルのアカウントデータを消去](/account/mobile-signout)
