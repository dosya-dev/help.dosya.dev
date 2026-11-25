---
{
  "articleId": "hc-search-current-folder",
  "locale": "ja",
  "revision": 1,
  "title": "目的のフォルダー内を検索する",
  "summary": "dosyaの1つのフォルダー内でファイル名とフォルダー名を検索します。下位フォルダーの中は再帰的に検索されず、検索には300ミリ秒の待ち時間があります。目的の結果がない場合の対処法も説明します。",
  "category": "files",
  "articleSlug": "search-current-folder",
  "status": "published",
  "lastReviewed": "2026-11-08",
  "verification": "2026-10-14にapps/web/src/pages/files.tsx、apps/web/src/lib/files-request.ts、apps/api/src/pages/api/files/index.ts、apps/api/src/lib/repo/repo-d1/listing.tsを使ってローカルで確認しました。本番環境の検索データにはアクセスしていません。フォルダー検索に限定した修正を2026-10-22にapps/api/src/lib/listing/folder-listing-core.tsとapps/api/src/pages/api/files/index.search-sort.unit.test.tsで確認しました。現在のフォルダーの名前検索はファイル行とフォルダー行の両方を絞り込み、下位階層は再帰的に検索しません。既存の全記事の確認日とキャプチャーは元の範囲のままです。本番環境で検索は行っていません。",
  "related": [
    "hc-search-files",
    "hc-organize-files"
  ],
  "keywords": [
    "現在のフォルダーを検索",
    "検索、並べ替え、表示",
    "dosyaヘルプ",
    "クラウドストレージ"
  ],
  "sourceRevision": 7,
  "sourceHash": "a484922c74ee241190fd97c64fe3d81bfca75f8a66c1ebac5111866a146d7d5b"
}
---
通常の**ファイルを検索…**欄では、パンくずリストに表示されたフォルダーの直下にあるファイル名とフォルダー名を検索します。範囲を選ぶ専用の操作はなく、下位フォルダー内の一致項目は含まれません。

<figure class="help-screenshot"><a class="workflow-map-link" href="/screenshots/search-current-folder-workflow-map-2026-10-14.webp" data-light-href="/screenshots/search-current-folder-workflow-map-2026-10-14.webp" data-dark-href="/screenshots/search-current-folder-workflow-map-2026-10-14-dark.webp"><picture class="workflow-map"><source data-theme-source="dark" media="not all" srcset="/screenshots/search-current-folder-workflow-map-2026-10-14-dark.webp" type="image/webp" /><img src="/screenshots/search-current-folder-workflow-map-2026-10-14.webp" alt="パンくずリストでの移動、ファイル名の入力、300ミリ秒後の更新、直下の項目に限る範囲、ページ送りを示すフォルダー内検索の手順。" width="1200" height="675" loading="lazy" decoding="async" /></picture></a><figcaption>まずフォルダーに移動して直下のファイル行を検索します。下位フォルダー内の一致項目が範囲外になる場合は、パンくずリストを確認してください。 <a class="workflow-map-full" href="/screenshots/search-current-folder-workflow-map-2026-10-14.webp" data-light-href="/screenshots/search-current-folder-workflow-map-2026-10-14.webp" data-dark-href="/screenshots/search-current-folder-workflow-map-2026-10-14-dark.webp">スクリーンショットを原寸大で開く</a>。</figcaption></figure>

## 手順

1. Web版の**ファイル**で、パンくずリストを使うかフォルダーを開き、目的のフォルダーに移動してください。フォルダーへのアクセスが制限されているメンバーには、割り当てられた起点がルートとして表示され、それより上は検索できません。
2. **ファイルを検索…**をクリックし、ファイル名の一部を入力してください。ASCIIテキストの大文字と小文字は区別されません。%と_はワイルドカードではなく通常の文字として検索されます。
3. 最後のキー入力から300ミリ秒待ってください。dosyaは検索語をURLのqに書き込み、結果のページを1に戻します。
4. そのフォルダーの直下にある一致するファイル行とフォルダー行を確認してください。名前検索はフォルダー行も絞り込みます。一致するサブフォルダー内のファイルは、そのフォルダーを開くまで含まれません。
5. **Page X of Y**が表示された場合は、**前へ**または**次へ**を使ってください。Webからのリクエストは1ページ100行を要求します。API自体は1ページ10〜500行を受け付けます。
6. 別のフォルダーを検索するには、検索語を残したまま移動してください。フォルダー移動時にはqが保持され、新しい場所の直下の項目を対象に再検索され、ページ送りがリセットされます。

<figure class="help-screenshot"><a href="/screenshots/search-files-results-2026-10-12.webp"><img src="/screenshots/search-files-results-2026-10-12.webp" alt="一致した各ファイル名を現在のパンくずリストとページ操作に照らして確認するためのdosyaのFiles検索結果。" width="1160" height="900" loading="lazy" decoding="async" /></a><figcaption>現在のパンくずリストと表示された各ファイル名を確認してください。表示されるサブフォルダーは移動先であり、再帰的に検索されたファイルではありません。 <a href="/screenshots/search-files-results-2026-10-12.webp">スクリーンショットを原寸大で開く</a>。</figcaption></figure>

## 期待される結果

結果には、名前に検索語を含み、フォルダーIDが現在の場所と完全に一致する、一覧表示対象の削除されていないファイル行が含まれます。項目自体のロックモードが`full_lock`の場合でも、制限付きの行として表示されることがあります。ファイルの内容を開く前にロックを解除してください。ワークスペースのルートでも、ルート直下のファイルに同じフォルダーの条件が適用されます。検索対象にはドキュメントの本文、音声タグ、コメント、その他のメタデータは含まれません。

この操作は読み取り専用です。ファイルページの権限、フォルダーへのアクセス制限、非表示ファイルのルール、完全ロック時の表示条件が適用されるため、検索語を消してもメンバーのアクセス範囲を超える内容は表示されません。

## トラブルシューティング

- **子フォルダー内の一致項目が表示されない。** その子フォルダーを開き、保持された検索語で検索してください。現在のフォルダーの検索は下位階層を検索しません。
- **一致したファイルの横にフォルダーが表示される。** 名前検索はファイル行とフォルダー行の両方を絞り込みます。一致したフォルダーは移動先であり、中のファイルが再帰的に一致したことを示すものではありません。
- **No files match your searchと表示される。** 句読点を除くかファイル名の一部を短くして、入力後の待ち時間が過ぎるのを待ってください。
- **Could not load this folderと表示される。** その下の具体的なエラーを読み、**再試行**を押してください。アクセス権が変わった場合は、割り当てられた範囲内のフォルダーに戻ってください。

## 関連ガイド

- [ファイルを検索する](/files/search-files)
- [ファイルを整理する](/files/organize-files)
