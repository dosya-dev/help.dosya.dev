---
{
  "articleId": "hc-sessions-secure-after-unknown",
  "locale": "ja",
  "revision": 1,
  "title": "不明なセッションを見つけた後にアカウントを保護する",
  "summary": "不明なdosyaセッションへの対応として、証拠を保存し、パスワードを変更し、他の認証情報を無効にして、本人確認のセキュリティを確認します。",
  "category": "account",
  "articleSlug": "sessions-secure-after-unknown",
  "status": "published",
  "lastReviewed": "2026-11-08",
  "verification": "apps/api/src/pages/api/me/password.ts、apps/api/src/pages/api/me/sessions/index.ts、apps/api/src/lib/notifications/catalog.tsのコードをローカルで検証しました。本番環境でのセッションの動作は試していません。限定的なコード修正を2026-10-23にapps/api/src/pages/api/me/sessions/index.ts、apps/api/src/pages/api/me/sessions/[id].ts、apps/api/src/pages/api/me/password.ts、apps/api/src/lib/auth/credential-revocation.ts、apps/api/src/lib/kv-cache.tsに照らして確認しました。パスワード変更による封じ込めの説明に、呼び出し元にリンクされた認証情報の維持とキャッシュの伝播に関する条件を加えました。既存の全記事のレビュー日とキャプチャーは元の範囲のままです。本番アカウントでの操作は行っていません。",
  "related": [
    "hc-sessions",
    "hc-suspicious-activity"
  ],
  "keywords": [
    "不明なセッション後の保護",
    "アカウントのセッションとセキュリティの確認",
    "dosyaヘルプ",
    "安全なクラウドストレージ"
  ],
  "sourceRevision": 6,
  "sourceHash": "d65ccc711691b76c4ed20fee226683540b6b7f1764c4b2ca2a00dcfcce86e53b"
}
---
不明なセッションがある場合、誰かが有効なCookieやモバイルのリフレッシュトークンを持っている可能性があります。信頼できるデバイスから操作し、アクセスを取り消す前に通知やセッションの詳細を保存してください。

<figure class="help-screenshot"><a href="/screenshots/sessions-secure-after-unknown-help-workflow-2026-10-14.webp"><img src="/screenshots/sessions-secure-after-unknown-help-workflow-2026-10-14.webp" alt="デバイスとIPの証拠の記録からChange password、一括無効化、2FAの確認までを示す不明なセッションへの対応図。" width="1200" height="675" loading="lazy" decoding="async" /></a><figcaption>図は、不審な行の詳細を保存してから他の認証情報を無効にし、本人確認情報と認証要素の変更を確認する対応の流れを示しています。<a href="/screenshots/sessions-secure-after-unknown-help-workflow-2026-10-14.webp">スクリーンショットを原寸で開く</a>。</figcaption></figure>

## 手順

1. 見覚えのない行のデバイス名、ブラウザやアプリの名前、表示されている場合は場所またはIP、表示されている経過時間を記録してください。**New sign-in from …**メールには具体的な時刻と詳しい情報が記載されているため、保存してください。
2. VPN、旅行、別のブラウザプロファイル、最近再インストールしたアプリによるものか確認してください。都市に見覚えがあるというだけで問題がないと判断しないでください。
3. **プロフィール → パスワードと2FA → パスワードを変更**を開き、現在のものとは異なる8文字以上の新しいパスワードを選んでください。
4. 更新により、現在の認証情報と直接リンクされたローカル認証情報は維持され、他のWebとモバイルの認証情報は無効になり、キャッシュの無効化が始まります。**パスワードを変更しました**のトーストを確認してください。別のワーカーアイソレートやエッジキャッシュには一時的に認可が残ることがあります。無効化が行き渡った後、管理下にある別のデバイスから新たに認証済みリクエストを送って確認してください。
5. **プロフィール → セッション**を開き、予期しない行が残っている場合は**他のすべてのセッションを無効化**を使用してください。
6. **プロフィール → 基本情報**でメールアドレス変更の通知を確認し、**パスワードと2FA**で身に覚えのない認証方法の変更やリカバリーコードの再生成がないか確認してください。
7. アカウントのメールアドレスが変更された場合、現在のデバイスを確認できない場合、不審な動きが続く場合は、サポートに連絡してください。

<figure class="help-screenshot"><a href="/screenshots/sessions-review-2026-10-10.webp"><img src="/screenshots/sessions-review-2026-10-10.webp" alt="Brisbane、IPアドレス、現在のアクティブ状態を示す2行のUnknown deviceのFirefox項目と、下の行のCurrentを表示したActive sessions画面。" width="1160" height="730" loading="lazy" decoding="async" /></a><figcaption>画像の一覧には、2件の認証情報を比較するためのブラウザ、都市、IP、アクティビティの表示、Currentマークが見えます。<a href="/screenshots/sessions-review-2026-10-10.webp">スクリーンショットを原寸で開く</a>。</figcaption></figure>

パスワードを変更しても、侵入者がすでにダウンロードしたデータは消せません。また、ファイルの編集や共有も元には戻りません。その認証情報で操作できる時間があった場合は、ワークスペースのアクティビティを別途確認してください。

## 期待される結果

キャッシュの無効化が行き渡ると、信頼できるブラウザまたはモバイルの認証情報と、それに直接リンクされたローカル認証情報だけが有効な状態で残ります。パスワードと2FAの設定は選択した内容と一致し、必須のセキュリティメールに対応が記録されます。データ管理上の問題があれば、保存したデバイス、IP、タイムスタンプの証拠を添えて報告してください。

## 関連ガイド

- [アクティブなセッションを確認する](/account/sessions)
- [不審なアクティビティを報告する](/account/suspicious-activity)
