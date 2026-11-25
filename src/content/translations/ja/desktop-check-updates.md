---
{
  "articleId": "hc-desktop-check-updates",
  "locale": "ja",
  "revision": 1,
  "title": "デスクトップアプリのアップデートを確認する",
  "summary": "直接ダウンロードしたデスクトップ版のアップデートを確認し、ダウンロードの状態を追って、Windows、macOS、Linuxで作業を失わずに安全にインストールします。",
  "category": "desktop",
  "articleSlug": "desktop-check-updates",
  "status": "published",
  "lastReviewed": "2026-11-08",
  "verification": "apps/desktop/src/renderer/pages/ProfilePage.tsx、apps/desktop/src/renderer/lib/about-info.ts、apps/desktop/src/main/updater.ts、apps/desktop/src/main/update-install.ts、apps/desktop/src/main/update-install.test.tsをローカルで検証しました。現在の操作と状態表示、エディターの未保存作業による終了確認、LinuxでのAppImageの手動表示、起動時と4時間ごとの確認、クラッシュループ保護を調査しました。本番環境のアップデートフィードとインストーラーは実行しておらず、本番操作も行っていません。",
  "related": [
    "hc-desktop-install",
    "hc-desktop-sync-issues"
  ],
  "keywords": [
    "デスクトップのアップデートを確認",
    "デスクトップアプリのライフサイクル",
    "dosyaヘルプ",
    "クラウドストレージ"
  ],
  "sourceRevision": 8,
  "sourceHash": "bca5e253f1b46da2512843e88eb7b1432ea507c076f5ac2472d9520e3b9b77ab"
}
---
直接ダウンロードしたdosyaはアップデートフィードを自動で確認し、手動でも確認できます。手動確認は**プロフィール → アプリについて**から開始します。ストア版では直接アップデートの操作は表示されず、ストアを通じてアップデートします。

<figure class="help-screenshot"><a class="workflow-map-link" href="/screenshots/desktop-check-updates-workflow-map-2026-10-14.webp" data-light-href="/screenshots/desktop-check-updates-workflow-map-2026-10-14.webp" data-dark-href="/screenshots/desktop-check-updates-workflow-map-2026-10-14-dark.webp"><picture class="workflow-map"><source data-theme-source="dark" media="not all" srcset="/screenshots/desktop-check-updates-workflow-map-2026-10-14-dark.webp" type="image/webp" /><img src="/screenshots/desktop-check-updates-workflow-map-2026-10-14.webp" alt="直接ダウンロードしたデスクトップ版でCheck for updatesからダウンロード、再起動、バージョン確認まで進む手順。" width="1200" height="675" loading="lazy" decoding="async" /></picture></a><figcaption>アップデート状態を確認し、進行中の転送が安全な段階に達してからインストールしてください。<a class="workflow-map-full" href="/screenshots/desktop-check-updates-workflow-map-2026-10-14.webp" data-light-href="/screenshots/desktop-check-updates-workflow-map-2026-10-14.webp" data-dark-href="/screenshots/desktop-check-updates-workflow-map-2026-10-14-dark.webp">スクリーンショットを原寸で開く</a>。</figcaption></figure>

## 始める前に

- **プロフィール → アプリについて**を開き、アップデートを確認する前にアプリ名と現在の**バージョン{version}**を確認してください。
- 再起動する前にエディターの作業を保存し、アップロード、ダウンロード、同期の変更が落ち着くまで待ってください。アップデートはサインインしているすべてのプランで利用でき、ワークスペースのロールは必要ありません。
- この手順はWindows、macOS、Linuxの直接ダウンロード版に適用されます。ストア版ではアプリ内のアップデート操作が表示されません。Microsoft Store、Mac App Store、Snapについてはチャネルのガイドを参照してください。
- **api.dosya.dev**へのネットワーク接続を維持してください。パッケージ版アプリは毎回の起動から5秒後にフィードの確認が予定されています。クラッシュループ保護中を除き、実行中は4時間ごとにも確認します。

## 手順

1. **プロフィール → アプリについて**で**アップデートを確認**を選択してください。状態が**確認中…**に変わります。
2. アップデートがある場合は**ダウンロード中：{percent}%**と表示されます。ダウンロードが完了するまで待ってください。
3. WindowsまたはmacOSではエディターの作業を保存したことを確認し、**インストールして再起動**を選択して未保存の作業に関する確認に従ってください。インストールが始まると**バージョン{version}をインストール中です。「dosya」はまもなく再起動します。**が表示され、アプリが終了し、インストール後に再起動します。
4. Linux AppImageでは**ダウンロードしたファイルを表示**を選択してください。ダウンロードしたバージョンを手動でインストールするよう状態欄に表示されます。使用中のAppImageを置き換え、実行権限を維持して、新しいファイルを起動してください。
5. 再起動後に**プロフィール → アプリについて**に戻り、**バージョン{version}**に目的のリリースが表示されることを確認してください。同期ペアが想定どおりの状態に戻ったことも確認してください。
6. **最新バージョンを使用しています。**と表示された場合、再起動は不要です。**アップデートできませんでした：{message}**が表示された場合は、再試行する前にメッセージを記録してください。

<figure class="help-screenshot"><a href="/screenshots/desktop-workspace-2026-10-10.webp"><img src="/screenshots/desktop-workspace-2026-10-10.webp" alt="再起動後にインストール済みのバージョンと同期状態を確認するdosyaデスクトップのワークスペース。" width="1100" height="800" loading="lazy" decoding="async" /></a><figcaption>インストール後、同じワークスペースを開き、アプリのバージョンと同期状態の両方を確認してください。<a href="/screenshots/desktop-workspace-2026-10-10.webp">スクリーンショットを原寸で開く</a>。</figcaption></figure>

## 状態、タイミング、保護機能

**プロフィール → アプリについて**のアップデート操作には**アップデートを確認**、**確認中…**、**ダウンロード中：{percent}%**、**インストールして再起動**が表示される場合があります。状態欄には**バージョン{version}をインストールできます。**、**最新バージョンを使用しています。**、**アップデートできませんでした：{message}**が表示されます。Linuxでは**ダウンロードしたファイルを表示**と表示され、手動インストールが必要と案内されます。このページにリリース履歴の一覧はありません。

WindowsまたはmacOSで再起動する前に、アプリはエディターの未保存作業を確認します。確認画面では**編集を続ける**または**このまま終了**を選べます。**編集を続ける**を選び、作業を保存してから再試行してください。ウィンドウがインストールを妨げ続ける場合、15秒後に強制終了されることがあります。Linuxではこの再起動インストーラーを使わず、ダウンロードしたAppImageを表示して手動で置き換えます。

クラッシュループ保護は最近の起動履歴を確認します。以前の起動記録が3件とも30秒以内にある場合、次の起動時に自動ダウンロードとインストールを無効にし、4時間ごとの定期確認だけを停止します。起動から5秒後の確認は実行されます。60秒間安定して動作すると記録は消去されます。問題のあるバージョンを繰り返し起動するより、手動で原因を調べる方が安全です。

## トラブルシューティング

- **アップデートできませんでした：{message}**にはアップデート機能のエラー文が含まれます。アップデートフィードへのネットワーク接続を確認し、メッセージを記録して、1回再試行してください。
- **インストールして再起動**が表示されない場合は、準備完了の状態になるまで待ってください。ストア版では直接アップデートの操作は表示されません。
- Linuxでは**ダウンロードしたファイルを表示**を選択し、使用中のAppImageを置き換えて実行権限を維持し、以前のファイルを削除する前に新しいファイルを起動してください。
- リリース情報は**リリースノート**リンクからdosya.dev/changelogを開いて確認してください。

## 期待される結果

直接ダウンロード版では**最新バージョンを使用しています。**と表示されるか、インストール済みのプラットフォーム用のアップデートがダウンロードされます。WindowsとmacOSではインストール後に新しいバージョンで再起動し、Linuxでは手動で置き換えるためのAppImageが表示されます。最後に**プロフィール → アプリについて**でバージョンを確認できます。

## 関連ガイド

- [デスクトップアプリをインストールする](/desktop/install-and-sign-in)
- [デスクトップの同期を診断する](/desktop/sync-issues)
