---
{
  "articleId": "hc-mobile-file-save-destination",
  "locale": "ja",
  "revision": 1,
  "title": "モバイルでファイルを端末の指定フォルダーに保存",
  "summary": "ファイルの種類とプラットフォームに応じた保存場所を選びます。Androidで直接書き込む際の64 MiBの境界とキャンセル時の状態も説明します。",
  "category": "files",
  "articleSlug": "mobile-file-save-destination",
  "status": "published",
  "lastReviewed": "2026-11-08",
  "verification": "2026-10-14にapps/mobile/app/(tabs)/(files)/file/[id].tsx、apps/mobile/src/files/saveToDevice.ts、apps/mobile/src/files/downloadModel.ts、apps/mobile/src/files/downloadControl.tsのコードをローカルで確認しました。本番環境での動作は検証していません。この改訂は公開待ちです。2026-10-23にフッターのラベルのみ確認：apps/mobile/src/viewer/ViewerActions.tsx:61はapps/mobile/src/files/downloadModel.ts:171のringLabelを使用し、待機時の操作はDownloadです。動画画面のSaveフォールバックとは異なります。動作に変更はありません。",
  "related": [
    "hc-mobile-browse",
    "hc-mobile-download-file"
  ],
  "keywords": [
    "モバイル ファイル 保存場所",
    "モバイルファイルの操作の詳細",
    "dosyaヘルプ",
    "クラウドストレージ"
  ],
  "sourceRevision": 6,
  "sourceHash": "da0773e67259cb3f7d16630dadef373ef5dbb93d974830139ccb27592ddf144d"
}
---
ビューアーの**ダウンロード**では、まずファイル全体をdosyaのキャッシュにダウンロードし、ファイルの種類、プラットフォーム、容量に応じて端末の保存場所を選びます。

<figure class="help-screenshot"><a class="workflow-map-link" href="/screenshots/mobile-file-save-destination-help-workflow-2026-10-14.webp" data-light-href="/screenshots/mobile-file-save-destination-help-workflow-2026-10-14.webp" data-dark-href="/screenshots/mobile-file-save-destination-help-workflow-2026-10-14-dark.webp"><picture class="workflow-map"><source data-theme-source="dark" media="not all" srcset="/screenshots/mobile-file-save-destination-help-workflow-2026-10-14-dark.webp" type="image/webp" /><img src="/screenshots/mobile-file-save-destination-help-workflow-2026-10-14.webp" alt="ダウンロードの進行状況、ギャラリーまたはAndroidフォルダーへの保存完了、iOSの非メディアファイルまたは64 MiBを超えるAndroidファイルのシステムシートへの引き渡し、外部での確認を示すモバイル保存の手順図。" width="1200" height="675" loading="lazy" decoding="async" /></picture></a><figcaption>モバイル保存の手順：**Download**を開始し、プラットフォームごとの手順に従います。ギャラリーやAndroidフォルダーへの保存完了とシステムシートへの引き渡しを区別し、外部コピーを確認します。<a class="workflow-map-full" href="/screenshots/mobile-file-save-destination-help-workflow-2026-10-14.webp" data-light-href="/screenshots/mobile-file-save-destination-help-workflow-2026-10-14.webp" data-dark-href="/screenshots/mobile-file-save-destination-help-workflow-2026-10-14-dark.webp">スクリーンショットを原寸で開く</a>。</figcaption></figure>

写真と動画はどちらのプラットフォームでもメディアライブラリに保存されます。その他のファイルは、Androidでは64 MiB以下ならフォルダー選択画面を使います。それより大きいAndroidファイルとiOSの非メディアファイルはシステムの共有シートを使います。

## 手順

1. ファイルを開き、名前、容量、種類、ロックバッジを確認してください。
2. ビューアーの操作列で**ダウンロード**をタップしてください。閲覧のみのファイルではこの操作は無効です。
3. リングで準備、ダウンロード、保存の進行状況を確認してください。実行中のリングをタップすると進行状況が再表示され、転送が重複して始まることはありません。
4. 画像や動画の場合は、写真ライブラリへのアクセスを許可し、写真アプリまたはギャラリーで確認してください。
5. その他のファイルの場合は、Androidでフォルダーの選択画面が表示されたらフォルダーを選びます。iOSやシステムのシートでは**Save to Files**または別の保存場所を選んでください。
6. 保存が完了したことをdosyaの外で確認してください。**保存先を選択してください。**の引き渡しでは、システムシートでの操作を完了してから保存場所を確認してください。

### Androidでの64 MiBを境にした動作

AndroidのStorage Access Frameworkによる書き込みでは、dosyaがbase64形式のデータをJavaScriptメモリに保持する必要があります。メモリ不足によるクラッシュを避けるため、64 × 1024 × 1024バイトを超えるファイルはフォルダーへの直接書き込みを行わず、**サイズが大きすぎて直接保存できません。保存場所を選択してください。**でストリーミング方式のシステム共有シートを開きます。

Androidで直接保存する際にフォルダー選択をキャンセルすると、**フォルダーが選択されていません。**が返され、転送行が消去されます。メディアの保存時に権限を拒否すると、**ギャラリーに写真を追加するには、「dosya」に権限を許可する必要があります。**が返されます。

### 転送の操作

ダウンロード中にキャンセルすると、登録されたタスクが停止します。エラー状態の表示を押すと転送が再開します。完了状態はしばらく表示された後、通常の**ダウンロード**操作に戻ります。制限のないファイルがすでにキャッシュされている場合は、再度ネットワークから取得せずに済むことがあります。

書き出したコピーはワークスペース内の項目とは独立しています。端末上で名前の変更、編集、削除をしてもdosyaには反映されません。クラウドのファイルをゴミ箱に移動しても、端末に書き出したコピーは削除されません。

## 期待される結果

選択したメディアがギャラリーに保存されるか、64 MiB以下のAndroidファイルが選択したフォルダーに保存されます。iOSの非メディアファイルと64 MiBを超えるAndroidファイルについて、dosyaが確認できるのはシステムシートへの引き渡しまでです。外部の保存場所で完了を確認してください。クラウド上のオリジナルは変更されず、ワークスペースの権限に従って利用できます。

## 関連ガイド

- [モバイルでファイルを閲覧](/files/mobile-browse-files)
- [モバイルでファイルをダウンロード](/files/mobile-download-file)
