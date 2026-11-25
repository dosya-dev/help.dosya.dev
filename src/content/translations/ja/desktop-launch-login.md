---
{
  "articleId": "hc-desktop-launch-login",
  "locale": "ja",
  "revision": 1,
  "title": "サインイン後にdosyaを自動起動する",
  "summary": "OSへのサインイン時にdosyaを起動する設定を有効にし、macOSまたはWindowsで非表示で起動することを確認します。アプリを手動で開き直さずに同期ペアを使用できる状態にします。",
  "category": "desktop",
  "articleSlug": "desktop-launch-login",
  "status": "published",
  "lastReviewed": "2026-11-08",
  "verification": "2026-10-14に`apps/desktop/src/renderer/pages/SyncPage.tsx`、`main/ipc.ts`、`main/window-show.ts`で設定ラベルとサインイン項目の登録を確認しました。本番環境での起動は未検証です。",
  "related": [
    "hc-desktop-install",
    "hc-desktop-sync-issues"
  ],
  "keywords": [
    "デスクトップ サインイン時 起動",
    "デスクトップアプリ ライフサイクル",
    "dosya ヘルプ",
    "クラウドストレージ"
  ],
  "sourceRevision": 6,
  "sourceHash": "c57b16ce234b0f25f132364e4d4ecd3a1653c7035cc7d4bdbf2a9f018e560bb2"
}
---
OSのユーザーがサインインした後、このコンピューターでdosyaを自動起動するには**サインイン時に起動**をオンにしてください。macOSとWindowsでは、メインウィンドウをほかのアプリの前に表示せずに同期を初期化できるよう、自動起動時は非表示になります。

<figure class="help-screenshot">
  <a class="workflow-map-link" href="/screenshots/desktop-launch-login-workflow-map-2026-10-14.webp" data-light-href="/screenshots/desktop-launch-login-workflow-map-2026-10-14.webp" data-dark-href="/screenshots/desktop-launch-login-workflow-map-2026-10-14-dark.webp">
    <picture class="workflow-map"><source data-theme-source="dark" media="not all" srcset="/screenshots/desktop-launch-login-workflow-map-2026-10-14-dark.webp" type="image/webp" /><img src="/screenshots/desktop-launch-login-workflow-map-2026-10-14.webp" alt="サインイン時の起動を有効にし、再サインイン後にdosyaが非表示で起動することを確認する手順図。" width="1200" height="675" loading="lazy" decoding="async" /></picture>
  </a>
  <figcaption>dosyaの設定でOSのサインイン項目を有効にし、サインインを1回テストしてから同期の概要を確認します。<a class="workflow-map-full" href="/screenshots/desktop-launch-login-workflow-map-2026-10-14.webp" data-light-href="/screenshots/desktop-launch-login-workflow-map-2026-10-14.webp" data-dark-href="/screenshots/desktop-launch-login-workflow-map-2026-10-14-dark.webp">スクリーンショットを原寸大で開く</a>。</figcaption>
</figure>

## 始める前に

- dosyaデスクトップアプリにサインインし、現在の同期ペアがこのコンピューターで使用するものか確認してください。
- 起動項目が必要なOSのアカウントを使用してください。設定はdosyaのワークスペースごとではなく、コンピューターのユーザーごとです。
- Mac App Store版にはmacOS 13以降が必要です。直接ダウンロードしたmacOS版とAppleのストア以外から入手した版は通常のサインインヘルパーを使用します。
- 確認のためにサインアウトする前に作業内容を保存してください。ファイルが頻繁に変更されている場合は、先に同期を一時停止することをおすすめします。

## 手順

1. デスクトップのサイドバーで**同期**を開き、**設定**を選択して**デスクトップアプリ**までスクロールします。
2. **サインイン時に起動**をオンにします。その下には**サインイン時に「dosya」を自動起動**と表示されます。この切り替えはすぐに適用されます。別の**設定を保存**ボタンは並行数などの同期設定を制御するもので、起動を登録するために押す必要はありません。
3. 設定画面を離れてから開き直します。切り替えがオンのままであることを確認してください。アプリはOSから状態を読み取るため、オフの場合は登録が適用されていません。
4. 現在のOSセッションからサインアウトし、再度サインインします。macOSとWindowsではサインイン項目による起動は非表示のため、メインウィンドウは開きません。
5. トレイまたはメニューバーのアイコンからdosyaを開きます。**同期 → 概要**に移動し、各ペアが想定した状態であることを確認してください。**同期済み**、**同期中**、**一時停止中**、**オフライン**、**待機中**、**要確認**、**権限が必要**はそれぞれ異なる状態です。自動起動によって一時停止やエラーが解除されることはありません。

<figure class="help-screenshot">
  <a href="/screenshots/desktop-workspace-2026-10-10.webp"><img src="/screenshots/desktop-workspace-2026-10-10.webp" alt="サインイン時の起動後のdosyaデスクトップワークスペース。同期の概要を開いてペアの状態を確認するためのナビゲーションを表示しています。" width="1100" height="800" loading="lazy" decoding="async" /></a>
  <figcaption>サインイン後に非表示のバックグラウンドアプリを開き、自動同期を使う前に目的のワークスペースを確認してください。<a href="/screenshots/desktop-workspace-2026-10-10.webp">スクリーンショットを原寸大で開く</a>。</figcaption>
</figure>

## 期待される結果

OSへのサインイン後にdosyaが1回起動します。macOSまたはWindowsでは、開くまでトレイまたはメニューバーに常駐します。有効な既存のペアは、モード、権限、バッテリー設定、ネットワーク、保存された一時停止の状態に応じて同期エンジンで利用できるようになります。起動を有効にしても、新しいペアの作成やファイルの移動は行われません。

後で**サインイン時に起動**をオフにしても、以降のコンピューターへのサインイン時の動作だけが変わります。現在のプロセスの終了、保存済みペアの無効化、dosyaセッションの取り消し、ローカルやクラウドのコンテンツの削除は行われません。

## トラブルシューティング

**サインイン時の起動が表示されない。** Mac App Store版はmacOS 12で必要なサービスを登録できないため、切り替えが非表示になります。macOS 13以降にアップグレードするか、サインイン後にdosyaを手動で開いてください。

**切り替えをオンに保てない。** OSからサインイン項目が有効になったと報告されませんでした。OSのサインイン項目またはスタートアップアプリの設定とデバイスポリシーを確認し、アプリ内で再度操作してください。

**起動後も同期が一時停止のまま。** 手動で行った全体の一時停止は維持されます。**すべて再開**を使用してください。30分、1時間、4時間、8時間の時間指定の一時停止は、保存された期限に終了し、同期が再開されます。起動しても解除されません。

**サインイン後にアプリが前面に開く。** 対応するmacOSとWindowsの起動経路では、サインイン時の起動には非表示で開くためのシグナルが付与されます。別のショートカットやランチャーではなく、登録されたサインイン項目からdosyaが起動したことを確認してください。

## 関連ガイド

- [デスクトップアプリをインストールする](/desktop/install-and-sign-in)
- [デスクトップの同期を診断する](/desktop/sync-issues)
