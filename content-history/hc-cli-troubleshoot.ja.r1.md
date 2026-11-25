---
{
  "articleId": "hc-cli-troubleshoot",
  "locale": "ja",
  "revision": 1,
  "title": "dosya CLIの認証と転送のトラブルシューティング",
  "summary": "CLIの終了コードとデバッグ出力を使って、インストール、APIベース、認証情報、ワークスペース、権限、タイムアウト、容量制限、アップロードの問題を切り分けます。",
  "category": "troubleshooting",
  "articleSlug": "cli",
  "status": "published",
  "lastReviewed": "2026-11-08",
  "verification": "2026-10-14にapps/cli/src/index.ts、apps/cli/src/config.ts、apps/cli/src/client.ts、apps/cli/src/errors.ts、apps/cli/src/output.ts、apps/cli/src/runtime.ts、apps/cli/src/commands/auth.ts、apps/cli/src/commands/whoami.ts、apps/cli/src/commands/workspace.ts、apps/cli/src/commands/ls.ts、apps/cli/src/commands/upload.ts、apps/cli/src/multipart.tsのソースを確認。本番環境の認証情報を使ってコマンドは実行していません。",
  "related": [
    "hc-cli-install",
    "hc-cli-auth",
    "hc-cli-workspace"
  ],
  "keywords": [
    "dosya CLI認証できない",
    "dosya CLI終了コード",
    "CLIアップロードできない",
    "DOSYA_API_BASE 設定"
  ],
  "sourceRevision": 6,
  "sourceHash": "591881bf56f447a83fdff901a5f5b8c671758b9dbdc4b25ba5b696fdb68bb8c2"
}
---
転送を再試行する前に読み取り専用コマンドを実行してください。dosya CLIは使い方、認証、ネットワーク、権限、メンテナンスの問題を終了コードで区別します。拒否されるたびに新しいキーを作成せず、メッセージと`$?`／`%ERRORLEVEL%`を控えてください。

<figure class="help-screenshot"><a class="workflow-map-link" href="/screenshots/cli-workflow-map-2026-10-14.webp" data-light-href="/screenshots/cli-workflow-map-2026-10-14.webp" data-dark-href="/screenshots/cli-workflow-map-2026-10-14-dark.webp"><picture class="workflow-map"><source data-theme-source="dark" media="not all" srcset="/screenshots/cli-workflow-map-2026-10-14-dark.webp" type="image/webp" /><img src="/screenshots/cli-workflow-map-2026-10-14.webp" alt="CLIの診断手順。バイナリとAPIオリジンを確認し、whoamiを実行してワークスペースを一覧表示し、対象を明示的に選択してから転送を1件再試行します。" width="1200" height="675" loading="lazy" decoding="async" /></picture></a><figcaption>`whoami`が成功すれば認証情報とAPIオリジンを確認できます。続いてワークスペースを一覧表示すると、対象の設定と転送固有のポリシーを切り分けられます。<a class="workflow-map-full" href="/screenshots/cli-workflow-map-2026-10-14.webp" data-light-href="/screenshots/cli-workflow-map-2026-10-14.webp" data-dark-href="/screenshots/cli-workflow-map-2026-10-14-dark.webp">スクリーンショットを原寸で開く</a>。</figcaption></figure>

## 手順

次の順に実行してください。

```sh
dosya --version
dosya --help
dosya whoami
dosya workspace list
dosya ls --workspace REPLACE_WITH_WORKSPACE_ID
```

`--version`が実行できない場合、実行ファイルがない、ブロックされている、または`PATH`に含まれていません。`--help`は成功して`whoami`が失敗する場合、実行ファイルは起動しており、設定、ネットワーク、または認可に問題があります。`whoami`には認証された名前、メールアドレス、アカウントID、ワークスペース数が表示されます。書き込み前に自分の情報か確認してください。

`--debug`を使うと、リクエストメソッド、URL、試行回数、HTTPステータスがstderrに出力されます。APIキーを意図的に出力することはありませんが、コマンドやパス、サーバーメッセージから非公開の名前が分かる場合があるため、共有前に出力を確認してください。`--json`では機械可読の結果はstdoutに、診断情報はstderrに出力されます。

## 認証情報とAPIオリジンの問題を解決する

認証情報の優先順位は`--key`、`DOSYA_API_KEY`、保存済み設定の順です。そのため古い環境変数が新しく保存した認証情報より優先されることがあります。環境を確認し、意図しない上書きがない状態で`dosya whoami`を再実行してください。

通常のAPIベースは`https://api.dosya.dev`です。`DOSYA_API_BASE`は保存済み設定と既定値の両方より優先されます。マーケティングサイトや別のHTMLエンドポイントを指している場合、4xxメッセージに**the API returned a non-JSON response - check DOSYA_API_BASE**と設定されたオリジンが表示されます。

入力内容が表示されない対話プロンプトを使うには`dosya auth login`を使用するか、`dosya auth login --key -`でキーをパイプしてください。`--key <key>`にキーを直接渡すと、シェル履歴とプロセス一覧に公開されます。キーは`dos_`で始まる必要があります。`https://app.dosya.dev/profile/api`で作成してください。

| メッセージ／終了コード | 意味 | 対処 |
| --- | --- | --- |
| **Not authenticated. Run: dosya auth login** / exit 3 | フラグ、環境変数、保存済みキーのいずれも利用できません | 認証するか、そのプロセスに`DOSYA_API_KEY`を設定してください。 |
| **Authentication failed. Run 'dosya auth login' to re-authenticate.** / exit 3 | サーバーが401を返しました。キーが無効、期限切れ、または無効化されています | 認証情報を交換し、`whoami`を再確認してください。 |
| サーバーの権限メッセージ / exit 5 | サーバーが403を返しました。認証情報は有効ですが、スコープ、プロトコル、IP／時間ルール、メンバーシップ、またはロールにより拒否されました | 示された制限を修正してください。同じ権限で再認証しても繰り返されます。 |
| **Cannot reach … Check your internet connection.** / exit 4 | DNS、接続、または通信に問題があります | ネットワークとAPIベースを確認し、読み取り専用リクエストを再試行してください。 |
| **Request timed out after …s.** / exit 4 | リクエストが制限時間を超えました | サービスとネットワークの状態を確認し、操作により長い時間が必要な場合にのみ`--timeout <seconds>`を増やしてください。 |
| **The dosya CLI is paused for maintenance.** / exit 75 | 管理者によるプラットフォーム設定でCLIリクエストが無効になっています | アップロードや変更は行われていません。`https://status.dosya.dev`を確認し、後で再実行してください。 |

保存済み設定のパスは`dosya config path`で確認できます。macOS/Linuxでは通常、`~/.dosya/config.json`または`$XDG_CONFIG_HOME/dosya/config.json`にあり、モードは0600です。他のユーザーがファイルを読み取れるとCLIが警告した場合、表示された`chmod 600`コマンドを実行し、漏えいした可能性のあるキーを交換してください。

## ワークスペースの指定を修正する

`dosya workspace list`を実行して対象のワークスペースIDをコピーしてください。`dosya workspace use <id>`は既定値を保存しますが、サーバーに接続してIDを検証しないため、次のコマンドで確認してください。

```sh
dosya ls --workspace ws_example
```

診断中は古い既定値に頼るより`--workspace`を明示する方が安全です。**Workspace ID required**の場合はコード2で終了し、リクエストは送信されません。実在するワークスペースを選択後に403が返る場合はメンバーシップ、ロール、またはキーのアクセス範囲に問題があります。404はリソースやパスが存在しないか、表示権限がないことを意味する場合があります。

## アップロードの問題を診断する

再試行前に、ローカルファイルの名前とサイズ、保存先をワークスペースのアップロードルールと利用可能なストレージと照らし合わせてください。CLIはエンドポイントが利用可能な場合、許可／禁止された拡張子、最大ファイルサイズ、残りのストレージを事前確認します。最終的な判定はサーバーが行います。

`dosya upload`の既定の並行数は3ファイルで、`--parallel`には最大16を指定できます。ワークスペースの同時アップロードの上限を超える場合は、その上限に制限されます。空きがない場合は0.5秒、1.5秒、3秒、5秒、8秒待機してからサーバーの拒否を返します。この枠は他のデバイスや保留中のセッションと共有されます。

小さいファイルのストリームアップロードでは、通信または5xxの問題が発生すると1秒、3秒、8秒後に3回再試行し、その都度ストリームを作り直します。マルチパートのしきい値を超えるファイルでは`.dosya-upload`サイドカーファイルが残るため、同じ元ファイルで再実行するとアップロード済みのパートから再開できます。完了まで元ファイルを変更せず、その隣にサイドカーファイルを保持してください。元ファイルのサイズやAPIオリジンを変更すると、保存済みセッションは使えなくなります。

メタデータリクエストの既定のタイムアウトは30秒です。アップロードとダウンロードには操作ごとの長い既定値があり、ファイル全体のアップロードは10分です。グローバルオプションの`--timeout`を明示的に指定するとこれらに代わって適用されます。4xxはポリシーまたは入力による拒否であり、同じデータを再送しても解決しません。

HTTPクライアントは対象となる5xxまたは通信の問題に対し、GET、HEAD、PUTを1秒、3秒、8秒の間隔で自動的に再試行します。POSTを無条件に再送すると重複が生じる可能性があり、DELETEを繰り返すと完全削除になる可能性があるため、これらは自動で再送しません。書き込み結果が不明なエラーの後は、コマンドを再実行する前にdosyaを確認してください。

## 期待される結果

1. `dosya whoami`に対象のアカウントが表示されることを確認してください。
2. ワークスペースIDを明示して対象を一覧表示してください。
3. 一意の名前を付けた無害なファイル1件を、実用上可能な最小の並行数で再試行してください。
4. dosyaの**ファイル**を開き、名前、サイズ、フォルダーを確認してください。整合性が重要な場合はサンプルをダウンロードして比較してください。

<figure class="help-screenshot"><a href="/screenshots/api-key-listed-2026-10-10.webp"><img src="/screenshots/api-key-listed-2026-10-10.webp" alt="確認、交換、または無効化する前に、CLI専用の認証情報を名前で特定するためのdosyaのAPIキー一覧。" width="1160" height="750" loading="lazy" decoding="async" /></a><figcaption>CLIキーにはマシンや自動処理ごとに名前を付けてください。問題のある認証情報を交換するときに、無関係なクライアントを無効化せずに済みます。<a href="/screenshots/api-key-listed-2026-10-10.webp">スクリーンショットを原寸で開く</a>。</figcaption></figure>

同じ最小限のコマンドが失敗する場合は、非公開のサポート窓口にCLIのバージョン、OS、秘密情報を除いた正確なコマンド、終了コード、おおよその時刻とタイムゾーン、ワークスペースID、ファイルサイズ、機密情報を除いたデバッグ／エラー出力を送ってください。キーの全体、環境変数のダンプ、設定ファイル、機密ファイルのデータは絶対に含めないでください。

## 関連ガイド

- [CLIをインストールする](/developers/cli-install)
- [CLIを認証する](/developers/cli-authenticate)
- [ワークスペースを選択する](/developers/cli-workspace)
