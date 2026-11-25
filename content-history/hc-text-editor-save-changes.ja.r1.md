---
{
  "articleId": "hc-text-editor-save-changes",
  "locale": "ja",
  "revision": 1,
  "title": "テキストファイルの変更を保存する",
  "summary": "ブラウザで編集したテキストを新しいバージョンとして保存します。ページ全体に表示されるエディターでの保存とオーバーレイでのバージョン保存を区別し、成功時や応答が不確かな場合に現在の内容を確認します。",
  "category": "files",
  "articleSlug": "text-editor-save-changes",
  "status": "published",
  "lastReviewed": "2026-11-08",
  "verification": "2026-10-14にapps/web/src/components/file-viewer.tsx、apps/web/src/components/text-editor.tsx、apps/web/src/lib/text-detect.ts、apps/api/src/pages/api/upload/init.tsと照合しました。本番環境の動作は調べておらず、このリビジョンは公開待ちです。2026-10-23にapps/web/src/pages/text-editor.tsx、apps/web/src/components/file-viewer.tsx、apps/web/src/components/text-editor.tsx、apps/web/src/lib/text-edit.ts、apps/web/src/lib/text-drafts.tsとアップロード初期化の処理を対象にソースを確認し、現在の内容の読み込み、保存操作、下書き、クライアント側の競合確認を含め、ページ全体に表示されるプレーンテキスト・Markdownエディターとビューアーのオーバーレイを区別しました。記事全体の当初の確認日は維持し、本番環境は調べていません。",
  "related": [
    "hc-edit-text",
    "hc-version-history"
  ],
  "keywords": [
    "テキストエディター 変更を保存",
    "ブラウザでテキストを編集",
    "dosyaヘルプ",
    "クラウドストレージ"
  ],
  "sourceRevision": 6,
  "sourceHash": "59f64828fe9145213f78fa51e75e37abf9d6af963694b5c1aa40a6bbaca36e18"
}
---
テキストエディターは編集後のドキュメント全体を、同じファイルの新しいバージョンとしてアップロードします。ファイル一覧から開くプレーンテキストとMarkdownは、ページ全体に表示されるエディターの**保存**を使い、成功後も開いたままになります。その他の認識可能なテキストはビューアーのオーバーレイの**バージョンを保存**を使い、成功後にオーバーレイが閉じます。

<figure class="help-screenshot"><a class="workflow-map-link" href="/screenshots/text-editor-save-changes-workflow-map-2026-10-14.webp" data-light-href="/screenshots/text-editor-save-changes-workflow-map-2026-10-14.webp" data-dark-href="/screenshots/text-editor-save-changes-workflow-map-2026-10-14-dark.webp"><picture class="workflow-map"><source data-theme-source="dark" media="not all" srcset="/screenshots/text-editor-save-changes-workflow-map-2026-10-14-dark.webp" type="image/webp" /><img src="/screenshots/text-editor-save-changes-workflow-map-2026-10-14.webp" alt="テキストの編集を確認し、Save versionを選び、Savingが終わるまで待って最新バージョンを開き直す、テーマ対応の4段階の手順図。" width="1200" height="675" loading="lazy" decoding="async" /></picture></a><figcaption>手順図はビューアーのオーバーレイでSave versionを使う手順を示しています。ページ全体に表示されるプレーンテキスト・Markdownエディターは保存を使い、保存後も開いたままになります。<a class="workflow-map-full" href="/screenshots/text-editor-save-changes-workflow-map-2026-10-14.webp" data-light-href="/screenshots/text-editor-save-changes-workflow-map-2026-10-14.webp" data-dark-href="/screenshots/text-editor-save-changes-workflow-map-2026-10-14-dark.webp">スクリーンショットを原寸で開く</a>。</figcaption></figure>

**必要なアクセス。** ワークスペースのメンバーシップ、ファイルへのアクセス、`upload_files`、書き込み可能な保存先、十分なプランまたはワークスペースのストレージが必要です。この保存にも、アップロードの拡張子ポリシー、ファイルごとの容量制限、メンバーの利用枠、並行数、非表示の範囲、ロックされたバックアップのルールが適用されます。

## 手順

1. 対応するファイルを**編集**で開き、必要な最小限の変更を行ってください。エディターは長い行を折り返しますが、行の形式が変更されたわけではありません。
2. 周囲の行を読み直してください。dosyaは差分ではなくエディターのドキュメント全体を送信するため、別の場所で意図せず削除した内容も反映されます。
3. ページ全体に表示されるエディターでは**保存**、オーバーレイでは**バージョンを保存**を選択してください。リクエスト中はボタンが無効になり、**保存中…**と表示されます。ページ全体に表示されるエディターでは、先にファイルが変更されたことが通知される場合があります。競合を確認してからキャンセルして変更を統合するか、別のコピーを保存するか、意図的に上書きしてください。
4. 処理が終わるまでタブを開いたままにしてください。ページ全体に表示されるエディターのローカル下書きは、ブラウザのストレージが使える場合の復旧手段であり、クラウドへの保存完了を意味しません。オーバーレイの未保存テキストはメモリ内にのみ保持されます。
5. ページ全体に表示されるエディターは成功時に**新しいバージョンとして保存しました**と表示し、保存状態を更新して開いたままになります。オーバーレイは成功時に**保存済み**と**ファイルを新しいバージョンとして保存しました。**を表示し、閉じてビューアーを更新します。
6. 変更したテキストと最新のバージョン行を確認してください。ページ全体に表示されるエディターでは**バージョン履歴**を開けます。オーバーレイではビューアーに戻ります。保存できない場合は再試行前にローカルコピーを確保し、ネットワーク応答が不確かな場合は現在の内容を確認してください。

**保存できない場合の表示。** ページ全体に表示されるエディターは**このファイルを保存できませんでした。**とエラーの詳細を表示し、オーバーレイは**保存できませんでした。**を表示します。初期化またはバイト転送では、サーバーのメッセージ、`Could not start upload`、`Failed to save`が表示される場合があります。下書きを保持し、原因を解決してください。サーバーが保存を完了した後に応答が失われた場合、失敗が表示されても新しいバージョンが存在しないとは限りません。

## 確認できる結果

保存が確認されると元のファイルIDと名前が維持され、編集したテキストが現在の内容になります。以前のバージョンには保持期間とバージョン数の制限が引き続き適用されます。ページ全体に表示されるエディターで、競合時に**コピーとして保存**を選ぶと、別の名前のファイルが作成されます。失敗が表示された場合は、書き込みが行われなかったと判断する前に現在の内容を確認してください。

## 関連ガイド

- [編集できるテキストファイルを確認する](/files/edit-text)
- [バージョン履歴を開いて確認する](/files/version-history)
