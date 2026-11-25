---
{
  "articleId": "hc-request-uploader-replace-rejected",
  "locale": "ja",
  "revision": 1,
  "title": "拒否されたファイルリクエストの項目を差し替える",
  "summary": "事前チェックで拒否された項目を外し、条件に合う代替ファイルを追加します。代替ファイルは自動で送信されます。受信済みファイルを再送せずに失敗分を再試行します。",
  "category": "sharing",
  "articleSlug": "request-uploader-replace-rejected",
  "status": "published",
  "lastReviewed": "2026-11-08",
  "verification": "2026-10-14に現在のコードの動作をローカルで確認しました。本番環境へのデプロイは確認していません。参照元：src/pages/upload-request/[token].astro、apps/api/src/pages/api/upload-request/[token]/multipart/init.ts、apps/api/src/pages/api/upload-request/[token]/multipart/[sessionId]/part/[partNumber].ts、apps/api/src/pages/api/upload-request/[token]/multipart/[sessionId]/abort.ts。自動アップロードに関する限定的な修正を2026-10-22にsrc/pages/upload-request/[token].astro（addFiles、start、render、キャンセル、受領票の各処理）、apps/api/src/pages/api/upload-request/[token]/multipart/[sessionId]/abort.tsおよび対象を絞った公開リクエストのテストで確認しました。受け付けられたファイルは自動的に送信を開始し、送信中の行には割合とバイト数が表示されます。キャンセルすると送信中の行が削除され、Cancel allでは待機中の行が削除されます。過去の準備画面の画像と手順図を目視で確認し、古い参照を削除しました。残した画像は確認した状態のみを示します。記事全体のlastReviewed日は変更していません。本番環境でリクエストやアップロードは行っていません。",
  "related": [
    "hc-request-upload",
    "hc-request-troubleshoot"
  ],
  "keywords": [
    "リクエスト 拒否 差し替え",
    "ファイルリクエスト アップロード手順",
    "dosyaヘルプ",
    "ファイル共有"
  ],
  "sourceRevision": 6,
  "sourceHash": "aead5931afa83ad169765d9aebe62b67878a021b8311a04d1f49e5852cf72876"
}
---
拒否された行はアップロードされていません。正確な理由を確認し、行を外して修正したファイルを追加してください。**再試行**は事前チェックを通過したものの転送中に失敗したファイルにのみ使用してください。

<figure class="help-screenshot"><a class="workflow-map-link" href="/screenshots/request-uploader-replace-rejected-help-workflow-2026-10-14.webp" data-light-href="/screenshots/request-uploader-replace-rejected-help-workflow-2026-10-14.webp" data-dark-href="/screenshots/request-uploader-replace-rejected-help-workflow-2026-10-14-dark.webp"><picture class="workflow-map"><source data-theme-source="dark" media="not all" srcset="/screenshots/request-uploader-replace-rejected-help-workflow-2026-10-14-dark.webp" type="image/webp" /><img src="/screenshots/request-uploader-replace-rejected-help-workflow-2026-10-14.webp" alt="拒否理由の確認、未送信の行の削除、修正した代替ファイルの追加、転送失敗のみの再試行を示す4段階の手順図。" width="1200" height="675" loading="lazy" decoding="async" /></picture></a><figcaption>一覧の状態に合わせて対処します。ローカルで拒否されたファイルを差し替えるか、転送が始まった行を再試行してください。<a class="workflow-map-full" href="/screenshots/request-uploader-replace-rejected-help-workflow-2026-10-14.webp" data-light-href="/screenshots/request-uploader-replace-rejected-help-workflow-2026-10-14.webp" data-dark-href="/screenshots/request-uploader-replace-rejected-help-workflow-2026-10-14-dark.webp">画像を原寸大で開く</a>。</figcaption></figure>

## 手順

1. 項目の下にある赤い文字を確認してください。事前チェックのメッセージには**This file is empty**、**There is no slot left on this request**、拡張子がない場合や許可されない場合の文言、ファイル単位の正確な容量比較が含まれます。
2. アップロード前に拒否された行は削除アイコンで外してください。拒否された項目はリクエストの枠を消費せず、バイトも送信しないため、外してもdosyaから何かが削除されることはありません。
3. 示された原因を解消した代替ファイルを用意してください。許可された拡張子を付ける、空でない内容を書き出す、個々の容量を減らす、またはリクエストの枠がいっぱいの場合は送信者に上限を引き上げてもらいます。
4. ファイル選択、フォルダー選択、ドラッグ＆ドロップ、貼り付け、またはモバイルの写真・カメラ操作で追加する前に代替ファイルを確認してください。受け付けられた代替ファイルは自動的にアップロードを開始します。別のアップロードボタンはありません。行に**cannot be sent**が表示されなくなったことを確認し、進捗を見守ってください。
5. 代替ファイルに成功のチェックマークと受領票が表示されるまで待ってください。以前に完了したファイルは日付の区切りの上に残り、実行中のキューには戻りません。
6. 転送開始後に失敗と表示された行は、結果が不明な場合、**再試行**を選択する前に受領票と再訪時の過去の提出を確認してください。同じページを開いたまま大きなファイルを再試行するとセッションは再利用されますが、10 MiBの全パートがパート1から再試行されます。サーバーは記録済みのパート番号を、オブジェクトストレージへの再アップロードなしで受け付けます。**Discard _filename_**はセッションの中止と枠の解放を試みます。ローカルで外した場合も中止の応答を受けた場合も、枠がすぐに戻る保証はありません。完了済みセッションやアクセス期限切れについてはアップロードガイドを参照してください。

## 期待される結果

無効なローカル項目はブラウザから送信されず、修正した代替ファイルが1回アップロードされます。以前に成功したファイルは受信済みの一覧に残ります。

403が返ると残りの行が一時停止し、**Your access timed out**が開きます。続行するにはリクエストのパスワードを再入力してください。
小さなファイルのリクエストで接続が切れると、**The connection dropped. Nothing was saved.**と表示されることがあります。このクライアントのメッセージは、応答が失われる前にサーバーに何も保存されなかったことの証明にはなりません。結果が不明なまま再試行する前に、再訪時の提出を確認し、送信者に送信先の確認を依頼してください。

## 関連ガイド

- [リクエストにアップロードする](/sharing/request-upload)
- [リクエストの問題を解決する](/sharing/troubleshoot-file-request)
