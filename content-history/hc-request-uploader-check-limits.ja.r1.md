---
{
  "articleId": "hc-request-uploader-check-limits",
  "locale": "ja",
  "revision": 1,
  "title": "アップロード前にファイルリクエストの制限を確認する",
  "summary": "転送前に受け付ける拡張子、ファイルごとのサイズ、残り件数を確認します。容量制限や他のアップロード者の操作によって拒否される場合についても説明します。",
  "category": "sharing",
  "articleSlug": "request-uploader-check-limits",
  "status": "published",
  "lastReviewed": "2026-11-08",
  "verification": "2026-10-14に現在のソースの動作と照合してローカルで確認。本番環境へのデプロイは未確認。参照: src/pages/upload-request/[token].astro、apps/api/src/pages/api/upload-request/[token]/upload.ts、apps/api/src/pages/api/upload-request/[token]/multipart/init.ts、apps/api/src/lib/upload-request/guard.ts。自動アップロードに関する限定的な修正を2026-10-22にsrc/pages/upload-request/[token].astro（addFiles、start、render、キャンセル、受領情報の各処理）、apps/api/src/pages/api/upload-request/[token]/multipart/[sessionId]/abort.ts、公開リクエストの対象テストと照合。受け付けた追加ファイルは自動的に開始し、処理中の行には割合とバイト数が表示され、キャンセルすると処理中の行が削除され、Cancel allで待機中の行が削除される。以前の準備中・準備完了のキャプチャーと手順図を目視で確認し、古い参照を削除。残した画像は確認した一致する状態のみを説明する。記事全体のlastReviewed日は変更なし。本番環境でのリクエストやアップロードは実施していない。",
  "related": [
    "hc-request-upload",
    "hc-request-troubleshoot"
  ],
  "keywords": [
    "リクエスト アップロード 制限 確認",
    "ファイルリクエストのアップロード手順",
    "dosyaヘルプ",
    "ファイル共有"
  ],
  "sourceRevision": 6,
  "sourceHash": "bbe21bde82501115a33dda18fde9a7726886a2e7cdd29508dd41c858f435777a"
}
---
リクエストページにはオーナーが設定した制限のみが表示されます。ファイルを選ぶ前に**Accepts**、**Per file**、**Slots**を確認してください。条件を満たすファイルでも、ワークスペースのストレージ容量によって拒否されることがあります。

## 手順

1. リクエストの完全なURLを開きます。**This request has expired**、**This request was closed**、**No request at this link**と表示された場合は、何かを選択する前に送信者に有効なリンクを依頼してください。
2. 条件欄を確認します。**Accepts**には許可されたファイル名の拡張子、**Per file**にはファイル1件ごとの最大サイズ、**Slots**にはリクエストの上限に対する残り件数が表示されます。
3. 拡張子は先頭のドットを含め、大文字と小文字を区別せずに比較してください。種類の制限がある場合、拡張子のないファイルは拒否されます。0バイトのファイルは常に拒否されます。
4. 各ファイルの実際のサイズを**Per file**と比較します。複数の小さいファイルの合計をこの値と比較しないでください。50 MiBを超えるファイルは10 MiBのパートに分けて再開可能なマルチパート転送を行いますが、ファイルごとの上限は同じです。
5. 表示された残り件数内で選択します。受け付けられたファイルを追加すると、端末上の仮の残り件数にすぐに反映され、アップロードが自動的に始まります。転送がサーバー上の枠を予約する前に、別のアップロード者が最後の枠を使うこともあります。
6. 送信するファイルだけを追加し、各行を確認します。別途Uploadボタンはありません。拒否された行には送信できない理由が表示されます。条件を満たすファイルでも、サーバーのストレージ容量上限、保存先の新たなロック、または**This request has reached its file limit.**によって停止することがあります。

## 確認できる結果

表示された拡張子、サイズ、件数の条件に合うファイルだけがアップロードキューに入ります。その後サーバーに拒否された場合は、該当する失敗行に拒否が表示されます。

**ページにはオーナーのワークスペースの残りストレージ容量を表示できないため、アップロード者は容量の数値を事前に確認できません。**
**端末上での確認後、サーバーが転送を受け取るまでの間にリクエストが閉じることがあります。サーバーはすべての条件を再確認します。**

## 関連ガイド

- [リクエストにファイルをアップロードする](/sharing/request-upload)
- [リクエストの問題を解決する](/sharing/troubleshoot-file-request)
