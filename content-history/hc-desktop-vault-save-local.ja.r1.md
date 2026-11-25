---
{
  "articleId": "hc-desktop-vault-save-local",
  "locale": "ja",
  "revision": 1,
  "title": "デスクトップからVaultのファイルをローカルに保存する",
  "summary": "Vaultのロックを解除し、ファイルを1件ダウンロードし、信頼できるローカルの保存先に復号して、Vaultの外に残る平文のコピーを保護します。",
  "category": "desktop",
  "articleSlug": "desktop-vault-save-local",
  "status": "published",
  "lastReviewed": "2026-11-08",
  "verification": "2026-10-15にapps/desktop/src/renderer/components/vault/VaultBrowser.tsx、apps/desktop/src/renderer/components/vault/UnlockGate.tsx、apps/desktop/src/renderer/lib/vault/store.ts、apps/desktop/src/main/vault-save.tsをもとにローカルでソースを確認しました。本番環境のVaultファイルは復号していません。",
  "related": [
    "hc-vault-overview",
    "hc-vault-recovery"
  ],
  "keywords": [
    "デスクトップ Vault ローカル保存",
    "デスクトップアプリのVault",
    "dosyaヘルプ",
    "デスクトップのクラウドストレージ"
  ],
  "sourceRevision": 5,
  "sourceHash": "28b317edd887186da6163720b2137d7299bcac872caaeba27909ecbd2386ce5f"
}
---
Vaultから保存すると、選択したオブジェクトがデバイス上で復号され、平文のローカルコピーが書き込まれます。このコピーはVaultの暗号化で保護されなくなるため、保存先と保存期間を慎重に選んでください。

<figure class="help-screenshot"><a class="workflow-map-link" href="/screenshots/desktop-vault-save-local-help-workflow-2026-10-14.webp" data-light-href="/screenshots/desktop-vault-save-local-help-workflow-2026-10-14.webp" data-dark-href="/screenshots/desktop-vault-save-local-help-workflow-2026-10-14-dark.webp"><picture class="workflow-map"><source data-theme-source="dark" media="not all" srcset="/screenshots/desktop-vault-save-local-help-workflow-2026-10-14-dark.webp" type="image/webp" /><img src="/screenshots/desktop-vault-save-local-help-workflow-2026-10-14.webp" alt="Vaultのロック解除、Downloadの選択、Save decrypted fileの承認、平文の結果の確認と保護という4段階の手順図。" width="1200" height="675" loading="lazy" decoding="async" /></picture></a><figcaption>Vaultの項目を1件ダウンロードして復号し、暗号化されていないローカルコピーを管理します。<a class="workflow-map-full" href="/screenshots/desktop-vault-save-local-help-workflow-2026-10-14.webp" data-light-href="/screenshots/desktop-vault-save-local-help-workflow-2026-10-14.webp" data-dark-href="/screenshots/desktop-vault-save-local-help-workflow-2026-10-14-dark.webp">スクリーンショットを原寸で開く</a>。</figcaption></figure>

## はじめる前に

**Vault**を開き、パスフレーズで**「Vault」のロックを解除**するか、**リカバリーキーでロックを解除**します。開始前に対象項目の名前とサイズを確認してください。デスクトップの保存機能では、同時実行中または待機中の保存先は最大4件です。それを超えると**同時に実行中のダウンロードが多すぎます。**が返される場合があります。

## 手順

1. Vaultのロックを解除し、使用中のVaultワークスペースで目的の暗号化された項目を選択します。
2. 項目の**ダウンロード**を選択すると、**復号したファイルを保存**というタイトルのOSのダイアログが開きます。
3. 信頼できる保存先を選び、安全な形式に変換された出力名を確認して保存を確定します。ここでキャンセルすると復号は開始されません。
4. Vaultのコンテンツが4 MiBの平文チャンク単位で復号され、デスクトップの保存先にストリーム転送されるまで待ちます。
5. **保存済み**の通知と**「{path}」に保存しました。**の保存情報を確認し、ファイルを開いて内容が想定どおりか確認します。
6. 平文のコピーが不要になったら、ローカルの方針に従って移動、暗号化、または削除してください。

<figure class="help-screenshot"><a href="/screenshots/vault-overview-2026-10-13.webp"><img src="/screenshots/vault-overview-2026-10-13.webp" alt="「デスクトップからVaultのファイルをローカルに保存する」の参考資料となるdosya Vaultの概要ページ。" width="1200" height="630" loading="lazy" decoding="async" /></a><figcaption>「デスクトップからVaultのファイルをローカルに保存する」の参考資料となるdosya Vaultの概要ページ。<a href="/screenshots/vault-overview-2026-10-13.webp">スクリーンショットを原寸で開く</a>。</figcaption></figure>

新規出力には、プラットフォームが対応している場合、オーナーのみがアクセスできるモード`0600`が設定されます。既存ファイルを上書きした場合は、それまでの権限が維持されます。書き込みまたは復号ができなかった場合は**ダウンロードできませんでした。**が表示され、書き込み先への処理が中断され、途中まで出力された平文が削除されます。

保存しても暗号化されたVaultの項目は削除も変更もされません。この操作にファイル全体のサイズ上限はありませんが、各IPCチャンクには64 MiBの制限があります。

## 操作後の状態

選択した項目はVault内で暗号化されたまま残り、承認したローカルパスに読み取り可能な平文のコピーが作成されます。保存情報にはコピーの正確な書き込み先が示されます。

ローカルの結果は通常の機密データとして扱ってください。復号後はVaultのリカバリーキーや暗号化によって保護されません。

## 関連ガイド

- [Vaultの仕組み](/files/vault-overview)
- [Vaultを復旧する](/files/vault-recovery)
