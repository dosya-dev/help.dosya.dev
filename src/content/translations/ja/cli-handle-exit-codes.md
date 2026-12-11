---
{
  "articleId": "hc-cli-handle-exit-codes",
  "locale": "ja",
  "revision": 2,
  "title": "dosya CLIの終了コードを処理する",
  "summary": "dosya CLIの終了コードでスクリプトを分岐し、標準エラー出力を保持して、使い方、認証、ネットワーク、権限、一部のみの完了、メンテナンスの結果を区別します。",
  "category": "developers",
  "articleSlug": "cli-handle-exit-codes",
  "status": "published",
  "lastReviewed": "2026-12-11",
  "verification": "2026-12-11にCLI 1.2.0のapps/cli/src/index.ts、apps/cli/src/output.ts、apps/cli/src/errors.ts、apps/cli/src/sync/outcome.ts、apps/cli/src/commands/sync.ts、apps/cli/src/commands/verify.ts、apps/cli/src/commands/upload.tsを参照してローカルで確認しました。本番環境でコマンドは実行していません。",
  "related": [
    "hc-cli-auth",
    "hc-cli-json-output",
    "hc-cli-backup-folder"
  ],
  "keywords": [
    "CLI 終了コードの処理",
    "dosya CLI自動化の詳細",
    "dosyaヘルプ",
    "クラウドストレージAPI"
  ],
  "sourceRevision": 6,
  "sourceHash": "633692c4c2bc62297d578cb2148c84cd60fc997730da23a9f4d96ea8cd700e1f"
}
---
dosya CLIは自動化用に安定したプロセスステータスを使います。0は成功、1は一般的な失敗、2は使い方の誤り、3は認証、4はネットワーク、5は権限拒否、6は一部のみの完了、75はメンテナンスを表します。シグナルによる終了はSIGINTが130、SIGTERMが143のままです。終了コード6はCLI 1.2.0で追加されました。お使いのバージョンは`dosya --version`で確認できます。

<figure class="help-screenshot"><a class="workflow-map-link" href="/screenshots/cli-handle-exit-codes-help-workflow-2026-12-11.webp" data-light-href="/screenshots/cli-handle-exit-codes-help-workflow-2026-12-11.webp" data-dark-href="/screenshots/cli-handle-exit-codes-help-workflow-2026-12-11-dark.webp"><picture class="workflow-map"><source data-theme-source="dark" media="not all" srcset="/screenshots/cli-handle-exit-codes-help-workflow-2026-12-11-dark.webp" type="image/webp" /><img src="/screenshots/cli-handle-exit-codes-help-workflow-2026-12-11.webp" alt="4つの図で、ストリームとステータスの取得、一部のみ完了した終了コード6と失敗した終了コード1の見分け方、使い方や認証の失敗の分類、メンテナンス時の再スケジュールを示しています。" width="1200" height="675" loading="lazy" decoding="async" /></picture></a><figcaption>図は、ストリームとステータスの取得、一部のみ完了した実行（終了コード6）と失敗した実行（終了コード1）の見分け方、使い方や認証の失敗の分類、メンテナンス時の再スケジュールを示しています。<a class="workflow-map-full" href="/screenshots/cli-handle-exit-codes-help-workflow-2026-12-11.webp" data-light-href="/screenshots/cli-handle-exit-codes-help-workflow-2026-12-11.webp" data-dark-href="/screenshots/cli-handle-exit-codes-help-workflow-2026-12-11-dark.webp">スクリーンショットを原寸で開く</a>。</figcaption></figure>

## 始める前に

- 標準出力、標準エラー出力、`$?`を別々に取得してください。通常のテキストとJSONは標準出力に、診断情報、警告、デバッグ出力、進捗は標準エラー出力に出力されます。
- ジョブで再試行できる分類を決めてください。認証と権限の失敗は修正が必要です。短い間隔で繰り返し再試行しないでください。
- コードが`surface_disabled`の503レスポンスは、メンテナンスの終了コード75に直接対応します。

## 手順

1. 標準出力を別のプロセスに直接パイプせずにコマンドを実行し、まず両方のストリームと元の終了ステータスを保持してください。
2. 0はコマンドの成功として扱ってください。6は一部のみの結果として扱ってください。`dosya sync run`では作業の一部は完了したものの、失敗したファイルがあるか削除が保留されています。`dosya verify`では、見つからないファイルや内容が異なるファイルがあります。同じコマンドをもう一度実行するか、`--json`の出力を読んで対象のファイルを確認してください。再帰的な`dosya upload`は、1件でも失敗すると引き続き終了コード1で終了します。`--json`を付けると、その結果にアップロードされたファイルと失敗したファイルが記載されます。
3. 2は無効なコマンド構文または引数、3は認証情報の欠落または拒否、5は認証済みの実行者に権限がない場合に対応させてください。
4. 4は転送または接続の失敗に対応させてください。コマンド自体を安全に繰り返せる場合に限り、回数を制限して再試行してください。
5. 75は`surface_disabled`を含む一時的なメンテナンスに対応させてください。恒久的な設定エラーとして扱わず、運用担当者が承認した待機時間の後に再スケジュールしてください。
6. 標準エラー出力と数値のステータスを記録してください。130と143はキャンセルとして保持し、スケジューラーが中断されたジョブをアプリケーションの失敗と誤認しないようにしてください。

<figure class="help-screenshot"><a href="/screenshots/developer-cli-overview-2026-10-13.webp"><img src="/screenshots/developer-cli-overview-2026-10-13.webp" alt="終了コードの処理に使うインストールとコマンドのリファレンスを掲載したdosya CLIの概要。" width="1200" height="630" loading="lazy" decoding="async" /></a><figcaption>CLIの概要には、「dosya CLIの終了コードを処理する」で使うインストールとコマンドのリファレンスがあります。<a href="/screenshots/developer-cli-overview-2026-10-13.webp">スクリーンショットを原寸で開く</a>。</figcaption></figure>

## 確認できる結果

自動処理は元の数値ステータスで分岐し、標準エラー出力の診断情報を保持します。エラーメッセージを解析して、使い方、認証、ネットワーク、権限拒否、メンテナンスのどれによる失敗かを推測することはありません。

## トラブルシューティング

**パイプラインがパーサーのステータスを報告する場合** `jq`を実行する前にdosyaのプロセスステータスを保存するか、シェルのパイプラインステータスの処理を明示的に有効にしてください。

**終了コード1の詳細が少ない場合** 標準エラー出力を確認してください。1は、より限定されたステータスに対応しない失敗の一般的な分類です。`dosya sync run`の場合、終了コード1は計画した処理を1つも実行できなかったことを、終了コード6はその一部を実行できたことを示します。

**ジョブが終了コード6を成功として扱った場合** 終了コード6が成功を意味することはありません。0以外をすべて検出するスケジューラーであれば、すでに6も検出できています。1だけを確認するスケジューラーでは見逃されます。

**再試行するとデータが二重に変更される可能性がある場合** まずリモートの状態を確認してください。終了コードは失敗の分類を示しますが、接続が切れる前にサーバーが変更を確定したかどうかは示しません。

## 関連ガイド

- [dosya CLIを認証](/developers/cli-authenticate)
- [CLIのJSON出力を使う](/developers/cli-json-output)
- [dosya CLIでフォルダーをバックアップする](/developers/cli-backup-folder)
