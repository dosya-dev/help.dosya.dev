---
{
  "articleId": "hc-sessions-recognize-device",
  "locale": "ja",
  "revision": 1,
  "title": "dosyaのセッション一覧でデバイスを見分ける",
  "summary": "dosyaのセッションに表示されるデバイスとブラウザのラベルを読み解き、アプリとWebの行を比較して、無効化する前に自分の認証情報を判別します。",
  "category": "account",
  "articleSlug": "sessions-recognize-device",
  "status": "published",
  "lastReviewed": "2026-11-08",
  "verification": "apps/api/src/pages/api/me/sessions/index.tsとapps/api/src/lib/share/user-agent.tsの原文コードをローカルで検証しました。本番環境でセッションの動作は試していません。限定的な原文コード修正を2026-10-23にapps/api/src/pages/api/me/sessions/index.ts、apps/api/src/pages/api/me/sessions/[id].ts、apps/api/src/pages/api/me/password.ts、apps/api/src/lib/auth/credential-revocation.ts、apps/api/src/lib/kv-cache.tsで確認しました。ネイティブデバイスのラベルをclassifyDeviceと、分類できない場合のMobile appへの代替表示に合わせて限定しました。既存の全文レビュー日とキャプチャーは元の対象範囲のままです。本番アカウントの操作は行っていません。",
  "related": [
    "hc-sessions",
    "hc-suspicious-activity"
  ],
  "keywords": [
    "セッション デバイス 判別",
    "アカウントのセッションとセキュリティの確認",
    "dosyaヘルプ",
    "安全なクラウドストレージ"
  ],
  "sourceRevision": 6,
  "sourceHash": "c96af18d1c2e4a3e7cf73382c305ea06030b9a5b51cc42fce40548b2c47da69d"
}
---
dosyaは保存されたユーザーエージェント文字列からブラウザのデバイスラベルを判別します。これらのラベルはソフトウェアが申告した情報であり、検証済みのハードウェアの識別情報ではありません。プライバシーツールによって精度が下がることもあります。

<figure class="help-screenshot"><a href="/screenshots/sessions-recognize-device-help-workflow-2026-10-14.webp"><img src="/screenshots/sessions-recognize-device-help-workflow-2026-10-14.webp" alt="Current、ブラウザとプラットフォームのラベル、モバイルアプリの行、IP情報、認証情報の経過時間を比較するデバイス判別図。" width="1200" height="675" loading="lazy" decoding="async" /></a><figcaption>解析されたユーザーエージェントのラベルを手がかりとし、説明のつかない行にはパスワードの変更や無効化で対処します。<a href="/screenshots/sessions-recognize-device-help-workflow-2026-10-14.webp">スクリーンショットを原寸大で開く</a>。</figcaption></figure>

## 手順

1. **プロフィール → セッション**を開き、まず**現在のセッション**が付いた行を確認してください。
2. ブラウザの解析ではFirefox、Edge、Chrome、Safariを判別します。どれにも一致しない場合、ブラウザ欄は**Unknown**になります。
3. デバイスの分類ではiPhone、iPad、Androidスマートフォンとタブレット、Mac、Windows PC、Linuxを判別します。それ以外はすべて**Unknown device**と表示されます。
4. ネイティブトークンの行には、iPhoneやAndroid Phoneなど、判別されたプラットフォームのラベルが表示されます。ユーザーエージェントを分類できない場合、ラベルは**モバイルアプリ**になります。どちらの場合も情報欄に**dosya.dev app**と表示されます。
5. ラベルを場所やIPの情報、時間と比較してください。1台のパソコン上の2つのブラウザが別々の認証情報になることや、再度サインインすると別の行が作成されることがあります。
6. 順序だけで識別しないでください。一覧は作成時刻順ですが、モバイルの情報には後のトークン活動が使われることがあります。
7. 心当たりのない行がある場合は、Webの30日の有効期限やモバイルの60日の更新期間を待たずに、アカウントを保護してください。

<figure class="help-screenshot"><a href="/screenshots/sessions-review-2026-10-10.webp"><img src="/screenshots/sessions-review-2026-10-10.webp" alt="Unknown deviceが2件あり、Firefox、Brisbane、IPアドレス、active now、1つのCurrentバッジが表示されたdosyaのセッションページ。" width="1160" height="730" loading="lazy" decoding="async" /></a><figcaption>スクリーンショットでは、2つの行それぞれにデバイスラベル、ブラウザ、都市、IP、活動の情報が表示されています。<a href="/screenshots/sessions-review-2026-10-10.webp">スクリーンショットを原寸大で開く</a>。</figcaption></figure>

このWeb一覧にシリアル番号、OSのデバイス名、正確なハードウェアの機種名は表示されません。

## 確認できる結果

心当たりのある各行について、認証情報の種類、デバイスの分類、ブラウザやアプリのラベル、時間の情報を説明できます。説明のつかない項目はセキュリティインシデントとして扱い、パスワードの変更または一括無効化で削除します。

## 関連ガイド

- [アクティブなセッションを確認する](/account/sessions)
- [不審なアクティビティを報告する](/account/suspicious-activity)
