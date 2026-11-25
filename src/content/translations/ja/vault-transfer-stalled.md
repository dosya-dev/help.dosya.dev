---
{
  "articleId": "hc-vault-transfer-stalled",
  "locale": "ja",
  "revision": 1,
  "title": "停止したように見えるVaultの転送を調べる",
  "summary": "Vaultのアップロードやダウンロードが停止したように見える場合に、メモリ内の処理とファイルの順次転送を考慮し、成功済みの転送を重複させずに再試行します。",
  "category": "files",
  "articleSlug": "vault-transfer-stalled",
  "status": "published",
  "lastReviewed": "2026-11-09",
  "verification": "2026-10-14にapps/web/src/stores/e2ee.ts、apps/web/src/components/e2ee/unlock-gate.tsx、apps/web/src/components/e2ee/encrypted-browser.tsx、packages/e2ee-client/src/file.tsを確認しました。本番環境の動作は照会しておらず、この改訂版は公開待ちです。2026-10-23の限定的な実装確認では、apps/web/src/stores/e2ee.tsのfileDepsが各非同期アップロード・ダウンロードのセッションとスペースの参照を保持し、ロックは中止シグナルを送らずに有効なエンジンとストアの参照を消去することを確認しました。ロックと確実な転送中止を区別しています。記事全体の元の確認日を維持し、本番環境のVault操作は行っていません。",
  "related": [
    "hc-vault-recovery",
    "hc-vault-unlock-troubleshooting"
  ],
  "keywords": [
    "Vault 転送 停止",
    "Vaultの復旧と診断",
    "dosyaヘルプ",
    "クラウドストレージ"
  ],
  "sourceRevision": 6,
  "sourceHash": "65bc8c4cb4f22292e193f4d1909feef619d22c339191b344424e2da56121ce77"
}
---
現在のVault画面にはファイルごとの進捗ではなく、共通の処理中の状態が表示されます。選択されたアップロードを1件ずつブラウザのメモリに読み込み、順番に暗号化してアップロードし、フォルダーを更新してから成功または失敗の通知を1つ表示します。

<figure class="help-screenshot"><a class="workflow-map-link" href="/screenshots/vault-transfer-stalled-workflow-map-2026-10-14.webp" data-light-href="/screenshots/vault-transfer-stalled-workflow-map-2026-10-14.webp" data-dark-href="/screenshots/vault-transfer-stalled-workflow-map-2026-10-14-dark.webp"><picture class="workflow-map"><source data-theme-source="dark" media="not all" srcset="/screenshots/vault-transfer-stalled-workflow-map-2026-10-14-dark.webp" type="image/webp" /><img src="/screenshots/vault-transfer-stalled-workflow-map-2026-10-14.webp" alt="Vaultの処理中表示を待ち、接続とストレージを確認し、エラーの内容を読み、ファイル1件で再試行する4段階の図。" width="1200" height="675" loading="lazy" decoding="async" /></picture></a><figcaption>この図は、現在の共通の処理中表示による転送の動作を示しています。<a class="workflow-map-full" href="/screenshots/vault-transfer-stalled-workflow-map-2026-10-14.webp" data-light-href="/screenshots/vault-transfer-stalled-workflow-map-2026-10-14.webp" data-dark-href="/screenshots/vault-transfer-stalled-workflow-map-2026-10-14-dark.webp">スクリーンショットを拡大</a>。</figcaption></figure>

## 手順

1. 処理中の表示が出ている間はVaultのタブを開いたままにしてください。再読み込みやサイトデータの消去は操作を中断することがあり、再開できるキューもありません。ロックすると有効な画面セッションは消去されますが、転送が中止される保証はありません。暗号化状態をすでに保持する処理や送信中のリクエストは完了することがあります。再試行前にロックを解除して保存場所を更新してください。
2. 複数ファイルをアップロードした場合は、最後のファイルが停止したと判断する前に先のファイルが完了するまで待ってください。`uploadFiles`は選択された一覧を1件ずつ処理し、フォルダー更新後に成功を報告します。
3. ブラウザの接続、有効なワークスペースのストレージ、アップロードポリシー、スペースが有効なワークスペースに紐付いていることを確認します。スコープが必要という理由で拒否された場合、Webのストアはスペースを有効なワークスペースに紐付けて1回再試行します。
4. 赤いVaultエラーと通知を確認します。アップロード失敗時は**アップロードできませんでした。**と**報告**の操作が、ダウンロード失敗時は**ダウンロードできませんでした。**が表示されます。代替メッセージは`Could not upload file.`と`Could not download file.`です。
5. 再試行前にフォルダーを更新します。最後の更新や通知が失敗しても先の操作が確定している場合があるため、ファイル名がすでに存在するか確認してください。
6. 小さなファイルまたはダウンロードを1件ずつ再試行してください。Vaultは平文を最大4 MiBのチャンクに分割しますが、Webのストアは選択したファイルや再構築したダウンロードをメモリに保持します。

**同時操作からの復旧。** ワークスペース鍵がローテーションされた場合、暗号化クライアントはファイルを再封印し、確定を最大5回再試行できます。ワークスペースが頻繁に変更され続ける場合、無期限に待つ代わりにエラーが返されることがあります。

**バックグラウンドでの継続は保証されません。** ブラウザのVaultではタブを閉じた後や端末がスリープした後の転送継続は保証されません。大きなファイルではブラウザを動作させたままにし、多数のタブによるメモリ不足を避けてください。

## 期待される結果

再試行した項目が更新後の暗号化フォルダーに1件表示されるか、報告できる具体的なエラーが表示されます。現在のVault画面が提供していない進捗率や再開可能なキューには依存しません。

## 関連ガイド

- [Vaultの識別情報を復旧して開き直す](/files/vault-recovery)
- [パスフレーズとリカバリーキーのロック解除問題を解決する](/troubleshooting/vault-unlock)
