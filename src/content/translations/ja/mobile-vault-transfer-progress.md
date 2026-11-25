---
{
  "articleId": "hc-mobile-vault-transfer-progress",
  "locale": "ja",
  "revision": 1,
  "title": "モバイルでVaultの転送状況を確認する",
  "summary": "Vaultのアップロードとダウンロードのバイト単位の進捗を確認し、失敗したアップロードを安全に再試行する方法、ダウンロードの失敗への対処方法、5分後のロックについて説明します。",
  "category": "files",
  "articleSlug": "mobile-vault-transfer-progress",
  "status": "published",
  "lastReviewed": "2026-11-08",
  "verification": "2026-10-14にapps/mobile/src/vault/ui/TransferBar.tsx、apps/mobile/src/vault/store.ts、apps/mobile/app/(tabs)/vault/space/[id]/[folderId].tsx、apps/mobile/app/(tabs)/vault/file.tsxのコードをローカルで確認しました。本番環境での動作は確認していません。この改訂は公開待ちです。",
  "related": [
    "hc-vault-setup",
    "hc-vault-members"
  ],
  "keywords": [
    "モバイル Vault 転送 進捗",
    "モバイルアプリのVault",
    "dosyaヘルプ",
    "クラウドストレージ"
  ],
  "sourceRevision": 5,
  "sourceHash": "4117b0decf4475559dc66893d1112ef22783d8bec9d4d7f2f3a53d177d514f62"
}
---
Vaultの転送はロック解除中のセッション内にのみ存在します。各行にファイル名と書き込み済みバイト数が`_done_ of _total_`として表示され、完了した行は自動的に消えます。

<figure class="help-screenshot"><a class="workflow-map-link" href="/screenshots/mobile-vault-transfer-progress-help-workflow-2026-10-14.webp" data-light-href="/screenshots/mobile-vault-transfer-progress-help-workflow-2026-10-14.webp" data-dark-href="/screenshots/mobile-vault-transfer-progress-help-workflow-2026-10-14-dark.webp"><picture class="workflow-map"><source data-theme-source="dark" media="not all" srcset="/screenshots/mobile-vault-transfer-progress-help-workflow-2026-10-14-dark.webp" type="image/webp" /><img src="/screenshots/mobile-vault-transfer-progress-help-workflow-2026-10-14.webp" alt="モバイル版Vaultの転送手順。スペースのロックを解除したまま、失敗したアップロードを元の行で再試行し、保存場所の暗号化された項目を確認して、バックグラウンドで5分後にロックされる前に完了します。" width="1200" height="675" loading="lazy" decoding="async" /></picture></a><figcaption>モバイル版Vaultの転送手順です。スペースのロックを解除したまま、失敗したアップロードを元の行で再試行し、保存場所の暗号化された項目を確認して、バックグラウンドで5分後にロックされる前に完了してください。<a class="workflow-map-full" href="/screenshots/mobile-vault-transfer-progress-help-workflow-2026-10-14.webp" data-light-href="/screenshots/mobile-vault-transfer-progress-help-workflow-2026-10-14.webp" data-dark-href="/screenshots/mobile-vault-transfer-progress-help-workflow-2026-10-14-dark.webp">スクリーンショットを原寸大で開く</a>。</figcaption></figure>

アップロードに失敗すると**「_name_」をアップロードできませんでした。**と表示され、**再試行**と**閉じる**の操作が残ります。再試行では同じ行と元ファイルが使われるため、重複アップロードにつながる2件目の失敗行は残りません。ダウンロードに失敗すると**「_name_」をダウンロードできませんでした。**と表示されますが、再試行用の情報はありません。行を閉じてフォルダーに戻り、ファイルを開き直してください。

## 手順

1. 転送中はVaultのロックを解除したまま、該当するスペースを開いておいてください。
2. 転送行のファイル名とバイト数を確認してください。合計が不明な場合は完了済みのバイト数だけが表示されます。
3. **「_name_」をアップロードできませんでした。**と表示された場合は、接続またはワークスペースへの紐付けを修復し、同じ行の**再試行**をタップしてください。
4. **「_name_」をダウンロードできませんでした。**と表示された場合は、**閉じる**をタップしてスペースのフォルダーに戻り、ファイルを開き直して新しいダウンロードを開始してください。
5. 完了したアップロードの行がVaultから消えたら、保存場所フォルダーを更新または確認し、新しい暗号化された項目を開いてください。
6. Vaultをバックグラウンドに5分間置く前に転送を完了するか、意図的に中断してください。自動ロックはダウンロードを中止し、復号済みキャッシュを消去します。

アップロード時、412応答を受けた後にワークスペースへの紐付けが1回再試行されることがあります。**閉じる**は状態を示す行だけを削除します。アップロード中に押しても転送は中止されません。失敗したアップロードを閉じると、選択画面が作成した平文のキャッシュコピーも削除されるため、**再試行**は使えなくなります。ロックするとすべての転送行が消去され、キャッシュへのダウンロードが中止され、セッションから復号済みキャッシュファイルが削除されます。

## 確認できること

転送が成功すると行が消え、アップロードした項目が表示されるか、ダウンロードしたファイルがセッションキャッシュから開きます。失敗したアップロードは明示的に再試行できます。失敗したダウンロードは行を閉じてからファイルを開き直すと最初から再実行されます。

## 関連ガイド

- [Vaultを設定する](/files/vault-setup)
- [Vaultのメンバーを管理する](/files/vault-member-access)
