---
{
  "articleId": "hc-desktop-switch-workspaces",
  "locale": "ja",
  "revision": 1,
  "title": "デスクトップアプリでワークスペースを切り替える",
  "summary": "dosyaデスクトップのワークスペースを切り替え、保存された選択と対象が絞られたクエリを確認します。各ワークスペースのストレージと同期状態の表示についても説明します。",
  "category": "desktop",
  "articleSlug": "desktop-switch-workspaces",
  "status": "published",
  "lastReviewed": "2026-11-08",
  "verification": "apps/desktop/src/renderer/components/layout/Sidebar.tsx、apps/desktop/src/renderer/lib/workspace-context.tsx、apps/desktop/src/renderer/pages/FileBrowserPage.tsx、apps/desktop/src/renderer/pages/SearchPage.tsxを使ってローカルで確認しました。本番環境のワークスペースは選択していません。",
  "related": [
    "hc-desktop-system-tray",
    "hc-desktop-check-updates"
  ],
  "keywords": [
    "デスクトップのワークスペース切り替え",
    "デスクトップのナビゲーションと通知",
    "dosyaヘルプ",
    "クラウドストレージ"
  ],
  "sourceRevision": 5,
  "sourceHash": "7a12de128f1c4ceab28b06d44a6a77e580dcd7460a687ca7420fb9c8b6a2143d"
}
---
ワークスペースの切り替えでは、デスクトップのファイル、フォルダー、検索、ダッシュボードのクエリで使う有効なIDが変わります。各行には利用可能なストレージと小さな同期状態の表示が現れる場合もあります。

<figure class="help-screenshot"><a class="workflow-map-link" href="/screenshots/desktop-switch-workspaces-help-workflow-2026-10-14.webp" data-light-href="/screenshots/desktop-switch-workspaces-help-workflow-2026-10-14.webp" data-dark-href="/screenshots/desktop-switch-workspaces-help-workflow-2026-10-14-dark.webp"><picture class="workflow-map"><source data-theme-source="dark" media="not all" srcset="/screenshots/desktop-switch-workspaces-help-workflow-2026-10-14-dark.webp" type="image/webp" /><img src="/screenshots/desktop-switch-workspaces-help-workflow-2026-10-14.webp" alt="現在のワークスペースの操作を開き、アクセス権のある行を比較し、切り替え中の表示を待ち、ワークスペースに属するファイルまたは検索の内容を確認する4つのパネル。" width="1200" height="675" loading="lazy" decoding="async" /></picture></a><figcaption>アクセス権のあるワークスペースを選び、短時間表示される画面が閉じるのを待って、新しいワークスペースIDを使うページを確認してください。<a class="workflow-map-full" href="/screenshots/desktop-switch-workspaces-help-workflow-2026-10-14.webp" data-light-href="/screenshots/desktop-switch-workspaces-help-workflow-2026-10-14.webp" data-dark-href="/screenshots/desktop-switch-workspaces-help-workflow-2026-10-14-dark.webp">スクリーンショットを原寸大で開く</a>。</figcaption></figure>

**始める前に**

- 2つ以上のワークスペースに所属するアカウントにサインインしてください。
- フォームの未保存の値を現在のワークスペースに紐づけたい場合は、切り替える前に入力を完了してください。

## 手順

1. サイドバー上部の現在のワークスペースの操作を選択します。メニューにはサインイン中のアカウントに対して返されたワークスペースだけが表示されます。
2. 各行の名前とアイコンを確認します。ストレージデータがある場合は**空き_free_／_total_**が表示されます。点やスピナーはペアのエラー、同期中、一時停止中、同期済みを示すことがあります。
3. 別のワークスペースを選択します。有効な行にはチェックが付き、dosyaは選択したアイコンと名前とともに**ワークスペースを切り替え中…**を表示します。
4. 2秒間の表示後に画面が閉じるまで待ちます。選択は`dosya_active_workspace`として保存され、引き続きメンバーであれば次回起動時にも同じワークスペースを要求できます。
5. **ファイル**、**ダッシュボード**、または**検索**を開き、内容が選択したワークスペースに属することを確認します。ファイルと検索のクエリキーには有効なワークスペースIDが含まれるため、データは別々に取得されます。
6. 保存されたワークスペースを利用できない場合、dosyaはアクセス権のある最初のワークスペースに切り替わります。アップロード、削除、共有の前にメニューを開き直してチェックを確認してください。

<figure class="help-screenshot"><a href="/screenshots/desktop-app-overview-2026-10-13.webp"><img src="/screenshots/desktop-app-overview-2026-10-13.webp" alt="切り替え後に選択したワークスペース名とその内容を確認するdosyaデスクトップの概要。" width="1200" height="630" loading="lazy" decoding="async" /></a><figcaption>ファイルを操作する前に、ワークスペース名とそのワークスペースのページを確認してください。<a href="/screenshots/desktop-app-overview-2026-10-13.webp">スクリーンショットを原寸大で開く</a>。</figcaption></figure>

## 完了後の状態

サイドバーに新しく有効になったワークスペースが表示され、そのワークスペースのページではそのIDが使われます。ワークスペース一覧のデータは10秒後に古いとみなされ、ウィンドウにフォーカスが戻ると再取得されます。サインイン直後の最初の取得に失敗した場合は500 ms間隔で3回再試行します。

同期状態の表示は、そのワークスペースに割り当てられたペアを示します。全体のアクティビティログの各行がワークスペースで絞り込まれるわけではありません。アクティビティの情報をもとに操作する前に、ペア名を確認してください。

## 関連ガイド

- [デスクトップのシステムトレイを使う](/desktop/desktop-system-tray)
- [デスクトップの更新を確認する](/desktop/desktop-check-updates)
