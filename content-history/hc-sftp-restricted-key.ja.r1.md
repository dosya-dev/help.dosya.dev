---
{
  "articleId": "hc-sftp-restricted-key",
  "locale": "ja",
  "revision": 1,
  "title": "制限付きのキーを使ってSFTPで接続する",
  "summary": "SFTP専用のdosya APIキーを作成し、アカウントのメールアドレスを使ってポート2222で接続します。SFTP認証を妨げる制限についても説明します。",
  "category": "integrations",
  "articleSlug": "sftp-restricted-key",
  "status": "published",
  "lastReviewed": "2026-11-08",
  "verification": "2026-10-14にapps/web/src/pages/integrations/sftp.tsx、apps/web/src/lib/integrations.ts、apps/web/src/components/api-keys/create-key-dialog.tsx、apps/api/src/lib/access/anchor.ts、apps/ftp-server/src/api.ts、apps/ftp-server/src/access.ts、apps/ftp-server/src/sftp.tsをローカルで確認しました。本番環境でのSFTPサインインは試行していません。2026-10-23にapps/ftp-server/src/api.ts、apps/ftp-server/src/access.ts、apps/ftp-server/src/config.ts、apps/api/src/lib/api-key-auth.ts、apps/api/src/lib/kv-cache.tsに対して限定的な確認を行いました。SFTPキャッシュのTTLと別のAPI認可キャッシュの反映を区別し、設定可能な一覧表示の遅延と該当する場合のバージョン置換の条件を明確にしました。記事全体の既存のレビュー日とキャプチャの対象範囲は変更していません。本番環境での操作は行っていません。",
  "related": [
    "hc-webdav-connect",
    "hc-api-key-protocols"
  ],
  "keywords": [
    "SFTP 制限付き キー",
    "SFTP専用APIキー",
    "sftp.dosya.dev ポート2222",
    "安全なクラウドストレージ転送"
  ],
  "sourceRevision": 7,
  "sourceHash": "1e52d2795ef343b02f7359d5ea8d8008d71912d99f472d64415ed573749e2db3"
}
---
dosyaのSFTPはAPIキーによるパスワード認証を使用します。SSH秘密鍵は使用しません。dosyaアカウントのメールアドレスをユーザー名とし、パスワードの入力画面で完全な`dos_…` APIキーを入力してください。

<figure class="help-screenshot"><a class="workflow-map-link" href="/screenshots/sftp-restricted-key-workflow-map-2026-10-14.webp" data-light-href="/screenshots/sftp-restricted-key-workflow-map-2026-10-14.webp" data-dark-href="/screenshots/sftp-restricted-key-workflow-map-2026-10-14-dark.webp"><picture class="workflow-map"><source data-theme-source="dark" media="not all" srcset="/screenshots/sftp-restricted-key-workflow-map-2026-10-14-dark.webp" type="image/webp" /><img src="/screenshots/sftp-restricted-key-workflow-map-2026-10-14.webp" alt="プロトコルの制限、任意のワークスペースへの固定、メールアドレスでのサインイン、ポート2222、許可されたワークスペースの一覧を示すSFTP専用認証情報の手順。" width="1200" height="675" loading="lazy" decoding="async" /></picture></a><figcaption>認証情報をSFTPに限定し、互換性のないフォルダーとIPの制限を設定せず、目的のワークスペースを一覧表示できることを確認します。<a class="workflow-map-full" href="/screenshots/sftp-restricted-key-workflow-map-2026-10-14.webp" data-light-href="/screenshots/sftp-restricted-key-workflow-map-2026-10-14.webp" data-dark-href="/screenshots/sftp-restricted-key-workflow-map-2026-10-14-dark.webp">スクリーンショットを原寸大で開く</a>。</figcaption></figure>

## 互換性のある制限を設定する

**プロフィール → API（APIキー）**で専用の認証情報を作成し、**制限と有効期限**を開いてください。

1. **アクセス範囲はどこまでですか？ → プロトコル**で**選択したもののみ**を選択し、**SFTP**のみを選択します。フォームには、選択されていないプロトコルではキーが拒否されると記載されています。
2. 必要に応じて**ワークスペース**を使い、認証情報を1つのワークスペースに固定します。SFTPはワークスペースへの固定に対応しており、キーによる他のワークスペースへのアクセスを防ぎます。
3. **フォルダー**の固定は選択しないでください。フォルダーアンカーが設定された認証情報はWebDAVとS3ゲートウェイでのみ動作し、SFTPでは意図的に拒否されます。
4. **許可するIP範囲**は空のままにしてください。SFTPサーバーはユーザーに代わってAPIに接続し、クライアントのアドレスを提示できないため、フォームには**SFTP stops working on this key**と明示的に警告されます。
5. **Active hours:** 任意の週間利用可能時間が認証情報に適用されます。その時間外の認証や操作は拒否されます。
6. 一覧表示とダウンロードには**Read only**を選択してください。アップロード、フォルダーの作成、名前変更、移動、削除が必要なクライアントにのみ**フルアクセス**を使用します。ワークスペースのロールによってこれらの操作が拒否される場合もあります。

表示される各ワークスペースのロールで`access_sftp`が許可されている必要があります。現在のワークスペースで許可されていない場合、連携ページに**このロールではSFTPを使用できません**が表示されます。オーナーまたは管理者がロールを変更する必要があります。別のキーを使ってもこの権限は回避できません。

## 手順

1. ターミナルから、説明されている`sftp`接続を開始します。

   ```sh
   sftp -P 2222 your-email@example.com@sftp.dosya.dev
   ```

2. パスワードの入力画面で`dos_…` APIキーを入力します。コマンドラインには入力しないでください。シェルの履歴やプロセスの出力から公開される可能性があります。
3. `sftp>`プロンプトで`ls`を実行し、認証情報とメンバーシップで許可されたワークスペースのルートを確認します。
4. 固定先または目的のワークスペースに移動し、わかっているパスを一覧表示して、`get`で無害なテストファイルをダウンロードします。
5. キーがフルアクセスで書き込みが必要な場合は、`put`で使い捨ての小さなファイルをアップロードし、dosyaのファイルで確認してから、承認された方法でテストファイルを削除してください。

保存済みのOpenSSHショートカットには、次を使用してください。

```text
Host dosya
    HostName sftp.dosya.dev
    Port 2222
    User your-email@example.com
```

次に`sftp dosya`を実行し、対話形式でAPIキーを入力します。

<figure class="help-screenshot"><a href="/screenshots/developer-sftp-overview-2026-10-13.webp"><img src="/screenshots/developer-sftp-overview-2026-10-13.webp" alt="ホストsftp.dosya.dev、ポート2222、メールアドレスのユーザー名、APIキーのパスワード欄を示すdosyaのSFTP連携の概要。" width="1200" height="630" loading="lazy" decoding="async" /></a><figcaption>SFTP連携の値を正確に使用してください。ホストは`sftp.dosya.dev`、ポートは`2222`、ユーザー名はキーのオーナーのメールアドレス、パスワードは完全なAPIキーです。<a href="/screenshots/developer-sftp-overview-2026-10-13.webp">スクリーンショットを原寸大で開く</a>。</figcaption></figure>

## トラブルシューティング

- パスワードがすぐに拒否される場合、無効または失効したキー、キーのオーナーのメールアドレスと一致しないユーザー名、SFTPプロトコルの除外、フォルダーアンカー、IP制限、利用可能時間外が原因として考えられます。
- 同じアドレスから**1分**以内に認証情報が5回拒否されると、**15分間**の一時的なIP禁止が適用されます。推測を繰り返さずに認証情報を修正してください。
- サインイン後にワークスペースのパスが拒否された場合、そのワークスペースがキーの固定範囲外またはメンバーシップの範囲外であるか、SFTPのロール権限がありません。
- 読み取り専用のキーでは接続とダウンロードはできますが、書き込み操作はできません。**フルアクセス**を付与しても、ワークスペースのアップロードや削除の権限、コンテンツのロックは回避できません。
- dosyaが提供するのはSFTPサブシステムのみです。シェルとリモート実行のチャネルは拒否されるため、`ssh host command`などのコマンドによる接続テストには対応していません。
- SFTPは成功したサインインを最大**60秒間**キャッシュし、API認可には別のキャッシュがあります。これは失効が完了するまでの時間の上限ではありません。無効化が反映された後、新しい接続と無害な操作で拒否されることを確認してください。既存の操作でも重要な時点でワークスペースへのアクセスが再確認されます。

このAPIキーを失効させるか有効期限が切れると、以後のアクセスは停止します。転送済みのファイルは削除されません。許可されたフルアクセスのセッションでの削除は実際にクラウド上のデータを変更します。復旧できる場合は、該当するdosyaの保持方法に従って復旧してください。

## 期待される結果

クライアントが`sftp.dosya.dev:2222`で認証され、キーの固定先とメンバーの現在のアクセスで許可されたワークスペースのみが一覧表示されます。APIキーのスコープとワークスペースのロールの両方で許可された操作のみを実行できます。

## 関連ガイド

- [WebDAVで接続する](/integrations/webdav)
- [プロトコルへのアクセスを制限する](/developers/api-key-protocols)
