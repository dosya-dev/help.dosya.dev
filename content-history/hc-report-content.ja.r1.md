---
{
  "articleId": "hc-report-content",
  "locale": "ja",
  "revision": 1,
  "title": "ファイル、コメント、共有リンクを報告する",
  "summary": "ほかの人が追加したファイル、コメント、リンクを、dosyaのスマートフォンのアプリやデスクトップアプリから報告します。理由を選び、何が問題かを伝えてください。",
  "category": "account",
  "articleSlug": "report-content",
  "status": "published",
  "lastReviewed": "2026-12-18",
  "verification": "2026-12-18にapps/mobile/app/report.tsx、apps/mobile/src/moderation/{api,openReport}.ts、apps/mobile/src/files/{FileActionsSheet,FolderActionsSheet}.tsx、apps/mobile/app/(tabs)/(files)/file/[id].tsx、apps/mobile/app/comments.tsx、apps/mobile/app/shares/index.tsx、apps/desktop/src/renderer/lib/safety-api.ts、apps/desktop/src/renderer/components/safety/ReportDialog.tsx、apps/desktop/src/renderer/components/files/{FileContextMenu,FileDetailPanel}.tsx、apps/desktop/src/renderer/pages/{FileBrowserPage,SharedLinksPage}.tsx、apps/api/src/pages/api/reports.ts、モバイルとデスクトップのen.jsonカタログと照合してローカルで確認しました。ウェブアプリにはコンテンツをアプリ内で報告する操作がありません（エラーページの報告ボタンはバグ報告を送信するものです）。本番環境ではテストしていません。確認にかかる時間と返信はコードで定められていません。",
  "related": [
    "hc-block-people",
    "hc-share-recipient-report-problem",
    "hc-report-security-issue",
    "hc-comments-open-file-thread"
  ],
  "keywords": [
    "ファイルを報告",
    "不正利用を報告",
    "コメントを通報",
    "共有リンクを報告",
    "不適切なコンテンツを通報",
    "嫌がらせを報告",
    "スパムを通報",
    "不適切なコンテンツ"
  ],
  "sourceRevision": 1,
  "sourceHash": "7c001920aee1a99f59ae4c9588e149237e1ff5518c7f43260924e340c2a019b5"
}
---
ワークスペースの誰かが有害なファイルをアップロードした、攻撃的なコメントを書いた、望まないリンクを送ってきた、という場合は、dosyaのスマートフォンのアプリまたはデスクトップアプリから報告できます。報告は、選んだ理由とともにdosyaのチームに届きます。報告しても対象は非表示になりません。その人からの連絡を受け取りたくない場合は、あわせてブロックしてください。

<figure class="help-screenshot"><a class="workflow-map-link" href="/screenshots/report-content-help-workflow-2026-12-18.webp" data-light-href="/screenshots/report-content-help-workflow-2026-12-18.webp" data-dark-href="/screenshots/report-content-help-workflow-2026-12-18-dark.webp"><picture class="workflow-map"><source data-theme-source="dark" media="not all" srcset="/screenshots/report-content-help-workflow-2026-12-18-dark.webp" type="image/webp" /><img src="/screenshots/report-content-help-workflow-2026-12-18.webp" alt="4つのパネルで、ほかの人のファイルのメニューを開く、理由を選ぶ、詳細を追加する、送信後のお礼のメッセージを示しています。" width="1200" height="675" loading="lazy" decoding="async" /></picture></a><figcaption>報告はdosyaのチームに届きますが、チームが対応するまで、ファイル、コメント、リンクはそのまま残ります。<a class="workflow-map-full" href="/screenshots/report-content-help-workflow-2026-12-18.webp" data-light-href="/screenshots/report-content-help-workflow-2026-12-18.webp" data-dark-href="/screenshots/report-content-help-workflow-2026-12-18-dark.webp">スクリーンショットを原寸大で開く</a>。</figcaption></figure>

## 報告できるもの

- **スマートフォンのアプリ：** ほかの人が追加したファイルやフォルダー（操作メニューを開くか、ファイルを開いてそのメニューを使います）、ほかの人のコメント（横にある**その他の操作**ボタン）、**共有**画面の**自分に共有**にあるリンクです。
- **デスクトップアプリ：** ファイル（「ファイル」で右クリックします）、ファイルの詳細パネルにあるほかの人のコメント（旗のアイコン）、**共有**ページの**共有されたリンク**タブにあるリンクです。

報告の対象はアカウントではなく、個々のファイル、コメント、リンクです。報告には報告した人が記録されるため、dosyaのチームは報告の背景にいる人を確認できます。app.dosya.devのブラウザ版アプリには、まだこの操作がありません。公開の共有リンクを受け取った場合は、代わりに共有ページの下部にある**不正利用を報告**を使ってください。

## 選べる理由

スマートフォンのアプリでは、違法なコンテンツ、児童の性的虐待、マルウェアまたはウイルス、フィッシングまたは詐欺、嫌がらせやいじめ、ヘイトスピーチ、性的なコンテンツ、個人情報、著作権の侵害、スパム、その他から選べます。

デスクトップアプリでは、**児童性的虐待コンテンツ**、**嫌がらせまたは脅迫**、**憎悪または暴力**、**プライバシーの侵害**、**著作権の侵害**のように、一部の表現が異なります。選択肢の中身は同じです。

## 手順

1. 上で説明した場所から、報告したいファイル、フォルダー、コメント、共有リンクを探します。
2. **通報**（デスクトップアプリでは**報告**）を選択します。画面には対象の名前と、チームがすべての報告を確認することが表示されます。
3. **通報する理由は何ですか？**（デスクトップアプリでは**報告する理由**）で、最も当てはまる理由を1つ選びます。
4. **詳細（任意）**に、どこで見たか、なぜ有害なのかなど、確認に役立つことを書きます。最大5,000文字まで入力できます。
5. **通報を送信**（デスクトップアプリでは**報告を送信**）を選択します。
6. **通報ありがとうございます。チームが確認します。**というメッセージが表示されることを確認します。代わりにエラーが表示された場合は、少し時間をおいてからもう一度お試しください。

## 報告後の流れ

報告は、名前とアカウントのメールアドレスとともに、公開の不正利用フォームから届く報告と同じキューに入ります。報告したことは、報告された人には知らされません。アプリには報告の状況は表示されませんが、詳しい情報が必要な場合は、アカウントのメールアドレスにdosyaから返信することがあります。報告は1時間に20件まで送信できます。

dosya自体のセキュリティ上の弱点については、代わりに[セキュリティの脆弱性を安全に報告する](/troubleshooting/report-security-issue)の手順に従ってください。

## 期待される結果

お礼のメッセージが表示され、元の画面に戻ります。対象は、チームが対応するまで表示されたままです。その人のコメント、共有、招待をすぐに表示されないようにするには、[その人をブロック](/account/block-people)してください。

## 関連ガイド

- [ユーザーをブロックする、ブロックを解除する](/account/block-people)
- [共有リンクのアクセス問題を報告する](/sharing/share-recipient-report-problem)
- [ファイルのコメントを開く](/files/comments-open-file-thread)
