---
{
  "articleId": "hc-mobile-return-preview-folder",
  "locale": "ja",
  "revision": 1,
  "title": "モバイルのプレビューから元のフォルダーに戻る",
  "summary": "端末の戻る操作でモバイルのプレビューから戻り、現在のフォルダー名または検索画面を確認します。履歴にフォルダーの経路がない場合の対処方法も説明します。",
  "category": "files",
  "articleSlug": "mobile-return-preview-folder",
  "status": "published",
  "lastReviewed": "2026-11-08",
  "verification": "2026-10-14にapps/mobile/src/viewer/ViewerChrome.tsx、apps/mobile/app/(tabs)/(files)/file/[id].tsx、apps/mobile/src/files/FileBrowser.tsx、apps/mobile/app/search.tsxの実装をローカルで確認しました。本番環境での動作は検証しておらず、この改訂は公開待ちです。",
  "related": [
    "hc-mobile-browse",
    "hc-mobile-switch-account"
  ],
  "keywords": [
    "モバイル プレビュー フォルダー 戻る",
    "モバイルのナビゲーションと検索の詳細",
    "dosyaヘルプ",
    "クラウドストレージ"
  ],
  "sourceRevision": 5,
  "sourceHash": "3a16da1c53949830eb75299cf5657db5f439709e727254076aebb292981c0c8b"
}
---
モバイルビューアーの左上にある**戻る**はナビゲーション履歴をたどります。フォルダーからファイルを開いた場合にのみそのフォルダーへ戻ります。**検索**から開いたファイルでは検索に戻ります。

<figure class="help-screenshot"><a class="workflow-map-link" href="/screenshots/mobile-return-preview-folder-help-workflow-2026-10-14.webp" data-light-href="/screenshots/mobile-return-preview-folder-help-workflow-2026-10-14.webp" data-dark-href="/screenshots/mobile-return-preview-folder-help-workflow-2026-10-14-dark.webp"><picture class="workflow-map"><source data-theme-source="dark" media="not all" srcset="/screenshots/mobile-return-preview-folder-help-workflow-2026-10-14-dark.webp" type="image/webp" /><img src="/screenshots/mobile-return-preview-folder-help-workflow-2026-10-14.webp" alt="フォルダー名または検索画面を確認し、ファイルを開いて端末の戻る操作を使い、戻った画面とワークスペースを確認する手順。" width="1200" height="675" loading="lazy" decoding="async" /></picture></a><figcaption>モバイルのファイル一覧にはパンくずリストが表示されないため、現在のフォルダー名と端末の戻る履歴を使います。<a class="workflow-map-full" href="/screenshots/mobile-return-preview-folder-help-workflow-2026-10-14.webp" data-light-href="/screenshots/mobile-return-preview-folder-help-workflow-2026-10-14.webp" data-dark-href="/screenshots/mobile-return-preview-folder-help-workflow-2026-10-14-dark.webp">スクリーンショットを原寸で開く</a>。</figcaption></figure>

メディアの全画面表示中は、ビューアーの操作部が消えることがあります。プレビューを一度タップして操作部を表示し、**戻る**と表示された矢印を使ってください。ファイル間をスワイプすると表示中のプレビューは変わりますが、ファイルごとに新しいナビゲーション履歴は作成されません。

## 手順

1. ファイルを開く前に、現在のワークスペース名とフォルダー名を控えるか、**検索**画面が表示されていることを確認してください。
2. その一覧からファイルを開き、必要に応じてスワイプして確認したい隣のファイルに移動してください。
3. 上部の操作部が隠れている場合はプレビューを一度タップし、左上の**戻る**矢印を押してください。
4. フォルダーから開いたプレビューではそのフォルダーに、検索から開いたプレビューでは検索結果に戻ることを確認してください。
5. プレビューから戻った後、ファイルを変更する前にワークスペース名を確認してください。戻る操作でワークスペースが意図的に切り替わることはありません。
6. 戻った先が正しくない場合は、**ファイル**を開き直して目的のワークスペースを選び、現在のファイルのルートからフォルダーをたどって目的のフォルダーに入り直してください。

Androidのシステムの戻る操作も同じルーター履歴をたどります。元の一覧が再取得された後のスクロール位置は保証されません。また、ディープリンクの履歴にはフォルダーページがない場合があります。モバイルのFileBrowserは他の機能のためにパンくずデータを内部で受け取りますが、パンくずリストは表示しません。表示されるフォルダー名と端末の戻る履歴を使って現在地を確認してください。

## 期待される結果

戻る操作でビューアーが閉じ、ビューアーを開く前の画面が表示されます。表示されるフォルダー名または検索の見出しで戻った先を確認できます。ディープリンクではフォルダーの経路が作られるのではなく、実際の端末の履歴が使われます。

## 関連ガイド

- [モバイルでファイルを閲覧](/files/mobile-browse-files)
- [モバイルでアカウントを切り替える](/account/mobile-switch-account)
