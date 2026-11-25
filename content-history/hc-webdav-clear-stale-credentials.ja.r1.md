---
{
  "articleId": "hc-webdav-clear-stale-credentials",
  "locale": "ja",
  "revision": 1,
  "title": "古いWebDAV認証情報を消去する",
  "summary": "クライアントまたはOSの認証情報ストアから古いdosya WebDAVサインイン情報を削除し、正しいメールアドレスとAPIキーで安全に再接続します。",
  "category": "integrations",
  "articleSlug": "webdav-clear-stale-credentials",
  "status": "published",
  "lastReviewed": "2026-11-09",
  "verification": "2026-10-14にapps/web/src/pages/integrations/webdav.tsx、apps/web/src/lib/integrations.ts、apps/api/src/lib/webdav/auth.ts、apps/api/src/pages/webdav/[...path].ts、apps/web/src/components/api-keys/api-keys-section.tsxを参照してローカルで実装を確認しました。OSの認証情報ダイアログと本番環境での認証は試していません。2026-10-23にapps/api/src/lib/webdav/views.tsのinterpretPathとapps/api/src/lib/webdav/methods/propfind.tsを限定的に確認しました。フォルダーアンカーを設定したマウントでは、仮想のAllコレクションを介さず、許可されたフォルダーが直接表示されます。各ルートの種類に応じた既知の項目の確認手順を明確にしました。記事全体の元のレビュー日は維持しています。本番環境でのマウントは行っていません。",
  "related": [
    "hc-webdav-connect",
    "hc-webdav-lock-permission-errors"
  ],
  "keywords": [
    "WebDAV 古い認証情報 消去",
    "WebDAV接続の信頼性の詳細",
    "dosyaヘルプ",
    "クラウドストレージ連携"
  ],
  "sourceRevision": 6,
  "sourceHash": "4849289e95a3ebd7fc85318d8983833daceb5ad343c77d87cfd2aa59df826841"
}
---
WebDAVクライアントは表示されるマウントを更新した後も、古いパスワードを送信し続けることがあります。dosyaはHTTP Basic認証を使います。ユーザー名はAPIキーのオーナーのメールアドレスと大文字小文字を区別せずに一致し、パスワードは有効で完全な`dos_…`キーである必要があります。アカウントのパスワード、マスク済みのキープレフィックス、失効したキー、別のメールアドレスが所有するキーには**401 Unauthorized**が返されます。

<figure class="help-screenshot"><a class="workflow-map-link" href="/screenshots/webdav-clear-stale-credentials-help-workflow-2026-10-14.webp" data-light-href="/screenshots/webdav-clear-stale-credentials-help-workflow-2026-10-14.webp" data-dark-href="/screenshots/webdav-clear-stale-credentials-help-workflow-2026-10-14-dark.webp"><picture class="workflow-map"><source data-theme-source="dark" media="not all" srcset="/screenshots/webdav-clear-stale-credentials-help-workflow-2026-10-14-dark.webp" type="image/webp" /><img src="/screenshots/webdav-clear-stale-credentials-help-workflow-2026-10-14.webp" alt="WebDAVマウントを切断し、古いdosyaのサインイン情報だけを削除し、代替キーを確認して、表示されたエンドポイントで再接続する4段階の手順。" width="1200" height="675" loading="lazy" decoding="async" /></picture></a><figcaption>WebDAVマウントを切断し、古いdosyaのサインイン情報だけを削除し、代替キーを確認して、表示されたエンドポイントで再接続する4段階の手順。<a class="workflow-map-full" href="/screenshots/webdav-clear-stale-credentials-help-workflow-2026-10-14.webp" data-light-href="/screenshots/webdav-clear-stale-credentials-help-workflow-2026-10-14.webp" data-dark-href="/screenshots/webdav-clear-stale-credentials-help-workflow-2026-10-14-dark.webp">スクリーンショットを原寸大で開く</a>。</figcaption></figure>

認証情報を削除する前に、**連携 → WebDAV**から現在のエンドポイントをコピーし、目的のワークスペースIDを記録してください。ホスト全体の認証情報を消去すると、同じ`api.dosya.dev`のサインイン情報を意図的に使う他のマウントにも影響する場合があります。該当する最も限定的な項目を削除し、それらのマウントにも再接続できるようにしてください。

## 手順

1. 実行中の転送を完了し、マウントから開いたファイルを閉じて、対象のdosyaボリュームを切断またはマウント解除してください。クライアントはマウントが閉じるまで認証済み接続を維持する場合があります。
2. クライアントが使用する認証情報ストアを開いてください。macOSではキーチェーンアクセス、Windowsでは資格情報マネージャーの場合があります。WebDAVアプリによっては独自の接続プロファイルにパスワードを保存します。
3. `api.dosya.dev`、WebDAVエンドポイント、または保存済みのアカウントのメールアドレスを検索してください。古いインターネットまたはネットワーク認証情報だけを削除するか、該当するクライアントプロファイルのパスワードを消去します。無関係なブラウザやシステムのサインイン情報は削除しないでください。
4. dosyaの**プロフィール → API（APIキー）**で、代替キーが有効で、**WebDAV**を含み、エンドポイントのワークスペースにアクセスでき、入力するメールアドレスのオーナーが所有していることを確認してください。古いシークレットの完全な値が手元にない場合は、新しい専用キーを生成します。
5. 連携ページからコピーした表示済みURLで再接続し、キーのオーナーのメールアドレスをユーザー名、完全なAPIキーをパスワードとして入力してください。通常のdosyaアカウントのパスワードを求める画面には入力しないでください。
6. アンカーのないマウントでは**All**を開き、フォルダーアンカーのあるマウントではルートとして開く許可済みフォルダーを使用します。そのツリー内の既知のフォルダーを一覧表示してください。無害なファイルをダウンロードし、キーのスコープとロールが許可する場合にのみ使い捨てファイルを書き込んでください。これにより、認証成功とその後の権限拒否を区別できます。

<figure class="help-screenshot"><a href="/screenshots/developer-webdav-overview-2026-10-13.webp"><img src="/screenshots/developer-webdav-overview-2026-10-13.webp" alt="保存済みのサインイン情報を消去した後に使うGet API Key、表示されたマウントURL、Browseの段階を示すdosyaのWebDAV概要。" width="1200" height="630" loading="lazy" decoding="async" /></a><figcaption>保存済みのサインイン情報を消去した後に使うGet API Key、表示されたマウントURL、Browseの段階を示すdosyaのWebDAV概要。<a href="/screenshots/developer-webdav-overview-2026-10-13.webp">スクリーンショットを原寸大で開く</a>。</figcaption></figure>

ストアを消去しても401が返る場合は、Basic認証の入力を確認してください。不正なヘッダー、`dos_`パスワードの欠落、無効または失効したキー、誤ったオーナーのメールアドレス、WordPressサイトキーが考えられます。403は認証に成功したものの、プロトコル、利用可能時間やIPの条件、ワークスペースへの固定、メンバーシップ、ロールのいずれかでリクエストが拒否されたことを意味します。サーバー側の認証検索に問題がある場合は、再度パスワードを求めるのではなく500が返されます。

dosyaで古いAPIキーを失効させると以後の使用は停止しますが、デバイスに保存されたコピーは削除されません。また、ローカルの認証情報を削除しても他の場所でキーは失効しません。アクセスを完全に終了する必要がある場合は、両方の操作を行ってください。

## 期待される結果

クライアントが目的のメールアドレスとAPIキーの組み合わせを求めて保存し、正しいワークスペースのマウントが開き、既知のファイルを読み取れます。拒否が残る場合は、隠れた古いパスワードではなく、WebDAVのスコープ、ワークスペース、ロール、条件、コンテンツのルールが原因です。

## 関連ガイド

- [WebDAVで接続する](/integrations/webdav)
- [WebDAVのロックと権限のエラーを解決する](/integrations/webdav-lock-permission-errors)
