---
{
  "articleId": "hc-cli-use-secret-without-printing",
  "locale": "ja",
  "revision": 1,
  "title": "CLIの認証情報を表示せずに渡す",
  "summary": "dosyaのAPIキーを標準入力またはシークレットの環境変数から渡し、ファイルを非公開に保ちながら、認証情報をログに記録せずに失効させます。",
  "category": "developers",
  "articleSlug": "cli-use-secret-without-printing",
  "status": "published",
  "lastReviewed": "2026-11-08",
  "verification": "2026-10-15にapps/cli/src/commands/auth.ts、apps/cli/src/config.ts、apps/cli/src/commands/config-cmd.ts、apps/cli/testsに照らしてローカルで確認しました。本番環境の認証情報は作成も失効もしていません。",
  "related": [
    "hc-cli-auth",
    "hc-cli-json-output"
  ],
  "keywords": [
    "CLI シークレット 表示しない",
    "dosya CLI 自動化",
    "dosya ヘルプ",
    "クラウドストレージ API"
  ],
  "sourceRevision": 5,
  "sourceHash": "ebe1f0dc5e47ddabb37002517f9817f164c3f4f00b81e262111f3ff2d61e2984"
}
---
dosyaのAPIキーは`dos_`で始まります。シークレットをリテラルの引数として渡すと、プロセス一覧やシェルの履歴に公開されるおそれがあるため避けてください。キーをコマンドラインで直接渡すと、CLIに警告が表示されます。

<figure class="help-screenshot"><a class="workflow-map-link" href="/screenshots/cli-use-secret-without-printing-help-workflow-2026-10-14.webp" data-light-href="/screenshots/cli-use-secret-without-printing-help-workflow-2026-10-14.webp" data-dark-href="/screenshots/cli-use-secret-without-printing-help-workflow-2026-10-14-dark.webp"><picture class="workflow-map"><source data-theme-source="dark" media="not all" srcset="/screenshots/cli-use-secret-without-printing-help-workflow-2026-10-14-dark.webp" type="image/webp" /><img src="/screenshots/cli-use-secret-without-printing-help-workflow-2026-10-14.webp" alt="4つのパネルで、キーを非公開で読み込む手順、argv以外での受け渡し、一時的なシークレットの消去、ローカルのサインアウトまたはサーバーでの失効の選択を示しています。" width="1200" height="675" loading="lazy" decoding="async" /></picture></a><figcaption>この図は、キーを非公開で読み込む手順、argv以外での受け渡し、一時的なシークレットの消去、ローカルのサインアウトまたはサーバーでの失効の選択を示しています。<a class="workflow-map-full" href="/screenshots/cli-use-secret-without-printing-help-workflow-2026-10-14.webp" data-light-href="/screenshots/cli-use-secret-without-printing-help-workflow-2026-10-14.webp" data-dark-href="/screenshots/cli-use-secret-without-printing-help-workflow-2026-10-14-dark.webp">スクリーンショットを原寸大で開く</a>。</figcaption></figure>

## 始める前に

- 実行時に承認済みのシークレットマネージャーからキーを取得してください。
- 保存時は非公開の`XDG_CONFIG_HOME`を使ってください。設定フォルダーは0700、ファイルは0600に保ちます。
- `config get`はキーを伏せ字にします。キーを読み戻そうとするワークフローを作成しないでください。

## 手順

1. シークレットを表示せずに一時的な環境変数に読み込んでください。取得時とCLIの呼び出し時はコマンドのトレースを無効にしてください。
2. 1つのコマンドで使う場合は、そのプロセスにだけ`DOSYA_API_KEY`をエクスポートしてください。認証情報を保存する場合は、`--key -`を使い、サポートされている標準入力からキーを受け取る形式にシークレットをパイプしてください。
3. `dosya whoami --json`を実行し、目的の識別情報であることを確認してください。環境を表示せずに標準出力と標準エラー出力を取得してください。
4. プロセスの終了直後にシェル変数を解除してください。ジョブログ、クラッシュレポート、デバッグ用ラッパーが環境を出力しないことを確認してください。
5. そのマシンに保存された認証情報だけを削除する場合はローカルのサインアウトを使ってください。サーバーのキーも無効にする場合は`logout --revoke`を使ってください。
6. 失効の結果を確認してください。サーバーでの失効ができなかった場合は再試行できるようローカルのキーが残ります。一方、401の場合は既に使えないローカルの認証情報が消去されます。設定の出力でキーが伏せ字のままであることを確認してください。

<figure class="help-screenshot"><a href="/screenshots/developer-cli-overview-2026-10-13.webp"><img src="/screenshots/developer-cli-overview-2026-10-13.webp" alt="dosya CLIの概要ページに、認証情報を表示せずに渡すためのインストール方法とコマンドのリファレンスが表示されています。" width="1200" height="630" loading="lazy" decoding="async" /></a><figcaption>CLIの概要には「CLIの認証情報を表示せずに渡す」で使うインストール方法とコマンドのリファレンスがあります。<a href="/screenshots/developer-cli-overview-2026-10-13.webp">スクリーンショットを原寸大で開く</a>。</figcaption></figure>

## 実行後の状態

キーをargvやログに残さずにCLIが認証され、保存されたファイルは非公開のままです。サインアウトの動作は、ローカルのみの削除かサーバーでの失効かという選択に一致します。

## トラブルシューティング

**CLIにリテラルのキーについて警告が表示される場合** 公開された認証情報をローテーションし、標準入力または環境変数へのシークレットの注入に切り替えてください。

**ネットワークエラーで失効できない場合** サーバーでの操作を再試行できるようローカルのキーは残ります。それまで設定ファイルを保護してください。

**CIログに環境が出力されている場合** 環境を出力する手順を削除し、キーをローテーションしてください。`config get`の伏せ字処理では、他のログツールの出力を無害化できません。

## 関連ガイド

- [dosya CLIを認証する](/developers/cli-authenticate)
- [CLIのJSON出力を使う](/developers/cli-json-output)
