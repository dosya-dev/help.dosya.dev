---
{
  "articleId": "hc-sessions-identify-current-session",
  "locale": "ja",
  "revision": 1,
  "title": "現在のdosyaセッションを特定する",
  "summary": "dosyaで現在のセッションを示すバッジを見つけ、Cookieとモバイルトークンの照合を理解して、このデバイスで使用中の認証情報を無効化しようとしないようにします。",
  "category": "account",
  "articleSlug": "sessions-identify-current-session",
  "status": "published",
  "lastReviewed": "2026-11-08",
  "verification": "apps/web/src/pages/profile/sessions.tsxとapps/api/src/pages/api/me/sessions/index.tsの原文コードをローカルで検証しました。本番環境でセッションの動作は試していません。",
  "related": [
    "hc-sessions",
    "hc-revoke-other-sessions"
  ],
  "keywords": [
    "現在のセッション 特定",
    "アクティブなセッションの管理",
    "dosyaヘルプ",
    "安全なクラウドストレージ"
  ],
  "sourceRevision": 5,
  "sourceHash": "b2adf15fa79bd4900366576e4bd0af7f752ef0dfc5a4bec70dca879f94168aac"
}
---
dosyaは**有効なセッション**の読み込みに使った認証情報に緑色の**現在のセッション**バッジを表示します。サーバーはブラウザのセッションCookieとモバイルのBearerトークンを別々に確認するため、現在の行はブラウザの場合もdosyaアプリの場合もあります。

<figure class="help-screenshot"><a href="/screenshots/sessions-identify-current-session-help-workflow-2026-10-14.webp"><img src="/screenshots/sessions-identify-current-session-help-workflow-2026-10-14.webp" alt="Currentバッジ、active nowの情報、デバイスラベル、サインアウトのルールを使って現在のセッションを特定する図。" width="1200" height="675" loading="lazy" decoding="async" /></a><figcaption>個別または一括の無効化を行う前に、ページを読み込んだ認証情報を特定します。<a href="/screenshots/sessions-identify-current-session-help-workflow-2026-10-14.webp">スクリーンショットを原寸大で開く</a>。</figcaption></figure>

## 手順

1. サインインしたままにするデバイスから**プロフィール → セッション**を開いてください。
2. デバイスラベルの横にある**現在のセッション**を見つけてください。その情報の末尾には**active now**と表示されます。
3. ブラウザの場合は、ブラウザ名とプラットフォームから判別されたラベルを比較してください。ラベルは**Mac**、**Windows PC**、**Linux**、**iPhone**、**iPad**、**Android Phone**、**Android Tablet**のいずれかです。判別できないユーザーエージェントは**Unknown device**と表示されます。
4. ネイティブのスマートフォンの認証情報は、ユーザーエージェントから機種名を判別できない場合、**モバイルアプリ**と**dosya.dev app**として表示されることがあります。
5. 読み込み後に現在のセッションを示す行がない場合、最新の行が自分のものだと決めつけないでください。再読み込みしてサインインし直してください。どちらの認証情報も有効でない場合、一括無効化で**No active session**が返されることがあります。
6. 現在の認証情報を終了するには通常のサインアウトを使ってください。直接無効化しようとすると、**Cannot revoke your current session. Use logout instead.**と表示され拒否されます。

<figure class="help-screenshot"><a href="/screenshots/sessions-review-2026-10-10.webp"><img src="/screenshots/sessions-review-2026-10-10.webp" alt="ブラウザの行が2件並ぶセッションページ。2行目のUnknown deviceには緑色のCurrentバッジがあり、両方にactive nowと表示されています。" width="1160" height="730" loading="lazy" decoding="async" /></a><figcaption>図の2行目のブラウザにはCurrentと表示され、各行にはFirefox、Brisbane、IPアドレス、active nowが表示されています。<a href="/screenshots/sessions-review-2026-10-10.webp">スクリーンショットを原寸大で開く</a>。</figcaption></figure>

連携されたiOS FilesまたはmacOS File Providerの認証情報は、親デバイスに属します。一括無効化ではリクエスト元が発行した連携認証情報は保持され、他のデバイスの子認証情報は削除されます。

## 確認できる結果

リクエストを送る認証情報が**現在のセッション**として特定され、**active now**と表示されます。時刻の新しさだけで推測せずに、**他のすべてのセッションを無効化**を使う前に保持するデバイスを選べます。

## 関連ガイド

- [アクティブなセッションを確認する](/account/sessions)
- [他のセッションを無効化する](/account/revoke-other-sessions)
