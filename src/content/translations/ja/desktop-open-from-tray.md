---
{
  "articleId": "hc-desktop-open-from-tray",
  "locale": "ja",
  "revision": 1,
  "title": "システムトレイまたはメニューバーからdosyaを開く",
  "summary": "WindowsまたはLinuxのシステムトレイやmacOSのメニューバーからdosyaを開くかウィンドウを再作成します。常駐するバックグラウンドプロセスでは同期が継続します。",
  "category": "desktop",
  "articleSlug": "desktop-open-from-tray",
  "status": "published",
  "lastReviewed": "2026-11-08",
  "verification": "apps/desktop/src/main/tray.ts、apps/desktop/src/main/index.ts、apps/desktop/src/main/window-show.ts、apps/desktop/src/main/window-reclaim.ts、apps/desktop/src/main/window-reclaim.test.tsをローカルで確認しました。本番環境のネイティブトレイ環境は確認していません。",
  "related": [
    "hc-desktop-system-tray",
    "hc-desktop-check-updates"
  ],
  "keywords": [
    "デスクトップ トレイから開く",
    "デスクトップ ナビゲーション 通知",
    "dosya ヘルプ",
    "デスクトップ クラウドストレージ"
  ],
  "sourceRevision": 5,
  "sourceHash": "55e7850db770091be3f89ba10ade9e5772cd91d5d258202b521c5150432502e5"
}
---
dosyaのウィンドウを閉じると、通常はアプリを終了せずに非表示になります。トレイまたはメニューバーのアイコンからウィンドウを再表示できます。レンダラーが非表示の間もアイコンには同期状態が反映されます。

<figure class="help-screenshot"><a class="workflow-map-link" href="/screenshots/desktop-open-from-tray-help-workflow-2026-10-14.webp" data-light-href="/screenshots/desktop-open-from-tray-help-workflow-2026-10-14.webp" data-dark-href="/screenshots/desktop-open-from-tray-help-workflow-2026-10-14-dark.webp"><picture class="workflow-map"><source data-theme-source="dark" media="not all" srcset="/screenshots/desktop-open-from-tray-help-workflow-2026-10-14-dark.webp" type="image/webp" /><img src="/screenshots/desktop-open-from-tray-help-workflow-2026-10-14.webp" alt="トレイのツールチップの確認、Open dosyaの選択、5分後に解放されたウィンドウの再作成、プロセス停止時だけのQuit dosyaの使用を示す4つのパネル。" width="1200" height="675" loading="lazy" decoding="async" /></picture></a><figcaption>通常のウィンドウを閉じた後や解放された後はトレイからウィンドウを開き、プロセスを終了するときだけQuit dosyaを使います。<a class="workflow-map-full" href="/screenshots/desktop-open-from-tray-help-workflow-2026-10-14.webp" data-light-href="/screenshots/desktop-open-from-tray-help-workflow-2026-10-14.webp" data-dark-href="/screenshots/desktop-open-from-tray-help-workflow-2026-10-14-dark.webp">スクリーンショットを原寸大で開く</a>。</figcaption></figure>

**始める前に**

- Windows/LinuxのシステムトレイまたはmacOSのメニューバーで**dosya**アイコンを探してください。
- Linuxデスクトップでトレイアイコンが表示されない場合は、dosyaを再起動すると、常駐する単一インスタンスに非表示のウィンドウの表示または再作成が要求されます。

## 手順

1. アイコンのツールチップを確認します。状態を取得する前は**dosya**、同期エンジンが現在の状態を報告した後は`dosya - _sync summary_`と表示されます。
2. トレイアイコンをシングルクリックするか、メニューを開いて**「dosya」を開く**を選択します。Windowsではアイコンのダブルクリックも使えます。
3. メインウィンドウが表示され、フォーカスされるまで待ちます。非表示のレンダラーが既定の5分後に解放された場合、dosyaは古いレンダラーを復元せず、新しいウィンドウを作成します。
4. 再作成後に目的のアカウントとワークスペースを確認します。ウィンドウの位置と大きさは保存され、認証とメインプロセスの同期エンジンは通常の非表示や解放の後も維持されます。
5. 必要に応じてトレイの同期操作を確認します。ペアがある場合は**同期を再開**または**同期を一時停止**、**今すぐすべて同期**、**同期フォルダーを開く**が表示されます。**ファイルをアップロード…**はアップロード画面を開きます。
6. **「dosya」を終了**はプロセスを停止する必要がある場合だけ使用します。表示中のウィンドウを閉じると、トレイに対応する版ではバックグラウンドに戻り、終了処理は行われません。

<figure class="help-screenshot"><a href="/screenshots/desktop-app-overview-2026-10-13.webp"><img src="/screenshots/desktop-app-overview-2026-10-13.webp" alt="トレイまたはメニューバーからメインウィンドウを開き直した後のdosyaデスクトップの概要。" width="1200" height="630" loading="lazy" decoding="async" /></a><figcaption>再作成または再表示されたウィンドウが、サインイン済みの目的のワークスペースに戻ることを確認してください。<a href="/screenshots/desktop-app-overview-2026-10-13.webp">スクリーンショットを原寸大で開く</a>。</figcaption></figure>

## 期待される結果

dosyaが表示され、表示イベントの後に同期ストアが更新されます。非表示のウィンドウが5分後に解放されてレンダラーが破棄された場合も、バックグラウンド同期は継続していた可能性があります。

ウィンドウを閉じた後にアイコンが見つからない場合は、dosyaを再度起動してください。WindowsとLinuxでは単一インスタンスの処理が常駐プロセスにウィンドウの表示または再作成を要求します。macOSでは通常のアクティベーションによって表示されます。

## 関連ガイド

- [デスクトップのシステムトレイを使う](/desktop/desktop-system-tray)
- [デスクトップのアップデートを確認する](/desktop/desktop-check-updates)
