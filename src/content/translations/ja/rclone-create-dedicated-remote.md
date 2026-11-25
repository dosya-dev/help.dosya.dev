---
{
  "articleId": "hc-rclone-create-dedicated-remote",
  "locale": "ja",
  "revision": 1,
  "title": "専用のrcloneリモートを作成する",
  "summary": "プロトコルとワークスペースを制限したキーを使い、タスク専用のrclone WebDAVリモートを作成します。保存した秘密情報を公開せずにルートを確認します。",
  "category": "integrations",
  "articleSlug": "rclone-create-dedicated-remote",
  "status": "published",
  "lastReviewed": "2026-11-08",
  "verification": "2026-10-14にapps/help/src/content/articles/rclone-copy.md、apps/web/src/pages/integrations/webdav.tsx、apps/api/src/lib/webdav/auth.ts、apps/api/src/pages/webdav/[...path].tsと照合してローカルで原文を確認しました。「専用のrcloneリモートを作成する」の本番環境での動作は試していません。この改訂版は公開待ちです。",
  "related": [
    "hc-rclone-copy",
    "hc-rclone-sync-dry-run"
  ],
  "keywords": [
    "rclone 専用リモート作成",
    "rclone 自動化の詳細",
    "dosyaヘルプ",
    "クラウドストレージ連携"
  ],
  "sourceRevision": 5,
  "sourceHash": "05ff2fbf8cd8a10eca540926e750811fe9b0fef1cf4e628d2f34313354291944"
}
---
無人ジョブや信頼境界ごとに別のWebDAVリモートを作成してください。用途が分かるリモート名と、プロトコルおよびワークスペースを制限したAPIキーを使うと、広範な権限を持つ認証情報を共有せずに、実際の接続先を確認できます。


<figure class="help-screenshot"><a class="workflow-map-link" href="/screenshots/rclone-create-dedicated-remote-help-workflow-2026-10-14.webp" data-light-href="/screenshots/rclone-create-dedicated-remote-help-workflow-2026-10-14.webp" data-dark-href="/screenshots/rclone-create-dedicated-remote-help-workflow-2026-10-14-dark.webp"><picture class="workflow-map"><source data-theme-source="dark" media="not all" srcset="/screenshots/rclone-create-dedicated-remote-help-workflow-2026-10-14-dark.webp" type="image/webp" /><img src="/screenshots/rclone-create-dedicated-remote-help-workflow-2026-10-14.webp" alt="専用キーの作成、WebDAV URLのコピー、ユーザーと非表示のパスワードを使ったベンダーotherの設定、リモートルートの一覧表示を行う4段階の手順。" width="1200" height="675" loading="lazy" decoding="async" /></picture></a><figcaption>専用キーの作成、WebDAV URLのコピー、ユーザーと非表示のパスワードを使ったベンダーotherの設定、リモートルートの一覧表示を行う4段階の手順。<a class="workflow-map-full" href="/screenshots/rclone-create-dedicated-remote-help-workflow-2026-10-14.webp" data-light-href="/screenshots/rclone-create-dedicated-remote-help-workflow-2026-10-14.webp" data-dark-href="/screenshots/rclone-create-dedicated-remote-help-workflow-2026-10-14-dark.webp">スクリーンショットを原寸大で開く</a>。</figcaption></figure>

## 手順

1. dosyaの**プロフィール → API（APIキー）**で、マシンとジョブが分かる名前のキーを作成してください。取得には**Read only**を、アップロード、移動、削除を行うジョブには**フルアクセス**を選択してください。
2. **制限と有効期限**で**WebDAV**を許可し、対象のワークスペースを固定してください。キーのローテーションを予定している場合は有効期限も追加してください。キー全体を一度だけ保存してください。
3. 対象ワークスペースの**Integrations → WebDAV**を開き、マウントパス、エンコードされた文字、末尾のスラッシュを含むHTTPSマウントアドレス全体をコピーしてください。
4. `rclone config`を実行し、**New remote**を選択して、`dosya-archive`のような一意の名前を使用してください。`webdav`、ベンダー`other`、コピーしたURL、キーのオーナーのメールアドレスを指定し、非表示のパスワード入力欄にAPIキーを入力してください。
5. **Bearer token**は空欄のままにし、最初のテストでは詳細設定の変更を断り、リモートを保存してください。診断情報を共有する前に`rclone config redacted dosya-archive`を実行してください。
6. `rclone lsf dosya-archive:`を実行してください。通常のルートには**All**、**Documents**、**Videos**、**Images**、**Shared**、**Deleted**が一覧表示されます。アンカー付きキーでは許可されたフォルダーが直接表示されます。

rcloneの設定ファイル内の難読化されたパスワードは元に戻すことができ、暗号化ではありません。設定ファイルへのアクセスをジョブのアカウントに制限し、加工していないキーをログやコマンドライン引数に貼り付けないでください。


<figure class="help-screenshot"><a href="/screenshots/developer-rclone-overview-2026-10-13.webp"><img src="/screenshots/developer-rclone-overview-2026-10-13.webp" alt="「専用のrcloneリモートを作成する」の参考資料：dosyaのrclone概要ページ。" width="1200" height="630" loading="lazy" decoding="async" /></a><figcaption>「専用のrcloneリモートを作成する」の参考資料：dosyaのrclone概要ページ。<a href="/screenshots/developer-rclone-overview-2026-10-13.webp">スクリーンショットを原寸大で開く</a>。</figcaption></figure>

## 想定される結果

名前を付けたリモートには、意図したdosyaのアクセス範囲のみが一覧表示されます。専用キーのオーナーのメールアドレスを使用し、キーのスコープ、プロトコルの選択、ワークスペースやフォルダーの固定、メンバーの権限の範囲外の操作はできません。

`401 Unauthorized`はメールアドレスとキーの組み合わせ、有効期限、失効に関する問題を示します。**This API key is not permitted to use WebDAV**と**This role is not permitted to use WebDAV**は別々の制限を示します。アンカー付きリモートでは**すべて**が表示されなくても正常な場合があります。

## 関連ガイド

- [dosyaでrcloneを使う](/integrations/rclone)
- [rclone同期のドライランを実行する](/integrations/rclone-sync-dry-run)
