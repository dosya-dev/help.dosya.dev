---
{
  "articleId": "hc-cli-handle-exit-codes",
  "locale": "ja",
  "revision": 1,
  "title": "dosya CLIの終了コードを処理する",
  "summary": "dosya CLIの終了コードでスクリプトを分岐し、標準エラー出力を保持して、使い方、認証、ネットワーク、権限、メンテナンスの失敗を区別します。",
  "category": "developers",
  "articleSlug": "cli-handle-exit-codes",
  "status": "published",
  "lastReviewed": "2026-11-08",
  "verification": "2026-10-15にapps/cli/src/index.ts、apps/cli/src/output.ts、apps/cli/src/errors.ts、apps/cli/src/client.ts、apps/cli/src/commands/rm.ts、apps/cli/src/commands/mv.ts、apps/cli/src/commands/download.ts、apps/cli/src/commands/sync.tsを参照してローカルで確認しました。本番環境でコマンドは実行していません。",
  "related": [
    "hc-cli-auth",
    "hc-cli-json-output"
  ],
  "keywords": [
    "CLI 終了コードの処理",
    "dosya CLI自動化の詳細",
    "dosyaヘルプ",
    "クラウドストレージAPI"
  ],
  "sourceRevision": 5,
  "sourceHash": "6b7330c2bfd19550370d46d3a48f6924867223838f6b151ec34d2cf6544cde19"
}
---
dosya CLIは自動化用に安定したプロセスステータスを使います。0は成功、1は一般的な失敗、2は使い方の誤り、3は認証、4はネットワーク、5は権限拒否、75はメンテナンスを表します。シグナルによる終了はSIGINTが130、SIGTERMが143のままです。

<figure class="help-screenshot"><a class="workflow-map-link" href="/screenshots/cli-handle-exit-codes-help-workflow-2026-10-14.webp" data-light-href="/screenshots/cli-handle-exit-codes-help-workflow-2026-10-14.webp" data-dark-href="/screenshots/cli-handle-exit-codes-help-workflow-2026-10-14-dark.webp"><picture class="workflow-map"><source data-theme-source="dark" media="not all" srcset="/screenshots/cli-handle-exit-codes-help-workflow-2026-10-14-dark.webp" type="image/webp" /><img src="/screenshots/cli-handle-exit-codes-help-workflow-2026-10-14.webp" alt="4つの図で、ストリームとステータスの取得、--jsonで出力された終了コード1の一括処理結果の解析、使い方や認証の失敗の分類、メンテナンス時の再スケジュールを示しています。" width="1200" height="675" loading="lazy" decoding="async" /></picture></a><figcaption>図は、ストリームとステータスの取得、一部の失敗により終了コード1で終了した`--json`のコマンド固有の一括処理JSONの解析、使い方や認証の失敗の分類、メンテナンス時の再スケジュールを示しています。<a class="workflow-map-full" href="/screenshots/cli-handle-exit-codes-help-workflow-2026-10-14.webp" data-light-href="/screenshots/cli-handle-exit-codes-help-workflow-2026-10-14.webp" data-dark-href="/screenshots/cli-handle-exit-codes-help-workflow-2026-10-14-dark.webp">スクリーンショットを原寸で開く</a>。</figcaption></figure>

## 始める前に

- 標準出力、標準エラー出力、`$?`を別々に取得してください。通常のテキストとJSONは標準出力に、診断情報、警告、デバッグ出力、進捗は標準エラー出力に出力されます。
- ジョブで再試行できる分類を決めてください。認証と権限の失敗は修正が必要です。短い間隔で繰り返し再試行しないでください。
- コードが`surface_disabled`の503レスポンスは、メンテナンスの終了コード75に直接対応します。

## 手順

1. 標準出力を別のプロセスに直接パイプせずにコマンドを実行し、まず両方のストリームと元の終了ステータスを保持してください。
2. 0はコマンドの成功として扱ってください。一括コマンドを`--json`付きで実行した場合、1件以上失敗すると通常はコマンド固有のJSONを出力して終了コード1で終了します。その結果を解析し、成功件数と失敗の詳細を保持してください。
3. 2は無効なコマンド構文または引数、3は認証情報の欠落または拒否、5は認証済みの実行者に権限がない場合に対応させてください。
4. 4は転送または接続の失敗に対応させてください。コマンド自体を安全に繰り返せる場合に限り、回数を制限して再試行してください。
5. 75は`surface_disabled`を含む一時的なメンテナンスに対応させてください。恒久的な設定エラーとして扱わず、運用担当者が承認した待機時間の後に再スケジュールしてください。
6. 標準エラー出力と数値のステータスを記録してください。130と143はキャンセルとして保持し、スケジューラーが中断されたジョブをアプリケーションの失敗と誤認しないようにしてください。

<figure class="help-screenshot"><a href="/screenshots/developer-cli-overview-2026-10-13.webp"><img src="/screenshots/developer-cli-overview-2026-10-13.webp" alt="終了コードの処理に使うインストールとコマンドのリファレンスを掲載したdosya CLIの概要。" width="1200" height="630" loading="lazy" decoding="async" /></a><figcaption>CLIの概要には、「dosya CLIの終了コードを処理する」で使うインストールとコマンドのリファレンスがあります。<a href="/screenshots/developer-cli-overview-2026-10-13.webp">スクリーンショットを原寸で開く</a>。</figcaption></figure>

## 確認できる結果

自動処理は元の数値ステータスで分岐し、標準エラー出力の診断情報を保持します。エラーメッセージを解析して、使い方、認証、ネットワーク、権限拒否、メンテナンスのどれによる失敗かを推測することはありません。

## トラブルシューティング

**パイプラインがパーサーのステータスを報告する場合** `jq`を実行する前にdosyaのプロセスステータスを保存するか、シェルのパイプラインステータスの処理を明示的に有効にしてください。

**終了コード1の詳細が少ない場合** 標準エラー出力を確認してください。1は、より限定されたステータスに対応しない失敗の一般的な分類です。

**再試行するとデータが二重に変更される可能性がある場合** まずリモートの状態を確認してください。終了コードは失敗の分類を示しますが、接続が切れる前にサーバーが変更を確定したかどうかは示しません。

## 関連ガイド

- [dosya CLIを認証](/developers/cli-authenticate)
- [CLIのJSON出力を使う](/developers/cli-json-output)
