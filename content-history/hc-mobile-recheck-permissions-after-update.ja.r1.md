---
{
  "articleId": "hc-mobile-recheck-permissions-after-update",
  "locale": "ja",
  "revision": 1,
  "title": "OSアップデート後にモバイルの権限を再確認",
  "summary": "モバイルのアップデート後に写真と通知の権限を再確認し、該当する機能の画面を更新して、OSによる拒否とdosyaの設定を区別します。",
  "category": "account",
  "articleSlug": "mobile-recheck-permissions-after-update",
  "status": "published",
  "lastReviewed": "2026-11-08",
  "verification": "2026-10-14にapps/mobile/app/(tabs)/backup.tsx、apps/mobile/src/backup/scanner.ts、apps/mobile/app/notification-settings.tsx、apps/mobile/src/notifications/push.ts、apps/mobile/app/_layout.tsx、permission testsを使ってローカルで確認しました。端末の設定や本番環境の状態は変更していません。",
  "related": [
    "hc-mobile-install",
    "hc-mobile-permissions"
  ],
  "keywords": [
    "モバイル 更新後 権限 再確認",
    "モバイルの設定と権限の詳細",
    "dosyaヘルプ",
    "安全なクラウドストレージ"
  ],
  "sourceRevision": 5,
  "sourceHash": "72b904931d276fbdf65cd49ee4869600b2e363fedcf38496563b8fc4683623fa"
}
---
アプリやOSをアップデートしても、新たなアクセス権が自動的に付与されることはありません。アップデート後にバックアップやプッシュ通知の動作が変わった場合は、機能の画面と端末の設定を再確認してください。

<figure class="help-screenshot"><a href="/screenshots/mobile-recheck-permissions-after-update-help-workflow-2026-10-14.webp"><img src="/screenshots/mobile-recheck-permissions-after-update-help-workflow-2026-10-14.webp" alt="アップデート後に写真へのアクセス、通知の配信、Androidの配布チャネルを確認する流れ。" width="1200" height="675" loading="lazy" decoding="async" /></a><figcaption>アップデート後にdosyaがOSの状態を再読み込みできるよう、各機能を開き直してください。<a href="/screenshots/mobile-recheck-permissions-after-update-help-workflow-2026-10-14.webp">スクリーンショットを原寸大で開く</a>。</figcaption></figure>

## 手順

1. dosyaで**設定**を開き、下部に表示される**バージョン**を確認します。Androidの直接配布版には**バージョンXが利用できます。**も表示される場合があります。ストア版は各ストアの更新機能を使います。
2. **バックアップ**を開きます。この画面を表示するたびに写真の権限が再読み込みされます。**写真へのアクセスを許可**は利用できる権限がないこと、**写真へのアクセスが制限されています**は選択したメディアのみスキャンできることを示します。
3. 必要に応じて、注意を促す該当項目をタップします。アクセスが制限されている場合はシステム設定が開きます。初回の権限リクエストはdosyaの説明画面から開始します。
4. バックアップに戻り、対象範囲の件数が更新されるまで待ちます。権限を取り消すとライブラリの合計数を取得できなくなる場合がありますが、クラウドのコピーは削除されません。
5. **設定 → 通知**を開き、**アプリ内**と**プッシュ通知**を確認します。OSの通知権限と、Androidでは**通知**チャネルも照合します。
6. 登録の修復が必要な場合に限り、プッシュ通知をオフにしてからオンにします。現在の端末の登録解除と再登録が可能な範囲で行われ、OSが再度確認できる状態なら許可画面が表示される場合があります。

<figure class="help-screenshot"><a href="/screenshots/mobile-app-overview-2026-10-13.webp"><img src="/screenshots/mobile-app-overview-2026-10-13.webp" alt="インストール済みのプラットフォームと更新チャネルの確認に使うdosyaモバイルの提供ページ。" width="1200" height="630" loading="lazy" decoding="async" /></a><figcaption>権限の復旧は、サポートされているどのビルドがインストールされているかを確認することから始めます。<a href="/screenshots/mobile-app-overview-2026-10-13.webp">スクリーンショットを原寸大で開く</a>。</figcaption></figure>

写真の権限には、フルアクセス、制限付きまたは選択した写真へのアクセス、拒否があります。プッシュ通知の権限は端末全体に適用されますが、dosyaの配信チャネルはサインイン中のアカウントに保存されます。再インストールするとアプリ内の権限確認と設定がリセットされますが、トークン、キャッシュ、待機中のアップロード、バックアップ設定も端末から削除される場合があります。

## 期待される結果

バックアップに現在の写真の対象範囲が正しく表示され、プッシュ通知にはアカウントの切り替えとOSの許可の両方が反映されます。この確認によって既存のクラウドファイルや記録済みの通知が変更されることはありません。

## トラブルシューティング

**設定から戻っても以前の写真の状態が表示される場合。** バックアップタブを離れて開き直し、画面を表示したときの更新を実行してください。OSで引き続き制限付きと表示される場合は、そこで不足している写真を追加するか、フルアクセスを選択してください。

**プッシュ通知が届かない場合。** まず受信トレイを確認してください。項目がある場合は、集中モード、通知とサウンドの設定、Androidチャネルの重要度、実機かどうか、登録状況を確認します。項目がない場合は、アプリ内通知とイベントグループを確認してください。

**別のAndroidチャネルからアップデートした場合。** Play版と直接配布版の署名には互換性がありません。一方を他方に上書きインストールしないでください。チャネルの切り替えは、アップロードを完了し、アンインストールによってローカルデータがリセットされることを了承した後に行ってください。

## 関連ガイド

- [現在のモバイルリリースを確認](/account/mobile-install)
- [アップデート後に各権限を再確認](/account/mobile-permissions)
