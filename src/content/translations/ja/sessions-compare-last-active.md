---
{
  "articleId": "hc-sessions-compare-last-active",
  "locale": "ja",
  "revision": 1,
  "title": "セッションの最終利用時刻を比較する",
  "summary": "ブラウザの作成時刻とモバイルの最終利用時刻を比較し、現在も使用中だと早合点せずにセッションの経過時間からデバイスを特定します。",
  "category": "account",
  "articleSlug": "sessions-compare-last-active",
  "status": "published",
  "lastReviewed": "2026-11-08",
  "verification": "apps/web/src/pages/profile/sessions.tsx、apps/api/src/pages/api/me/sessions/index.ts、apps/api/src/lib/auth.tsの原文コードをローカルで検証しました。本番環境でセッションの動作は試していません。限定的な原文コード修正を2026-10-23にapps/api/src/pages/api/me/sessions/index.ts、apps/api/src/pages/api/me/sessions/[id].ts、apps/api/src/pages/api/me/password.ts、apps/api/src/lib/auth/credential-revocation.ts、apps/api/src/lib/kv-cache.tsで確認しました。active nowの解釈を修正しました。formatTimeAgoは現在のセッション以外でも60秒未満の行に同じ表示を返します。Currentはリクエスト元を示します。既存の全文レビュー日とキャプチャーは元の対象範囲のままです。本番アカウントの操作は行っていません。",
  "related": [
    "hc-sessions",
    "hc-revoke-other-sessions"
  ],
  "keywords": [
    "セッション 最終利用 比較",
    "アクティブなセッションの管理",
    "dosyaヘルプ",
    "安全なクラウドストレージ"
  ],
  "sourceRevision": 6,
  "sourceHash": "aaa99e4851149b3cbf49e0ad1503325e5d77b74e67d76f0d26fc4b6b4ec1d040"
}
---
**有効なセッション**に表示される経過時間は、すべてが同じ方法で測定された最終利用時刻を示しているわけではありません。ブラウザの行はセッションの作成時刻を使います。モバイルの行は記録された最終利用時刻があればそれを使い、なければ作成時刻を使います。現在の認証情報には常に**active now**と表示されます。

<figure class="help-screenshot"><a href="/screenshots/sessions-compare-last-active-help-workflow-2026-10-14.webp"><img src="/screenshots/sessions-compare-last-active-help-workflow-2026-10-14.webp" alt="ブラウザの作成からの経過時間、モバイルの最終利用からの経過時間、active now、7日後の日付表示への切り替えを区別したセッション時間の図。" width="1200" height="675" loading="lazy" decoding="async" /></a><figcaption>時間を比較する際はまず現在のセッションを確認し、ブラウザとモバイルの経過時間をそれぞれ異なるサーバーフィールドに基づいて解釈します。<a href="/screenshots/sessions-compare-last-active-help-workflow-2026-10-14.webp">スクリーンショットを原寸大で開く</a>。</figcaption></figure>

## 手順

1. **プロフィール → セッション**を開き、経過時間を比較する前に**現在のセッション**バッジを見つけてください。
2. ブラウザの行には、ブラウザ、保存された場所、保存されたIP、経過時間の順に表示されます。モバイルの行には**dosya.dev app**と経過時間が表示され、ブラウザの場所の項目は表示されません。
3. **現在のセッション**を使い、このページの読み込みに使った認証情報を確認してください。**active now**だけでは一致を証明できません。現在のセッション以外でも、作成から1分未満のブラウザセッションや、記録された活動から1分未満のモバイルトークンに表示されます。
4. ブラウザの経過時間は「セッションの作成からの時間」と解釈してください。クリックのたびに更新されないため、古く見えるブラウザも使用中の場合があります。
5. 現在のセッション以外のモバイルの経過時間は、記録されたトークンの最終利用からの時間と解釈してください。利用が記録されていない場合はサインイン時刻が使われます。
6. 経過時間をサインイン履歴やデバイスの種類と比較してください。Webセッションは30日で期限切れになります。モバイルのアクセストークンは1時間有効で、無効化されなければ60日間の更新期間内に更新できます。

<figure class="help-screenshot"><a href="/screenshots/sessions-review-2026-10-10.webp"><img src="/screenshots/sessions-review-2026-10-10.webp" alt="Unknown deviceのブラウザ行が2件並ぶセッション一覧。Firefox、Brisbane、IPアドレス、active now、Currentが表示されています。" width="1160" height="730" loading="lazy" decoding="async" /></a><figcaption>一覧の両方のブラウザ行にFirefox、Brisbane、IPアドレス、active nowが表示され、2行目にはCurrentも表示されています。<a href="/screenshots/sessions-review-2026-10-10.webp">スクリーンショットを原寸大で開く</a>。</figcaption></figure>

表示は分、時間、日の単位で切り捨てられ、7日後には日付に切り替わります。境界付近の値をセキュリティ上の判断に使う前に、画面を更新してください。

## 確認できる結果

各経過時間が表示される理由を把握し、ブラウザの作成時刻を現在も使用中である証拠と取り違えずに済みます。心当たりのない行は不明な認証情報として扱い、パスワードを変更して他のセッションを無効化してください。

## 関連ガイド

- [アクティブなセッションを確認する](/account/sessions)
- [他のセッションを無効化する](/account/revoke-other-sessions)
