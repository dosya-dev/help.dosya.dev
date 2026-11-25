---
{
  "articleId": "hc-mobile-file-open-in-app",
  "locale": "ja",
  "revision": 1,
  "title": "dosyaのファイルを別のモバイルアプリで開く",
  "summary": "ダウンロード可能なdosyaのファイルを共有操作で別のモバイルアプリに渡し、ローカルキャッシュの手順とロック、ネットワーク、アプリの対応状況による制限を確認します。",
  "category": "files",
  "articleSlug": "mobile-file-open-in-app",
  "status": "published",
  "lastReviewed": "2026-11-08",
  "verification": "2026-10-14にapps/mobile/app/(tabs)/(files)/file/[id].tsx、apps/mobile/src/files/download.ts、apps/mobile/src/files/byteStore.ts、apps/mobile/src/files/lock.ts、apps/mobile/src/viewer/ViewerMoreSheet.tsxのコードをローカルで確認しました。本番環境での動作は検証しておらず、この改訂版は公開待ちです。",
  "related": [
    "hc-mobile-browse",
    "hc-mobile-download-file"
  ],
  "keywords": [
    "モバイル ファイル アプリで開く",
    "モバイル ファイル操作の詳細",
    "dosya ヘルプ",
    "クラウドストレージ"
  ],
  "sourceRevision": 5,
  "sourceHash": "f62bbb16aba40b9f4599ecb710b218e346463746370bacda22806e8d3933eb75"
}
---
dosyaではOSの共有シートを使ってクラウドファイルを別のアプリで開きます。ビューアーのメニューの正確なラベルは**その他** → **共有…**です。別の**Open in**ボタンはありません。

<figure class="help-screenshot"><a class="workflow-map-link" href="/screenshots/mobile-file-open-in-app-help-workflow-2026-10-14.webp" data-light-href="/screenshots/mobile-file-open-in-app-help-workflow-2026-10-14.webp" data-dark-href="/screenshots/mobile-file-open-in-app-help-workflow-2026-10-14-dark.webp"><picture class="workflow-map"><source data-theme-source="dark" media="not all" srcset="/screenshots/mobile-file-open-in-app-help-workflow-2026-10-14-dark.webp" type="image/webp" /><img src="/screenshots/mobile-file-open-in-app-help-workflow-2026-10-14.webp" alt="ビューアー内のファイル、MoreとShare via、dosyaのキャッシュへのダウンロード、OSの選択画面、選択したアプリでの確認を示す別のアプリで開く手順。" width="1200" height="675" loading="lazy" decoding="async" /></picture></a><figcaption>別のアプリで開く手順：ファイルを確認し、**More**と**Share via…**を選択してローカルコピーを待ち、システムの選択画面で対応アプリを選び、受け渡しを確認します。<a class="workflow-map-full" href="/screenshots/mobile-file-open-in-app-help-workflow-2026-10-14.webp" data-light-href="/screenshots/mobile-file-open-in-app-help-workflow-2026-10-14.webp" data-dark-href="/screenshots/mobile-file-open-in-app-help-workflow-2026-10-14-dark.webp">スクリーンショットを原寸大で開く</a>。</figcaption></figure>

まずファイルのデータがdosyaのキャッシュにダウンロードされます。制限のないファイルの現在のバージョンがすでにキャッシュされている場合は、再ダウンロードせずにそのコピーを使います。

## 手順

1. ファイルを開き、ファイル名、種類、容量、プレビュー、ワークスペースを確認してください。
2. ファイルが完全にロックされている場合は、データを渡す前にパスワードを入力してください。
3. **その他**をタップし、**共有…**を選択してください。ダウンロードが許可されていない場合、この操作は表示されません。
4. dosyaがファイルを取得する間、アプリを使用できる状態に保ってください。大きなファイルでは、システムの選択画面が表示されるまでに時間がかかることがあります。
5. iOSまたはAndroidの共有シートで、そのファイル形式に対応した信頼できるアプリを選択してください。
6. 受け取り先のアプリで、編集や送信、元のコピーの削除を行う前にファイル名と内容を確認してください。

### アクセス時の動作

`view_only`ファイルはdosyaでプレビューできますが、ダウンロード可能なコピーが作成されるため**共有…**は使用できません。`full_lock`ファイルでは、ロック解除に成功してトークンを取得するまで、データを必要とする操作は表示されません。サーバーがダウンロードを拒否した場合やネットワークに問題が発生した場合、dosyaは返されたエラーまたは**このファイルを共有できませんでした。**を表示します。

受け取り先のアプリに渡されるのはファイルのローカルコピーであり、dosyaのワークスペースへの継続的なアクセス権ではありません。そのアプリで変更しても、後で代わりのファイルをエクスポートまたはアップロードしない限り、クラウドのファイルは更新されません。

### キャッシュとプライバシー

制限のないファイルは、再利用のため容量に上限のあるdosyaのデータキャッシュに残る場合があります。閲覧のみのファイルとロックされたファイルのデータは一時ストレージに保存され、セッション間で消去されます。**設定** → **ストレージ**から、クラウドファイルを削除せずに再取得可能なキャッシュを消去できます。

表示される受け取り先はシステムの選択画面によって決まります。目的のアプリがない場合は、インストールされていることと、ファイルの拡張子またはMIMEタイプに対応していることを確認してください。dosyaは非対応のアプリを強制的に登録できません。

## 期待される結果

選択した対応アプリがシステムの共有操作を通じて目的のファイル全体を受け取ります。オリジナルはdosyaに残り、受け渡されたコピーは独立しています。制限されたファイルには**共有…**は表示されません。

## 関連ガイド

- [モバイルでファイルを閲覧する](/files/mobile-browse-files)
- [モバイルでファイルをダウンロードする](/files/mobile-download-file)
