---
{
  "articleId": "hc-cli-backup-folder",
  "locale": "ja",
  "revision": 1,
  "title": "dosya CLIでフォルダーをバックアップする",
  "summary": "アップロード専用の同期ペアを設定して定期的に実行し、終了コードとJSONの結果を読み取って、dosya verifyでバックアップを確認します。",
  "category": "developers",
  "articleSlug": "cli-backup-folder",
  "status": "published",
  "lastReviewed": "2026-12-11",
  "verification": "2026-12-11にCLI 1.2.0のapps/cli/src/commands/sync.ts、apps/cli/src/commands/verify.ts、apps/cli/src/sync/outcome.ts、apps/cli/src/sync/engine.ts、apps/cli/src/compare.ts、apps/cli/tests/unit/backup-ready-2026-12-11.test.tsを参照してローカルで確認しました。本番環境でコマンドは実行していません。",
  "related": [
    "hc-api-key-backup",
    "hc-cli-handle-exit-codes",
    "hc-cli-verify-scheduled-job",
    "hc-cli-upload-directory"
  ],
  "keywords": [
    "dosya CLI バックアップ",
    "定期バックアップ",
    "push-safe 同期",
    "dosya verify",
    "cron クラウドストレージ バックアップ",
    "dosyaヘルプ"
  ],
  "sourceRevision": 1,
  "sourceHash": "5a1e575ad1640a918cd3f26b816d6c9f5dce91b0dc62e5dea0252fd7622dea8e"
}
---
dosya CLIを使うと、フォルダーのコピーを定期的に別の場所へ保管できます。ここで紹介する設定では、**push-safe**モードの同期ペアを使います。このモードは新しいファイルと変更されたファイルをアップロードし、dosya上のものは何も削除しません。そのうえで`dosya verify`でコピーを確認します。CLI 1.2.0以降が必要です。バージョンは`dosya --version`で確認してください。

<figure class="help-screenshot"><a class="workflow-map-link" href="/screenshots/cli-backup-folder-help-workflow-2026-12-11.webp" data-light-href="/screenshots/cli-backup-folder-help-workflow-2026-12-11.webp" data-dark-href="/screenshots/cli-backup-folder-help-workflow-2026-12-11-dark.webp"><picture class="workflow-map"><source data-theme-source="dark" media="not all" srcset="/screenshots/cli-backup-folder-help-workflow-2026-12-11-dark.webp" type="image/webp" /><img src="/screenshots/cli-backup-folder-help-workflow-2026-12-11.webp" alt="4つの図で、push-safeの同期ペアの追加、dosya sync runのスケジュール設定、終了コード0、6、1の読み取り、dosya verifyによるコピーの確認を示しています。" width="1200" height="675" loading="lazy" decoding="async" /></picture></a><figcaption>図は、push-safeのペアの追加、実行のスケジュール設定、終了コードの読み取り、<code>dosya verify</code>によるコピーの確認を示しています。<a class="workflow-map-full" href="/screenshots/cli-backup-folder-help-workflow-2026-12-11.webp" data-light-href="/screenshots/cli-backup-folder-help-workflow-2026-12-11.webp" data-dark-href="/screenshots/cli-backup-folder-help-workflow-2026-12-11-dark.webp">スクリーンショットを原寸大で開く</a>。</figcaption></figure>

## 始める前に

- フォルダーがあるマシンで、[バックアップ用のAPIキー](/developers/api-key-backup)を使ってCLIにサインインしてください。このキーはファイルのアップロードと確認ができますが、削除や共有はできません。
- dosya上の保存先フォルダーを決めてください。例：`ws_example:Backups/Archive`。ペアはローカルフォルダーの中身をこのフォルダーにコピーします。
- ジョブの実行頻度を決めてください。たいていのフォルダーには毎晩の実行が適しています。初回はすべてのファイルが新規のため、最も時間がかかります。

## 手順

1. `dosya sync add ~/Archive ws_example:Backups/Archive --mode push-safe`でペアを追加し、`dosya sync list`に表示されるペアIDを控えてください。
2. `dosya sync run --dry-run`で実行計画を確認してから、`dosya sync run`を手動で1回実行し、初回のアップロードが終わるまで待ってください。
3. cron、launchd、タスクスケジューラーのいずれかで`dosya sync run --json`をスケジュールしてください。`dosya`バイナリは絶対パスで指定し、標準出力はログファイルに保存してください。
4. 終了コードに応じてジョブの動作を分けてください。0はすべてアップロードされたこと、6は実行の一部が失敗したため再試行が必要なこと、1は何も実行できなかったことを示します。
5. 初回の完全な実行の後と、その後は毎週、`dosya verify --pair <pair-id>`を実行し、すべてのローカルファイルをdosya上のコピーとSHA-256で比較してください。
6. verifyが終了コード6で終了した場合は、バックアップが不完全と判断してください。`dosya sync run`を再実行し、終了コードが0になるまでverifyを繰り返してください。

## スケジュールの例

LinuxまたはmacOSのcronで毎晩2時30分に実行する場合は、次のようになります。

```sh
30 2 * * * /usr/local/bin/dosya sync run --json >> "$HOME/dosya-backup.log" 2>> "$HOME/dosya-backup.err"; echo "exit $?" >> "$HOME/dosya-backup.log"
```

macOSでは、launchdのLaunchAgentで`StartCalendarInterval`を使って同じコマンドを実行できます。Windowsでは、タスクスケジューラーで`dosya.exe sync run --json`を起動し、タスクの前回の実行結果を記録できます。この結果が終了コードです。

## push-safeの動作

push-safeのペアは、ローカルで新しく追加されたファイルをアップロードし、変更されたファイルはdosya上のコピーの新しいバージョンとしてアップロードします。dosya上のものを削除、名前の変更、移動することはないため、ローカルで削除したり名前を変えたりしたファイルも、元の名前のままバックアップに残ります。他の人がdosya上で削除したファイルは、そのフォルダーがdosyaに残っている限り、次回の実行で再びアップロードされます。フォルダーごと削除されていた場合は、フォルダーを作り直さずに、それらのファイルを結果で報告します。ローカルでの削除もdosyaに反映したい場合は**push**モードを使います。このモードには削除できるキーが必要です。

キャッシュや一時ファイルを除外するには、ペアの追加時に`--exclude '<glob>'`を指定するか、フォルダーに`.dosyaignore`ファイルを置いてください。ディスク全体をフォルダーとして指定する場合は、`--one-file-system`を追加すると、マウントされたドライブやシステムフォルダーがスキップされます。

## 結果の読み方

`--json`を付けると、実行結果はペアごとに1つのオブジェクトとして出力されます。`status`は`ok`、`partial`、`failed`のいずれかです。`failures`には各問題がサーバーの示した理由とともに記載され、`files`には計画されたすべての操作がパスと`done`または`failed`とともに記載されます。アップロードできなかったファイルを一覧表示するには、次のコマンドを使います。

```sh
jq -r '.[].files[] | select(.status=="failed") | .path' run.json
```

`dosya verify`は、各ファイルを「同一」「サイズのみ一致（dosyaがそのファイルのハッシュをまだ計算していない）」「内容が異なる」「dosyaにない」「dosyaにのみある」のいずれかとして報告します。push-safeではローカルで削除したファイルが残るため、dosyaにのみあるファイルがあっても問題ありません。サイズのみの一致や余分なファイルもジョブの失敗として扱う必要がある場合は、`--strict`を追加してください。

## 期待される結果

スケジュールされた実行が終了コード0で終了し、JSONに`"status": "ok"`が表示されます。さらに`dosya verify --pair <pair-id>`も終了コード0で終了し、すべてのローカルファイルが同一として報告されます。

## トラブルシューティング

**毎晩の実行が終了コード6で終了する。** JSONの`failures`を確認してください。読み取り中に変更されるファイルや、ワークスペースのアップロードルールで拒否されるファイルは、原因を解消するまで毎回失敗します。

**`dosya verify`で多くのファイルがサイズのみ一致と表示される。** 大きなマルチパートファイルなど一部のアップロードは、到着後にバックグラウンドでハッシュが計算されます。しばらくしてからverifyを再実行してください。ハッシュの計算が進むにつれて件数は減ります。

**スケジュールされた実行で認証情報が見つからない。** ジョブが別のユーザー、または別のホームフォルダーで実行されています。そのユーザーとしてサインインするか、スケジューラーのシークレットストアから`DOSYA_API_KEY`環境変数でキーを渡してください。

**誤ってファイルを上書きした。** dosyaでファイルを開き、バージョン履歴からご自身のアカウントで以前のバージョンを復元してください。

## 関連ガイド

- [バックアップ用のAPIキーを作成する](/developers/api-key-backup)
- [dosya CLIの終了コードを処理する](/developers/cli-handle-exit-codes)
- [スケジュールされたCLIジョブを検証する](/developers/cli-verify-scheduled-job)
- [dosya CLIでフォルダーをアップロードする](/developers/cli-upload-directory)
