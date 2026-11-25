---
{
  "articleId": "hc-sftp-resolve-authentication-failure",
  "locale": "ja",
  "revision": 1,
  "title": "SFTP認証の問題を解決する",
  "summary": "正確なメールアドレス、APIキーの制限、一時的なIP禁止、必須のパスワード認証を確認して、dosyaのSFTPパスワード認証の問題を解決します。",
  "category": "integrations",
  "articleSlug": "sftp-resolve-authentication-failure",
  "status": "published",
  "lastReviewed": "2026-11-08",
  "verification": "2026-10-14にapps/web/src/pages/integrations/sftp.tsx、apps/web/src/lib/integrations.ts、apps/web/src/components/api-keys/create-key-dialog.tsx、apps/ftp-server/src/sftp.ts、apps/ftp-server/src/api.ts、apps/ftp-server/src/config.tsをローカルで確認しました。本番環境での認証は試行していません。",
  "related": [
    "hc-sftp-connect",
    "hc-sftp-troubleshoot"
  ],
  "keywords": [
    "SFTP 認証 問題 解決",
    "SFTP接続の信頼性の詳細",
    "dosyaヘルプ",
    "クラウドストレージ連携"
  ],
  "sourceRevision": 5,
  "sourceHash": "169157ae947c6e5462c3656e39f82db9de52734e9550ead525dba725d5607647"
}
---
dosyaのSFTPはパスワード認証のみを受け付けます。ユーザー名はAPIキーのオーナーのメールアドレスと完全に一致し、パスワードは`dos_`で始まる完全な値である必要があります。アカウントのパスワード、SSH秘密鍵、公開鍵認証、ワークスペース名、別のメンバーのメールアドレスは拒否されます。

<figure class="help-screenshot"><a class="workflow-map-link" href="/screenshots/sftp-resolve-authentication-failure-help-workflow-2026-10-14.webp" data-light-href="/screenshots/sftp-resolve-authentication-failure-help-workflow-2026-10-14.webp" data-dark-href="/screenshots/sftp-resolve-authentication-failure-help-workflow-2026-10-14-dark.webp"><picture class="workflow-map"><source data-theme-source="dark" media="not all" srcset="/screenshots/sftp-resolve-authentication-failure-help-workflow-2026-10-14-dark.webp" type="image/webp" /><img src="/screenshots/sftp-resolve-authentication-failure-help-workflow-2026-10-14.webp" alt="SFTPのパスワード認証を確認し、キーのオーナーのメールアドレスを正確に合わせ、互換性のない制限を取り除き、15分間の禁止が解除されるまで待つ4段階の手順。" width="1200" height="675" loading="lazy" decoding="async" /></picture></a><figcaption>SFTPのパスワード認証を確認し、キーのオーナーのメールアドレスを正確に合わせ、互換性のない制限を取り除き、15分間の禁止が解除されるまで待つ4段階の手順。<a class="workflow-map-full" href="/screenshots/sftp-resolve-authentication-failure-help-workflow-2026-10-14.webp" data-light-href="/screenshots/sftp-resolve-authentication-failure-help-workflow-2026-10-14.webp" data-dark-href="/screenshots/sftp-resolve-authentication-failure-help-workflow-2026-10-14-dark.webp">スクリーンショットを原寸大で開く</a>。</figcaption></figure>

サインインの問題と、その後のパスの拒否を区別してください。現在のロールにSFTPアクセスがない場合、認証に成功してもワークスペースが表示されなかったり、**権限がありません**が返されたりすることがあります。クライアントを変更してもワークスペースの制限は回避できません。

## 手順

1. プロファイルで`sftp.dosya.dev`のポート`2222`を使うSFTPとパスワード認証が設定され、SSH公開鍵のみの設定になっていないことを確認してください。ポート22への接続やFTPプロトコルはこのサービスの対象外です。
2. **プロフィール → API（APIキー）**で、名前または表示されているプレフィックスを使ってキーを照合します。有効期限切れや失効がないことを確認し、dosyaがそのキーについて返すオーナーのメールアドレスを大文字と小文字も正確に入力してください。
3. キーの制限を展開します。**プロトコル**にはSFTPを含める必要があります。**フォルダー**の固定や空でない**許可するIP範囲**があると認証情報に互換性がなくなります。ワークスペースの固定先には使用するワークスペースを指定してください。
4. 利用可能時間と使用条件を確認し、シークレットが後から表示されるマスク済みのプレフィックスではなく、1回だけ表示される完全な`dos_…`の値であることを確認してください。キーをターミナルの引数やトラブルシューティングのログに出力しないでください。
5. 数回失敗したら、繰り返し推測するのをやめてください。同じアドレスから1分以内に認証情報が5回拒否されると、15分間の禁止が適用されます。プロファイルを修正してから、期間が完全に過ぎるまで待ってください。
6. 1回再接続します。サインインできたら`ls`を実行してワークスペースに入ってください。再び失敗した場合は、日時と、クライアントにタイムアウトとパスワード拒否のどちらが表示されたかを記録し、推測を続けずに専用のキーを失効させて作成し直してください。

<figure class="help-screenshot"><a href="/screenshots/developer-sftp-overview-2026-10-13.webp"><img src="/screenshots/developer-sftp-overview-2026-10-13.webp" alt="Get API Keyに続いてポート2222でのメールアドレスとホストを使う接続コマンドを示すdosyaのSFTPページ。" width="1200" height="630" loading="lazy" decoding="async" /></a><figcaption>Get API Keyに続いてポート2222でのメールアドレスとホストを使う接続コマンドを示すdosyaのSFTPページ。<a href="/screenshots/developer-sftp-overview-2026-10-13.webp">スクリーンショットを原寸大で開く</a>。</figcaption></figure>

サーバーは30秒以内に完了しない認証試行を終了します。バックエンドのタイムアウトや5xxでもセッションが拒否されることがありますが、これらの可用性に関するエラーは認証情報の誤入力としてカウントされません。後で再試行すると接続できる場合があります。APIの401と互換性のないキーによる403レスポンスはアドレスの禁止対象としてカウントされます。

サインイン後に**access to that workspace is not permitted for this credential**と表示された場合、メンバーシップまたは`access_sftp`の確認が通っていません。無関係なAPIキーの範囲を広げず、オーナーまたは管理者にロールの修正を依頼してください。

## 期待される結果

修正後の接続で正確なメールアドレスとAPIキーを使って認証され、キーとロールで許可されたワークスペースが一覧表示されます。引き続き認証できない場合も、記録した情報により、シークレットを公開せずに認証情報の拒否、一時的な禁止、サービスのタイムアウトを区別できます。

## 関連ガイド

- [SFTPクライアントを接続する](/integrations/sftp-connect)
- [SFTPのトラブルシューティング](/troubleshooting/sftp)
