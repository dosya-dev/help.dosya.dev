---
{
  "articleId": "hc-desktop-find-installed-version",
  "locale": "ja",
  "revision": 1,
  "title": "インストール済みのdosyaデスクトップ版を確認する",
  "summary": "dosyaデスクトップ版の正確なバージョン、配布チャネル、システムのアーキテクチャ、エンジンのバージョン、サインイン中のアカウント、現在の同期状況を確認します。",
  "category": "desktop",
  "articleSlug": "desktop-find-installed-version",
  "status": "published",
  "lastReviewed": "2026-11-08",
  "verification": "apps/desktop/src/renderer/pages/AboutPage.tsx、apps/desktop/src/renderer/lib/about-info.ts、apps/desktop/src/main/about-window.ts、apps/desktop/src/main/menu-template.tsのローカルコードで検証しました。公開済みデスクトップパッケージは本番環境で起動していません。",
  "related": [
    "hc-desktop-install",
    "hc-desktop-check-updates"
  ],
  "keywords": [
    "デスクトップのインストール済みバージョン",
    "デスクトップアプリのライフサイクルの詳細",
    "dosyaヘルプ",
    "デスクトップのクラウドストレージ"
  ],
  "sourceRevision": 5,
  "sourceHash": "5c0c19c101223a82fa57786f36a1b582ea2c0dfd51eee5292fa0ee8f7ceb30f6"
}
---
**「dosya」について**は、現在実行中のクライアントを確認できるアプリ内の画面です。アプリのバージョンと配布チャネルを区別し、サポート用にコピーできる情報を表示します。

<figure class="help-screenshot"><a class="workflow-map-link" href="/screenshots/desktop-find-installed-version-help-workflow-2026-10-14.webp" data-light-href="/screenshots/desktop-find-installed-version-help-workflow-2026-10-14.webp" data-dark-href="/screenshots/desktop-find-installed-version-help-workflow-2026-10-14-dark.webp"><picture class="workflow-map"><source data-theme-source="dark" media="not all" srcset="/screenshots/desktop-find-installed-version-help-workflow-2026-10-14-dark.webp" type="image/webp" /><img src="/screenshots/desktop-find-installed-version-help-workflow-2026-10-14.webp" alt="4つのパネルで、About dosyaを開き、実行中のVersionとパッケージのChannelを確認し、Copy Details後のCopiedを確認する手順を示します。" width="1200" height="675" loading="lazy" decoding="async" /></picture></a><figcaption>About dosyaで実行ファイルと更新元を確認し、サポート用の情報を非公開でコピーします。<a class="workflow-map-full" href="/screenshots/desktop-find-installed-version-help-workflow-2026-10-14.webp" data-light-href="/screenshots/desktop-find-installed-version-help-workflow-2026-10-14.webp" data-dark-href="/screenshots/desktop-find-installed-version-help-workflow-2026-10-14-dark.webp">スクリーンショットを原寸で開く</a>。</figcaption></figure>

**はじめる前に**

- バージョンを確認したい実行中のデスクトップクライアントを開いてください。インストーラーのファイル名や以前ダウンロードしたファイルでは確認しないでください。
- この確認はローカルで行います。ワークスペースのロールは問われず、更新の確認や本番環境の変更も必要ありません。

## 手順

1. アプリケーションメニューを開き、**「dosya」について**を選択します。専用パネルは400×540ピクセルで、メインウィンドウが存在する場合はその上に開きます。
2. 最初の行`Version _version_`を確認します。この値は、更新が完了した後も含め、現在実行中の実行ファイルを示します。
3. **チャンネル**を確認します。値は**直接ダウンロード**、**Mac App Store**、**Microsoft Store**、**Snap Store**のいずれかです。この行は読み込まれたAbout情報の一部であり、任意のリリースラベルではありません。
4. プラットフォームとCPUアーキテクチャを示す**システム**と、ElectronとChromiumのバージョンを示す**エンジン**を記録します。サポートにOSカーネルのリリース情報が必要な場合は、**問題を報告…**の診断情報を使ってください。
5. **サインイン中のアカウント**と**同期**を確認し、バージョンを対象のセッションと対応付けます。同期状態には**フォルダーなし**、**一時停止中**、エラー、同期中、未同期のファイル、**すべて同期済み**が表示される場合があります。
6. **詳細をコピー**を選択します。**コピーしました**が1.5秒間表示されることを確認し、非公開のメモまたはサポートレポートに情報を貼り付けて、不要なアカウント情報を削除してください。

<figure class="help-screenshot"><a href="/screenshots/desktop-app-overview-2026-10-13.webp"><img src="/screenshots/desktop-app-overview-2026-10-13.webp" alt="インストール済みクライアントを確認するAboutパネルの背後にあるdosyaデスクトップの概要画面。" width="1200" height="630" loading="lazy" decoding="async" /></a><figcaption>実行中のクライアントからAboutを開くと、現在使っている実行ファイルのバージョンを記録できます。<a href="/screenshots/desktop-app-overview-2026-10-13.webp">スクリーンショットを原寸で開く</a>。</figcaption></figure>

## 完了後の状態

コピーした記録には、実行中のdosyaのバージョン、チャネル、システムのアーキテクチャ、エンジン、アカウント、同期状況が含まれます。表示される場合は**Finderの保存場所**の行でmacOSアプリの場所も確認できます。

**「dosya」について**を読み込めない場合は、表示されている内容を記録し、診断情報を得るには**ヘルプ → 問題を報告…**を使ってください。ダウンロードしたインストーラーのバージョンを、実行中のアプリのバージョンの代わりにしないでください。

## 関連ガイド

- [デスクトップアプリをインストールしてサインインする](/desktop/install-and-sign-in)
- [デスクトップアプリの更新を確認する](/desktop/desktop-check-updates)
