---
{
  "articleId": "hc-sftp-verify-host-key-change",
  "locale": "ja",
  "revision": 1,
  "title": "SFTPのホスト鍵の変更を確認する",
  "summary": "変更されたSFTPのホスト鍵を信頼できるdosyaの窓口で確認します。完全に一致した後にだけ保存済みの鍵を置き換え、再接続します。",
  "category": "integrations",
  "articleSlug": "sftp-verify-host-key-change",
  "status": "published",
  "lastReviewed": "2026-11-08",
  "verification": "2026-10-14にapps/web/src/lib/integrations.ts、apps/ftp-server/src/sftp.ts、apps/ftp-server/src/config.ts、apps/status/src/probes/sftp.ts、apps/help/src/content/articles/sftp-connect.mdのコードをローカルで確認しました。本番環境のフィンガープリントと実際のローテーションは検証していません。",
  "related": [
    "hc-sftp-connect",
    "hc-sftp-troubleshoot"
  ],
  "keywords": [
    "SFTP ホスト鍵 変更 確認",
    "SFTP接続の安定性",
    "dosyaヘルプ",
    "クラウドストレージ連携"
  ],
  "sourceRevision": 5,
  "sourceHash": "5a36b9186a8c80a0cc4eb602eca9131636303a4e93388df054ade725335abafb"
}
---
**REMOTE HOST IDENTIFICATION HAS CHANGED!**は、サーバーから提示された鍵が、そのホストとポートについてクライアントが保存した鍵と異なることを意味します。正当なローテーション、古い別名、誤ったサーバーへの接続の後に表示される場合もありますが、傍受を示す可能性もあります。信頼できる比較で変更の理由が分かるまで、保存済みの記録を削除しないでください。

<figure class="help-screenshot"><a class="workflow-map-link" href="/screenshots/sftp-verify-host-key-change-help-workflow-2026-10-14.webp" data-light-href="/screenshots/sftp-verify-host-key-change-help-workflow-2026-10-14.webp" data-dark-href="/screenshots/sftp-verify-host-key-change-help-workflow-2026-10-14-dark.webp"><picture class="workflow-map"><source data-theme-source="dark" media="not all" srcset="/screenshots/sftp-verify-host-key-change-help-workflow-2026-10-14-dark.webp" type="image/webp" /><img src="/screenshots/sftp-verify-host-key-change-help-workflow-2026-10-14.webp" alt="鍵の変更が示されたセッションを中止し、本番環境のフィンガープリントを別の経路で求め、すべての文字を比較し、確認済みの記録だけを置き換える4段階の手順。" width="1200" height="675" loading="lazy" decoding="async" /></picture></a><figcaption>鍵の変更が示されたセッションを中止し、本番環境のフィンガープリントを別の経路で求め、すべての文字を比較し、確認済みの記録だけを置き換える4段階の手順です。<a class="workflow-map-full" href="/screenshots/sftp-verify-host-key-change-help-workflow-2026-10-14.webp" data-light-href="/screenshots/sftp-verify-host-key-change-help-workflow-2026-10-14.webp" data-dark-href="/screenshots/sftp-verify-host-key-change-help-workflow-2026-10-14-dark.webp">スクリーンショットを原寸大で開く</a>。</figcaption></figure>

dosyaが文書化している接続先は`sftp.dosya.dev`、ポート`2222`です。標準以外のポートに対する既知のホストの記録はホスト名とポートの両方で識別されることが多いため、クライアントがどのエントリに警告を出しているか確認してください。リポジトリにはサーバーの起動設定がありますが、認証済みの本番環境のフィンガープリントはありません。

## 手順

1. アカウントのメールアドレスに対応するAPIキーのパスワードを送信する前に、接続をキャンセルしてください。警告文、提示されたアルゴリズムとフィンガープリント、ホスト名、ポート、クライアントのバージョン、時刻を保存します。
2. 保存済みの接続先に別名、生のIPアドレス、プロキシ、ポート22がないか確認してください。誤ったホストの信頼設定を変更するより、誤ったエンドポイントを修正するほうが安全です。
3. dosyaサポートまたは管理者に、このSFTP接続とは別の経路で現在の本番環境のフィンガープリントを求めてください。予定されたローテーションがあったか、どの鍵の種類が提示されるべきかも確認します。
4. 信頼できるフィンガープリントと新しい値を1文字ずつ比較してください。アルゴリズムが異なる場合や1文字でも違う場合は確認不合格です。古い信頼記録を保持し、接続を閉じたままにしてください。
5. 完全に一致した後に限り、クライアントのホスト鍵マネージャーで`sftp.dosya.dev:2222`の保存済みエントリだけを削除または置き換えてください。既知のホストのデータベース全体を消去したり、自動で信頼する設定を有効にしたりしないでください。
6. 再接続し、確認済みの鍵が確認画面に表示されることを確認して、専用APIキーで認証し、読み取り専用のワークスペース一覧表示を実行してください。再び変更が表示されたら直ちに報告してください。

<figure class="help-screenshot"><a href="/screenshots/developer-sftp-overview-2026-10-13.webp"><img src="/screenshots/developer-sftp-overview-2026-10-13.webp" alt="保存済みのホスト鍵の記録を変更する前に確認する、文書化されたポート2222のエンドポイントを示すdosyaのSFTP概要画面。" width="1200" height="630" loading="lazy" decoding="async" /></a><figcaption>保存済みのホスト鍵の記録を変更する前に確認する、文書化されたポート2222のエンドポイントを示すdosyaのSFTP概要画面。<a href="/screenshots/developer-sftp-overview-2026-10-13.webp">スクリーンショットを原寸大で開く</a>。</figcaption></figure>

SSHのホスト鍵の記録を変更しても、APIキーの有効性、スコープ、ワークスペースの固定、ロールの権限には影響しません。逆に、APIキーを無効化してもSSHの信頼記録は更新されません。これらは独立した本人性確認です。

`dos_…`シークレット、クライアント設定の全体、非公開の既知のホストのデータベースをサポートに送信しないでください。検証の判断には、古い公開フィンガープリントと新しい公開フィンガープリント、アルゴリズム、エンドポイント、タイムスタンプ、クライアント名で十分です。

## 期待される結果

保存済みの信頼エントリが変更されるのは、新しいフィンガープリントが別途確認されたdosyaの値と一致した後だけです。続く接続では`sftp.dosya.dev:2222`に到達し、確認済みの鍵が提示され、影響のないワークスペースの一覧表示が完了します。

## 関連ガイド

- [SFTPクライアントを接続する](/integrations/sftp-connect)
- [SFTPの問題を解決する](/troubleshooting/sftp)
