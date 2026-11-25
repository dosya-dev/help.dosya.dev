---
{
  "articleId": "hc-mobile-rename-file",
  "locale": "ja",
  "revision": 1,
  "title": "モバイルでファイル名を変更する",
  "summary": "モバイルのファイル名規則に従ってクラウドファイルの名前を変更し、ロールやロックによって拒否される場合を確認します。ファイルの内容と保存先フォルダーは維持されます。",
  "category": "files",
  "articleSlug": "mobile-rename-file",
  "status": "published",
  "lastReviewed": "2026-11-08",
  "verification": "apps/mobile/src/files/FileActionsSheet.tsx、mutations.ts、mutationHooks.ts、packages/shared/src/validation/policy.ts、apps/api/src/pages/api/files/[id]/rename.tsおよびルートテストでコードをローカル確認しました。本番環境ではリビジョン6は公開されていません。",
  "related": [
    "hc-mobile-browse",
    "hc-mobile-permissions"
  ],
  "keywords": [
    "モバイル ファイル名変更",
    "モバイル ファイル操作",
    "クラウドファイル 名前変更",
    "クラウドストレージ",
    "ファイル バックアップ"
  ],
  "sourceRevision": 6,
  "sourceHash": "9aaef4f4b7f40712746b2094cc548eb81ce4f1e606b654ad415792b9a6012d9e"
}
---
名前を変更すると、現在のフォルダーに保存されているクラウドファイルの名前が変わります。ファイルの識別情報と内容はそのままで、端末の写真ライブラリにある別のオリジナルの名前は変更されません。

<figure class="help-screenshot"><a class="workflow-map-link" href="/screenshots/mobile-rename-file-workflow-map-2026-10-14.webp" data-light-href="/screenshots/mobile-rename-file-workflow-map-2026-10-14.webp" data-dark-href="/screenshots/mobile-rename-file-workflow-map-2026-10-14-dark.webp"><picture class="workflow-map"><source data-theme-source="dark" media="not all" srcset="/screenshots/mobile-rename-file-workflow-map-2026-10-14-dark.webp" type="image/webp" /><img src="/screenshots/mobile-rename-file-workflow-map-2026-10-14.webp" alt="ファイル操作、ファイル名の検証、サーバーの権限チェック、更新したフォルダーでの確認を示すモバイルの名前変更手順図。" width="1200" height="675" loading="lazy" decoding="async" /></picture></a><figcaption>クラウド上のオブジェクトのアクションシートを開き、有効で重複しない名前を1つ送信して、更新後に同じオブジェクトを確認します。<a class="workflow-map-full" href="/screenshots/mobile-rename-file-workflow-map-2026-10-14.webp" data-light-href="/screenshots/mobile-rename-file-workflow-map-2026-10-14.webp" data-dark-href="/screenshots/mobile-rename-file-workflow-map-2026-10-14-dark.webp">スクリーンショットを原寸大で開く</a>。</figcaption></figure>

## 手順

1. **ファイル**でワークスペースを選び、対象ファイルを含むフォルダーを開いてください。フォルダーにアクセスを制限されたメンバーは、割り当てられたフォルダー階層内でのみ操作できます。
2. ファイルのアクションシートを開き、**名前を変更**を選択してください。読み込まれたロールに`rename_files`が明示的にない場合、モバイルの一覧ではこの操作が非表示になります。権限データがない場合や古い場合も、最終的にはサーバーが判断します。
3. **ファイル名を変更**で入力済みの名前を置き換え、**名前を変更**を押してください。同じ形式として認識されるようにするには、拡張子を残してください。
4. 前後の空白を除いた後で1〜255文字の名前を使用してください。`/`、`\`、制御文字、`.`単独、`..`単独は使用できません。引用符、アポストロフィ、山括弧、空白は使用できます。
5. **名前を変更しました**の通知を待ち、フォルダーを更新するか新しい名前を検索してください。結果を開いて内容を確認してください。

クライアントの検証では次のメッセージが表示されます。

- 値が空または空白のみの場合は**名前が空です。名前を入力してください。**と表示されます。
- ファイル名の上限を超えた場合は**名前が長すぎます。上限は255です。**と表示されます。
- パス区切り文字、制御文字、`.`または`..`の場合は**名前に使用できない文字が含まれています。**と表示されます。

APIは**You don't have permission to rename files**、**This file is locked and cannot be renamed**、または**A file with this name already exists in this folder**を返して変更を拒否する場合があります。非表示または利用できないオブジェクトには**ファイルが見つかりません。**が返されます。フォルダーにアクセスを制限されたメンバーが割り当て範囲外のオブジェクトを対象にした場合は**This file is outside the folder you're confined to**が表示されます。保持期間中にロックされたWordPressバックアップ内のファイルには、解除時刻を含むバックアップのロックメッセージが返されます。

モバイルアプリはリクエストエラーを通知に表示し、元の名前を維持します。権限はクライアントUIで60秒間キャッシュされるため、最近変更されたロールでは操作が一時的に誤って表示または非表示になる場合があります。APIはこのキャッシュに依存しません。

名前変更が成功すると、メタデータとフォルダーの更新状態が更新され、パスと一覧のキャッシュが無効化され、変更前後の名前を含む`file_renamed`アクティビティが記録されます。2件目のファイルは作成されず、新しいバージョンもアップロードされません。共有クラウドのメタデータが変更されるため、他のクライアントでも一覧の更新後に新しい名前が表示されます。

<figure class="help-screenshot"><a href="/screenshots/app-choice-mobile-availability-2026-10-12.webp"><img src="/screenshots/app-choice-mobile-availability-2026-10-12.webp" alt="クラウド上のオブジェクトの名前を変更するFilesのアクションシートにアクセスするためのdosyaモバイル版インストールカード。" width="900" height="766" loading="lazy" decoding="async" /></a><figcaption>名前変更ダイアログは、対応するiPhoneおよびAndroid版のネイティブFiles機能の一部です。<a href="/screenshots/app-choice-mobile-availability-2026-10-12.webp">スクリーンショットを原寸大で開く</a>。</figcaption></figure>

## 期待される結果

更新後のフォルダーには送信した名前のオブジェクトが1件あり、同じフォルダー内で以前のバイトデータを引き続き読み取れます。そのフォルダーでは以前の名前で見つからなくなります。

名前の競合でリクエストが拒否された場合は、別の名前を選ぶか、同じフォルダー内の既存ファイルの名前を先に変更してください。ロール、アクセス範囲、非表示、ロックの規則による拒否の場合は、権限のあるワークスペース管理者がその条件を変更する必要があります。同じリクエストを繰り返しても回避できません。

## 関連ガイド

- [端末でクラウド上のオブジェクトを探す](/files/mobile-browse-files)
- [アプリとロールの権限を確認する](/account/mobile-permissions)
