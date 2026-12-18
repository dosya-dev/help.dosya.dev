---
{
  "articleId": "hc-app-language",
  "locale": "ja",
  "revision": 1,
  "title": "dosyaの表示言語を変更する",
  "summary": "Web、デスクトップアプリ、スマートフォンのアプリで、dosyaの表示言語を40言語から選びます。言語がデバイスごとに保存される理由も説明します。",
  "category": "account",
  "articleSlug": "language",
  "status": "published",
  "lastReviewed": "2026-12-18",
  "verification": "2026-12-18にapps/web/src/pages/profile/appearance.tsx、apps/web/src/components/{language-field,language-menu}.tsx、apps/web/src/components/layout/{dashboard-topbar,profile-menu}.tsx、apps/web/src/lib/{i18n.tsx,locale-store.ts,account-locale-sync.ts}、apps/web/src/i18n/locales.ts、apps/desktop/src/renderer/pages/ProfilePage.tsx、apps/desktop/src/renderer/components/{LanguageSwitch,layout/TitleBar,layout/Sidebar}.tsx、apps/desktop/src/main/{i18n,locale-store}.ts、apps/mobile/app/language.tsx、apps/mobile/app/(tabs)/settings.tsx、apps/mobile/src/i18n/{locales.ts,restart-prompt.tsx}、apps/mobile/src/lib/locale-store.ts、apps/api/src/lib/notifications/i18n/locales.ts、apps/help/src/lib/locales.ts、各en.jsonカタログと照合してローカルで確認しました。言語ごとの翻訳品質と、右から左に書く言語でのデスクトップアプリの動作は確認していません。",
  "related": [
    "hc-appearance-theme",
    "hc-profile-settings",
    "hc-notification-preferences",
    "hc-navigate-web-app"
  ],
  "keywords": [
    "言語の変更",
    "表示言語 変更",
    "dosya 日本語表示",
    "言語を切り替える",
    "言語設定",
    "デバイスの言語",
    "右から左に書く言語",
    "ヘルプセンター 言語"
  ],
  "sourceRevision": 1,
  "sourceHash": "85299f8afd16878d259d8d722e033f59c2070c303917b3c83122c6a2589e71a0"
}
---
dosyaは、Web、デスクトップアプリ、スマートフォンのアプリで40の言語に対応しています。言語はアカウントではなくデバイスごとの設定です。そのため、仕事用のコンピューターでは英語、スマートフォンでは別の言語、という使い方ができます。言語を変更しても変わるのは画面上の表示だけで、ファイル、フォルダー名、共有リンクはそのまま残ります。

<figure class="help-screenshot"><a class="workflow-map-link" href="/screenshots/language-help-workflow-2026-12-18.webp" data-light-href="/screenshots/language-help-workflow-2026-12-18.webp" data-dark-href="/screenshots/language-help-workflow-2026-12-18-dark.webp"><picture class="workflow-map"><source data-theme-source="dark" media="not all" srcset="/screenshots/language-help-workflow-2026-12-18-dark.webp" type="image/webp" /><img src="/screenshots/language-help-workflow-2026-12-18.webp" alt="4つのパネルで、外観を開く、各言語がその言語の文字で並ぶ言語の一覧、アプリの言語が切り替わる様子、スマートフォンの言語画面を示しています。" width="1200" height="675" loading="lazy" decoding="async" /></picture></a><figcaption>各言語はその言語自身の名前で表示されるため、アプリが今どの言語で表示されていても、自分の言語を見つけられます。<a class="workflow-map-full" href="/screenshots/language-help-workflow-2026-12-18.webp" data-light-href="/screenshots/language-help-workflow-2026-12-18.webp" data-dark-href="/screenshots/language-help-workflow-2026-12-18-dark.webp">スクリーンショットを原寸大で開く</a>。</figcaption></figure>

## 対応している言語

English、Türkçe、Deutsch、Français、Français (Canada)、Español、Español (Latinoamérica)、Italiano、Polski、Português (Brasil)、Português (Portugal)、Nederlands、Svenska、Dansk、Norsk bokmål、Suomi、Čeština、Română、Magyar、Ελληνικά、Bahasa Indonesia、Tiếng Việt、العربية、עברית、فارسی、Български、Hrvatski、Slovenčina、Slovenščina、Eesti、Latviešu、Lietuvių、Українська、Српски、Русский、简体中文、繁體中文、한국어、ไทย、日本語の40言語です。

アラビア語、ヘブライ語、ペルシア語は右から左に書く言語で、レイアウトもそれに合わせて左右が反転します。

## 設定の場所

- **Web：** アカウントメニューを開いて**外観**を選び、**言語**の欄を使ってください。上部バーにあるENなどのコードが表示された小さな言語ボタンからも、同じ一覧を開けます。選択内容は**このブラウザにのみ保存されます。**新しいブラウザでは英語で始まります。
- **デスクトップアプリ：** サイドバーの下部にある自分の名前を選び、**外観**タブを開いて**言語**を使ってください。タイトルバーの言語ボタンも使えます。選択内容はこのコンピューターに保存されます。
- **スマートフォンのアプリ：** **設定**を開き、**環境設定**の下にある**言語**を開いてください。最初の選択肢の**デバイスの言語**は、スマートフォンの言語に従います。選択内容は**このデバイスにのみ保存されます。**

## 手順

1. 上で説明した場所から、変更したいデバイスの言語設定を開きます。
2. 一覧をスクロールし、使いたい言語を、その言語自体での表記で探します。
3. 言語を選択します。サインアウトせずにアプリの表示が切り替わります。
4. スマートフォンで、新しい言語の書字方向が今と逆の場合は、**dosya.devを再起動しますか？**というメッセージを読み、**再起動**を選択します。
5. ファイルやアカウントメニューなど、いくつかの画面を開いて新しい言語になっていることを確認します。
6. dosyaを使っているほかのブラウザ、コンピューター、スマートフォンでも同じ操作を繰り返します。

## 通知とヘルプセンター

いずれかのアプリで言語を変更すると、その言語はアカウントにも記録されます。そのため、dosyaから届く通知も同じ言語になります。

ヘルプセンターには、各ページの上部に独自の言語メニューがあります。対応言語はEnglish、Türkçe、Deutsch、Français、Español、Português (Brasil)、日本語、Italianoで、アプリの設定には連動しません。

## 期待される結果

メニュー、ボタン、メッセージが選んだ言語で表示され、そのデバイスで次にdosyaを開いたときもその言語のままです。ほかのデバイスは、そこで変更するまで元の言語のままです。ライトモードとダークモードについては、[ライトまたはダークの外観を選ぶ](/account/appearance)を参照してください。

## 関連ガイド

- [ライトまたはダークの外観を選ぶ](/account/appearance)
- [プロフィールとアカウント設定を変更する](/account/profile-settings)
- [通知設定を変更する](/account/notification-preferences)
- [Webアプリの使い方](/account/navigate-web-app)
