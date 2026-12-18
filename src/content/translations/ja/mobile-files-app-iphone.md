---
{
  "articleId": "hc-mobile-files-app-iphone",
  "locale": "ja",
  "revision": 1,
  "title": "iPhoneのファイルアプリでdosyaを使う",
  "summary": "ファイルアプリの「場所」でdosya.devを見つけ、ワークスペースのファイルを開いたり保存したりする方法と、アプリロックがオンのときに変わることを説明します。",
  "category": "files",
  "articleSlug": "mobile-files-app-iphone",
  "status": "published",
  "lastReviewed": "2026-12-18",
  "verification": "2026-12-18にapps/mobile/targets/files-provider/{FileProviderExtension,Enumerators,Item,ProviderErrors,expo-target.config}.swift/js、apps/mobile/targets/_core/{APIClient,AppLock}.swift、apps/mobile/modules/dosya-files-provider/ios/{DosyaFilesProviderModule,AppLockState}.swift、apps/mobile/src/filesProvider/{link,appLock}.ts、apps/mobile/app/_layout.tsx、apps/mobile/src/auth/authStore.ts、apps/mobile/app.config.tsと照合してローカルで確認しました。実際のiPhoneではテストしていません。ファイルアプリのメニューの表記（ブラウズ、編集、ダウンロードを削除）はdosyaのコードではなくiOSによるものです。ほかのデバイスでの変更がどれだけ早く反映されるかは、iOSが更新を確認するタイミングによって異なります。",
  "related": [
    "hc-mobile-biometric-lock",
    "hc-mobile-offline-files",
    "hc-restore-deleted",
    "hc-mobile-signout",
    "hc-vault-overview"
  ],
  "keywords": [
    "dosya iPhone ファイルアプリ",
    "ファイルアプリ 場所 dosya.dev",
    "dosyaのファイルを別のアプリで開く",
    "iPhoneからdosyaに保存",
    "File Provider dosya",
    "ファイルアプリにdosya.devが表示されない",
    "dosya.dev is locked ファイルアプリ"
  ],
  "sourceRevision": 1,
  "sourceHash": "dd1fc29016c37afb267e1b0274a835885fb26d9ad7e599f96c73b7e6692b5476"
}
---
iOS 16以降のiPhoneでは、dosyaのアプリがAppleのファイルアプリに**dosya.dev**という場所を追加します。この場所を通じて、ほかのアプリがワークスペースのファイルを開けるようになり、dosyaを開かなくてもファイルの保存、名前の変更、移動、削除ができます。dosyaで有効にする操作は必要ありません。サインインすると場所が追加され、サインアウトすると削除されます。

<figure class="help-screenshot"><a class="workflow-map-link" href="/screenshots/mobile-files-app-iphone-help-workflow-2026-12-18.webp" data-light-href="/screenshots/mobile-files-app-iphone-help-workflow-2026-12-18.webp" data-dark-href="/screenshots/mobile-files-app-iphone-help-workflow-2026-12-18-dark.webp"><picture class="workflow-map"><source data-theme-source="dark" media="not all" srcset="/screenshots/mobile-files-app-iphone-help-workflow-2026-12-18-dark.webp" type="image/webp" /><img src="/screenshots/mobile-files-app-iphone-help-workflow-2026-12-18.webp" alt="4つのパネルで、dosyaにサインインする、ファイルアプリの「場所」でdosya.devを見つける、ワークスペースを開く、保存したファイルをdosyaのアプリで確認する様子を示しています。" width="1200" height="675" loading="lazy" decoding="async" /></picture></a><figcaption>ファイルアプリでは、Vaultを除き、dosyaのアプリと同じワークスペースを読み書きできます。<a class="workflow-map-full" href="/screenshots/mobile-files-app-iphone-help-workflow-2026-12-18.webp" data-light-href="/screenshots/mobile-files-app-iphone-help-workflow-2026-12-18.webp" data-dark-href="/screenshots/mobile-files-app-iphone-help-workflow-2026-12-18-dark.webp">スクリーンショットを原寸大で開く</a>。</figcaption></figure>

## 表示されるもの

**dosya.dev**の中では、参加している各ワークスペースが最上位のフォルダーとして表示されます。Vaultのワークスペースは表示されません。Vaultのファイルはデバイス上で暗号化されていて、ファイルアプリではロックを解除できないためです。同じ名前のワークスペースが2つある場合は、ファイルアプリで区別できるよう、一方に括弧付きの短いタグが付きます。

- フォルダーロックの対象になっているフォルダーは表示されません。個別にロックされたファイルは一覧に表示されますが、開こうとするとロックされていると表示され、dosya.devのアプリを使うよう案内されます。
- ワークスペース自体は、ファイルアプリから名前の変更、移動、削除はできず、ワークスペースと同じ階層に項目を追加することもできません。先にワークスペースを選んでください。

## できること

- **開く：** ファイルはタップしたときにダウンロードされます。iOSは、ダウンロードを削除するかサインアウトするまで、そのコピーをスマートフォンに保持します。
- **保存と編集：** ワークスペースのフォルダーに保存したファイルはdosyaにアップロードされます。ほかのアプリで編集した内容は新しいバージョンとしてアップロードされます。開いたあとに別の人がファイルを変更していた場合、その人の作業を上書きせず、自分の編集は「ファイル名 (conflicted copy)」として横に保存されます。
- **名前の重複：** すでにある名前で新しいファイルを保存すると、「Report 2.pdf」のような名前で保存されます。
- **移動：** 移動は同じワークスペースの中でできます。ワークスペースをまたぐ移動は拒否されるため、代わりにコピーしてください。
- **削除：** ファイルアプリで削除すると、項目はdosyaの削除済みに移動し、そこから元に戻せます。
- フォルダー名に/や\\は使えません。アプリのバンドルとエイリアスは拒否されるため、先に.zipに圧縮してください。

## 手順

1. iPhoneでdosyaのアプリにサインインし、場所の設定が終わるまで少しの間アプリを開いたままにします。
2. ファイルアプリを開き、**ブラウズ**をタップします。「場所」の下に**dosya.dev**があるか確認します。
3. 見つからない場合は、ブラウズの上部にあるその他のボタンをタップして**編集**を選び、**dosya.dev**をオンにしてから**完了**をタップします。
4. **dosya.dev**をタップし、目的のワークスペースをタップしてフォルダーに移動します。
5. ファイルをタップして開くか、ほかのアプリからこのフォルダーにファイルを保存します。
6. dosyaのアプリで同じフォルダーを開き、ファイルが想定どおりのサイズで表示されることを確認します。

## アプリロックがオンの場合

dosyaで**アプリロック**を使っている場合、ファイルアプリもそれに従います。ロックがかかると、場所には「dosya.dev is locked. Open the dosya.dev app and unlock it.」と表示され、一覧表示、開く、アップロードはどれもできません。ロック中に行った削除は拒否され、項目は元に戻ります。ロックの前に始まったアップロードは最後まで完了します。dosyaのロックを解除してから、ファイルアプリに戻って続けてください。

## 期待される結果

「場所」の**dosya.dev**にワークスペースが表示され、選んだアプリでファイルを開くことができ、そこに保存したものはdosyaのアプリの同じフォルダーにも表示されます。

## 関連ガイド

- [Androidのファイル選択画面でdosyaを使う](/files/mobile-android-file-picker)
- [モバイルアプリのPINを設定して生体認証でのロック解除を有効にする](/account/mobile-biometric-lock)
- [スマートフォンでファイルとフォルダーをオフラインで使う](/files/mobile-offline-files)
- [削除したファイルやフォルダーを元に戻す](/files/restore-deleted)
- [サインアウトしてモバイルのアカウントデータを消去](/account/mobile-signout)
