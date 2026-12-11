---
{
  "articleId": "hc-sftp-troubleshoot",
  "locale": "ja",
  "revision": 2,
  "title": "dosyaのSFTP接続や転送の問題を解決する",
  "summary": "SFTPのホスト鍵、パスワード、キーの制限、ロール、パス、アップロードのCLOSE、容量、使用枠、回数制限、中断した転送の問題を解決します。",
  "category": "troubleshooting",
  "articleSlug": "sftp",
  "status": "published",
  "lastReviewed": "2026-12-11",
  "verification": "2026-10-14にapps/web/src/pages/integrations/sftp.tsx、apps/web/src/lib/integrations.ts、apps/ftp-server/src/config.ts、apps/ftp-server/src/sftp.ts、apps/ftp-server/src/api.ts、apps/ftp-server/src/access.ts、apps/ftp-server/src/vfs.ts、apps/ftp-server/src/memory-limit.ts、apps/ftp-server/src/sftp.ban.unit.test.ts、apps/api/src/lib/usage/plan-limits.ts、apps/api/src/lib/upload/finalize-session.tsを参照して実装を確認しました。実際のSFTPセッションでの確認は行っていません。本番環境のホスト鍵のフィンガープリント（sftp.dosya.dev、ポート2222、ED25519、SHA256:on10rX3hp/rGeg5i9oZ6OUb5+mPgMKmvT/oH1U1k5Mw）は、2026-12-11に本番ゲートウェイへのssh-keyscanの結果と照合し、ゲートウェイ上の鍵ファイルと一致することを確認しました。2026-10-23にapps/ftp-server/src/api.ts、apps/ftp-server/src/access.ts、apps/ftp-server/src/config.ts、apps/api/src/lib/api-key-auth.ts、apps/api/src/lib/kv-cache.tsを参照して限定的な修正を確認しました。SFTPキャッシュのTTLと別のAPI認可キャッシュの反映を区別し、設定可能な一覧表示の遅延と該当する場合のバージョン置換の条件を明確にしました。記事全体の既存のレビュー日とキャプチャの対象範囲は変更していません。本番環境での操作は行っていません。",
  "related": [
    "hc-sftp-connect",
    "hc-api-key-revoke"
  ],
  "keywords": [
    "dosya SFTP 認証 問題",
    "SFTP 権限 拒否",
    "SFTP CLOSE 問題",
    "SFTP ホスト鍵 変更"
  ],
  "sourceRevision": 8,
  "sourceHash": "83819bc888d84ecf9b8898534a576f812ea5c53b6d481f345312173912ea663d"
}
---
問題が認証前、ワークスペースの一覧表示中、バイト転送中、サーバーによるファイルのクローズ時のどこで発生したかを確認してください。dosyaは**閉じる**でSFTPアップロードを確定するため、クライアントの進行状況が100%になってもクラウドファイルが受け付けられた証拠にはなりません。

<figure class="help-screenshot"><a class="workflow-map-link" href="/screenshots/sftp-workflow-map-2026-10-14.webp" data-light-href="/screenshots/sftp-workflow-map-2026-10-14.webp" data-dark-href="/screenshots/sftp-workflow-map-2026-10-14-dark.webp"><picture class="workflow-map"><source data-theme-source="dark" media="not all" srcset="/screenshots/sftp-workflow-map-2026-10-14-dark.webp" type="image/webp" /><img src="/screenshots/sftp-workflow-map-2026-10-14.webp" alt="SSHホストの確認とパスワード認証から、ワークスペースの一覧表示、サンプル転送、CLOSE応答、クラウドファイルの確認までのSFTP復旧手順。" width="1200" height="675" loading="lazy" decoding="async" /></picture></a><figcaption>フォルダーの一覧表示でサインインとパスへのアクセスを確認できます。アップロードしたサンプルはCLOSEが成功し、ダウンロードしたクラウドのバイトデータが一致して初めて完了します。<a class="workflow-map-full" href="/screenshots/sftp-workflow-map-2026-10-14.webp" data-light-href="/screenshots/sftp-workflow-map-2026-10-14.webp" data-dark-href="/screenshots/sftp-workflow-map-2026-10-14-dark.webp">スクリーンショットを原寸大で開く</a>。</figcaption></figure>

## 手順

| 設定 | dosyaの値 |
| --- | --- |
| プロトコル | SFTP / SSH File Transfer Protocol |
| ホスト | `sftp.dosya.dev` |
| ポート | `2222` |
| ユーザー名 | APIキーのオーナーのアカウントのメールアドレス。大文字と小文字も一致させます |
| 認証 | パスワード |
| パスワード | 完全な`dos_…` APIキー |
| 開始フォルダー | `/` |

ゲートウェイはdosyaアカウントのパスワード、OAuth/MCPトークン、SSH公開鍵、FTP、FTPSを受け付けません。対話型シェルも提供しません。OpenSSHでは大文字の`-P 2222`でポートを指定します。小文字の`-p`は別の意味です。

**プロフィール → API（APIキー）**で専用キーを作成してください。**SFTP**を許可し、制限する場合はアクセス可能なワークスペースに固定します。一覧表示とダウンロードには**Read only**、書き込みが必要な場合は**フルアクセス**を使用してください。**アップロードのみ**キーでは、ほとんどのSFTPクライアントに必要な一覧表示ができません。このゲートウェイはフォルダーアンカー付きキーとIP許可制限を拒否します。代わりにワークスペースに固定してください。有効期限、利用可能時間、明示的な使用制限は引き続き適用されます。

## ホストの識別情報をパスワードと別に確認する

初回接続時は、ホスト名、ポート、鍵の種類、フィンガープリントを、dosyaが公開している値（`sftp.dosya.dev`、ポート`2222`、ED25519、`SHA256:on10rX3hp/rGeg5i9oZ6OUb5+mPgMKmvT/oH1U1k5Mw`）と比較してください。受け入れる前に、1文字ずつ一致することを確認します。異なる場合は接続せず、APIキーも送信しないでください。表示されたフィンガープリント、時刻、使用していたネットワークを記載して、security@dosya.devにメールでご連絡ください。

クライアントに**REMOTE HOST IDENTIFICATION HAS CHANGED!**と表示された場合は停止してください。`known_hosts`を変更する前に、新しいフィンガープリントを公開されている値と比較します。鍵を変更する場合は、ヘルプセンターとセキュリティホワイトペーパーで事前にお知らせします。APIキーの置換ではホスト鍵の不一致は解決せず、ホスト鍵の確認を無効にすると警告による保護が失われます。

## 認証の問題を解決する

正確なメールアドレス、完全なキー、SFTPプロトコルの選択、ワークスペースへの固定、有効期限を確認してください。追跡期間内に同じ送信元アドレスからパスワードを5回間違えると、そのアドレスが15分間禁止される場合があります。推測をやめ、認証情報を修正して禁止の期限が切れてから1回再試行してください。

サーバーは標準で30秒後に未認証の接続を切断します。一時的なAPI検証の問題は誤ったパスワードとしてカウントされません。正常とわかっているキーをすぐに更新せず、クライアントの時刻を記録して1回再試行してください。

SFTPのサインイン成功とロール権限のキャッシュはそれぞれ最大60秒間保持されます。API認可には別のキャッシュがあるため、この期間は失効完了までの上限を保証しません。キーの失効やロールの変更後、無効化が反映されてから新しい接続と無害な操作で拒否されることを確認してください。すでに開いているチャネルがあっても、その後の操作を確定できるとは限りません。

## パスと権限のメッセージを確認する

- **このロールではSFTPを使用できません**は現在のワークスペースのロールに`access_sftp`がないことを意味します。オーナーまたは管理者にロールの変更を依頼してください。
- **access to that workspace is not permitted for this credential**（ステータス3）は、メンバーシップ、ワークスペースへの固定、またはロールのアクセスがそのパスを対象にしていないことを示します。
- **no such file or directory**（ステータス2）は、一覧にある名前の誤入力や、この認証情報から見えない対象を意味する場合があります。`/`からやり直し、そこで返されたワークスペース名またはスラッグを使用してください。
- **the parent directory does not exist or is not writable by this credential**が表示された場合、既存の移動先と作成またはアップロード権限が必要です。
- **this server supports open for reading or writing, not append or read-write**は、クライアントがサポートされない追記または再開モードを選択したことを意味します。

ルートには許可されたワークスペースが一覧表示されます。WebDAVの**すべて**コレクションはありません。ワークスペース自体はSFTPから作成できません。`chmod`と`chown`のリクエストは受け付けられますが、dosyaの権限は変更されません。シンボリックリンクには対応していません。

## アップロードの完了を確認する

現在デプロイされているSFTPアップロードの上限はファイルあたり**352 MiB（369,098,752バイト）**です。環境によっては、より小さい有効値が表示される場合があります。ワークスペースのファイルポリシー、利用可能なクラウドストレージ、キーやロールの制限により、より小さなファイルも拒否されることがあります。

| 転送結果 | 対処 |
| --- | --- |
| **write past the 352 MB per-file limit**（または表示された別の値） | ファイル全体に適したdosyaのアップロード方法を使用してください。別のオフセットへの書き込みでは上限を回避できません。 |
| **close failed: API 403 …** | 添付された権限やポリシーの理由を確認してください。WRITEの成功だけではクラウドへの確定は行われません。 |
| **close failed: API 429 (rate limited - back off and retry) …** | 並列転送を停止して待ち、該当する使用枠または空きができてからファイル全体を再試行してください。 |
| **access to this workspace was revoked while the upload was in flight** | 許可されたメンバーシップやロールを復元するか、別の許可された移動先を選択してください。部分ハンドルは再開しないでください。 |
| 一般的な`SSH_FX_FAILURE` | 操作と、必要な範囲に絞ったサーバーメッセージを記録してください。APIの403は権限拒否、404はファイルなし、それ以外の問題はステータス4に対応します。 |

アップロードはSFTPセッション中にバッファーされ、クローズ時に確定されます。現在、空のアップロードではファイルは作成されません。中断した書き込みはサーバー側で永続的に再開できません。**再開**、**Append**、`reput`、`put -a`は使用しないでください。開き直しても以前の先頭部分は読み込まれないため、できれば新しいテスト名を使い、オフセット0からやり直してください。

既存のパスを置き換えると、dosyaのファイルにバージョンが追加され、現在のバイトデータが変わる場合があります。`rm`とフォルダーの削除は対象のコンテンツをゴミ箱に移動し、関連する共有リンクを無効化します。ゴミ箱の保持期間は無料プランのオーナーでは7日、その他のプランでは30日です。完全な消去は元に戻せません。

## 期待される結果

1. 接続し、`/`で`pwd`と`ls`を実行します。
2. サーバーが返したワークスペース名に入り、既存のフォルダーを一覧表示します。
3. 内容がわかっている無害なファイルをダウンロードし、ローカルでバイトデータを比較します。
4. 許可されている場合、空ではない一意の名前のサンプルを1件アップロードし、最終クローズの結果を待ちます。
5. dosyaの**ファイル**を更新し、名前と容量を比較してから、クラウドコピーをダウンロードしてSHA-256を確認します。

別のプロトコルで行われたフォルダーの変更は、設定されたフォルダーキャッシュの期限が切れるまで反映が遅れる場合があります。標準は10秒です。表示が古いと報告する前に、該当する時間を待って一覧を更新してください。

<figure class="help-screenshot"><a href="/screenshots/api-key-restrictions-2026-10-10.webp"><img src="/screenshots/api-key-restrictions-2026-10-10.webp" alt="SFTPプロトコルの許可、ワークスペースへの固定、スコープ、有効期限、互換性のないフォルダーやIPの制限を確認するdosyaのAPIキー制限ダイアログ。" width="582" height="867" loading="lazy" decoding="async" /></a><figcaption>SFTPパスワードとして使用している正確なキーを確認してください。有効なシークレットでも、スコープやアクセス範囲の制限によって拒否される場合があります。<a href="/screenshots/api-key-restrictions-2026-10-10.webp">スクリーンショットを原寸大で開く</a>。</figcaption></figure>

サポートへの連絡には、クライアントとバージョン、ホストとポート、操作、非公開の名前を伏せたワークスペースとパス、ステータスとメッセージ、ファイル容量、時刻とタイムゾーン、サインイン、WRITE、CLOSEのどこで問題が発生したかを含めてください。APIキー、パスワード入力画面の内容、非公開ファイルのバイトデータは添付しないでください。

## 関連ガイド

- [SFTPで接続する](/integrations/sftp-connect)
- [キーを失効させる](/developers/revoke-api-key)
