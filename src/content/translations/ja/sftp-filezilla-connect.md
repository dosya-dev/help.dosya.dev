---
{
  "articleId": "hc-sftp-filezilla-connect",
  "locale": "ja",
  "revision": 1,
  "title": "FileZillaをSFTPでdosyaに接続",
  "summary": "FileZillaにdosyaのSFTP用ポート2222を設定し、APIキーをパスワードとして使用してSSHホスト鍵を確認し、許可されたワークスペースを安全に開きます。",
  "category": "integrations",
  "articleSlug": "sftp-filezilla-connect",
  "status": "published",
  "lastReviewed": "2026-11-08",
  "verification": "2026-10-14にapps/web/src/pages/integrations/sftp.tsx、apps/web/src/lib/integrations.ts、apps/web/src/components/api-keys/create-key-dialog.tsx、apps/ftp-server/src/sftp.ts、apps/ftp-server/src/access.tsとローカルでソースを照合しました。FileZillaと本番環境のホストフィンガープリントは実際に検証していません。",
  "related": [
    "hc-sftp-connect",
    "hc-sftp-restricted-key"
  ],
  "keywords": [
    "SFTP FileZilla 接続",
    "SFTPクライアント操作",
    "dosyaヘルプ",
    "クラウドストレージ連携"
  ],
  "sourceRevision": 5,
  "sourceHash": "ddcf42bcf1892c577369542b0af4f4a87b6189c862df906aad38b2a35182a1ef"
}
---
FileZillaではFTPやFTPSではなく、**SFTP - SSH File Transfer Protocol**を使用してください。dosyaは`sftp.dosya.dev:2222`で接続を受け付けます。ユーザー名はAPIキーオーナーのアカウントのメールアドレスと完全に一致させ、パスワード欄には`dos_…` APIキー全体を入力します。SSH公開鍵によるサインインと対話型シェルは利用できません。

<figure class="help-screenshot"><a class="workflow-map-link" href="/screenshots/sftp-filezilla-connect-help-workflow-2026-10-14.webp" data-light-href="/screenshots/sftp-filezilla-connect-help-workflow-2026-10-14.webp" data-dark-href="/screenshots/sftp-filezilla-connect-help-workflow-2026-10-14-dark.webp"><picture class="workflow-map"><source data-theme-source="dark" media="not all" srcset="/screenshots/sftp-filezilla-connect-help-workflow-2026-10-14-dark.webp" type="image/webp" /><img src="/screenshots/sftp-filezilla-connect-help-workflow-2026-10-14.webp" alt="ポート2222でFileZillaのサイトを作成し、SSHホスト鍵を確認して許可されたワークスペースを開き、影響のないサンプルを転送する4段階の手順。" width="1200" height="675" loading="lazy" decoding="async" /></picture></a><figcaption>ポート2222でFileZillaのサイトを作成し、SSHホスト鍵を確認して許可されたワークスペースを開き、影響のないサンプルを転送する4段階の手順。<a class="workflow-map-full" href="/screenshots/sftp-filezilla-connect-help-workflow-2026-10-14.webp" data-light-href="/screenshots/sftp-filezilla-connect-help-workflow-2026-10-14.webp" data-dark-href="/screenshots/sftp-filezilla-connect-help-workflow-2026-10-14-dark.webp">スクリーンショットを原寸で開く</a>。</figcaption></figure>

**プロフィール → API（APIキー） → 新しいAPIキー**で専用の認証情報を作成してください。閲覧とダウンロードには**読み取り専用**を、FileZillaでアップロード、名前変更、移動、削除が必要な場合は**フルアクセス**を選びます。プロトコル制限には**SFTP**を含めてください。ワークスペースへの固定は使用できますが、フォルダーへの固定や許可IPの制限を設定すると、このゲートウェイではキーを使用できません。

## 手順

1. FileZillaで**File → Site Manager**を開き、**New site**を選んで、**Protocol**を**SFTP - SSH File Transfer Protocol**に設定してください。
2. **Host**に`sftp.dosya.dev`、**Port**に`2222`を入力してください。パスワードによるサインインを使用し、**User**にはキーオーナーの正確なメールアドレスを入力します。サイト名やコメントにAPIキーを入れないでください。
3. 接続し、パスワードを送信する前にSSHホスト鍵の確認画面を確認してください。ホスト名、ポート、鍵の種類、フィンガープリントを、信頼できるdosyaサポートまたは管理者の経路から取得した値と比較します。
4. 別の経路で取得した値と一致してからホスト鍵を受け入れて保存し、APIキー全体をパスワードとして入力してください。このリポジトリでは認証済みの本番環境のフィンガープリントを公開していません。
5. リモートペインで`/`に表示されたワークスペースを1つ開き、既知のフォルダーを一覧表示してください。`access_sftp`のないロールでは、認証自体が成功してもそのワークスペースは非表示になるかアクセスを拒否されます。
6. 影響のない既知のファイルをダウンロードするか、キーとロールで許可されていれば一意の名前を付けた空でないサンプルをアップロードしてください。通常使用のためにサイトを保存する前に、dosyaの**ファイル**で結果の名前とバイトサイズを確認します。

<figure class="help-screenshot"><a href="/screenshots/developer-sftp-overview-2026-10-13.webp"><img src="/screenshots/developer-sftp-overview-2026-10-13.webp" alt="対応クライアントとしてFileZillaを挙げ、ポート2222の接続コマンドを表示するdosyaのSFTP開始ページ。" width="1200" height="630" loading="lazy" decoding="async" /></a><figcaption>対応クライアントとしてFileZillaを挙げ、ポート2222の接続コマンドを表示するdosyaのSFTP開始ページ。<a href="/screenshots/developer-sftp-overview-2026-10-13.webp">スクリーンショットを原寸で開く</a>。</figcaption></figure>

FileZillaが認証失敗を報告した場合は、プロトコルがFTPではなくSFTPであること、メールアドレスの大文字と小文字、キー全体を再確認してください。次に有効期限、利用可能時間、プロトコルの選択、ワークスペースへの固定、使用できないフォルダー/IPの条件を確認します。1つのアドレスから1分以内に認証情報が5回拒否されると、15分間一時的に禁止されるため、再試行前にプロファイルを修正してください。

一覧は開けても書き込みが拒否される場合は、通常、**読み取り専用**、アップロード権限のないロール、コンテンツのロック、またはポリシーや容量制限による拒否が原因です。SFTPのアップロードはファイルのCLOSE時に確定するため、キューの最終結果が表示されるまでFileZillaを開いたままにしてください。

## 期待される結果

FileZillaが専用APIキーで認証され、リモートペインには現在のメンバーシップとロールのSFTPアクセスで許可されたワークスペースだけが表示され、テスト転送はバイトが一致した状態で完了します。

## 関連ガイド

- [SFTPクライアントを接続](/integrations/sftp-connect)
- [制限付きキーを使ってSFTPに接続](/integrations/sftp-restricted-key)
