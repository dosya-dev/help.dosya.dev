---
{
  "articleId": "hc-cli-update-version",
  "locale": "ja",
  "revision": 1,
  "title": "dosya CLIを更新する",
  "summary": "インストール済みのdosya CLIのバージョンを確認し、信頼できるリリースのチェックサムを検証して、対応するコンパイル済みバイナリのみを承認済みのビルドに置き換えます。",
  "category": "developers",
  "articleSlug": "cli-update-version",
  "status": "published",
  "lastReviewed": "2026-11-08",
  "verification": "2026-10-15にapps/cli/src/commands/upgrade.ts、apps/cli/src/commands/upgrade-policy.ts、apps/cli/src/runtime.ts、apps/cli/package.jsonに照らしてローカルで確認しました。本番環境のバイナリは置き換えていません。2026-10-22にapps/cli/src/commands/upgrade.tsに照らして修正内容をローカルのコードで確認しました。チェックサムはディスクへの書き込み前に検証され、一致しない場合はダウンロードが拒否され、インストール済みのバイナリは変更されません。本番環境のバイナリは置き換えていません。",
  "related": [
    "hc-cli-install",
    "hc-cli-transfer"
  ],
  "keywords": [
    "CLI バージョン 更新",
    "dosya CLI 高度なワークフロー",
    "dosya ヘルプ",
    "クラウドストレージ API"
  ],
  "sourceRevision": 6,
  "sourceHash": "7b0b9058edb09bf2778a012df4fa96b04eee9a459bd20492bdb56783025ece70"
}
---
`dosya upgrade`はインストール済みのコンパイルされたバイナリ向けで、コードのチェックアウトには対応していません。対応するリリース対象はLinux x64、macOS arm64またはx64、Windows x64です。

<figure class="help-screenshot"><a class="workflow-map-link" href="/screenshots/cli-update-version-help-workflow-2026-10-14.webp" data-light-href="/screenshots/cli-update-version-help-workflow-2026-10-14.webp" data-dark-href="/screenshots/cli-update-version-help-workflow-2026-10-14-dark.webp"><picture class="workflow-map"><source data-theme-source="dark" media="not all" srcset="/screenshots/cli-update-version-help-workflow-2026-10-14-dark.webp" type="image/webp" /><img src="/screenshots/cli-update-version-help-workflow-2026-10-14.webp" alt="4つのパネルで、バージョンとパスの記録、意図的なアップグレードの実行、リリースのSHA-256の検証、新しいプロセスでの再テストを示しています。" width="1200" height="675" loading="lazy" decoding="async" /></picture></a><figcaption>この図は、バージョンとパスの記録、意図的なアップグレードの実行、リリースのSHA-256の検証、新しいプロセスでの再テストを示しています。<a class="workflow-map-full" href="/screenshots/cli-update-version-help-workflow-2026-10-14.webp" data-light-href="/screenshots/cli-update-version-help-workflow-2026-10-14.webp" data-dark-href="/screenshots/cli-update-version-help-workflow-2026-10-14-dark.webp">スクリーンショットを原寸大で開く</a>。</figcaption></figure>

## 始める前に

- 変更前に`dosya --version`を実行し、現在のバイナリのパスを記録してください。
- 信頼できる公式のAPIオリジンを使ってください。カスタムリリースホストには明示的な許可が必要です。組織の承認も受けることを推奨します。
- リリースマニフェストのリクエストは30秒でタイムアウトします。バイナリのダウンロードは300秒でタイムアウトします。

## 手順

1. `dosya --version`を実行し、OSのパス検索で実際に使われる実行ファイルを確認してください。ジョブが開発用のチェックアウトを呼び出している場合は中止してください。
2. 対話的に操作できるメンテナンス時間中に`dosya upgrade`を実行してください。`--force`は同じバージョンの再インストールか、意図的に承認されたダウングレードにのみ使ってください。
3. アップデーターにプラットフォーム用の成果物を選択させてください。対応していないアーキテクチャの場合は、名前の似たバイナリで代用せずに中止してください。
4. ダウンロードしたファイルのSHA-256がリリースマニフェストと一致することを確認してください。チェックサムが一致しない場合はダウンロードした成果物を拒否し、インストール済みのバイナリを変更しないでください。
5. アップデーターが実行可能な一時ファイルをモード0755で準備し、名前の変更またはその代替のコピーで対象を置き換える処理を許可してください。
6. 新しいシェルから`dosya --version`を再実行し、読み取り専用の`whoami --json`で確認してから、スケジュール済みジョブを再開してください。

<figure class="help-screenshot"><a href="/screenshots/developer-cli-overview-2026-10-13.webp"><img src="/screenshots/developer-cli-overview-2026-10-13.webp" alt="dosya CLIの概要ページに、CLIを更新するためのインストール方法とコマンドのリファレンスが表示されています。" width="1200" height="630" loading="lazy" decoding="async" /></a><figcaption>CLIの概要には「dosya CLIを更新する」で使うインストール方法とコマンドのリファレンスがあります。<a href="/screenshots/developer-cli-overview-2026-10-13.webp">スクリーンショットを原寸大で開く</a>。</figcaption></figure>

## 実行後の状態

対応するコンパイル済みバイナリは、マニフェストとSHA-256の検証後にのみ置き換えられます。新たに実行すると承認済みのバージョンが表示され、読み取り専用の確認のために認証できます。

## トラブルシューティング

**アップグレード時にランタイムが未対応と表示される場合** 対応するOSとアーキテクチャ向けに公開されたコンパイル済みバイナリをインストールしてください。

**チェックサムが一致しない場合** 信頼できるオリジンから再試行してください。検証を回避しないでください。

**古いバージョンが実行される場合** コマンドの検索順序と長時間実行中のプロセスを確認してください。ファイルが置き換わっても、実行中のプロセスは変わりません。

## 関連ガイド

- [CLIをインストールする](/developers/cli-install)
- [CLIで転送する](/developers/cli-transfer)
