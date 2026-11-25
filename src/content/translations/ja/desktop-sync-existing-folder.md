---
{
  "articleId": "hc-desktop-sync-existing-folder",
  "locale": "ja",
  "revision": 1,
  "title": "既存のローカルフォルダーを安全に同期する",
  "summary": "既存フォルダーの両側のデータを失わずにペアを作成します。モードと競合ルールを選び、バックアップしてから初回同期の結果を確認します。",
  "category": "desktop",
  "articleSlug": "desktop-sync-existing-folder",
  "status": "published",
  "lastReviewed": "2026-11-08",
  "verification": "2026-10-15にapps/desktop/src/main/sync/index.ts、apps/desktop/src/main/sync/planner.ts、apps/desktop/src/main/sync/first-sync.test.ts、apps/desktop/src/main/sync/system-paths.ts、apps/desktop/src/renderer/pages/SyncPage.tsxと照合してローカルでコードを確認しました。この初回同期の手順は本番環境で実行していません。",
  "related": [
    "hc-desktop-sync-modes",
    "hc-desktop-sync-folder"
  ],
  "keywords": [
    "デスクトップ同期 既存フォルダー",
    "デスクトップ同期の計画",
    "dosyaヘルプ",
    "デスクトップのクラウドストレージ"
  ],
  "sourceRevision": 5,
  "sourceHash": "cd9823cfd447ca0867f8f2c017705bb60adbf6febe0aa3c3567fe7d8694c2e67"
}
---
すでにファイルが入っている2つのフォルダーをペアにすると、内容が統合されます。dosyaでは**同期を開始**の前に試しに実行することはできません。ペアを作成する前に、代替できないローカルデータをバックアップし、削除と競合のルールを選んでください。

<figure class="help-screenshot"><a class="workflow-map-link" href="/screenshots/desktop-sync-existing-folder-help-workflow-2026-10-14.webp" data-light-href="/screenshots/desktop-sync-existing-folder-help-workflow-2026-10-14.webp" data-dark-href="/screenshots/desktop-sync-existing-folder-help-workflow-2026-10-14-dark.webp"><picture class="workflow-map"><source data-theme-source="dark" media="not all" srcset="/screenshots/desktop-sync-existing-folder-help-workflow-2026-10-14-dark.webp" type="image/webp" /><img src="/screenshots/desktop-sync-existing-folder-help-workflow-2026-10-14.webp" alt="既存フォルダーをペアにする4段階の手順図。ローカルフォルダーのバックアップ、両方のパスの確認、Protect & UploadまたはFull Syncの選択、既知のファイルの確認を示しています。" width="1200" height="675" loading="lazy" decoding="async" /></picture></a><figcaption>ローカルフォルダーをバックアップし、両方のパスと基準にする側を確認してから、既知のファイルがクラウドに反映されたことを確認してください。<a class="workflow-map-full" href="/screenshots/desktop-sync-existing-folder-help-workflow-2026-10-14.webp" data-light-href="/screenshots/desktop-sync-existing-folder-help-workflow-2026-10-14.webp" data-dark-href="/screenshots/desktop-sync-existing-folder-help-workflow-2026-10-14-dark.webp">スクリーンショットを原寸大で開く</a>。</figcaption></figure>

## 始める前に

現在のデスクトップクライアントで**同期**を開き、目的のワークスペースにサインインしてください。ローカルフォルダーは設定済みの別の同期ルートと重複できません。dosyaはその選択を受け付けず、既存ペアの削除または別のフォルダーの選択を求めます。

内容をクラウドに届ける必要があるローカルフォルダーでは、**保護してアップロード**が最も安全な出発点です。ローカルの変更をアップロードし、クラウドファイルは削除しません。**完全同期**は削除を含むローカルとクラウドの変更を双方向に反映したい場合にのみ使用してください。

## 手順

1. 重要なローカルフォルダーを、dosyaのどの同期ルートにも含まれない別のバックアップ先にコピーしてください。
2. **同期**で**同期フォルダーを追加**を選択し、**クラウドフォルダー**で保存先を選び、**ローカルフォルダー**で既存のパスを選択してください。
3. ローカルフォルダーを基準にする場合は**保護してアップロード**を選択してください。クラウドのみにある項目をダウンロードし、削除を相互に反映したい場合にのみ**完全同期**を選択してください。
4. **完全同期**では、別々のファイルが同じパスを持つ可能性がある場合は**両方のコピーを保持**を選択したままにするか、タイムスタンプを確認したうえでのみ**最新の変更を優先**を選択してください。
5. 除外項目とフォルダーのサイズを確認し、**同期を開始**を選択してください。ペアが作成され、直ちに処理が始まります。
6. **アクティビティ**、**問題**、ローカルフォルダー、クラウドの保存先を調べ、既知の小さなファイルについて、パスとバイト内容が期待どおりであることを確認してください。

<figure class="help-screenshot"><a href="/screenshots/desktop-sync-modes-2026-10-10.webp"><img src="/screenshots/desktop-sync-modes-2026-10-10.webp" alt="「既存のローカルフォルダーを安全に同期する」の参考画像。dosyaデスクトップでローカルフォルダーとワークスペースの保存先に対する同期モードを選択しています。" width="512" height="676" loading="lazy" decoding="async" /></a><figcaption>「既存のローカルフォルダーを安全に同期する」の参考画像：dosyaデスクトップでローカルフォルダーとワークスペースの保存先に対する同期モードを選択しています。<a href="/screenshots/desktop-sync-modes-2026-10-10.webp">スクリーンショットを原寸大で開く</a>。</figcaption></figure>

初回のFull Syncでは、ローカルにのみあるファイルはアップロードされ、クラウドにのみあるファイルはダウンロードされます。両側にそれぞれ同じパスが存在する場合、**両方のコピーを保持**はローカル版の名前を日付とデバイス名を含む競合コピーに自動変更してアップロードします。次のサイクルでクラウド版が元のパスに復元されます。dosyaには両方のバージョンを保持したことを説明する通知が記録されます。一方、**最新の変更を優先**はクラウドの更新日時とローカルの変更日時を比較し、新しい側を転送します。

## 期待される結果

ペアが同期に表示され、サンプル項目が期待する保存先に届きます。初回の照合ではクラウドにのみある内容が削除と誤認されず、**両方のコピーを保持**ではどちらのバージョンも破棄されずに名前の異なる2つのファイルが残ります。

フォルダーが別の同期フォルダーの内部にある、別の同期フォルダーを含む、または重複しているとdosyaが通知した場合は、競合するペアを削除するか、重複しないローカルパスを選択してください。ペアを削除すると同期は停止しますが、どちら側のファイルも削除されません。

## 関連ガイド

- [同期モードを選ぶ](/desktop/sync-modes)
- [同期フォルダーを設定する](/desktop/sync-folder)
