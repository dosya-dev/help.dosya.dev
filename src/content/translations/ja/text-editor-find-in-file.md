---
{
  "articleId": "hc-text-editor-find-in-file",
  "locale": "ja",
  "revision": 1,
  "title": "dosyaのテキストファイル内を検索する",
  "summary": "CodeMirrorのテキストエディターで語句を検索し、ファイル一覧のショートカットを起動せずに一致箇所の間を移動します。保存するまでドキュメントは変更されません。",
  "category": "files",
  "articleSlug": "text-editor-find-in-file",
  "status": "published",
  "lastReviewed": "2026-11-08",
  "verification": "2026-10-14にapps/web/src/components/file-viewer.tsx、apps/web/src/components/text-editor.tsx、apps/web/src/lib/text-detect.ts、apps/api/src/pages/api/upload/init.tsと照合しました。本番環境の動作は調べておらず、このリビジョンは公開待ちです。2026-10-23にapps/web/src/pages/text-editor.tsx、apps/web/src/components/file-viewer.tsx、apps/web/src/components/text-editor.tsx、apps/web/src/lib/text-edit.ts、apps/web/src/lib/text-drafts.tsとアップロード初期化の処理を対象にソースを確認し、現在の内容の読み込み、保存操作、下書き、クライアント側の競合確認を含め、ページ全体に表示されるプレーンテキスト・Markdownエディターとビューアーのオーバーレイを区別しました。記事全体の当初の確認日は維持し、本番環境は調べていません。",
  "related": [
    "hc-edit-text",
    "hc-version-history"
  ],
  "keywords": [
    "テキストエディター ファイル内検索",
    "ブラウザでテキストを編集",
    "dosyaヘルプ",
    "クラウドストレージ"
  ],
  "sourceRevision": 6,
  "sourceHash": "0bfed7c62dac15ec193de988adb6ed1b9e68ebc7043e122c565b03a845dc44c9"
}
---
dosyaのブラウザエディターではCodeMirrorの検索を使います。ファイル一覧から`.txt`、`.md`、`.markdown`を開くとページ全体に表示されるエディターが開き、その他の認識可能なテキストはビューアーのオーバーレイで開きます。検索で変わるのは選択箇所と表示範囲だけで、バージョンは作成されません。

<figure class="help-screenshot"><a class="workflow-map-link" href="/screenshots/text-editor-find-in-file-workflow-map-2026-10-14.webp" data-light-href="/screenshots/text-editor-find-in-file-workflow-map-2026-10-14.webp" data-dark-href="/screenshots/text-editor-find-in-file-workflow-map-2026-10-14-dark.webp"><picture class="workflow-map"><source data-theme-source="dark" media="not all" srcset="/screenshots/text-editor-find-in-file-workflow-map-2026-10-14-dark.webp" type="image/webp" /><img src="/screenshots/text-editor-find-in-file-workflow-map-2026-10-14.webp" alt="対応するテキストファイルを開き、エディター内検索を開始して一致箇所を移動し、保存せずに検索を閉じる、テーマ対応の4段階の手順図。" width="1200" height="675" loading="lazy" decoding="async" /></picture></a><figcaption>手順図は、エディター内の検索とファイル一覧の検索欄を区別しています。<a class="workflow-map-full" href="/screenshots/text-editor-find-in-file-workflow-map-2026-10-14.webp" data-light-href="/screenshots/text-editor-find-in-file-workflow-map-2026-10-14.webp" data-dark-href="/screenshots/text-editor-find-in-file-workflow-map-2026-10-14-dark.webp">スクリーンショットを原寸で開く</a>。</figcaption></figure>

**検索前の確認。** エディターの**編集**ボタンは、名前またはMIMEタイプからテキストと認識でき、2 MiB以下で、`full_lock`モードではないファイルにのみ表示されます。

## 手順

1. ファイル一覧でテキストファイルを開き、ビューアーのヘッダーで**編集**を選択してください。ファイル名のバーと編集可能なドキュメントが表示されるまで待ちます。ページ全体に表示されるエディターは現在の内容を読み込み、オーバーレイはプレビューで選択したバージョンを使います。
2. Windows/LinuxではCtrl+F、macOSではCommand+Fを押してください。ページ全体に表示されるエディターでは、Markdownプレビューからでも専用の検索バーが開き、ソースペインが再表示されます。オーバーレイでは、先にドキュメント内をクリックしてCodeMirrorにフォーカスを移してください。
3. CodeMirrorの検索パネルに特徴的な単語や語句を入力してください。パネルに句読点や大文字・小文字を厳密に扱うオプションが表示される場合は、必要に応じて使ってください。
4. パネルの操作または表示されたショートカットで次または前の一致箇所へ移動してください。ブラウザのページ内検索の件数ではなく、ドキュメント内で選択されている箇所を確認してください。
5. 一致しない場合は、語句を短くし、空白、句読点、読み込んだ内容を確認してください。古いバージョンの行を選んだ場合、過去のデータが使われるのはオーバーレイだけです。ページ全体に表示されるエディターは現在の内容を取得します。
6. 終わったら検索パネルを閉じてください。テキストを確認しただけの場合はエディターを閉じます。意図した変更は、ページ全体に表示されるエディターでは**保存**、オーバーレイでは**バージョンを保存**で保存してください。

**2つの検索を区別してください。** **ファイルを検索…**はファイル一覧のファイル名とフォルダー名を検索します。エディターにフォーカスがある状態のCtrl/Command+Fは読み込んだドキュメント内を検索します。CodeMirrorの外にフォーカスがある場合、ブラウザ自身のページ内検索が表示されることがあります。

## 確認できる結果

ファイルを変更せずに、エディター内で検索語の一致箇所の間を移動できます。検索によって新しいバージョンは作成されません。保存には、ページ全体に表示されるエディターでは**保存**、オーバーレイでは**バージョンを保存**を使います。

## 関連ガイド

- [ブラウザで対応テキストを編集する](/files/edit-text)
- [内容を変更する前にバージョンを確認する](/files/version-history)
