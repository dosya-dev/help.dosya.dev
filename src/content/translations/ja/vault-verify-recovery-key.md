---
{
  "articleId": "hc-vault-verify-recovery-key",
  "locale": "ja",
  "revision": 1,
  "title": "Vaultのリカバリーキーを確認する",
  "summary": "モバイルの実際のロック解除手順でVaultのリカバリーキーを試し、失敗時のメッセージを確認して、唯一のオフラインの復旧用コピーを保持します。",
  "category": "files",
  "articleSlug": "vault-verify-recovery-key",
  "status": "published",
  "lastReviewed": "2026-11-09",
  "verification": "apps/mobile/src/vault/ui/onboarding/RecoveryKeyStep.tsx、apps/mobile/src/vault/ui/UnlockCard.tsx、apps/mobile/src/vault/store.ts、apps/mobile/src/vault/engine.ts、packages/e2ee-client/src/session.ts、packages/e2ee-core/src/keys.tsをローカルで確認しました。この文書更新中に本番環境の動作はテストしていません。2026-10-23の限定的な実装確認では、削除されたRecoveryKeyCardへの参照を現在のonboarding/RecoveryKeyStep.tsxに置き換えました。UnlockCard.tsxがリカバリーの切り替え、入力欄、送信を担当し、非同期の試行ごとに値を先に消去すること、RecoveryKeyStep.tsxが一度限りのキーを表示し、設定完了時に消去することを確認しました。既存の手順は変更せず、記事全体の元の確認日を維持しました。本番環境の復旧テストは行っていません。",
  "related": [
    "hc-vault-recovery",
    "hc-vault-unlock-troubleshooting"
  ],
  "keywords": [
    "Vault リカバリーキー 確認",
    "Vaultの復旧と診断",
    "dosyaヘルプ",
    "クラウドストレージ"
  ],
  "sourceRevision": 6,
  "sourceHash": "d5028d36de1848d9739be34a5419f21bc95a46a2f9bc943cf10251458b1e109f"
}
---
dosyaに専用のリカバリーキーチェック機能はありません。保存したキーで既存のVaultの識別情報を実際にロック解除する方法で確認します。成功すれば、スペースで使う同じ暗号化された識別情報をそのキーで展開できると分かります。キーのローテーションや、入力していない印刷コピーの確認は行いません。

<figure class="help-screenshot"><a href="/screenshots/vault-verify-recovery-key-help-workflow-2026-10-14.webp"><img src="/screenshots/vault-verify-recovery-key-help-workflow-2026-10-14.webp" alt="モバイルのUse recovery keyとUnlock with recovery keyを使ったリカバリーキーの確認手順。" width="1200" height="675" loading="lazy" decoding="async" /></a><figcaption>元のオフラインの復旧記録を保持したまま、既存のアカウントの識別情報で確認します。<a href="/screenshots/vault-verify-recovery-key-help-workflow-2026-10-14.webp">スクリーンショットを拡大</a>。</figcaption></figure>

## 始める前に

- 正本のオフラインのリカバリーキーはそのまま保管してください。入力用に一時的なコピーを作り、この確認中に唯一のコピーを移動したり破棄したりしないでください。
- サインイン中のアカウントがリカバリーキーを作成したアカウントであることを確認してください。別のdosyaアカウントの正しいキーでも認証は失敗します。
- 生成される復旧用の秘密情報は32ランダムバイトで、小文字の十六進数64文字として表示されます。モバイルの解析処理では値に含まれるスペース、改行、ハイフンを受け付けます。
- アカウントの暗号化された鍵束を取得できるようネットワークに接続してください。リカバリーキーによるロック解除ではキーをdosyaに送らず、パスフレーズ用のOPRFエンドポイントも呼び出しません。

## 手順

1. Vaultが開いている場合は**ロック**をタップします。有効なセッションと復号済みのVaultキャッシュが消去されますが、クラウドのデータや保存済みの復旧ラッパーは変更されません。
2. **「Vault」のロックを解除**で**リカバリーキーを使用**をタップします。
3. 入力用のコピーを**リカバリーキー**に貼り付け、最初と最後のグループをオフラインの原本と目視で比較します。
4. **リカバリーキーでロックを解除**をタップします。成功か失敗かにかかわらず送信直後に入力欄は消去されます。
5. 目的の**自分のスペース**と**自分に共有されたスペース**の項目が表示されることを確認します。既知のスペースとフォルダーを1つ開き、復旧した識別情報で既存の鍵の付与を使用できることを確認してください。
6. Vaultを再びロックし、一時的なクリップボードやメモのコピーを削除して、保護されたオフラインの原本を保持してください。

<figure class="help-screenshot"><a href="/screenshots/vault-recovery-unlock-2026-10-12.webp"><img src="/screenshots/vault-recovery-unlock-2026-10-12.webp" alt="Recovery key欄とリカバリーによるロック解除操作を備えたdosya Vaultの画面。" width="1200" height="630" loading="lazy" decoding="async" /></a><figcaption>リカバリーによる解除に成功すると、このセッションのメモリに同じ識別情報が戻ります。<a href="/screenshots/vault-recovery-unlock-2026-10-12.webp">スクリーンショットを拡大</a>。</figcaption></figure>

## 期待される結果

Vaultのロックが解除され、既存の識別情報で既知のスペースの内容が復号されます。この確認はパスフレーズ、復旧ラッパー、公開鍵、メンバーシップ、ファイル、プランを変更しません。後でパスフレーズを失った場合、リカバリーキーが唯一の代替手段です。

## トラブルシューティング

**「そのリカバリーキーでは「Vault」のロックを解除できませんでした。」と表示されます。** アカウントと十六進数の64文字すべてを確認してください。スペースとハイフンは自動的に取り除かれますが、半バイトの欠落、十六進数以外の文字、別のアカウントのキー、保存済みラッパーの変更がある場合は認証できません。

**「暗号化の状態を確認できませんでした。」と表示されます。** 確認前のアカウントの鍵束の取得に失敗しています。接続を復旧して**再試行**をタップしてください。識別情報の状態が不明な間は設定を選ばないでください。

**ロック解除に成功したのにスペースがありません。** リカバリーキーで戻るのはアカウントの識別情報であり、解除されたメンバーシップは戻りません。スペース一覧を更新し、共有スペースの場合は現在のメンバーにアクセスの確認を依頼してください。

**設定中にリカバリーキーを保存せず画面を閉じました。** 設定画面では生成した値を一度だけ表示し、その後モバイルのストアは忘れます。dosyaは後から表示や再構築ができません。パスフレーズを安全に保管してください。両方の秘密情報を失うと、暗号化された識別情報とそのデータは復旧できません。

**復旧で新しいパスフレーズを設定できると思っていました。** 現在のモバイルの手順では、リカバリーキーから導いた鍵でセッションのロックを解除するだけです。識別情報の再ラップや古いパスフレーズの置き換えは行いません。

## 関連ガイド

- [Vaultを復旧する](/files/vault-recovery)
- [Vaultのロック解除を解決する](/troubleshooting/vault-unlock)
