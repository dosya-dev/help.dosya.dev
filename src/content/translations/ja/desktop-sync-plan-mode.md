---
{
  "articleId": "hc-desktop-sync-plan-mode",
  "locale": "ja",
  "revision": 1,
  "title": "フォルダーのデスクトップ同期モードを選ぶ",
  "summary": "変更を行う場所、削除の反映先、完全同期での競合の解決方法を決め、5つのデスクトップ同期モードから選びます。",
  "category": "desktop",
  "articleSlug": "desktop-sync-plan-mode",
  "status": "published",
  "lastReviewed": "2026-11-08",
  "verification": "2026-10-15にapps/desktop/src/renderer/pages/SyncPage.tsx、apps/desktop/src/main/sync/types.ts、apps/desktop/src/main/sync/planner.tsのコードをローカルで確認しました。データを破壊する可能性のあるモードの影響は本番環境では試していません。",
  "related": [
    "hc-desktop-sync-modes",
    "hc-desktop-sync-folder"
  ],
  "keywords": [
    "デスクトップ同期モードの選択",
    "デスクトップ同期の計画",
    "dosyaヘルプ",
    "デスクトップのクラウドストレージ"
  ],
  "sourceRevision": 5,
  "sourceHash": "45105cb6d19a11eb1a43f2e52d0e60faab537887e67fa03c33180385235f2c63"
}
---
同期モードによって、どの変更が相手側に反映されるか、一方の削除で他方のファイルも削除されるかが決まります。**同期を開始**を選ぶ前に、正本とするデータの保存場所に合わせてモードを選択してください。

<figure class="help-screenshot"><a class="workflow-map-link" href="/screenshots/desktop-sync-plan-mode-help-workflow-2026-10-14.webp" data-light-href="/screenshots/desktop-sync-plan-mode-help-workflow-2026-10-14.webp" data-dark-href="/screenshots/desktop-sync-plan-mode-help-workflow-2026-10-14-dark.webp"><picture class="workflow-map"><source data-theme-source="dark" media="not all" srcset="/screenshots/desktop-sync-plan-mode-help-workflow-2026-10-14-dark.webp" type="image/webp" /><img src="/screenshots/desktop-sync-plan-mode-help-workflow-2026-10-14.webp" alt="同期モードの4段階の手順図。変更元を選び、アップロードとダウンロードの各モードで削除の動作を比較し、完全同期の競合処理を設定します。" width="1200" height="675" loading="lazy" decoding="async" /></picture></a><figcaption>フォルダーの管理方法に合わせて、変更元、削除ルール、完全同期の競合ポリシーを選びます。<a class="workflow-map-full" href="/screenshots/desktop-sync-plan-mode-help-workflow-2026-10-14.webp" data-light-href="/screenshots/desktop-sync-plan-mode-help-workflow-2026-10-14.webp" data-dark-href="/screenshots/desktop-sync-plan-mode-help-workflow-2026-10-14-dark.webp">スクリーンショットを原寸で開く</a>。</figcaption></figure>

## はじめる前に

**同期**で**同期フォルダーを追加**を選択し、クラウドとローカルのフォルダーを選びます。現在、デスクトップのウィザードには5つのモードがすべて表示されます。この一覧を切り替える別のサブスクリプションプラン設定はありません。

- **完全同期**は変更と削除を双方向に反映します。
- **クラウドにアップロード**はローカルの変更と削除を送信し、クラウドの変更はローカルに反映しません。
- **保護してアップロード**はローカルファイルをアップロードしますが、クラウドの内容は削除しません。
- **クラウドからダウンロード**はクラウドの変更をダウンロードし、クラウドでの削除をローカルに反映します。ローカルの変更は無視されます。
- **デバイスに保存**はクラウドファイルをダウンロードしますが、ローカルの内容は削除しません。

## 手順

1. ローカルフォルダー、クラウドフォルダー、またはその両方のどこで変更を行うか決めます。
2. ローカルでの削除でクラウドのデータを削除するか、クラウドでの削除でローカルのデータを削除するかをそれぞれ決めます。
3. ローカルを変更元とし、クラウドファイルを削除しない場合は**保護してアップロード**を、ローカルの削除を反映する場合は**クラウドにアップロード**を選択します。
4. ローカルコピーを保護する場合は**デバイスに保存**を、クラウドでの削除をデバイスにも反映する場合は**クラウドからダウンロード**を選択します。
5. 双方向で変更する場合は**完全同期**を選び、同じパスの競合に対して**両方のコピーを保持**または**最新の変更を優先**を選択します。
6. 不要なファイルを使ってデスクトップ同期と削除を試し、モードの転送方向と削除の動作を確認します。

<figure class="help-screenshot"><a href="/screenshots/desktop-sync-modes-2026-10-10.webp"><img src="/screenshots/desktop-sync-modes-2026-10-10.webp" alt="「フォルダーのデスクトップ同期モードを選ぶ」の参考画面。ローカルフォルダーとワークスペースの保存場所に対するdosyaデスクトップの同期モード選択画面です。" width="512" height="676" loading="lazy" decoding="async" /></a><figcaption>「フォルダーのデスクトップ同期モードを選ぶ」の参考画面。ローカルフォルダーとワークスペースの保存場所に対するdosyaデスクトップの同期モード選択画面です。<a href="/screenshots/desktop-sync-modes-2026-10-10.webp">スクリーンショットを原寸で開く</a>。</figcaption></figure>

一方向のモードでは転送と削除の操作が制限されますが、同じパスの競合には対応が必要になる場合があります。**保護してアップロード**はウィザードの初期設定で、新しいペアのクラウドに対する破壊的な動作が最も少ないモードです。

## 操作後の状態

テストの変更は選択したモードで許可された方向にのみ反映されます。削除が反対側に影響するのは、そのモードで削除の反映が明示的に含まれる場合だけです。

テストが想定と異なる場合は、データを追加する前にペアを一時停止するか外してください。対応付けを外すと以後の同期は停止し、既存のローカルファイルとクラウドファイルはそのまま残ります。

## 関連ガイド

- [同期モードを選ぶ](/desktop/sync-modes)
- [同期フォルダーを設定する](/desktop/sync-folder)
