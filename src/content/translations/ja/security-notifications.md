---
{
  "articleId": "hc-security-notifications",
  "locale": "ja",
  "revision": 1,
  "title": "セキュリティ通知を確認する",
  "summary": "dosyaの必須セキュリティ通知を読み解き、デバイスと場所の情報を比較して、パスワード、セッション、2FA、リカバリーコードの変更に対応します。",
  "category": "account",
  "articleSlug": "security-notifications",
  "status": "published",
  "lastReviewed": "2026-11-08",
  "verification": "apps/api/src/lib/auth-login.ts、apps/api/src/lib/notifications/failed-attempts.ts、apps/api/src/lib/notifications/catalog.ts、apps/api/src/lib/notifications/security-login.ts、apps/api/src/lib/notifications/notify.tsのコードをローカルで検証しました。本番環境でセキュリティイベントは発生させていません。",
  "related": [
    "hc-profile-settings",
    "hc-sessions"
  ],
  "keywords": [
    "セキュリティ通知",
    "アカウントのプライバシーとアクセス",
    "dosyaヘルプ",
    "クラウドストレージ"
  ],
  "sourceRevision": 6,
  "sourceHash": "fe5546a51a4a2bed968b76031e10b1f9bfcbcb945e142b7b3cc892094f0e336d"
}
---
セキュリティ通知は、新しいデバイスからのサインイン、試行失敗のしきい値、パスワードとメールアドレスの変更、2段階認証の変更、リカバリーコードの再生成、セッションの無効化を対象とします。これらの通知の大半は必須のため、通知設定を無効にしていてもメールが必ず有効になります。単一セッションの無効化は例外で、アプリ内とプッシュで通知され、メールは送信されません。

<figure class="help-screenshot"><a class="workflow-map-link" href="/screenshots/security-notifications-workflow-map-2026-10-14.webp" data-light-href="/screenshots/security-notifications-workflow-map-2026-10-14.webp" data-dark-href="/screenshots/security-notifications-workflow-map-2026-10-14-dark.webp"><picture class="workflow-map"><source data-theme-source="dark" media="not all" srcset="/screenshots/security-notifications-workflow-map-2026-10-14-dark.webp" type="image/webp" /><img src="/screenshots/security-notifications-workflow-map-2026-10-14.webp" alt="NotificationsとProfileからSecurityへの移動、証拠の比較、身に覚えのある場合と不審な場合の分岐、更新または再表示を示す4段階の通知図。" width="1200" height="675" loading="lazy" decoding="async" /></picture></a><figcaption>カードはデバイス、時刻、場所を比較してから、身に覚えのある操作と不審な操作に分岐し、保存された結果を確認する流れを示しています。<a class="workflow-map-full" href="/screenshots/security-notifications-workflow-map-2026-10-14.webp" data-light-href="/screenshots/security-notifications-workflow-map-2026-10-14.webp" data-dark-href="/screenshots/security-notifications-workflow-map-2026-10-14-dark.webp">スクリーンショットを原寸で開く</a>。</figcaption></figure>

## 手順

1. 通知を開き、正確なタイトルと時刻を自分が行った操作と照らし合わせてください。新しいデバイスからのサインインを知らせるメールには、都市、国、IPアドレス、ブラウザ、オペレーティングシステム、具体的なタイムスタンプが含まれます。
2. 地理情報は判断材料として扱い、証拠とみなさないでください。VPN、携帯電話会社、企業のゲートウェイ、IPデータベースによって、正当なサインインが別の場所からのものに見えることがあります。
3. **New sign-in from …**の場合は**Review sessions**を使用してください。身に覚えがない場合は**パスワードを変更**を使用し、残ったセッションの一覧を確認してください。
4. サインインのロックアウトのしきい値を超えると、試行失敗の通知が送られます。パスワードの最初の段階は、1時間のカウンター記録が有効な間に、同じアカウントとIPで5回失敗した場合です。この段階ではその組み合わせが15分間ロックされます。通知には監査履歴から測定した失敗の期間が記載され、開始時刻を取得できない場合にのみ**15分**が使われます。通知には誰もアクセスできなかったと記載されます。自分の試行でなければ2FAを有効にしてください。
5. パスワード変更の通知には、他のすべてのサインイン済みセッションが終了したと記載されます。メールアドレス変更の通知は、変更のリクエストと完了を区別します。完了通知には、古いアドレスではサインインできなくなったと記載されます。
6. 身に覚えのない2FAの有効化や無効化、リカバリーコードの再生成、セッションの無効化があった場合は、パスワードと現在のセッションを保護してからサポートに連絡してください。

<figure class="help-screenshot"><a href="/screenshots/account-profile-identity-2026-10-12.webp"><img src="/screenshots/account-profile-identity-2026-10-12.webp" alt="サインイン中のアカウント情報の横に、Password and 2FA、Sessions、Notificationsのサイドバー項目があるProfileのIdentityページ。" width="1440" height="1000" loading="lazy" decoding="async" /></a><figcaption>スクリーンショットには、左側のナビゲーションのセキュリティ関連の移動先と、アカウント名、確認済みメールアドレス、メンバーシップ情報が表示されています。<a href="/screenshots/account-profile-identity-2026-10-12.webp">スクリーンショットを原寸で開く</a>。</figcaption></figure>

必須通知はカタログの設定に応じてアプリ内やプッシュでも表示される場合がありますが、これらの配信はベストエフォートです。セキュリティメールは通知設定で無効にできない配信方法です。

## 期待される結果

身に覚えのある操作は、通知のデバイス、時刻、アカウントの変更内容と一致します。身に覚えのないイベントには、パスワードの変更、他の認証情報の無効化、2FAの状態の確認、必要に応じたサポートへの報告で対応します。必須のセキュリティメールには配信停止の操作がなく、送信理由が明記されています。通常の単一セッションの無効化は、有効なメール以外の通知手段で引き続き確認できます。

## 関連ガイド

- [プロフィールとアカウント設定を変更する](/account/profile-settings)
- [アクティブなセッションを確認する](/account/sessions)
