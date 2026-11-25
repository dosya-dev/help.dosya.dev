---
{
  "articleId": "hc-appearance-theme",
  "locale": "ja",
  "revision": 1,
  "title": "ライトまたはダークの外観を選ぶ",
  "summary": "ライト、ダーク、システムのモードと8種類のカラーテーマを選び、アカウント設定の同期と、このデバイスで保存できない場合の対処を確認します。",
  "category": "account",
  "articleSlug": "appearance",
  "status": "published",
  "lastReviewed": "2026-11-08",
  "verification": "2026-10-14に実装コードを確認しました。根拠：apps/web/src/pages/profile/appearance.tsx、apps/web/src/components/layout/profile-menu.tsx、apps/web/src/lib/theme.ts、apps/web/src/lib/themes.ts、apps/web/src/lib/boot.ts、apps/api/src/lib/appearance.ts、apps/api/src/pages/api/me/appearance.ts。本番環境のプロフィールは更新せず、テーマを永続的に変更していません。",
  "related": [
    "hc-profile-settings",
    "hc-navigate-web-app"
  ],
  "keywords": [
    "ライトテーマ",
    "ダークテーマ",
    "外観",
    "クラウドストレージ"
  ],
  "sourceRevision": 6,
  "sourceHash": "02e9a1696c0575d9234a1a7d2e0e16301655c9377a75f127423468c4b909469a"
}
---
外観はアカウントごとに設定でき、色の**テーマ**と**モード**を選べます。モードは**ライトモード**、**ダークモード**、**システム**から選べます。システムはデバイスのライト／ダーク設定に従います。この選択で変わるのはdosyaの画面だけです。ファイルの内容、共有リンクの表示、受信者自身の画面には影響しません。

<figure class="help-screenshot"><a class="workflow-map-link" href="/screenshots/appearance-workflow-map-2026-10-14.webp" data-light-href="/screenshots/appearance-workflow-map-2026-10-14.webp" data-dark-href="/screenshots/appearance-workflow-map-2026-10-14-dark.webp"><picture class="workflow-map"><source data-theme-source="dark" media="not all" srcset="/screenshots/appearance-workflow-map-2026-10-14-dark.webp" type="image/webp" /><img src="/screenshots/appearance-workflow-map-2026-10-14.webp" alt="モードとカラーテーマの選択、即時プレビュー、アカウントへの保存、再読み込み後の確認を示す外観設定の流れ。" width="1200" height="675" loading="lazy" decoding="async" /></picture></a><figcaption>モードと配色を別々に選び、再読み込みして、設定がアカウントに保存されたか、このデバイスでのプレビューにとどまっているかを確認してください。<a class="workflow-map-full" href="/screenshots/appearance-workflow-map-2026-10-14.webp" data-light-href="/screenshots/appearance-workflow-map-2026-10-14.webp" data-dark-href="/screenshots/appearance-workflow-map-2026-10-14-dark.webp">スクリーンショットを原寸大で開く</a>。</figcaption></figure>

## 選択できる設定

**外観**のページには、**デフォルト**、**モノ**、**Claude**、**アンバー**、**オーシャン**、**バブルガム**、**Vercel**、**ネオブルータリズム**の8種類のテーマがあります。どのテーマも3種類すべてのモードで使用できます。新規設定または無効な設定の場合は、**デフォルト**テーマと**システム**モードが使われます。

プロフィール画像のメニューにある**外観**欄には、**ライトモード**と**ダークモード**の選択肢だけがあります。選択してもメニューは開いたままで、選択中のカラーテーマも変わりません。**システム**や別の配色を選ぶ場合は、リンク先の外観ページを開いてください。

## 手順

1. アカウントメニューを開いて**外観**を選択するか、`/profile/appearance`を直接開いてください。
2. **モード**で**ライトモード**、**ダークモード**、**システム**のいずれかを選択してください。
3. **テーマ**で名前が表示された8種類の色見本から1つ選んでください。
4. ナビゲーション、ファイル一覧、設定フォーム、フォーカス表示、状態の色、よく使うコードやドキュメントのプレビューを確認してください。
5. ページを再読み込みしてください。適用したモードとテーマがアカウントのプロフィールから復元されるはずです。
6. 別の対応ブラウザまたはデバイスでサインインし、アカウントの設定が反映されることを確認してください。

ページは変更を即座にプレビューし、ローカルストレージに書き込んでから、テーマとモードの組み合わせをアカウントAPIに送信します。プランやワークスペースの権限は不要です。どの選択も元に戻せ、保存済みファイルは変更されません。

<figure class="help-screenshot"><a href="/screenshots/account-profile-identity-2026-10-12.webp"><img src="/screenshots/account-profile-identity-2026-10-12.webp" alt="保存したdosyaの外観設定が適用されるユーザーを確認するプロフィールのアカウント画面。" width="1440" height="1000" loading="lazy" decoding="async" /></a><figcaption>別のセッションでアカウントのプロフィールを読み込むと、保存した配色とモードがこのユーザーに適用されます。<a href="/screenshots/account-profile-identity-2026-10-12.webp">スクリーンショットを原寸大で開く</a>。</figcaption></figure>

## 保存、画面の動き、復旧

外観ページで保存が拒否されると、以前のモードと配色に戻り、**保存できませんでした。**に続いてサーバーからのエラーか、**テーマを保存できませんでした。**が表示されます。接続を回復し、1つの設定を選んで再読み込みしてから、別のデバイスで確認してください。

プロフィール画像のメニューのライト／ダーク切り替えは、このデバイスに即座に適用され、バックグラウンドでアカウントへの保存を開始します。このショートカットには保存結果が表示されないため、再読み込みして保存されたか確認してください。

対応ブラウザでは、ユーザーがテーマを変更すると短いワイプ効果で画面が切り替わります。デバイスが**prefers-reduced-motion: reduce**を報告する場合、またはブラウザがView Transitions APIに対応していない場合、dosyaはこの切り替え効果を省略します。システムモードはアプリを開いている間、OSの配色変更を監視します。

配色によって操作項目が読みにくい場合は、**デフォルト**と、その環境で最も読みやすいモードを選んでください。外観を変更しても権限、ストレージ、アップロード、リンク、通知の配信は変わりません。

## 操作後の状態

選択した配色とモードはすぐに適用され、保存が成功すれば再読み込み後も維持され、同じアカウントで別の対応セッションを開始したときにも反映されます。システムモードはデバイスの配色に合わせて変わり、ライトまたはダークを明示的に選んだ場合は固定されます。

## 関連ガイド

- [プロフィール設定を更新する](/account/profile-settings)
- [Webアプリを操作する](/account/navigate-web-app)
