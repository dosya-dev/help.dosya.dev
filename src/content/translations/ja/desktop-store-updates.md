---
{
  "articleId": "hc-desktop-store-updates",
  "locale": "ja",
  "revision": 1,
  "title": "アプリストアから更新をインストールする",
  "summary": "Microsoft Store、Mac App Store、Snapからインストールしたアプリをそれぞれのストアで更新し、インストール済みのdosyaのバージョンと同期状態を確認します。",
  "category": "desktop",
  "articleSlug": "desktop-store-updates",
  "status": "published",
  "lastReviewed": "2026-11-08",
  "verification": "apps/desktop/src/renderer/pages/ProfilePage.tsx、apps/desktop/src/renderer/pages/AboutPage.tsx、apps/desktop/src/renderer/lib/about-info.ts、apps/desktop/src/renderer/lib/store-surfaces.ts、apps/desktop/src/main/distribution.ts、apps/desktop/src/main/updater.tsをもとにローカルで確認しました。ストアの操作、配布経路の検出、更新処理を調査しました。本番ストアは開いておらず、本番環境での操作も行っていません。",
  "related": [
    "hc-desktop-install",
    "hc-desktop-sync-issues"
  ],
  "keywords": [
    "デスクトップのストア更新",
    "デスクトップアプリのライフサイクル",
    "dosyaヘルプ",
    "クラウドストレージ"
  ],
  "sourceRevision": 8,
  "sourceHash": "1643431a3d5223586f8f3813074cd8fe7a1b3ca04c4d5115e0b5412805df6aff"
}
---
Microsoft Store、Mac App Store、Snapからインストールしたアプリはストアで管理されます。同じアプリを2つの更新システムが同時に置き換えないよう、これらのビルドではdosyaの直接ダウンロードによる更新機能が無効になります。

<figure class="help-screenshot"><a class="workflow-map-link" href="/screenshots/desktop-store-updates-workflow-map-2026-10-14.webp" data-light-href="/screenshots/desktop-store-updates-workflow-map-2026-10-14.webp" data-dark-href="/screenshots/desktop-store-updates-workflow-map-2026-10-14-dark.webp"><picture class="workflow-map"><source data-theme-source="dark" media="not all" srcset="/screenshots/desktop-store-updates-workflow-map-2026-10-14-dark.webp" type="image/webp" /><img src="/screenshots/desktop-store-updates-workflow-map-2026-10-14.webp" alt="Microsoft Store、Mac App Store、Snapからインストールしたデスクトップアプリをストアで更新する手順図。" width="1200" height="675" loading="lazy" decoding="async" /></picture></a><figcaption>dosyaについての画面からストアを開き、更新後に戻ってインストール済みのバージョンを確認してください。<a class="workflow-map-full" href="/screenshots/desktop-store-updates-workflow-map-2026-10-14.webp" data-light-href="/screenshots/desktop-store-updates-workflow-map-2026-10-14.webp" data-dark-href="/screenshots/desktop-store-updates-workflow-map-2026-10-14-dark.webp">スクリーンショットを原寸大で開く</a>。</figcaption></figure>

## 始める前に

- **「dosya」について**を開き、**チャンネル**と**バージョン**を確認して、インストール済みのビルドを特定します。Microsoft StoreとMac App Storeのビルドには各ストアの更新ページを開く操作が表示されます。Snapにはアプリ内にストアを開く操作はありません。
- ストアの更新を適用する前に、開いている作業を保存し、実行中の転送が完了するまで待ちます。
- ストア経由の配布にdosyaのプランやワークスペースのロールの条件はありません。インストールできるかどうかは、OSのストアアカウント、管理者ポリシー、パッケージマネージャーの権限によって決まります。
- ストア版に直接インストーラーを上書きダウンロードしないでください。ストア版では**プロフィール → アプリについて**の直接ダウンロードによる更新操作は表示されません。

## 手順

1. **「dosya」について**で、表示されている**バージョン**と**チャンネル**を記録します。
2. Microsoft Storeの場合は**Microsoft Storeを開く**を選択します。dosyaがストアの更新ページを開くので、そこで更新を確認し、dosyaをインストールします。
3. Mac App Storeの場合は**Mac App Storeを開く**を選択します。dosyaがApp Storeの更新ページを開くので、アプリを所有するApple IDで利用可能なdosyaのバージョンをインストールします。
4. Snap Storeにはストアを開くボタンがありません。snapdは独自のスケジュールでインストール済みのsnapを更新します。すぐに更新を要求するには、その端末で必要な権限を使い、ターミナルで**snap refresh dosya**を実行します。
5. ストアまたはsnapコマンドの完了を待ちます。プラットフォームがdosyaを再起動しなかった場合は、完全に終了して再び開きます。
6. **「dosya」について**を再び開き、表示された**バージョン**を更新前に記録した値と比較します。

<figure class="help-screenshot"><a href="/screenshots/desktop-workspace-2026-10-10.webp"><img src="/screenshots/desktop-workspace-2026-10-10.webp" alt="ストア経由でインストールされたバージョンと再開したファイル操作を確認するため、再度開いたdosyaデスクトップのワークスペース。" width="1100" height="800" loading="lazy" decoding="async" /></a><figcaption>dosya内で新しいバージョンを確認し、目的のワークスペースと転送が正常であることを確かめてください。<a href="/screenshots/desktop-workspace-2026-10-10.webp">スクリーンショットを原寸大で開く</a>。</figcaption></figure>

## ストアが管理する内容

ストア版は内部的に**store-managed**と報告されます。自己更新の確認、インストール、ファイルを表示する処理は何も行わず、更新機能はdosyaの実行ファイル配信先に接続しません。Microsoft StoreとMac App Storeのビルドは各ストアの更新ページを開けます。Snapはsnapdを使い、クリックして開くページはありません。

ダウンロード容量、配信時期、承認の表示、更新を元に戻せるかどうか、組織がリリースをブロックするかどうかはストアが管理します。dosyaはインストール済みのバージョンを表示できますが、遅れているストアの配信を強制することはできません。

## トラブルシューティング

- ストア操作後にインストール済みのバージョンを確認できない場合は、インストールできなかったと判断する前にdosyaを完全に再起動し、**「dosya」について**を再確認してください。
- Microsoft StoreまたはMac App Storeを開いてもdosyaの更新がない場合は、更新リストを再読み込みし、アプリをインストールしたストアアカウントと同じアカウントか確認してください。段階的なリリースでは、その端末にまだ提供されていない場合があります。
- **snap refresh dosya**で権限不足が報告された場合は、その端末で承認された管理者の手順で実行してください。配布経路を変更する意図がない限り、snapをAppImageに置き換えないでください。
- ページに直接ダウンロードの操作が表示される場合、このインストールは**direct**と判定されています。ストアの手順ではなく、直接更新のガイドを使ってください。
- バージョンが変わっても同期が停止したままの場合は、対象のワークスペースを開き直し、別途同期を診断してください。ストアからのインストールでクラウド上のファイルは変更されません。

## 完了後の状態

該当するストアがアプリのパッケージを置き換え、dosyaについての画面にインストール済みのバージョンが表示されます。既存のクラウドデータはアカウントに残ります。更新を元に戻す場合はストアの規則に従います。パッケージを置き換える前に、未同期のローカル作業を保存してください。

## 関連ガイド

- [デスクトップアプリをインストールする](/desktop/install-and-sign-in)
- [デスクトップの同期を診断する](/desktop/sync-issues)
