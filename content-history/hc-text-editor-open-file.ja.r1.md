---
{
  "articleId": "hc-text-editor-open-file",
  "locale": "ja",
  "revision": 1,
  "title": "dosyaのエディターでテキストファイルを開く",
  "summary": "2 MiB以下の対応テキストファイルを開き、ページ全体に表示されるプレーンテキスト・Markdownエディターとビューアー上のオーバーレイを区別し、読み込み時の問題を確認します。",
  "category": "files",
  "articleSlug": "text-editor-open-file",
  "status": "published",
  "lastReviewed": "2026-11-08",
  "verification": "2026-10-14にapps/web/src/components/file-viewer.tsx、apps/web/src/components/text-editor.tsx、apps/web/src/lib/text-detect.ts、apps/api/src/pages/api/upload/init.tsと照合しました。本番環境の動作は調べておらず、このリビジョンは公開待ちです。2026-10-23にapps/web/src/pages/text-editor.tsx、apps/web/src/components/file-viewer.tsx、apps/web/src/components/text-editor.tsx、apps/web/src/lib/text-edit.ts、apps/web/src/lib/text-drafts.tsとアップロード初期化の処理を対象にソースを確認し、現在の内容の読み込み、保存操作、下書き、クライアント側の競合確認を含め、全画面のプレーンテキスト・Markdownエディターとビューアーのオーバーレイを区別しました。記事全体の当初の確認日は維持し、本番環境は調べていません。",
  "related": [
    "hc-edit-text",
    "hc-version-history"
  ],
  "keywords": [
    "テキストエディター ファイルを開く",
    "ブラウザでテキストを編集",
    "dosyaヘルプ",
    "クラウドストレージ"
  ],
  "sourceRevision": 6,
  "sourceHash": "11424f9226d1cb779256aedbc6790a545b4384bcb69a631fe65441d0aacc311b"
}
---
テキストのプレビューと編集では、読み取り可能なファイルの種類を同じ基準で判定しますが、**編集**には2つの条件が加わります。ファイルが2 MiB以下で、ファイル自体が完全にロックされていない必要があります。

<figure class="help-screenshot"><a class="workflow-map-link" href="/screenshots/text-editor-open-file-workflow-map-2026-10-14.webp" data-light-href="/screenshots/text-editor-open-file-workflow-map-2026-10-14.webp" data-dark-href="/screenshots/text-editor-open-file-workflow-map-2026-10-14-dark.webp"><picture class="workflow-map"><source data-theme-source="dark" media="not all" srcset="/screenshots/text-editor-open-file-workflow-map-2026-10-14-dark.webp" type="image/webp" /><img src="/screenshots/text-editor-open-file-workflow-map-2026-10-14.webp" alt="目的のテキストプレビューのバージョンを選び、編集できるか確認し、Editを選択して、CodeMirrorがそのデータを読み込んだことを確認する、テーマ対応の4段階の手順図。" width="1200" height="675" loading="lazy" decoding="async" /></picture></a><figcaption>この手順図はビューアーのオーバーレイを使う手順を示しており、選択した読み取り専用プレビューのバージョンを編集の出発点にします。現在はプレーンテキストとMarkdownの場合、最新の内容を表示するページ全体に表示される別のエディターが開きます。<a class="workflow-map-full" href="/screenshots/text-editor-open-file-workflow-map-2026-10-14.webp" data-light-href="/screenshots/text-editor-open-file-workflow-map-2026-10-14.webp" data-dark-href="/screenshots/text-editor-open-file-workflow-map-2026-10-14-dark.webp">スクリーンショットを原寸で開く</a>。</figcaption></figure>

**認識されるテキスト。** 一般的なプレーンテキスト、Markdown、JSON、YAML、CSV/TSV、XML、HTML/CSS、JavaScript/TypeScript、Python、SQL、シェル、設定、字幕、ソースコードの拡張子に対応しています。テキストMIMEタイプや`README`、`LICENSE`、`Dockerfile`、`Makefile`、`.env`のような拡張子のない名前も認識します。

## 手順

1. **ファイル**でファイル名を選択し、ビューアーを開いてください。`.txt`、`.md`、`.markdown`はページ全体に表示されるエディターを使用し、プレビューのバージョンに関係なく現在の内容を取得します。その他の認識可能なテキストはオーバーレイを使用します。**最新**を選択するか、古いデータから編集を始めたい場合は意図的に古いバージョンを選択してください。
2. ビューアーに非対応ファイルのカードではなくテキストが表示されることを確認してください。2 MiBを超える内容はプレビューできず、ファイルが大きすぎることを示すメッセージが表示されます。
3. ビューアーのヘッダーで**編集**を探してください。2 MiBを超えるファイルやファイル自体のロックモードが`full_lock`の場合、この操作は表示されません。
4. **編集**を選択してください。ページ全体に表示されるエディターは現在のファイル詳細を取得し、現在の元データを再検証します。オーバーレイは過去の内容を含む選択したプレビューバージョンの元データを取得します。どちらも行の折り返しを有効にしてCodeMirrorを初期化します。
5. ファイル名を確認してください。ページ全体に表示されるエディターには**保存**があります。Markdownでは**分割**、**編集**、**プレビュー**のレイアウトも選べ、狭い画面では**編集**と**プレビュー**が表示されます。オーバーレイには**バージョンを保存**があり、認識された言語の構文に対応します。
6. 読み込めない場合、ページ全体に表示されるエディターは**再試行**のあるエラー画面のままになります。オーバーレイは閉じ、**エディタを利用できません。**と**テキストエディタを開けませんでした。**が表示されます。再試行する前にアクセスと接続を確認してください。

**文字コードについて。** プレビューはUTF-16のリトルエンディアンとビッグエンディアンのバイトオーダーマークを認識します。エディター自体はブラウザを通じて応答をテキストとして読み込むため、文字コードに注意が必要なファイルを編集する前に、別のローカルコピーを保存してください。

## 完了後の状態

ページ全体に表示されるエディターでは現在のプレーンテキストまたはMarkdownの内容が開き、**保存**が表示されます。オーバーレイでは選択したプレビューバージョンが開き、**バージョンを保存**が表示されます。読み込めない場合もバージョンは作成されず、それぞれのエディターのエラー画面または通知で報告されます。

## 関連ガイド

- [dosyaでテキストを編集する](/files/edit-text)
- [ファイルのバージョン履歴を確認する](/files/version-history)
