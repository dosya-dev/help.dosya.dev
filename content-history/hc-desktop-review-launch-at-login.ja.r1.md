---
{
  "articleId": "hc-desktop-review-launch-at-login",
  "locale": "ja",
  "revision": 1,
  "title": "サインイン時の起動動作を確認する",
  "summary": "対応するデスクトップ版でdosyaに保存されたサインイン時の起動状態を確認し、サインインを1回テストして、設定が表示されない場合や拒否された場合の原因を調べます。",
  "category": "desktop",
  "articleSlug": "desktop-review-launch-at-login",
  "status": "published",
  "lastReviewed": "2026-11-08",
  "verification": "2026-10-14に`apps/desktop/src/main/login-item.ts`、`ipc.ts`、`window-show.ts`とそのテストで起動の対応状況と適用状態の処理を確認しました。本番環境でのサインインは実施していません。",
  "related": [
    "hc-desktop-install",
    "hc-desktop-check-updates"
  ],
  "keywords": [
    "デスクトップ サインイン時 起動 確認",
    "デスクトップアプリ ライフサイクル 詳細",
    "dosya ヘルプ",
    "デスクトップ クラウドストレージ"
  ],
  "sourceRevision": 5,
  "sourceHash": "21108d4aa1eddff11edddbfa541c56f4546f707149419af700cc349949ada9cf"
}
---
dosyaが意図せず起動する、起動しない、または保存した切り替えを無視しているように見える場合は、**サインイン時に起動**を確認してください。この設定はOSのユーザーアカウントに属します。使用中のdosyaワークスペース、サブスクリプション、ワークスペースのロールには依存しません。

<figure class="help-screenshot">
  <a href="/screenshots/desktop-review-launch-at-login-help-workflow-2026-10-14.webp"><img src="/screenshots/desktop-review-launch-at-login-help-workflow-2026-10-14.webp" alt="サインイン時の起動スイッチを確認し、OSへのサインインをテストして適用結果を比較する手順図。" width="1200" height="675" loading="lazy" decoding="async" /></a>
  <figcaption>ほかのデスクトップ設定を変更する前に、条件を整えたサインインテストを1回行い、切り替え、配布版、起動結果を確認します。<a href="/screenshots/desktop-review-launch-at-login-help-workflow-2026-10-14.webp">スクリーンショットを原寸大で開く</a>。</figcaption>
</figure>

## 始める前に

- **同期 → 設定**を開き、**デスクトップアプリ**セクションを探してください。
- インストールした配布版とOSのバージョンを記録してください。Mac App Store版ではmacOS 13以降でこの切り替えに対応しています。macOS 12の場合と、対応するシステムバージョンを読み取れない場合は非表示になります。
- コンピューターからサインアウトする前に、重要な転送を完了するか一時停止してください。サインアウトすると実行中の処理は中断されます。
- 重複するdosyaウィンドウを閉じ、手動で作成した別のOS起動項目からもアプリが起動していないか確認してください。

## 手順

1. **サインイン時に起動**とその説明**サインイン時に「dosya」を自動起動**を確認します。表示される切り替えはローカルの設定ファイルだけでなく、OSに適用されたサインイン項目の状態に基づきます。
2. 設定を1回切り替え、操作が完了するまで待ってから設定画面を閉じて開き直します。アプリはOSにサインイン項目の更新を要求し、適用された状態を読み取ります。OSが登録を拒否した場合、切り替えはオフのままになることがあります。
3. 実際にOSからサインアウトして再度サインインし、1回テストします。dosyaを終了して開き直すだけではサインイン項目のテストになりません。
4. macOSまたはWindowsでは、バックグラウンドアプリの初期化を数秒待ってからトレイまたはメニューバーのアイコンでdosyaを開きます。サインイン時の起動は意図的に非表示になります。macOSは`wasOpenedAsHidden`を報告し、Windowsは`--hidden`引数を登録します。メインウィンドウがフォーカスを奪うことはありません。
5. LinuxとAppleのストア以外の配布版では、Electronの通常のヘルパー機構で登録します。デスクトップコードで明示的に非表示起動を検出するのはmacOSとWindowsです。Linuxでは同じトレイ動作を前提にせず、dosyaが起動するかどうかで判断してください。
6. **同期 → 設定**に戻ります。切り替えが希望する状態のままであることを確認し、**概要**で目的のペアを確認してください。

<figure class="help-screenshot">
  <a href="/screenshots/desktop-app-overview-2026-10-13.webp"><img src="/screenshots/desktop-app-overview-2026-10-13.webp" alt="サインイン時の起動テスト後に、アプリと同期ワークスペースが読み込まれたことを確認するためのdosyaデスクトップの概要。" width="1200" height="630" loading="lazy" decoding="async" /></a>
  <figcaption>OSへのサインイン後にバックグラウンドアプリを開き、目的のワークスペースとペアの状態を確認してください。<a href="/screenshots/desktop-app-overview-2026-10-13.webp">スクリーンショットを原寸大で開く</a>。</figcaption>
</figure>

## 期待される結果

対応する版で有効にすると、dosyaは現在のOSアカウントに1回登録され、次のサインイン時に起動します。macOSまたはWindowsでは、トレイかメニューバーから開くまで非表示のままです。切り替えをオフにすると要求されたサインイン時の起動は解除されますが、dosyaからのサインアウト、同期ペアの削除、ファイルの削除は行われません。

## トラブルシューティング

**切り替えが表示されない。** サンドボックス化されたMac App Store版では、macOS 12の場合やOSのバージョンを読み取れない場合に非表示になります。macOSを13以降にアップデートするか、dosyaを手動で起動してください。ワークスペースの権限を変更しても表示されません。

**切り替えがオフに戻る。** アプリはOSが受け付けた状態を表示します。OSのサインイン項目の設定とセキュリティポリシーを確認してから、もう一度お試しください。OSによる拒否の可能性を確認するまでは再インストールは不要です。

**2つ起動しているように見える。** 別のショートカット、スケジュールされたタスク、手動で追加したサインイン項目を削除し、アプリ内の切り替えによる登録だけを残してください。Windowsの状態取得処理は古い実行ファイルのサインイン項目も認識するため、以前の設定が原因の場合もあります。

**macOSまたはWindowsでdosyaは起動したがウィンドウが表示されない。** サインイン時の自動起動では意図された非表示の状態です。トレイまたはメニューバーのアイコンを使用し、同期の概要でエラーを確認してください。

## 関連ガイド

- [デスクトップアプリをインストールしてサインインする](/desktop/install-and-sign-in)
- [デスクトップのアップデートを確認する](/desktop/desktop-check-updates)
