---
{
  "articleId": "hc-sftp-fix-restricted-folder",
  "locale": "ja",
  "revision": 1,
  "title": "SFTPで制限されたフォルダーへのアクセスを修復する",
  "summary": "SFTPのパス制限を調べ、ワークスペースの固定とサポートされないフォルダーアンカーを区別して、キーの範囲を広げずにアクセスを復旧します。",
  "category": "integrations",
  "articleSlug": "sftp-fix-restricted-folder",
  "status": "published",
  "lastReviewed": "2026-11-08",
  "verification": "2026-10-14にapps/web/src/pages/integrations/sftp.tsx、apps/web/src/components/api-keys/create-key-dialog.tsx、apps/api/src/lib/access/anchor.ts、apps/ftp-server/src/api.ts、apps/ftp-server/src/access.ts、apps/ftp-server/src/vfs.tsをローカルで確認しました。本番環境の制限は変更していません。",
  "related": [
    "hc-sftp-connect",
    "hc-sftp-troubleshoot"
  ],
  "keywords": [
    "SFTP 制限されたフォルダー 修復",
    "SFTP接続の信頼性の詳細",
    "dosyaヘルプ",
    "クラウドストレージ連携"
  ],
  "sourceRevision": 5,
  "sourceHash": "3a4e8f6d573511e404c30e29b636ad0fc5c0fb18f7279e69a5ca4a11734d7494"
}
---
dosyaのSFTPはフォルダーアンカーが設定された認証情報に対応していません。このゲートウェイはフォルダーの境界を強制できないため、1つのフォルダーアンカーが設定されたキーは認証時に意図的に拒否されます。SFTPではワークスペースへの固定、現在のワークスペースメンバーシップ、ロールの`access_sftp`の判定、通常のファイル権限が適用されます。

<figure class="help-screenshot"><a class="workflow-map-link" href="/screenshots/sftp-fix-restricted-folder-help-workflow-2026-10-14.webp" data-light-href="/screenshots/sftp-fix-restricted-folder-help-workflow-2026-10-14.webp" data-dark-href="/screenshots/sftp-fix-restricted-folder-help-workflow-2026-10-14-dark.webp"><picture class="workflow-map"><source data-theme-source="dark" media="not all" srcset="/screenshots/sftp-fix-restricted-folder-help-workflow-2026-10-14-dark.webp" type="image/webp" /><img src="/screenshots/sftp-fix-restricted-folder-help-workflow-2026-10-14.webp" alt="キーの制限を調べ、互換性のないフォルダーアンカーを特定し、ワークスペースに固定されたSFTPキーを作成して、目的のパスをテストする4段階の手順。" width="1200" height="675" loading="lazy" decoding="async" /></picture></a><figcaption>キーの制限を調べ、互換性のないフォルダーアンカーを特定し、ワークスペースに固定されたSFTPキーを作成して、目的のパスをテストする4段階の手順。<a class="workflow-map-full" href="/screenshots/sftp-fix-restricted-folder-help-workflow-2026-10-14.webp" data-light-href="/screenshots/sftp-fix-restricted-folder-help-workflow-2026-10-14.webp" data-dark-href="/screenshots/sftp-fix-restricted-folder-help-workflow-2026-10-14-dark.webp">スクリーンショットを原寸大で開く</a>。</figcaption></figure>

この違いを理解すると、危険な回避策を防げます。サインインを通すためにすべての制限を外すと、必要以上のワークスペースが公開されます。認証情報の互換性のない部分だけを置き換え、SFTPのプロトコル選択、有効期限、利用可能時間、スコープ、アクセス可能なワークスペースをできる限り限定してください。

## 手順

1. **プロフィール → API（APIキー）**を開き、接続できないクライアントで使用している認証情報を探して設定を展開します。シークレットを公開せずに、**権限**、**プロトコル**、**アクセス範囲**、有効期限、利用可能時間、キーのプレフィックスを記録してください。
2. **アクセス範囲**にフォルダーが指定されている場合、そのキーでのSFTP接続の再試行をやめてください。作成フォームに記載されているとおり、フォルダーに制限されたキーはWebDAVまたはS3ゲートウェイで使用できます。SFTPは固定を無視せず、キーを拒否します。
3. 同じクライアント用に代替のキーを作成します。**SFTP**を含め、必要な**ワークスペース**に固定し、**フォルダー**は設定せず、**許可するIP範囲**は空のままにしてください。ゲートウェイは元のクライアントのアドレスを転送できません。
4. 一覧表示やダウンロードには**Read only**、書き込みには**フルアクセス**を選択し、1回だけ表示されるシークレットを保存します。そのワークスペースのユーザーのロールでSFTPと目的のファイル操作が許可されていることを確認してください。
5. `sftp.dosya.dev`、ポート`2222`、アカウントの正確なメールアドレスはそのままにして、クライアントのパスワードを置き換えます。`/`に接続してください。フォルダーアンカーではなく、許可されたワークスペースのルートが表示されます。
6. 固定先のワークスペースに入り、対象フォルダーを一覧表示します。読み取り可能とわかっているファイルを1件読み取るか、空でない使い捨てファイルを書き込んでテストしてください。成功したら、互換性のない古いキーを失効させ、WebDAVやS3から再利用できないようにします。

<figure class="help-screenshot"><a href="/screenshots/developer-sftp-overview-2026-10-13.webp"><img src="/screenshots/developer-sftp-overview-2026-10-13.webp" alt="互換性のない認証情報を置き換えた後に使用する、Get API Keyとポート2222での接続手順を示すdosyaのSFTP概要。" width="1200" height="630" loading="lazy" decoding="async" /></a><figcaption>互換性のない認証情報を置き換えた後に使用する、Get API Keyとポート2222での接続手順を示すdosyaのSFTP概要。<a href="/screenshots/developer-sftp-overview-2026-10-13.webp">スクリーンショットを原寸大で開く</a>。</figcaption></figure>

ワークスペースのパスで**権限がありません**が表示された場合、ロールまたはキーはそのワークスペースを使用できません。**No such file or directory**は、指定されたパスの一部が表示可能なツリーに存在しないことを意味します。ワークスペース名とスラッグはパスの構成要素であり、大文字と小文字が区別されます。フォルダーが別の場所で移動または名前変更された場合、キーが正しくても古いクライアントのブックマークは無効になることがあります。

代替のキーはアクセスを選択したワークスペースに限定しますが、1つのサブフォルダーには限定しません。フォルダー単位の厳密な境界が必要な場合は、SFTPで実現できると考えず、フォルダーアンカーを設定したWebDAVを使用してください。

## 期待される結果

代替のキーでSFTP認証が成功し、`/`には許可されたワークスペースのみが表示され、その中の目的のパスを使用できます。SFTP認証情報には、サポートされないフォルダーアンカーやIP許可リストが残りません。

## 関連ガイド

- [SFTPクライアントを接続する](/integrations/sftp-connect)
- [SFTPのトラブルシューティング](/troubleshooting/sftp)
