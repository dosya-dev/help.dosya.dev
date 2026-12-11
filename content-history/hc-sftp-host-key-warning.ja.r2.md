---
{
  "articleId": "hc-sftp-host-key-warning",
  "locale": "ja",
  "revision": 2,
  "title": "SFTPのホスト鍵の警告に対処する",
  "summary": "SFTPのホスト鍵の確認画面で操作を止め、サーバーのフィンガープリントをdosyaが公開している値と比較します。SSHサーバーの正当性確認を回避せずに接続します。",
  "category": "integrations",
  "articleSlug": "sftp-host-key-warning",
  "status": "published",
  "lastReviewed": "2026-12-11",
  "verification": "2026-10-14にapps/web/src/lib/integrations.ts、apps/ftp-server/src/sftp.ts、apps/ftp-server/src/config.ts、apps/help/src/content/articles/sftp-connect.md、apps/status/src/probes/sftp.tsのコードをローカルで確認しました。ホスト鍵の確認画面は、実際のクライアントでは検証していません。本番環境のホスト鍵のフィンガープリント（sftp.dosya.dev、ポート2222、ED25519、SHA256:on10rX3hp/rGeg5i9oZ6OUb5+mPgMKmvT/oH1U1k5Mw）は、2026-12-11に本番ゲートウェイへのssh-keyscanの結果と照合し、ゲートウェイ上の鍵ファイルと一致することを確認しました。",
  "related": [
    "hc-sftp-connect",
    "hc-sftp-restricted-key"
  ],
  "keywords": [
    "SFTP ホスト鍵 警告",
    "SFTPクライアント操作",
    "dosyaヘルプ",
    "クラウドストレージ連携"
  ],
  "sourceRevision": 6,
  "sourceHash": "3048475d536d0fa83243a0f407c747bfbce6d1bb82e8c196f19d1c40cebe0a5c"
}
---
SSHのホスト鍵の警告はサーバーの正当性に関するもので、dosyaのパスワードやAPIキーに関する警告ではありません。予期しない確認画面が表示された場合、別のホストやポートが示された場合、保存済みの鍵が変わったと報告された場合は認証前に操作を止めてください。`dos_…`認証情報をローテーションしてもホスト鍵の不一致は解消しません。

<figure class="help-screenshot"><a class="workflow-map-link" href="/screenshots/sftp-host-key-warning-help-workflow-2026-10-14.webp" data-light-href="/screenshots/sftp-host-key-warning-help-workflow-2026-10-14.webp" data-dark-href="/screenshots/sftp-host-key-warning-help-workflow-2026-10-14-dark.webp"><picture class="workflow-map"><source data-theme-source="dark" media="not all" srcset="/screenshots/sftp-host-key-warning-help-workflow-2026-10-14-dark.webp" type="image/webp" /><img src="/screenshots/sftp-host-key-warning-help-workflow-2026-10-14.webp" alt="ホスト鍵の警告で接続を中止し、dosyaのエンドポイントを確認し、フィンガープリントを公開されている値と比較して、完全に一致した場合のみ受け入れる4段階の手順。" width="1200" height="675" loading="lazy" decoding="async" /></picture></a><figcaption>ホスト鍵の警告で接続を中止し、dosyaのエンドポイントを確認し、フィンガープリントを公開されている値と比較して、完全に一致した場合のみ受け入れる4段階の手順です。<a class="workflow-map-full" href="/screenshots/sftp-host-key-warning-help-workflow-2026-10-14.webp" data-light-href="/screenshots/sftp-host-key-warning-help-workflow-2026-10-14.webp" data-dark-href="/screenshots/sftp-host-key-warning-help-workflow-2026-10-14-dark.webp">スクリーンショットを原寸大で開く</a>。</figcaption></figure>

アプリに記載された本番環境の接続先は`sftp.dosya.dev`、ポート`2222`です。ホスト鍵はED25519で、フィンガープリントは`SHA256:on10rX3hp/rGeg5i9oZ6OUb5+mPgMKmvT/oH1U1k5Mw`です。この値は、SSHとは別の経路で確認できるよう、HTTPSで配信しているヘルプセンターとdosyaのセキュリティホワイトペーパーで公開しています。`ssh-keyscan -p 2222 -t ed25519 sftp.dosya.dev | ssh-keygen -lf -`を実行すると、使用中のネットワーク経路で提示された鍵が表示されます。ただし、それだけではその鍵がdosyaのものだとは言えません。公開されている値と照合して初めて確認できます。

## 手順

1. 表示された鍵を受け入れず、APIキーのパスワードも入力せずに接続をキャンセルしてください。表示されたホスト名、ポート、鍵アルゴリズム、フィンガープリント、クライアント名、時刻を正確に記録してください。
2. 保存済みの接続先が`sftp.dosya.dev:2222`であることを確認してください。ポート22、生のIPアドレス、プロキシのホスト名、FTP、FTPSに対する警告は、文書化されたdosyaのSFTPエンドポイントではありません。
3. 初回接続か、信頼記録のない新しいデバイスか、既存の記録に対する**REMOTE HOST IDENTIFICATION HAS CHANGED!**の警告かを確認してください。鍵の変更が示された場合は、より高いリスクとして扱います。
4. 表示されたフィンガープリントのすべての文字と鍵の種類を、上記の公開されている値と比較してください。OpenSSHではこれとまったく同じ`SHA256:`形式で表示されます。警告ダイアログ自体を確認元として使わないでください。
5. 値が一致する場合は、元のクライアントで鍵を受け入れ、パスワード認証に進んでください。異なる場合は接続を閉じたままにしてAPIキーを送信せず、表示されたフィンガープリント、時刻、使用していたネットワークを記載して、security@dosya.devにメールでご連絡ください。万一鍵を変更する場合は、ヘルプセンターとホワイトペーパーで事前にお知らせします。
6. 受け入れた後、正確なアカウントのメールアドレスと専用APIキーで接続し、目的のワークスペースを一覧表示して、読み取り専用のテストを行ってください。恒久的にすべてのホスト鍵を受け入れる設定や`StrictHostKeyChecking=no`による回避策を有効にしないでください。

<figure class="help-screenshot"><a href="/screenshots/developer-sftp-overview-2026-10-13.webp"><img src="/screenshots/developer-sftp-overview-2026-10-13.webp" alt="ポート2222の端末コマンドが表示されたdosyaのSFTP概要画面。ホスト名とポートはホスト鍵の確認画面と一致している必要があります。" width="1200" height="630" loading="lazy" decoding="async" /></a><figcaption>ポート2222の端末コマンドが表示されたdosyaのSFTP概要画面。ホスト名とポートはホスト鍵の確認画面と一致している必要があります。<a href="/screenshots/developer-sftp-overview-2026-10-13.webp">スクリーンショットを原寸大で開く</a>。</figcaption></figure>

初回利用時の確認画面は、クライアントに保存された信頼記録がないため正常な場合があります。鍵の変更警告は正当なサーバーのローテーション後にも表示されることがありますが、独立した確認前に古い記録を削除すると警告による保護が失われます。ネットワークでの傍受や、保存済みの誤ったホストへの接続でも同じ症状になるため、確認画面だけでは区別できません。

APIキー、保存済みホストのファイル、完全なデバッグログを報告に貼り付けないでください。サーバーの正当性の確認には、ホスト、ポート、アルゴリズム、フィンガープリント、タイムスタンプ、ネットワーク、クライアントのバージョンで十分です。

## 確認できる結果

クライアントは、表示されたフィンガープリントがこのヘルプセンターで公開されている値と一致した後にのみホスト鍵を保存し、`sftp.dosya.dev:2222`に対して認証します。一致しない場合はセッションを閉じたままにし、認証情報は送信されません。

## 関連ガイド

- [SFTPクライアントを接続する](/integrations/sftp-connect)
- [制限付きキーでSFTP接続する](/integrations/sftp-restricted-key)
