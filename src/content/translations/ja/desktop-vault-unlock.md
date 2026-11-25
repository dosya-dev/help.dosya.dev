---
{
  "articleId": "hc-desktop-vault-unlock",
  "locale": "ja",
  "revision": 1,
  "title": "デスクトップアプリでVaultのロックを解除する",
  "summary": "パスフレーズまたは32バイトのリカバリーキーでVaultのロックを解除する方法、ローカルでの鍵の取り扱い、取り消せない破棄とリセットを避ける方法を説明します。",
  "category": "desktop",
  "articleSlug": "desktop-vault-unlock",
  "status": "published",
  "lastReviewed": "2026-11-08",
  "verification": "apps/desktop/src/renderer/components/vault/UnlockGate.tsx、apps/desktop/src/renderer/lib/vault/store.ts、packages/e2ee-client/src/session.ts、apps/api/src/pages/api/e2ee/oprf-evaluate.tsをもとにローカルで確認しました。本番環境の動作はテストしておらず、本番操作も行っていません。",
  "related": [
    "hc-vault-overview",
    "hc-vault-recovery"
  ],
  "keywords": [
    "デスクトップ Vault ロック解除",
    "デスクトップアプリのVault",
    "dosyaヘルプ",
    "デスクトップのクラウドストレージ"
  ],
  "sourceRevision": 5,
  "sourceHash": "06d4ab08bd6c5440302a3328230ed4b9a07d53c38e4af91c2d3b39e09361a874"
}
---
ロックを解除すると、このコンピューターで暗号化セッションが再構築されます。dosyaが生のパスフレーズを受け取ることはありません。クライアントは検証済みのOPRF交換のためにパスフレーズをブラインド化し、ローカルでArgon2idを適用して、IDの秘密鍵をメモリ内でのみアンラップします。

<figure class="help-screenshot"><a href="/screenshots/desktop-vault-unlock-help-workflow-2026-10-14.webp"><img src="/screenshots/desktop-vault-unlock-help-workflow-2026-10-14.webp" alt="パスフレーズモード、リカバリーキーモード、ロック解除後の暗号化スペースブラウザを示すデスクトップ版Vaultの手順図。" width="1200" height="675" loading="lazy" decoding="async" /></a><figcaption>Vaultのパスフレーズか、設定時に保存した一度だけ表示されるリカバリーキーを使用します。<a href="/screenshots/desktop-vault-unlock-help-workflow-2026-10-14.webp">スクリーンショットを原寸で開く</a>。</figcaption></figure>

## はじめる前に

- 正しいdosyaアカウントにサインインし、IDレコードの取得とパスフレーズ強化の交換のためにインターネット接続を維持してください。
- Vaultの暗号化パスフレーズを使用してください。アカウントのパスワードとは限りません。アカウントのパスワードが求められるのは**Vaultを破棄して最初からやり直す**を使う場合だけです。
- パスフレーズが使えない場合は、設定時に64桁の十六進文字として一度だけ表示された32バイトのリカバリーキーを探してください。保存時に追加されたスペース、ハイフン、改行は無視されます。

## 手順

1. デスクトップのサイドバーで**Vault**を開きます。このアカウントに暗号化IDがすでにあるかクライアントが確認するまで待ちます。
2. **「Vault」のロックを解除**に**暗号化用のパスフレーズ**を入力し、**ロック解除**をクリックします。ローカルで鍵を導出している間、ボタンには**ロック解除中…**と表示されます。
3. リカバリーする場合は**リカバリーキーを使用**を選び、**リカバリーキー**に値を貼り付けて**ロック解除**をクリックします。パスフレーズの入力に戻るには**パスフレーズを使用**を選択します。
4. Vaultブラウザが表示されたら、ヘッダーに**エンドツーエンド暗号化**と表示され、スペースの読み込みが始まることを確認します。
5. コンピューターを離れるときは**ロック**を選択します。ロックすると、使用中のセッション、開いているスペース、フォルダー項目、メンバー一覧がアプリのメモリから消去されます。

<figure class="help-screenshot"><a href="/screenshots/vault-overview-2026-10-13.webp"><img src="/screenshots/vault-overview-2026-10-13.webp" alt="リモートに保存された暗号化IDデータと、ローカルデバイスで開かれる鍵を示すVaultのセキュリティ概要図。" width="1200" height="630" loading="lazy" decoding="async" /></a><figcaption>サービスはラップされたIDデータを保存します。ロック解除された秘密鍵はデスクトップの暗号化エンジン内に留まります。<a href="/screenshots/vault-overview-2026-10-13.webp">スクリーンショットを原寸で開く</a>。</figcaption></figure>

## エラーと再試行のタイミング

- **暗号化の状態を確認できませんでした。**と表示された場合、IDの状態は不明のままで、**再試行**を選べます。回避策としてセットアップを選ばないでください。実際のID鍵を置き換えると、既存の暗号化データにアクセスできなくなります。
- パスフレーズが間違っていると**パスフレーズが違うか、識別情報が見つかりません。**と表示されます。リカバリー値が間違っていると**このリカバリーキーでは「Vault」のロックを解除できませんでした。**と表示されます。これらのメッセージは暗号処理の内部情報を意図的に明かしません。
- **このバージョンでは、まだリカバリーキーでロックを解除できません。次のアップデート後にもう一度お試しください。**デスクトップアプリを更新してからリカバリーを再試行してください。
- 認証済みのOPRFエンドポイントは、アカウントごとに3,600秒間で10回の評価というスライディングウィンドウ制限を各isolate内で適用します。グローバルに分散されたカウンターではありません。要求が**Too many requests**を返した場合は、推測をやめて**Retry-After**または**X-RateLimit-Reset**のタイミングに従うか、保存したリカバリーキーを使用してください。

## 最終手段のリセット

**Vaultを破棄して最初からやり直す**は、ロック解除の両方の手段を永久に失った場合にのみ使用してください。ダイアログではdosyaの**アカウントのパスワード**と、**この操作後は暗号化されたファイルを復元できないことを理解しています。**への同意が必要です。認証アプリによる2FAを使用するアカウントでは**二段階認証コード**も必要です。この欄のプレースホルダーには**6桁のコード**と表示されますが、スペース以外の文字を最大10文字入力できます。メールコードによる2FAでは、この1回のリクエストによる再認証を完了できず、**Destroying a vault is not available on accounts using email codes for two-factor authentication. Switch to an authenticator app in your security settings, then try again.**と返されます。

**Vaultを破棄**をクリックすると、このアカウントのVault ID、封印されたアクセス権、メンバー行が削除されます。共有スペースの残りのメンバーがデータを保持できるよう、ワークスペースのヘッド、フォルダーインデックス、マニフェスト、暗号化チャンク、メンバーログは意図的に残されます。古い暗号文はこのアカウントでは永久に読めなくなります。新たにセットアップすると無関係の鍵が作成され、以前のアクセス権は復元できません。

## 操作後の状態

有効なパスフレーズまたはリカバリーキーによりセッションのロックが解除され、アカウントの鍵で開けるスペースのみが表示されます。認証に失敗した場合、Vaultはロックされたままです。IDの削除はここで説明する唯一の取り消せない操作であり、通常のトラブルシューティングには絶対に使用しないでください。

## 関連ガイド

- [Vaultの仕組み](/files/vault-overview)
- [Vaultを復旧する](/files/vault-recovery)
