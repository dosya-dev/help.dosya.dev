---
{
  "articleId": "hc-sftp-verify-host-key-change",
  "locale": "ja",
  "revision": 2,
  "title": "SFTPのホスト鍵の変更を確認する",
  "summary": "変更されたSFTPのホスト鍵を、dosyaが公開しているフィンガープリントと比較します。完全に一致した後にだけ保存済みの鍵を置き換え、再接続します。",
  "category": "integrations",
  "articleSlug": "sftp-verify-host-key-change",
  "status": "published",
  "lastReviewed": "2026-12-11",
  "verification": "2026-10-14にapps/web/src/lib/integrations.ts、apps/ftp-server/src/sftp.ts、apps/ftp-server/src/config.ts、apps/status/src/probes/sftp.ts、apps/help/src/content/articles/sftp-connect.mdのコードをローカルで確認しました。実際のローテーションは検証していません。本番環境のホスト鍵のフィンガープリント（sftp.dosya.dev、ポート2222、ED25519、SHA256:on10rX3hp/rGeg5i9oZ6OUb5+mPgMKmvT/oH1U1k5Mw）は、2026-12-11に本番ゲートウェイへのssh-keyscanの結果と照合し、ゲートウェイ上の鍵ファイルと一致することを確認しました。",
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
  "sourceRevision": 6,
  "sourceHash": "980b0e32f2559aa853cd44dca9a9b60645a7247577a174ac5836c25129525b6f"
}
---
**REMOTE HOST IDENTIFICATION HAS CHANGED!**は、サーバーから提示された鍵が、そのホストとポートについてクライアントが保存した鍵と異なることを意味します。正当なローテーション、古い別名、誤ったサーバーへの接続の後に表示される場合もありますが、傍受を示す可能性もあります。新しいフィンガープリントがdosyaの公開している値と一致するまで、保存済みの記録を削除しないでください。

<figure class="help-screenshot"><a class="workflow-map-link" href="/screenshots/sftp-verify-host-key-change-help-workflow-2026-10-14.webp" data-light-href="/screenshots/sftp-verify-host-key-change-help-workflow-2026-10-14.webp" data-dark-href="/screenshots/sftp-verify-host-key-change-help-workflow-2026-10-14-dark.webp"><picture class="workflow-map"><source data-theme-source="dark" media="not all" srcset="/screenshots/sftp-verify-host-key-change-help-workflow-2026-10-14-dark.webp" type="image/webp" /><img src="/screenshots/sftp-verify-host-key-change-help-workflow-2026-10-14.webp" alt="鍵の変更が示されたセッションを中止し、エンドポイントを確認し、公開されているフィンガープリントとすべての文字を比較し、確認済みの記録だけを置き換える4段階の手順。" width="1200" height="675" loading="lazy" decoding="async" /></picture></a><figcaption>鍵の変更が示されたセッションを中止し、エンドポイントを確認し、公開されているフィンガープリントとすべての文字を比較し、確認済みの記録だけを置き換える4段階の手順です。<a class="workflow-map-full" href="/screenshots/sftp-verify-host-key-change-help-workflow-2026-10-14.webp" data-light-href="/screenshots/sftp-verify-host-key-change-help-workflow-2026-10-14.webp" data-dark-href="/screenshots/sftp-verify-host-key-change-help-workflow-2026-10-14-dark.webp">スクリーンショットを原寸大で開く</a>。</figcaption></figure>

dosyaが文書化している接続先は`sftp.dosya.dev`、ポート`2222`で、ホスト鍵はED25519、フィンガープリントは`SHA256:on10rX3hp/rGeg5i9oZ6OUb5+mPgMKmvT/oH1U1k5Mw`です。この値はヘルプセンターとdosyaのセキュリティホワイトペーパーで公開しており、万一鍵を変更する場合は、どちらでも事前にお知らせします。標準以外のポートに対する既知のホストの記録はホスト名とポートの両方で識別されることが多いため、クライアントがどのエントリに警告を出しているか確認してください。

## 手順

1. アカウントのメールアドレスに対応するAPIキーのパスワードを送信する前に、接続をキャンセルしてください。警告文、提示されたアルゴリズムとフィンガープリント、ホスト名、ポート、クライアントのバージョン、時刻を保存します。
2. 保存済みの接続先に別名、生のIPアドレス、プロキシ、ポート22がないか確認してください。誤ったホストの信頼設定を変更するより、誤ったエンドポイントを修正するほうが安全です。
3. 新しいフィンガープリントを、公開されている値（ED25519、`SHA256:on10rX3hp/rGeg5i9oZ6OUb5+mPgMKmvT/oH1U1k5Mw`）と1文字ずつ比較してください。使用中のネットワーク経路で提示された鍵を表示するには、`ssh-keyscan -p 2222 -t ed25519 sftp.dosya.dev | ssh-keygen -lf -`を実行します。スキャン結果だけでは確認になりません。公開されている値と比較して初めて確認できます。
4. 鍵の種類が異なる場合も、1文字だけ異なる場合も、公開されている値と一致しなければ確認できなかったものとして扱います。保存済みの古い鍵はそのまま残して接続を閉じたままにし、APIキーを送信しないでください。表示されたフィンガープリント、時刻、使用していたネットワークを記載して、security@dosya.devにメールでご連絡ください。
5. 新しい値が公開されているフィンガープリントと一致した場合に限り、クライアントのホスト鍵マネージャーで`sftp.dosya.dev:2222`の保存済みエントリだけを削除または置き換えてください。既知のホストのデータベース全体を消去したり、自動で信頼する設定を有効にしたりしないでください。
6. 再接続し、確認済みの鍵が確認画面に表示されることを確認して、専用APIキーで認証し、読み取り専用のワークスペース一覧表示を実行してください。再び変更が表示されたら直ちに報告してください。

<figure class="help-screenshot"><a href="/screenshots/developer-sftp-overview-2026-10-13.webp"><img src="/screenshots/developer-sftp-overview-2026-10-13.webp" alt="保存済みのホスト鍵の記録を変更する前に確認する、文書化されたポート2222のエンドポイントを示すdosyaのSFTP概要画面。" width="1200" height="630" loading="lazy" decoding="async" /></a><figcaption>保存済みのホスト鍵の記録を変更する前に確認する、文書化されたポート2222のエンドポイントを示すdosyaのSFTP概要画面。<a href="/screenshots/developer-sftp-overview-2026-10-13.webp">スクリーンショットを原寸大で開く</a>。</figcaption></figure>

SSHのホスト鍵の記録を変更しても、APIキーの有効性、スコープ、ワークスペースの固定、ロールの権限には影響しません。逆に、APIキーを無効化してもSSHの信頼記録は更新されません。これらは独立した本人性確認です。

`dos_…`シークレット、クライアント設定の全体、非公開の既知のホストのデータベースをdosyaに送信しないでください。不一致の調査には、新旧の公開フィンガープリント、アルゴリズム、エンドポイント、タイムスタンプ、ネットワーク、クライアント名があれば十分です。

## 期待される結果

保存済みの信頼エントリが変更されるのは、新しいフィンガープリントがこのヘルプセンターで公開されている値と一致した後だけです。続く接続では`sftp.dosya.dev:2222`に到達し、確認済みの鍵が提示され、影響のないワークスペースの一覧表示が完了します。

## 関連ガイド

- [SFTPクライアントを接続する](/integrations/sftp-connect)
- [SFTPの問題を解決する](/troubleshooting/sftp)
