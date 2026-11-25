---
{
  "articleId": "hc-desktop-choose-update-path",
  "locale": "ja",
  "revision": 1,
  "title": "デスクトップのアップデート方法を選ぶ",
  "summary": "インストール済みのdosyaデスクトップ版のチャネルを確認し、直接ダウンロード、Microsoft Store、Mac App Store、Snap、Linux AppImageの更新元を混在させずに、それぞれに合った方法でアップデートします。",
  "category": "desktop",
  "articleSlug": "desktop-choose-update-path",
  "status": "published",
  "lastReviewed": "2026-11-08",
  "verification": "apps/desktop/src/main/distribution.ts、apps/desktop/src/main/updater.ts、apps/desktop/src/main/update-install.ts、apps/desktop/src/renderer/pages/ProfilePage.tsx、apps/desktop/src/renderer/pages/AboutPage.tsx、apps/desktop/src/renderer/lib/about-info.ts、apps/desktop/src/renderer/lib/store-surfaces.ts、apps/desktop/src/main/menu-template.tsをローカルで検証しました。Profile → Aboutの直接アップデート操作、別のAbout dosya画面のストア操作、Snapの動作、インストーラーの終了確認、プラットフォームごとのアップデート方法を調査しました。ストアページ、本番のアップデートフィード、インストーラーは開いていません。",
  "related": [
    "hc-desktop-install",
    "hc-desktop-check-updates"
  ],
  "keywords": [
    "デスクトップのアップデート方法",
    "デスクトップアプリのライフサイクル",
    "dosyaヘルプ",
    "デスクトップのクラウドストレージ"
  ],
  "sourceRevision": 7,
  "sourceHash": "0bdc90ef1551c5206957cf7f1d80f3ec3bed671a7dc3c0066b1a85d7378a30e2"
}
---
dosyaはインストールされた配布版に応じてアップデート方法を選びます。まず**「dosya」について**の**チャンネル**を確認してください。直接ダウンロード版はdosyaのアップデート機能を利用でき、Microsoft Store版とMac App Store版はそれぞれのストア、Snap版はSnapのインストール環境を使ってアップデートします。

<figure class="help-screenshot"><a class="workflow-map-link" href="/screenshots/desktop-choose-update-path-help-workflow-2026-10-14.webp" data-light-href="/screenshots/desktop-choose-update-path-help-workflow-2026-10-14.webp" data-dark-href="/screenshots/desktop-choose-update-path-help-workflow-2026-10-14-dark.webp"><picture class="workflow-map"><source data-theme-source="dark" media="not all" srcset="/screenshots/desktop-choose-update-path-help-workflow-2026-10-14-dark.webp" type="image/webp" /><img src="/screenshots/desktop-choose-update-path-help-workflow-2026-10-14.webp" alt="4つのパネルで、About dosyaのVersionとChannelの確認、Direct download版のアップデート確認、Linux AppImageの置き換え、該当するストアを開く手順を示します。" width="1200" height="675" loading="lazy" decoding="async" /></picture></a><figcaption>まずインストール済みのチャネルを確認し、直接ダウンロード、AppImage、ストア管理のいずれかに合った方法でアップデートしてください。<a class="workflow-map-full" href="/screenshots/desktop-choose-update-path-help-workflow-2026-10-14.webp" data-light-href="/screenshots/desktop-choose-update-path-help-workflow-2026-10-14.webp" data-dark-href="/screenshots/desktop-choose-update-path-help-workflow-2026-10-14-dark.webp">スクリーンショットを原寸で開く</a>。</figcaption></figure>

**始める前に**

- **「dosya」について**を開き、**チャンネル**を確認してください。値は**直接ダウンロード**、**Microsoft Store**、**Mac App Store**、**Snap Store**のいずれかです。
- WindowsまたはmacOSの直接ダウンロード版のインストールで再起動する前に、未保存の作業を保存してください。デスクトップクライアントの確認やアップデートにワークスペースのロールや有料プランは必要ありません。

## 手順

1. アプリケーションメニューから**「dosya」について**を開き、**バージョン**と**チャンネル**を記録してください。これらはワークスペースやアカウントではなく、パッケージの配布版を示します。
2. **直接ダウンロード**の場合は**プロフィール → アプリについて**を開き、**アップデートを確認**を選択してください。アップデートの確認とダウンロードが終わるまで待ってください。
3. WindowsまたはmacOSの直接ダウンロード版ではエディターの作業を保存し、**インストールして再起動**を選択して未保存の作業に関する確認に従ってください。アプリは終了し、インストールが完了すると再起動します。
4. 直接ダウンロードしたLinux AppImageでは、アップデートの準備ができたら**ダウンロードしたファイルを表示**を選択してください。古いAppImageを手動で置き換え、実行権限を維持して新しいファイルを起動してください。
5. **Microsoft Store**または**Mac App Store**の場合は**「dosya」について**から**Open Microsoft Store**または**Open Mac App Store**を選択してください。各ストアがその配布版を管理します。**プロフィール → アプリについて**には直接アップデートの操作は表示されません。
6. **Snap Store**の場合はSnapのインストール環境で`snap refresh dosya`を実行してください。Snapにアプリ内のアップデート操作はありません。

<figure class="help-screenshot"><a href="/screenshots/desktop-app-overview-2026-10-13.webp"><img src="/screenshots/desktop-app-overview-2026-10-13.webp" alt="アップデート後に対象のアカウントとワークスペースが開くことを確認するdosyaデスクトップの概要画面。" width="1200" height="630" loading="lazy" decoding="async" /></a><figcaption>チャネルに合ったアップデートが完了したらdosyaを開き直し、使用できるワークスペースに戻ることを確認してください。<a href="/screenshots/desktop-app-overview-2026-10-13.webp">スクリーンショットを原寸で開く</a>。</figcaption></figure>

## 期待される結果

**「dosya」について**の**チャンネル**でインストール済みの配布版を確認できます。WindowsとmacOSの直接ダウンロード版はアップデートされたバージョンで再起動し、Linuxでは置き換えたAppImageが動作します。各ストアにはそれぞれのアップデート結果が表示されます。

目的の操作が表示されない場合は、**「dosya」について**と**プロフィール → アプリについて**の両方を確認してください。Microsoft Store版とMac App Store版では**「dosya」について**にストアのボタンが表示され、**プロフィール**には直接アップデートの操作が表示されません。Snapにアプリ内のアップデート操作はありません。

## 関連ガイド

- [デスクトップアプリをインストールしてサインインする](/desktop/install-and-sign-in)
- [デスクトップのアップデートを確認する](/desktop/desktop-check-updates)
