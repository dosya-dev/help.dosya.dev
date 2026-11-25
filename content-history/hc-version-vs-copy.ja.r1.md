---
{
  "articleId": "hc-version-vs-copy",
  "locale": "ja",
  "revision": 1,
  "title": "ファイルのバージョンとコピーを区別する",
  "summary": "ファイルID、フォルダーの場所、独立した履歴、アップロードした人、作成元、後の編集履歴によって、新しいバージョンとコピーされた記録を区別します。",
  "category": "files",
  "articleSlug": "version-vs-copy",
  "status": "published",
  "lastReviewed": "2026-11-08",
  "verification": "2026-10-14にapps/web/src/components/file-viewer.tsx、apps/web/src/pages/files.tsx、apps/api/src/pages/api/files/[id]/versions.ts、apps/api/src/pages/api/files/[id]/versions/restore.ts、apps/api/src/pages/api/files/[id]/copy.tsを確認しました。本番環境の動作は照会しておらず、この改訂版は公開待ちです。",
  "related": [
    "hc-version-history",
    "hc-file-details"
  ],
  "keywords": [
    "バージョンとコピーの違い",
    "バージョン履歴の操作",
    "dosyaヘルプ",
    "クラウドストレージ"
  ],
  "sourceRevision": 5,
  "sourceHash": "b3f582020f461e83d34c8138e231ecd02a7bdfb0261c761f0d78afa18bf1f10f"
}
---
バージョンは1つのファイルIDと1つのバージョン履歴に属します。**コピー**は別のIDと今後の履歴を持つ別のファイル記録を作成します。最初は両方のバイトデータと名前が同じでも同様です。

<figure class="help-screenshot"><a class="workflow-map-link" href="/screenshots/version-vs-copy-workflow-map-2026-10-14.webp" data-light-href="/screenshots/version-vs-copy-workflow-map-2026-10-14.webp" data-dark-href="/screenshots/version-vs-copy-workflow-map-2026-10-14-dark.webp"><picture class="workflow-map"><source data-theme-source="dark" media="not all" srcset="/screenshots/version-vs-copy-workflow-map-2026-10-14-dark.webp" type="image/webp" /><img src="/screenshots/version-vs-copy-workflow-map-2026-10-14.webp" alt="同名の2件の記録を探し、詳細とバージョン履歴を比較して、どちらがコピーか確認する4段階のテーマ対応図。" width="1200" height="675" loading="lazy" decoding="async" /></picture></a><figcaption>ファイル名だけでなく、変わらない記録の識別情報を使う手順を示しています。<a class="workflow-map-full" href="/screenshots/version-vs-copy-workflow-map-2026-10-14.webp" data-light-href="/screenshots/version-vs-copy-workflow-map-2026-10-14.webp" data-dark-href="/screenshots/version-vs-copy-workflow-map-2026-10-14-dark.webp">スクリーンショットを原寸で開く</a>。</figcaption></figure>

## 手順

1. 候補となる両方の記録を探してください。それぞれのフォルダーやグループを記録し、同じファイル名を1件と取り違えないよう別々に開いてください。
2. ファイルのURLまたは情報画面でファイルIDを比較してください。IDが異なれば別の記録です。バージョンの行によって親ファイルのIDが変わることはありません。
3. 各記録の**バージョン**を開いてください。置き換えファイルのアップロードは1つの履歴の番号を増やし、コピーは独立した履歴を開始して更新します。
4. 補助的な情報として**作成日時**、**変更日時**、**アップロードした人**、**元**を比較してください。コピーは内部で元のタイムスタンプとコンテンツのハッシュを保持しますが、新しい記録にはコピーに使ったクライアントと操作した人が記録されます。
5. 必要な場合に限り無害なテストをしてください。使い捨てと確認済みのコピーに小さな置き換えファイルをアップロードし、そのコピーのバージョン数だけが変わることを確認してください。
6. 特定後にテスト記録を削除するか、以前のバイトデータを復元してください。IDと履歴が明確になるまで候補を完全に削除しないでください。

<figure class="help-screenshot"><a href="/screenshots/file-versions-2026-10-10.webp"><img src="/screenshots/file-versions-2026-10-10.webp" alt="1件のファイルIDについて、v1からv3 Latestまでの3行の履歴を表示するVersionsパネル。" width="400" height="560" loading="lazy" decoding="async" /></a><figcaption>このインスペクタのすべての行は1件のファイル記録に属します。コピーは別のインスペクタとファイルIDを持ちます。<a href="/screenshots/file-versions-2026-10-10.webp">スクリーンショットを原寸で開く</a>。</figcaption></figure>

**移動の場合は異なります。** 移動は同じファイル記録のフォルダー参照だけを変更するため、IDとバージョン履歴は引き継がれます。コピーは別の記録を作り、新しいバージョンのアップロードは既存の記録にバイトデータを追加します。

## 期待される結果

名前やバイトデータの一致に頼らず、IDとバージョン履歴から、どの記録が元の履歴を引き継ぎ、どれが独立したコピーか特定できます。

## 関連ガイド

- [ファイルの完全なバージョン履歴を確認する](/files/version-history)
- [識別情報と場所の詳細を確認する](/files/file-details)
