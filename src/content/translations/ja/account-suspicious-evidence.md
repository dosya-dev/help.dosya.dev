---
{
  "articleId": "hc-account-suspicious-evidence",
  "locale": "ja",
  "revision": 1,
  "title": "アカウントの不審なアクティビティをサポート向けに記録する",
  "summary": "サポートに必要なセッションの時刻、デバイス、ブラウザ、利用可能なIPと場所の情報を記録し、パスワード、コード、Cookie、キーは非公開にします。",
  "category": "account",
  "articleSlug": "account-suspicious-evidence",
  "status": "published",
  "lastReviewed": "2026-11-08",
  "verification": "2026-10-14にapps/web/src/pages/profile/sessions.tsx、apps/web/src/pages/profile/shared.tsx、apps/api/src/pages/api/me/sessions/index.tsに照らしてローカルで検証しました。本番環境のサポート受付は試していません。",
  "related": [
    "hc-sessions",
    "hc-suspicious-activity"
  ],
  "keywords": [
    "アカウントの不審なアクティビティの証拠",
    "アカウントのセッションとセキュリティの確認",
    "dosyaヘルプ",
    "安全なクラウドストレージ"
  ],
  "sourceRevision": 5,
  "sourceHash": "56bc9319fb3feb93ad4ebcc3481509648529fd61e577b5d6a97981a38adbdafd"
}
---
サポートに連絡する前に**プロフィール → セッション**を使って見覚えのないサインインを特定してください。一覧はアカウント全体を対象とし、認証済みのブラウザセッションが必要です。


<figure class="help-screenshot"><a href="/screenshots/account-suspicious-evidence-help-workflow-2026-10-14.webp"><img src="/screenshots/account-suspicious-evidence-help-workflow-2026-10-14.webp" alt="見覚えのないデバイスの確認、Currentバッジ、Revoke all other sessionsを示すアクティブなセッションの操作画面。" width="1200" height="675" loading="lazy" decoding="async" /></a><figcaption>まず不審なセッションの詳細を記録し、Revoke all other sessionsを使ってSessions revokedが表示されるまで待ってください。<a href="/screenshots/account-suspicious-evidence-help-workflow-2026-10-14.webp">スクリーンショットを原寸で開く</a>。</figcaption></figure>

## 手順

1. **有効なセッション**で不審な行を探します。表示されたデバイス、ブラウザ、利用可能なIPや場所、相対的なアクティビティ時刻を記録し、別の行に**現在のセッション**バッジがあるかも記録します。
2. デバイスに表示されるタイムゾーンと、関係する正確なdosyaのURLまたはワークスペースやファイルの識別子を記録します。確認した操作と、その最初と直近の発生時刻を記述します。
3. 関連する通知やエラーのテキストをそのまま保存します。影響を受けた行や対象がわかりやすくなる場合は、機密情報を隠したスクリーンショットを添付します。
4. 現在以外のセッションに1件以上見覚えがない場合は、**他のすべてのセッションを無効化**を選択します。成功すると**セッションを無効化しました**と表示され、それらのセッションはサインアウトされます。現在のセッションは残ります。
5. 非公開のサポート窓口から証拠を送ります。パスワード、メールの確認コード、2段階認証コード、リカバリーキー、APIキー、セッションCookie、共有パスワード、カード情報の全体は含めないでください。

一括操作に成功すると、他のブラウザセッションは削除され、他のモバイルトークンは無効としてマークされ、そのキャッシュの無効化が予定されます。影響を受けたデバイスで未保存だった作業は復元できません。不審な行が現在のセッションである場合は、別の信頼できるデバイスからアカウントを保護し、パスワードを変更してください。一括操作はリクエスト元のセッションを意図的に維持します。


<figure class="help-screenshot"><a href="/screenshots/sessions-review-2026-10-10.webp"><img src="/screenshots/sessions-review-2026-10-10.webp" alt="証拠収集のためにデバイス、ブラウザ、IPまたは場所、最終アクティビティ時刻、Currentの状態を表示するセッションページ。" width="1200" height="675" loading="lazy" decoding="async" /></a><figcaption>セッションの行には、記録すべきアカウントの証拠が表示されます。パスワード、コード、Cookie、セキュリティキーは報告に含めないでください。<a href="/screenshots/sessions-review-2026-10-10.webp">スクリーンショットを原寸で開く</a>。</figcaption></figure>

## 操作後の状態

サポートは特定のセッションと対象に結び付いた再現可能な時系列を受け取り、再利用可能な認証情報は公開されません。終了後も現在のブラウザセッション、その同じデバイスのリクエスト元に関連付いたFilesまたはFile Providerの認証情報、およびその後認証されたセッションは残ります。

セッション画面に**セッションはありません。**と表示されるか読み込まれない場合は、サインインしたまま再読み込みし、発生時刻を記録してください。一括操作が失敗すると、サーバーのメッセージとともに**無効化できませんでした。**が表示されます。**セッションを無効化しました**が表示されるまで、他のデバイスがサインアウトされたと思い込まないでください。

## 関連ガイド

- [アクティブなセッションを確認する](/account/sessions)
- [不審なアクティビティに対応する](/account/suspicious-activity)
