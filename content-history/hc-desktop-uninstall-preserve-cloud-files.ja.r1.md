---
{
  "articleId": "hc-desktop-uninstall-preserve-cloud-files",
  "locale": "ja",
  "revision": 1,
  "title": "クラウドファイルを残してデスクトップアプリをアンインストールする",
  "summary": "クラウドとローカルのみにあるファイルを確認し、各同期ペアを外してからアンインストールします。Windows、macOS、Linuxごとのデータ保持の違いも確認します。",
  "category": "desktop",
  "articleSlug": "desktop-uninstall-preserve-cloud-files",
  "status": "published",
  "lastReviewed": "2026-11-08",
  "verification": "2026-10-15にapps/desktop/electron-builder.yml、apps/desktop/src/main/sync/index.ts、apps/desktop/src/renderer/pages/SyncPage.tsxのコードをローカルで確認しました。本番環境のインストールはアンインストールしていません。",
  "related": [
    "hc-desktop-install",
    "hc-desktop-check-updates"
  ],
  "keywords": [
    "デスクトップ アンインストール クラウドファイル保持",
    "デスクトップアプリのライフサイクル",
    "dosyaヘルプ",
    "デスクトップ クラウドストレージ"
  ],
  "sourceRevision": 5,
  "sourceHash": "b0c294fa3c3715d2f76de93027f0f9475a0c76f0e550e00878d98fce760b5945"
}
---
dosyaのアンインストールでは、クラウドへの削除リクエストは送信されず、同期フォルダーも消去されません。まずローカルにしかない作業を保護し、使用中の同期ペアを外してから、OSのアンインストール手順に従ってください。

<figure class="help-screenshot"><a class="workflow-map-link" href="/screenshots/desktop-uninstall-preserve-cloud-files-help-workflow-2026-10-14.webp" data-light-href="/screenshots/desktop-uninstall-preserve-cloud-files-help-workflow-2026-10-14.webp" data-dark-href="/screenshots/desktop-uninstall-preserve-cloud-files-help-workflow-2026-10-14-dark.webp"><picture class="workflow-map"><source data-theme-source="dark" media="not all" srcset="/screenshots/desktop-uninstall-preserve-cloud-files-help-workflow-2026-10-14-dark.webp" type="image/webp" /><img src="/screenshots/desktop-uninstall-preserve-cloud-files-help-workflow-2026-10-14.webp" alt="安全なアンインストールの4つの手順図。ペアと失敗を確認し、Webアプリでクラウドのファイルを確認し、ファイルを削除せずペアを外して、クラウドのパスを再確認します。" width="1200" height="675" loading="lazy" decoding="async" /></picture></a><figcaption>すべてのペアを記録し、クラウドを別途確認して、ファイルを削除せずにペアを外します。アンインストール後にWebアプリを再確認してください。<a class="workflow-map-full" href="/screenshots/desktop-uninstall-preserve-cloud-files-help-workflow-2026-10-14.webp" data-light-href="/screenshots/desktop-uninstall-preserve-cloud-files-help-workflow-2026-10-14.webp" data-dark-href="/screenshots/desktop-uninstall-preserve-cloud-files-help-workflow-2026-10-14-dark.webp">スクリーンショットを原寸で開く</a>。</figcaption></figure>

## 始める前に

各ペアの**問題**を確認し、重要なアップロードが完了するまで待ってください。代わりのないクラウドコピーは、Webアプリでパスと容量を確認し、内容を読めることも確かめてください。失敗した項目やローカルにしかない項目はすべて同期ルートの外にコピーしてください。

同期ページには次のように表示されます。**同期ペアを外すと同期は停止しますが、どちらのファイルも削除されません。**再インストール後に残った設定から同期が再開されるのを防ぐには、この方法をお勧めします。

## 手順

1. 各同期ペアのローカルルート、クラウドの転送先、モード、**N件のファイルが未同期です。**に表示されるファイルを一覧にしてください。
2. Webアプリを開き、重要なクラウドファイルをデスクトップクライアントとは別に確認してください。
3. ローカルにしかない項目や失敗した項目を、dosyaで管理されていないフォルダーにバックアップしてください。
4. 各ペアのメニューから**外す**を選択し、ローカルとクラウドのそれぞれにファイルが残っていることを確認してください。
5. OSの標準のアプリ削除手順でdosyaをアンインストールしてください。
6. Webアプリに再びサインインして同じクラウドパスを確認し、再インストール後に残ったローカルフォルダーを再利用するか決めてください。

<figure class="help-screenshot"><a href="/screenshots/desktop-app-overview-2026-10-13.webp"><img src="/screenshots/desktop-app-overview-2026-10-13.webp" alt="「クラウドファイルを残してデスクトップアプリをアンインストールする」の参考画面。dosyaデスクトップアプリの概要ページ。" width="1200" height="630" loading="lazy" decoding="async" /></a><figcaption>「クラウドファイルを残してデスクトップアプリをアンインストールする」の参考画面。dosyaデスクトップアプリの概要ページ。<a href="/screenshots/desktop-app-overview-2026-10-13.webp">スクリーンショットを原寸で開く</a>。</figcaption></figure>

WindowsではNSISアンインストーラーが`%APPDATA%/dosya`を削除します。セッション、ペア設定、ローカル同期インデックスが含まれますが、同期フォルダーは残ります。macOSとLinuxのパッケージは同等のユーザーデータの自動削除を要求しないため、設定がディスクに残る場合があります。

## 確認できる結果

ペアを外してアンインストールしてもクラウドファイルは削除されず、引き続き利用できます。ローカルの同期フォルダーも残ります。Windowsではdosyaのアプリデータが消去され、macOSまたはLinuxでは残る場合があります。

アンインストール前にクラウドファイルが見つからない場合は、作業を止めてローカルコピーまたは失敗した項目の記録から復旧してください。クライアントを削除しても、サービスに届かなかったアップロードは完了しません。

## 関連ガイド

- [デスクトップアプリをインストールしてサインインする](/desktop/install-and-sign-in)
- [デスクトップアプリの更新を確認する](/desktop/desktop-check-updates)
