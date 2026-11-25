---
{
  "articleId": "hc-mobile-vault-unlock",
  "locale": "ja",
  "revision": 1,
  "title": "モバイルでVaultのロックを解除する",
  "summary": "端末でパスフレーズまたはリカバリーキーを使ってVaultのロックを解除します。バックグラウンドで5分経過するとロックされる動作と、各ロック解除エラーの対処法を確認します。",
  "category": "files",
  "articleSlug": "mobile-vault-unlock",
  "status": "published",
  "lastReviewed": "2026-11-08",
  "verification": "apps/mobile/src/vault/ui/UnlockCard.tsx、apps/mobile/src/vault/store.ts、apps/mobile/src/vault/engine.ts、apps/mobile/src/vault/backend.ts、apps/api/src/pages/api/e2ee/oprf-evaluate.tsをローカルで確認しました。このドキュメントの更新時に本番環境の動作はテストしていません。",
  "related": [
    "hc-vault-setup",
    "hc-vault-members"
  ],
  "keywords": [
    "モバイル Vault ロック解除",
    "モバイルアプリのVault",
    "dosyaヘルプ",
    "クラウドストレージ"
  ],
  "sourceRevision": 5,
  "sourceHash": "66186b1984c002ace54e91734aa0b909d15ccab8ad28bae8bad773baab57a360"
}
---
Vaultのロックは端末ごとにローカルで解除されます。パスフレーズは強化処理され、暗号化されたアイデンティティを復号するために使われます。dosyaがパスフレーズを受け取ったり、代わりのものを保持したりすることはありません。Vaultの識別情報を所有するアカウントにサインインする必要がありますが、モバイルクライアントはロック解除の操作に対してプランやワークスペースのロールを別途確認しません。

<figure class="help-screenshot"><a href="/screenshots/mobile-vault-unlock-help-workflow-2026-10-14.webp"><img src="/screenshots/mobile-vault-unlock-help-workflow-2026-10-14.webp" alt="Passphrase欄、Unlockボタン、Use recovery keyの操作が表示されたモバイル版Vaultのロック解除カード。" width="1200" height="675" loading="lazy" decoding="async" /></a><figcaption>Vaultの入力画面では一度に1つの秘密情報を受け付け、試行のたびに入力欄を消去します。<a href="/screenshots/mobile-vault-unlock-help-workflow-2026-10-14.webp">スクリーンショットを原寸大で開く</a>。</figcaption></figure>

## 始める前に

- ネイティブのVaultランタイムを含むリリース済みのdosyaモバイルビルドに更新します。Expo Goには必要なネイティブ暗号化モジュールがありません。
- サインイン中のdosyaアカウントを確認します。Vaultの識別情報とスペースのメンバーシップは、選択中のストレージワークスペースではなくアカウントに属します。
- 正確なパスフレーズ、またはVaultの設定時に作成した小文字の十六進数64文字のリカバリーキーを用意します。貼り付けたリカバリーキー内のスペース、改行、ハイフンは無視されます。
- ロック解除中はオンライン状態を維持します。パスフレーズでの解除には、保存済みの鍵バンドル、公開OPRF鍵、認証済みのOPRF評価が必要です。リカバリーキーでの解除は保存済みの鍵バンドルを取得しますが、OPRFの往復通信は省略します。

## 手順

1. **Vault**タブを開きます。現在のアカウントにVaultの識別情報があるかアプリが確認する間、待ちます。
2. **「Vault」のロックを解除**で**パスフレーズ**に入力し、**ロック解除**をタップします。入力欄が空の場合や試行中はボタンを使えません。
3. パスフレーズを使えない場合は、**リカバリーキーを使用**をタップし、保存したキーを**リカバリーキー**に貼り付けて**リカバリーキーでロックを解除**を選択します。元に戻すには**パスフレーズを使用**をタップします。
4. ロック解除後、**自分のスペース**が表示されることを確認します。他の人が共有したスペースは**自分に共有されたスペース**の下に別に表示されます。
5. 手動でロックするには、Vault画面の**ロック**の行を使います。アプリはバックグラウンドで5分経過するとVaultをロックするため、戻ったときに再度ローカルでのロック解除が必要です。

<figure class="help-screenshot"><a href="/screenshots/vault-overview-2026-10-13.webp"><img src="/screenshots/vault-overview-2026-10-13.webp" alt="ロック解除後のdosya Vaultの概要画面。My Spaces、Shared with me、New Space、Lockの操作が表示されています。" width="1200" height="630" loading="lazy" decoding="async" /></a><figcaption>ロック解除中のセッションではスペースの一覧と明示的なロック操作が表示されます。<a href="/screenshots/vault-overview-2026-10-13.webp">スクリーンショットを原寸大で開く</a>。</figcaption></figure>

## 結果の確認

端末はVaultのセッションが有効な間だけ復号済みのアイデンティティを保持し、そのアカウントに割り当てられたスペースを開くことができます。ロック解除によって平文ファイルが書き出されたり、ワークスペース、メンバー、プラン、クラウド上のオブジェクトが変更されたりすることはありません。

## トラブルシューティング

**「暗号化の状態を確認できませんでした。」と表示される場合** アイデンティティを確認できませんでした。接続を確認して**再試行**をタップしてください。アイデンティティを確認できないことは、アカウントにVaultがない証拠ではないため、設定を開始しないでください。

**「ロックを解除できませんでした。パスフレーズを確認して、もう一度お試しください。」と表示される場合** 元のパスフレーズをもう一度入力してください。前回タップした直後に入力欄は消去されています。パスフレーズの評価は、現在の各API isolateでユーザーごとに毎時10回までに制限されます。これは全体で共有されるカウンターではありません。モバイルではHTTP 429を含むすべてのロック解除失敗が同じ汎用メッセージに置き換えられ、`Retry-After`やリセット時刻は表示されません。アプリ内のカウントダウンを待つのではなく、繰り返しの試行をやめて後でもう一度試してください。

**「そのリカバリーキーでは「Vault」のロックを解除できませんでした。」と表示される場合** キーがこのアカウントのもので、十六進数の文字がすべてコピーされていることを確認してください。書式用のスペースやハイフンは問題ありませんが、欠落または変更された文字は復元できません。

**閲覧中またはダウンロード中にアプリがロックされる場合** バックグラウンドで5分経過するとVaultセッションが終了し、実行中のVaultのダウンロードが中断され、転送の行と復号済みVaultキャッシュが消去されます。再びロックを解除してファイルを開き直してください。暗号化されたクラウド上のコピーはそのまま残ります。

## 関連ガイド

- [Vaultを設定する](/files/vault-setup)
- [Vaultのメンバーを管理する](/files/vault-member-access)
