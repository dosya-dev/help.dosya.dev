---
{
  "articleId": "hc-desktop-deep-link-troubleshoot",
  "locale": "ja",
  "revision": 1,
  "title": "デスクトップのディープリンクの問題を解決する",
  "summary": "macOS、Windows、Linuxでdosyaの認証リンクと同期フォルダーのリンクを確認し、非対応のリンク先、期限切れのリンク、安全でないリンク先を判別します。",
  "category": "desktop",
  "articleSlug": "desktop-deep-link-troubleshoot",
  "status": "published",
  "lastReviewed": "2026-11-08",
  "verification": "apps/desktop/src/main/deep-link.ts、apps/desktop/src/main/deep-link-path.ts、apps/desktop/src/main/index.ts、apps/desktop/build/installer.nsh、apps/desktop/tests/e2e/deep-link-protocol.spec.tsと照合してローカルで確認しました。本番環境のOAuthコールバックとOSのプロトコル登録は実行していません。",
  "related": [
    "hc-desktop-system-tray",
    "hc-desktop-check-updates"
  ],
  "keywords": [
    "デスクトップ ディープリンク 問題解決",
    "デスクトップ ナビゲーション 通知",
    "dosyaヘルプ",
    "デスクトップ クラウドストレージ"
  ],
  "sourceRevision": 6,
  "sourceHash": "33c143526e88f88c16fab0c7462e0bd5972a78b69949bb8076dd8a5c5492ab75"
}
---
認証には正規の`dosya://auth/callback`リンクを、ローカル同期フォルダーには`dosya://sync?path=…`を使用します。対応していないリンク先はブラウザに切り替わらないため、まずどのリンクに問題があるか確認してください。

<figure class="help-screenshot"><a class="workflow-map-link" href="/screenshots/desktop-deep-link-troubleshoot-help-workflow-2026-10-14.webp" data-light-href="/screenshots/desktop-deep-link-troubleshoot-help-workflow-2026-10-14.webp" data-dark-href="/screenshots/desktop-deep-link-troubleshoot-help-workflow-2026-10-14-dark.webp"><picture class="workflow-map"><source data-theme-source="dark" media="not all" srcset="/screenshots/desktop-deep-link-troubleshoot-help-workflow-2026-10-14-dark.webp" type="image/webp" /><img src="/screenshots/desktop-deep-link-troubleshoot-help-workflow-2026-10-14.webp" alt="4つのパネルに、ディープリンクの分類、パッケージ版のOSによる受け渡しの再試行、期限切れのコールバックのやり直し、安全な絶対同期パスの検証が示されています。" width="1200" height="675" loading="lazy" decoding="async" /></picture></a><figcaption>プロトコルの受け渡し、使い捨ての認証状態、厳密な同期パスの検証を分けて確認します。<a class="workflow-map-full" href="/screenshots/desktop-deep-link-troubleshoot-help-workflow-2026-10-14.webp" data-light-href="/screenshots/desktop-deep-link-troubleshoot-help-workflow-2026-10-14.webp" data-dark-href="/screenshots/desktop-deep-link-troubleshoot-help-workflow-2026-10-14-dark.webp">スクリーンショットを原寸で開く</a>。</figcaption></figure>

**始める前に**

- 認証コールバックにはトークンが含まれる場合があるため、リンク全体を他の人に知らせないでください。
- dosyaがインストールされていることを確認してください。同期にはサインインが必要ですが、認証コールバック自体はサインインの一部です。

## 手順

1. リンクを次の正規の形式`dosya://auth/callback?token=…&state=…`および`dosya://sync?path=…`と比較してください。クライアントは認証と同期のリンク先を処理します。リンクを作成または再試行するときは、ここに記載された形式を使用してください。
2. 何も起動しない場合は、dosyaを一度起動して再試行してください。パッケージ版はスキームを登録します。Windowsでは起動時にプロトコルクライアントの登録も修復します。macOSは`open-url`を使用し、WindowsとLinuxはURL引数を受け取ります。
3. 認証コールバックの場合は、古いURLを再使用せず、サインインを最初からやり直してください。コールバックには保留中の使い捨て`state`が必要です。`state`がない場合や一致しない場合は拒否されます。
4. 有効なコールバックの後、認証済みのダッシュボードが開くことを確認してください。セッションCookieの有効期間は30日です。コールバックのトークンを報告に貼り付けないでください。
5. 同期リンクの場合は、`path`が実在するフォルダーの絶対パスを指定していることを確認してください。デコード後の値は1,000文字以内で、制御文字、NUL、`..`パスセグメントを含めることはできません。
6. 検証した同期リンクを再試行し、dosyaが`/sync?localPath=…`を開くことを確認してください。コールドスタート時のリンクはレンダラーの準備を待ちます。リンク先が非対応または不正な形式の場合、ブラウザへのリダイレクトは行われません。

<figure class="help-screenshot"><a href="/screenshots/desktop-app-overview-2026-10-13.webp"><img src="/screenshots/desktop-app-overview-2026-10-13.webp" alt="有効な認証コールバックの後、または対応する同期フォルダーのリンクを開く前に表示されるdosyaデスクトップの概要。" width="1200" height="630" loading="lazy" decoding="async" /></a><figcaption>対応するカスタムリンクは、ブラウザのタブではなく認証後のアプリの状態で確認してください。<a href="/screenshots/desktop-app-overview-2026-10-13.webp">スクリーンショットを原寸で開く</a>。</figcaption></figure>

## 確認できる結果

有効なコールバックは保留中のサインインを完了し、有効な同期リンクは確認済みのローカルフォルダーを指定して同期ページを開きます。パスが繰り返しエンコードされている場合、最大5回デコードしてから拒否します。

dosyaを一度起動した後もOSが別のプログラムを開くか何も起こらない場合は、そのOS用のパッケージ版クライアントを修復または再インストールしてください。アプリ内に「ブラウザで開く」という復旧手段はありません。

## 関連ガイド

- [デスクトップのシステムトレイを使う](/desktop/desktop-system-tray)
- [デスクトップのアップデートを確認する](/desktop/desktop-check-updates)
