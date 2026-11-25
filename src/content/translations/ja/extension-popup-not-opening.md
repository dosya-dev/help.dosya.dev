---
{
  "articleId": "hc-extension-popup-not-opening",
  "locale": "ja",
  "revision": 1,
  "title": "拡張機能のポップアップが開かない場合の対処",
  "summary": "アップロードが未完了のローカルキャプチャーを保護しながら、ブラウザごとの有効化設定を確認してSave to dosyaのポップアップを復旧します。",
  "category": "extension",
  "articleSlug": "extension-popup-not-opening",
  "status": "published",
  "lastReviewed": "2026-11-08",
  "verification": "2026-10-14にsrc/lib/extension-stores.ts、apps/extension/README.md、apps/extension/wxt.config.ts、apps/extension/src/entrypoints/popup/App.tsx、apps/extension/src/lib/auth/sign-in.tsを参照してローカルでコードを確認しました。「拡張機能のポップアップが開かない場合の対処」の本番環境での動作は確認していません。この改訂版は公開待ちです。",
  "related": [
    "hc-extension-reconnect",
    "hc-extension-permissions"
  ],
  "keywords": [
    "拡張機能 ポップアップ 開かない",
    "ブラウザ拡張機能 トラブルシューティング",
    "dosyaヘルプ",
    "ブラウザからファイルをアップロード"
  ],
  "sourceRevision": 5,
  "sourceHash": "9d4337cd7126a3af71c4264dc82bfdb77b141ec60c5e403a40e94f8a934a01e5"
}
---
ポップアップ自体が表示されない場合、dosyaの診断情報も表示されません。まずインストール先のブラウザとプロフィールを確認し、拡張機能をリセットする前に未完了のローカルキャプチャーを保護してください。

<figure class="help-screenshot"><a class="workflow-map-link" href="/screenshots/extension-popup-not-opening-help-workflow-2026-10-14.webp" data-light-href="/screenshots/extension-popup-not-opening-help-workflow-2026-10-14.webp" data-dark-href="/screenshots/extension-popup-not-opening-help-workflow-2026-10-14-dark.webp"><picture class="workflow-map"><source data-theme-source="dark" media="not all" srcset="/screenshots/extension-popup-not-opening-help-workflow-2026-10-14-dark.webp" type="image/webp" /><img src="/screenshots/extension-popup-not-opening-help-workflow-2026-10-14.webp" alt="ブラウザのプロフィール確認、拡張機能の有効化とピン留め、Safariの要件への対応、リセット前のキュー内キャプチャーの保護を示す4つのパネル。" width="1200" height="675" loading="lazy" decoding="async" /></picture></a><figcaption>ブラウザ固有の操作でポップアップを復旧し、ローカルキャプチャーが削除されるリセットの前に状況を記録してください。<a class="workflow-map-full" href="/screenshots/extension-popup-not-opening-help-workflow-2026-10-14.webp" data-light-href="/screenshots/extension-popup-not-opening-help-workflow-2026-10-14.webp" data-dark-href="/screenshots/extension-popup-not-opening-help-workflow-2026-10-14-dark.webp">スクリーンショットを原寸で開く</a>。</figcaption></figure>

## 手順

1. 使用中のブラウザプロフィールに、Chrome、Edge、Firefox、Safariの公開ストアページから入手した**Save to dosya**のバージョン0.1.3があることを確認してください。
2. Chromeではツールバーの拡張機能メニューを開き、拡張機能を有効にしてピン留めしてください。Edgeでは拡張機能の画面で有効にし、ツールバーのアイコンをピン留めしてください。
3. Firefoxではバージョン140以降を使い、アドオンを有効にしてピン留めしてください。ChromeとEdgeにはローカルで宣言された最低バージョンはありません。
4. SafariではmacOS 13以降を使い、インストールされた拡張機能の親アプリを一度開いてから、Safariの設定 → 拡張機能で**Save to dosya**を有効にしてください。
5. 通常のタブに戻り、ツールバーのアイコンを選択してください。正常に動作すれば、上部に**Save to dosya**がある設定されたサイズの360 × 560のポップアップが開きます。
6. それでも表示されない場合は、無効化や再インストールの前にブラウザ、バージョン、プロフィールの詳細を記録してください。バッジや以前のポップアップに未完了の保存が示されていた場合は、リセットを避けてください。

<figure class="help-screenshot"><a href="/screenshots/extension-consent-2026-10-10.webp"><img src="/screenshots/extension-consent-2026-10-10.webp" alt="ブラウザ拡張機能からサインイン手順を開いた後に表示されるdosyaの接続ページ。" width="448" height="554" loading="lazy" decoding="async" /></a><figcaption>接続ページに到達できれば、インストール済みの拡張機能から対応する認可手順を開けることが確認できます。<a href="/screenshots/extension-consent-2026-10-10.webp">スクリーンショットを原寸で開く</a>。</figcaption></figure>

## 想定される結果

目的のプロフィールでツールバーの操作からポップアップが開きます。表示できないポップアップ内のエラーを想定せず、ブラウザでの有効化やプラットフォームの要件から原因を確認できます。

サインアウトすると、ローカルのキューにある行とキャプチャーしたデータが消去されます。すでに保存が完了したdosyaのファイルはウェブアプリで引き続き利用できます。

## 関連ガイド

- [ブラウザ拡張機能を再接続する](/extension/extension-reconnect)
- [拡張機能の権限を確認する](/extension/extension-permissions)
