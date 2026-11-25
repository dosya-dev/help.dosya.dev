---
{
  "articleId": "hc-cli-separate-profiles",
  "locale": "ja",
  "revision": 1,
  "title": "dosya CLIのプロファイルを分ける",
  "summary": "XDG設定ルートまたは環境変数のキーを分けてdosya CLIの認証情報を分離し、各ジョブの前にアカウントと対象のワークスペースを確認します。",
  "category": "developers",
  "articleSlug": "cli-separate-profiles",
  "status": "published",
  "lastReviewed": "2026-11-08",
  "verification": "2026-10-15にapps/cli/src/config.ts、apps/cli/src/parse-args.ts、apps/cli/src/commands/config-cmd.ts、apps/cli/src/commands/whoami.tsに照らしてローカルで確認しました。本番環境のプロファイルは変更していません。",
  "related": [
    "hc-cli-auth",
    "hc-cli-json-output"
  ],
  "keywords": [
    "CLI プロファイル 分離",
    "dosya CLI 自動化",
    "dosya ヘルプ",
    "クラウドストレージ API"
  ],
  "sourceRevision": 5,
  "sourceHash": "6ce28624c74eac3d3d1af501de7c3c582de5e02ecc82644d745569ca5d6dcd61"
}
---
CLIには名前付きプロファイルの保存機能も`--profile`フラグもありません。異なる`XDG_CONFIG_HOME`フォルダーで識別情報を分離するか、プロセスごとに異なる`DOSYA_API_KEY`の値を渡してください。

<figure class="help-screenshot"><a class="workflow-map-link" href="/screenshots/cli-separate-profiles-help-workflow-2026-10-14.webp" data-light-href="/screenshots/cli-separate-profiles-help-workflow-2026-10-14.webp" data-dark-href="/screenshots/cli-separate-profiles-help-workflow-2026-10-14-dark.webp"><picture class="workflow-map"><source data-theme-source="dark" media="not all" srcset="/screenshots/cli-separate-profiles-help-workflow-2026-10-14-dark.webp" type="image/webp" /><img src="/screenshots/cli-separate-profiles-help-workflow-2026-10-14.webp" alt="4つのパネルで、非公開のXDGルートの作成、未対応のプロファイルフラグを使わないサインイン、whoamiの確認、ワークスペースの固定を示しています。" width="1200" height="675" loading="lazy" decoding="async" /></picture></a><figcaption>この図は、非公開のXDGルートの作成、未対応のプロファイルフラグを使わないサインイン、whoamiの確認、ワークスペースの固定を示しています。<a class="workflow-map-full" href="/screenshots/cli-separate-profiles-help-workflow-2026-10-14.webp" data-light-href="/screenshots/cli-separate-profiles-help-workflow-2026-10-14.webp" data-dark-href="/screenshots/cli-separate-profiles-help-workflow-2026-10-14-dark.webp">スクリーンショットを原寸大で開く</a>。</figcaption></figure>

## 始める前に

- 通常のXDGファイルは`$XDG_CONFIG_HOME/dosya/config.json`です。XDGが設定されていない場合は`~/.dosya/config.json`が使われます。
- キーはコマンドラインの`--key`、`DOSYA_API_KEY`、設定の順に優先されます。ベースURLの環境設定は保存された値と組み込みの標準値より優先されます。
- CLIは設定フォルダーをモード0700、ファイルを0600で作成します。既存のモードが緩い場合は警告が表示されます。

## 手順

1. 識別情報ごとに非公開の設定ルートを作成します。例えば`~/.config/dosya-work`と`~/.config/dosya-personal`を作成し、それぞれの親フォルダーへのアクセスをアカウント本人に制限してください。
2. 使用する識別情報の`XDG_CONFIG_HOME`を設定し、キーをリテラルの引数ではなく標準入力から保存してください。`--profile`は使用しないでください。引数としてサポートされていません。
3. 変更操作の前に`XDG_CONFIG_HOME=… dosya whoami --json`を実行し、目的のアカウントIDであることを確認してください。
4. ワークスペースを指定できるコマンドには目的のワークスペースを明示するか、該当する読み取りコマンドが返す現在のワークスペースを確認してください。設定を分離してもワークスペースは選択されません。
5. 一時的なジョブでは、スケジューラーのシークレットストアから取得した`DOSYA_API_KEY`と、分離された空のXDGルートを使ってください。`--key`はどちらよりも優先されます。
6. シークレットではないプロファイル名、設定ルート、確認済みのアカウントIDとワークスペースIDをログに記録してください。ジョブの定義と異なる値があれば実行を中止してください。

<figure class="help-screenshot"><a href="/screenshots/developer-cli-overview-2026-10-13.webp"><img src="/screenshots/developer-cli-overview-2026-10-13.webp" alt="dosya CLIの概要ページに、プロファイルを分けるためのインストール方法とコマンドのリファレンスが表示されています。" width="1200" height="630" loading="lazy" decoding="async" /></a><figcaption>CLIの概要には「dosya CLIのプロファイルを分ける」で使うインストール方法とコマンドのリファレンスがあります。<a href="/screenshots/developer-cli-overview-2026-10-13.webp">スクリーンショットを原寸大で開く</a>。</figcaption></figure>

## 実行後の状態

各プロセスは非公開の設定ルートまたは環境から目的のキーを1つ取得し、アカウントを確認して、明示的に確認したワークスペースでのみ操作します。未対応のプロファイルフラグは必要ありません。

## トラブルシューティング

**別のアカウントが表示される場合** 設定ファイルを編集する前に、優先順位の高い`--key`または`DOSYA_API_KEY`を確認してください。

**CLIに権限の警告が表示される場合** フォルダーを0700、`config.json`を0600に戻し、所有権を確認してください。

**2つのジョブが引き続き干渉する場合** それぞれに異なる`XDG_CONFIG_HOME`の値を設定し、親シェルで共通のキーをエクスポートしないでください。

## 関連ガイド

- [dosya CLIを認証する](/developers/cli-authenticate)
- [CLIのJSON出力を使う](/developers/cli-json-output)
