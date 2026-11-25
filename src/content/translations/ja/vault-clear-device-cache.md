---
{
  "articleId": "hc-vault-clear-device-cache",
  "locale": "ja",
  "revision": 1,
  "title": "古くなったVaultの端末キャッシュを安全に消去する",
  "summary": "転送を完了してロックし、保持されるスペース情報を理解したうえで、元に戻せないVaultの破棄操作を避けながら、ローカルのVault状態だけを安全に消去します。",
  "category": "files",
  "articleSlug": "vault-clear-device-cache",
  "status": "published",
  "lastReviewed": "2026-11-09",
  "verification": "2026-10-14にapps/web/src/stores/e2ee.ts、apps/web/src/components/e2ee/unlock-gate.tsx、apps/web/src/components/e2ee/encrypted-browser.tsx、apps/api/src/pages/api/e2ee/user-keys.ts、packages/e2ee-client/src/file.tsを確認しました。本番環境の動作は照会しておらず、この改訂版は公開待ちです。",
  "related": [
    "hc-vault-recovery",
    "hc-vault-unlock-troubleshooting"
  ],
  "keywords": [
    "Vault 端末 キャッシュ 消去",
    "Vaultの復旧と診断",
    "dosyaヘルプ",
    "クラウドストレージ"
  ],
  "sourceRevision": 5,
  "sourceHash": "9eee254bd96f13bfc97434a972d99714ec673adcb98c8d69a86c886ca5898de1"
}
---
Vaultの秘密情報はメモリ内だけに存在します。ブラウザに永続化されるストアはID、名前、所有権のアンカー、ワークスペースのグループ分け、共有状態など、秘密ではないスペースの情報を保持しますが、パスフレーズ、リカバリーキー、秘密鍵、セッション、ファイルのバイトデータは保存しません。

<figure class="help-screenshot"><a class="workflow-map-link" href="/screenshots/vault-clear-device-cache-workflow-map-2026-10-14.webp" data-light-href="/screenshots/vault-clear-device-cache-workflow-map-2026-10-14.webp" data-dark-href="/screenshots/vault-clear-device-cache-workflow-map-2026-10-14-dark.webp"><picture class="workflow-map"><source data-theme-source="dark" media="not all" srcset="/screenshots/vault-clear-device-cache-workflow-map-2026-10-14-dark.webp" type="image/webp" /><img src="/screenshots/vault-clear-device-cache-workflow-map-2026-10-14.webp" alt="Vaultの転送完了、Lockの選択、dosyaのサイトデータ消去、目的のスペースから既知のファイルをダウンロードする4段階の図。" width="1200" height="675" loading="lazy" decoding="async" /></picture></a><figcaption>キャッシュの手順では、ブラウザとVaultにある操作を使用します。<a class="workflow-map-full" href="/screenshots/vault-clear-device-cache-workflow-map-2026-10-14.webp" data-light-href="/screenshots/vault-clear-device-cache-workflow-map-2026-10-14.webp" data-dark-href="/screenshots/vault-clear-device-cache-workflow-map-2026-10-14-dark.webp">スクリーンショットを拡大</a>。</figcaption></figure>

## 手順

1. Vaultの読み込み中の表示が消え、アップロードが**アップロードしました。**または**アップロードできませんでした。**になるまで待ってください。ブラウザの状態を消去した後に再開できる永続的な転送キューはありません。
2. Vaultのヘッダーで**ロック**を選択してください。メモリ内のセッション、開いているスペース、復号済みの項目、メンバー一覧、現在のエラーが直ちに消去されます。
3. Vaultを再読み込みし、もう一度ロックを解除してください。まずこの対応済みのリセットを試します。ローカルに記憶された秘密ではないスペース一覧を保持しつつ、新しいセッションで暗号化された状態を取得します。
4. 古いスペース名が残る場合は、サインアウトし、ブラウザ設定でdosyaのサイトデータを消去してください。localStorageの`dosya_e2ee`レコードなどのサイト状態が削除されるため、再サインインが必要になります。
5. **Vault**に戻り、パスフレーズまたは**リカバリーキーを使用**でもう一度ロックを解除してください。サーバーの識別情報で利用できるスペースをdosyaが一覧表示するまで待ちます。
6. 目的のスペースとフォルダーを開き、既知の小さなファイルをダウンロードしてください。復号に成功すれば、クラウドのデータと現在の識別情報が引き続き一致していることを確認できます。

<figure class="help-screenshot"><a href="/screenshots/vault-recovery-unlock-2026-10-12.webp"><img src="/screenshots/vault-recovery-unlock-2026-10-12.webp" alt="Recovery key欄、Unlock、Use passphrase、Destroy vault and start overがある、リカバリーキーによるVaultのロック解除画面。" width="1440" height="1000" loading="lazy" decoding="async" /></a><figcaption>ローカルの状態を消去した後、パスフレーズまたは保存済みのリカバリーキーでメモリ内のセッションを再構築します。<a href="/screenshots/vault-recovery-unlock-2026-10-12.webp">スクリーンショットを拡大</a>。</figcaption></figure>

**操作を間違えないでください。** **Vaultを破棄して最初からやり直す**はキャッシュの消去ではありません。確認後、操作する本人のVaultの識別情報、鍵の付与、スペースのメンバーシップを完全に削除します。他のメンバーの識別情報と共有スペースのデータへのアクセスは維持されます。確認にはアカウントのパスワードまたはメールで届くコードを使用し、認証アプリによる2FAのアカウントでは現在のコードも必要です。メールによる2FAやパスワードのないアカウントではメールコードを使用します。

## 期待される結果

新しいメモリ内セッションで暗号化されたスペースのメタデータとファイルが読み込まれ、サーバーの内容は削除されません。サイトデータを消去した場合は秘密ではないブラウザ内の情報が失われますが、Vaultの識別情報は維持されます。

## 関連ガイド

- [保存済みの認証情報でVaultへのアクセスを復旧する](/files/vault-recovery)
- [Vaultのロック解除エラーを解決する](/troubleshooting/vault-unlock)
