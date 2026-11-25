---
{
  "articleId": "hc-vault-lost-passphrase-plan",
  "locale": "ja",
  "revision": 1,
  "title": "Vaultのパスフレーズ紛失に備える",
  "summary": "設定時に一度表示されたリカバリーキーでVaultを復旧し、ロック解除エラーを確認します。恒久的に読み取れなくなることを受け入れる場合に限り、識別情報を破棄します。",
  "category": "files",
  "articleSlug": "vault-lost-passphrase-plan",
  "status": "published",
  "lastReviewed": "2026-11-09",
  "verification": "2026-10-14にapps/web/src/stores/e2ee.ts、apps/web/src/components/e2ee/unlock-gate.tsx、apps/web/src/components/e2ee/encrypted-browser.tsx、apps/api/src/pages/api/e2ee/user-keys.ts、packages/e2ee-client/src/file.tsを確認しました。本番環境の動作は照会しておらず、この改訂版は公開待ちです。",
  "related": [
    "hc-vault-recovery",
    "hc-vault-unlock-troubleshooting"
  ],
  "keywords": [
    "Vault パスフレーズ 紛失 対応",
    "Vaultの復旧と診断",
    "dosyaヘルプ",
    "クラウドストレージ"
  ],
  "sourceRevision": 5,
  "sourceHash": "ebba2e723bff2bcd64ba38c30c161af1b08b485ec3c75b28e53cce4b7abafc3f"
}
---
dosyaはVaultのパスフレーズを表示したりリセットしたりできません。代わりに、設定時に一度表示されたリカバリーキーを使用できます。貼り付けたキーのスペースとハイフンは無視されます。

<figure class="help-screenshot"><a class="workflow-map-link" href="/screenshots/vault-lost-passphrase-plan-workflow-map-2026-10-14.webp" data-light-href="/screenshots/vault-lost-passphrase-plan-workflow-map-2026-10-14.webp" data-dark-href="/screenshots/vault-lost-passphrase-plan-workflow-map-2026-10-14-dark.webp"><picture class="workflow-map"><source data-theme-source="dark" media="not all" srcset="/screenshots/vault-lost-passphrase-plan-workflow-map-2026-10-14-dark.webp" type="image/webp" /><img src="/screenshots/vault-lost-passphrase-plan-workflow-map-2026-10-14.webp" alt="リカバリーキーモードへの切り替え、ロック解除、スペースの確認、最後の手段としての破棄と再作成を示す4段階の図。" width="1200" height="675" loading="lazy" decoding="async" /></picture></a><figcaption>復旧可能なアクセスと、元に戻せない識別情報の破棄を区別します。<a class="workflow-map-full" href="/screenshots/vault-lost-passphrase-plan-workflow-map-2026-10-14.webp" data-light-href="/screenshots/vault-lost-passphrase-plan-workflow-map-2026-10-14.webp" data-dark-href="/screenshots/vault-lost-passphrase-plan-workflow-map-2026-10-14-dark.webp">スクリーンショットを拡大</a>。</figcaption></figure>

## 手順

1. **「Vault」のロックを解除**カードで**リカバリーキーを使用**を選択してください。既存の暗号化ファイルがまだ必要な間は新しい識別情報を作成しないでください。
2. **リカバリーキー**にリカバリーキーを貼り付けます。スペースやハイフンを含めても構いません。正規化でこれらは取り除かれますが、英字の大文字と小文字は変更されません。
3. **ロック解除**を選択し、Vaultの画面が表示されるまで待ちます。キーが誤っている場合は「そのリカバリーキーでは「Vault」のロックを解除できませんでした。」と表示されます。英語版の文言は`That recovery key did not unlock your Vault.`です。復旧機能のないビルドでは、このバージョンでリカバリーキーによるロック解除を利用できないと表示されます。
4. 重要なスペースをそれぞれ開き、既知のファイルを1件ダウンロードしてください。ロック解除の成功だけよりも実際の内容を復号できることの方が確かな確認になります。
5. 復旧に使用した情報をオフラインで保管してください。設定ダイアログのリカバリーキーは一度だけ表示され、Webのストアには保存されません。
6. 復旧できない場合に限り、**Vaultを破棄して最初からやり直す**を使用して自分の識別情報、鍵の付与、スペースのメンバーシップを完全に削除できます。

<figure class="help-screenshot"><a href="/screenshots/vault-recovery-unlock-2026-10-12.webp"><img src="/screenshots/vault-recovery-unlock-2026-10-12.webp" alt="リカバリーキーの入力欄とUnlock、Use passphrase、Destroy vault and start overを表示したVault復旧画面。" width="1440" height="1000" loading="lazy" decoding="async" /></a><figcaption>パスフレーズを使用できない場合は、リカバリーキーモードが対応済みの方法です。<a href="/screenshots/vault-recovery-unlock-2026-10-12.webp">スクリーンショットを拡大</a>。</figcaption></figure>

**アクセスを失う人。** 破棄されるのは操作する本人の識別情報とアクセスだけです。他のメンバーは識別情報と共有スペースのデータへのアクセスを維持します。メンバーが誰も残らないスペースは、開ける人がいなくなります。

**最後の手段の確認。** 識別情報を破棄するには、アカウントのパスワードまたはメールで届くコードと「この操作後は暗号化されたファイルを復元できないことを理解しています。」のチェックが必要です。英語版のチェック項目は`I understand my encrypted files cannot be recovered after this.`です。認証アプリによる2FAのアカウントでは現在のコードも必要です。メールによる2FAやパスワードのないアカウントではメールコードを使用します。操作を元に戻すことはできず、サポートも破棄された識別情報の鍵を再構築できません。

## 期待される結果

有効なリカバリーキーで復号へのアクセスが戻り、既知のファイルをダウンロードできます。認証情報が残っていない場合は、新しいVaultの設定を復旧と取り違えず、元に戻せない判断を明示的に行います。

## 関連ガイド

- [Vault復旧の完全なガイド](/files/vault-recovery)
- [Vaultのロック解除失敗を理解する](/troubleshooting/vault-unlock)
