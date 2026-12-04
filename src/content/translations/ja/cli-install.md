---
{
  "articleId": "hc-cli-install",
  "locale": "ja",
  "revision": 2,
  "title": "dosya CLIをインストールする",
  "summary": "macOS、Linux、Windowsにdosya CLIをインストールし、実行ファイルを確認して安全に認証し、更新と削除の方法を確認します。",
  "category": "developers",
  "articleSlug": "cli-install",
  "status": "published",
  "lastReviewed": "2026-12-04",
  "verification": "2026-10-14にソースを確認：src/pages/developer/cli.astro、apps/cli/package.json、.github/workflows/cli-release.yml、apps/api/src/pages/api/cli/install.ts、apps/api/src/pages/api/cli/latest.ts、apps/api/src/pages/api/cli/latest.unit.test.ts、apps/api/src/middleware.ts、apps/cli/src/index.ts、apps/cli/src/config.ts、apps/cli/src/commands/auth.ts、apps/cli/src/commands/workspace.ts、apps/cli/src/commands/upgrade.ts、apps/cli/src/commands/upgrade-policy.ts、apps/cli/src/commands/uninstall.ts、apps/cli/tests/unit/upgrade-host-guard.test.ts、apps/cli/tests/unit/upgrade-manifest-guard.test.ts、apps/web/src/components/api-keys/create-key-dialog.tsx。無関係なZapier画像を削除しました。既存のCLIインストール手順のライト／ダークの図には存在しないIntegrations CLIのコントロールが最初の手順に記載されていたため、再生成しました。本番環境でのインストールや認証は行っていません。ローカルリポジトリを確認し、本番環境の認証情報を使わずにコマンドを確認しました。",
  "related": [
    "hc-rest-api-connect",
    "hc-api-key"
  ],
  "keywords": [
    "CLI インストール",
    "コマンドライン",
    "CLI バージョン",
    "クラウドストレージ"
  ],
  "sourceRevision": 7,
  "sourceHash": "dbba81a88a75abd511c9cdc71bd04bf69c4854f45f96960c12f26954e98cd3db"
}
---
公式ダウンロードサービスからdosya CLIをインストールし、アカウントを接続する前に`dosya --version`と`dosya --help`を実行してください。リリースは単体の実行ファイルです。インストール済みのバイナリにはNode.js、npm、Bunは必要ありません。

## 対応プラットフォームと前提条件

| コンピューター | リリースセレクター | インストール方法 |
| --- | --- | --- |
| Linux x86-64 | `linux` | シェルインストーラーまたはダウンロードしたバイナリ |
| macOS Apple Silicon | `mac-arm64` | シェルインストーラーまたはダウンロードしたバイナリ |
| macOS Intel | `mac-x64` | シェルインストーラーまたはダウンロードしたバイナリ |
| Windows x64 | `windows` | PowerShellで`dosya.exe`をダウンロード |

インストーラーとアップデーターは、その他のOSとアーキテクチャの組み合わせを拒否します。このリリース設定ではLinux ARM64とWindows ARM64のビルドは提供されません。HTTPS接続とインストール先フォルダーへの書き込み権限が必要です。インストールやヘルプの閲覧にdosyaアカウントは不要です。ファイル操作にはAPIキーと該当するワークスペースの権限が必要です。

<figure class="help-screenshot"><a class="workflow-map-link" href="/screenshots/cli-install-workflow-map-2026-10-14.webp" data-light-href="/screenshots/cli-install-workflow-map-2026-10-14.webp" data-dark-href="/screenshots/cli-install-workflow-map-2026-10-14-dark.webp"><picture class="workflow-map"><source data-theme-source="dark" media="not all" srcset="/screenshots/cli-install-workflow-map-2026-10-14-dark.webp" type="image/webp" /><img src="/screenshots/cli-install-workflow-map-2026-10-14.webp" alt="インストール手順：プラットフォームに対応した公式ダウンロードを選び、実行ファイルをPATHに置き、dosya --versionを実行してから、入力内容が表示されないプロンプトでキーを使って認証します。" width="1200" height="675" loading="lazy" decoding="async" /></picture></a><figcaption>インストール手順：プラットフォームに対応した公式ダウンロードを選び、実行ファイルをPATHに置き、dosya --versionを実行してから、入力内容が表示されないプロンプトでキーを使って認証します。<a class="workflow-map-full" href="/screenshots/cli-install-workflow-map-2026-10-14.webp" data-light-href="/screenshots/cli-install-workflow-map-2026-10-14.webp" data-dark-href="/screenshots/cli-install-workflow-map-2026-10-14-dark.webp">スクリーンショットを原寸で開く</a>。</figcaption></figure>

この図はインストールの流れをまとめたものです。以下のコマンドは現在のインストーラーとCLIリファレンスに基づいています。完了したインストールのターミナル記録ではありません。

## 手順：macOSまたはLinuxにインストールする

通常使っているターミナルで次を実行してください。

```sh
curl -fsSL https://api.dosya.dev/api/cli/install | sh
```

スクリプトはプラットフォームを検出し、対応するバイナリを`/tmp/dosya`にダウンロードして実行可能にし、`/usr/local/bin/dosya`に移動します。`/usr/local/bin`に書き込めない場合は、`sudo`を使って移動します。macOSではダウンロードしたバイナリの隔離属性の削除も試みます。インストーラーの最後の出力には**dosya CLI installed successfully!**が含まれ、バージョンコマンドが実行されます。

実行前にスクリプトを確認したい場合は、まずファイルにダウンロードしてください。

```sh
curl -fsSL https://api.dosya.dev/api/cli/install -o dosya-install.sh
less dosya-install.sh
sh dosya-install.sh
```

最後のコマンドの前に内容を確認してください。インストールすると、`/usr/local/bin/dosya`に保存された既存の実行ファイルは置き換えられます。ローカルで元に戻す必要がある場合は、信頼できる古いバイナリを別に保存してください。インストーラーはバックアップを保持せず、バージョン選択フラグも提供しません。

手動でダウンロードするには`https://api.dosya.dev/api/cli/latest?platform=linux`を使い、`linux`を表のセレクターに置き換えてください。ダウンロードしたファイルの名前を`dosya`に変更し、Unixでは実行可能にして、PATHに含まれるフォルダーに配置してください。インストールの参照先は公開されている[CLIページ](https://dosya.dev/developer/cli/)であり、アプリ内の**連携 → CLI**コントロールではありません。

## Windowsにインストールする

PowerShellでx64実行ファイルをダウンロードし、記載されたユーザーのPATHフォルダーに移動してください。

```powershell
curl.exe -fsSL -o dosya.exe "https://api.dosya.dev/api/cli/latest?platform=windows"
Move-Item dosya.exe "$env:LOCALAPPDATA\Microsoft\WindowsApps\"
dosya --version
dosya --help
```

`curl.exe`を使ってください。PowerShellの`curl`エイリアスではなく、実行ファイルを呼び出します。このユーザーフォルダーを使えば管理者によるインストールは不要です。`dosya`が見つからない場合は、このフォルダーがPATHに含まれていることを確認してください。`Move-Item`が保存先の既存ファイルを報告する場合は、現在のバイナリを特定してコピーを保存してから、意図的に置き換えてください。不明な実行ファイルを確認せずに上書きしないでください。

## 実行されるファイルを確認する

```sh
dosya --version
dosya --help
dosya upload --help
```

バージョン出力は`dosya`で始まり、インストール済みリリース番号が続きます。ヘルプにはサインインせずにコマンドとフラグが表示されます。macOS/Linuxでは`command -v dosya`でシェルが選択した実行ファイルを確認できます。PowerShellでは`Get-Command dosya`を使ってください。インストールが成功しても、PATHの先にある古いバイナリが優先される場合があります。

**command not found**と表示された場合は、PATHの変更後に新しいターミナルを開き、インストール先フォルダーを確認してください。Unixでは`/usr/local/bin/dosya --version`、Windowsでは`& "$env:LOCALAPPDATA\Microsoft\WindowsApps\dosya.exe" --version`で文書に記載された場所を直接テストできます。そこで動作する場合は、繰り返し再インストールせずPATHを修正してください。

## アカウントとワークスペースを接続する

1. [プロフィール → API（APIキー）](https://app.dosya.dev/profile/api)を開き、**API：APIキーを作成**を選択して、CLI専用の名前を付け、実行するタスクに合う権限を選んでください。閲覧とアップロードには**フルアクセス**を使います。このスコープは、ロールが許可する範囲で破壊的な操作も許可します。
2. プロトコルを個別に選択する場合は、**制限と有効期限**で**REST API**を許可してください。**フォルダー**は未設定のままにしてください。通常のフォルダーに固定されたキーはCLIのRESTリクエストに使えず、**This API key is anchored at a folder and can only be used over WebDAV or the S3 gateway**と表示されて拒否されます。ワークスペース、有効期限、利用制限を確認し、**キーを生成**を選択してください。完全な`dos_`キーが表示されている間に保存してください。一覧のプレフィックスでは認証できません。
3. `dosya auth login`を実行し、**Enter API key:**にキーを貼り付けてください。対話式プロンプトではキーは表示されません。認証に成功すると、**Authenticated as**とアカウント名、メールアドレスが表示されます。
4. `dosya workspace list`を実行し、返された実際のワークスペースIDを使って`dosya workspace use ws_example`を実行してください。後続のコマンドの標準設定になります。明示的な`--workspace`はこれより優先されます。

CLIは名前付きサインインプロフィールではなく、1つのローカル設定を保存します。標準では`~/.dosya/config.json`です。`XDG_CONFIG_HOME`を設定すると、そのフォルダーの`dosya`サブフォルダーに保存されます。サインイン時も既存の標準ワークスペースは保持されます。ファイルにはキーが含まれ、Unixではオーナーのみの権限で書き込まれます。自動処理では、非公開で渡した`DOSYA_API_KEY`環境変数を使うか、シークレットを`dosya auth login --key -`にパイプしてください。コマンド引数やシェル履歴にキーを直接記載しないでください。`DOSYA_API_BASE`は保存済みのAPIアドレスより優先されます。通常の値は`https://api.dosya.dev`です。

## 更新、ロールバック、アンインストール

インストール済みのバイナリから`dosya upgrade`を実行してください。最新のマニフェストを確認し、公開されたSHA-256を検証してから、現在の場所の実行ファイルを置き換えます。**Already on latest version**は置き換えが不要だったことを示します。更新時にチェックサムが欠落または不正な場合はインストールを拒否し、バイトが異なる場合は**Checksum mismatch - refusing to install**を報告します。その場所への書き込み権限が必要になる場合があります。マニフェストのリクエストは**30秒**、バイナリのダウンロードは**5分**でタイムアウトします。

信頼されていないAPIホストが設定されている場合、明示的に許可しない限り拒否されます。通常の更新前に公式API設定を復元してください。`--force`は、設定されたサーバーが報告する再インストールやダウングレードを許可しますが、過去のバージョンを選択するものではありません。ロールバック用に信頼できるバイナリを別に保存してください。実行ファイルを置き換えてもローカル設定は移行も削除もされません。最新のダウンロードはリリース後最大**1時間**キャッシュされる場合があるため、更新後に実際のバージョンを確認してください。

`dosya uninstall`は確認を求め、インストール済みの実行ファイルと、保存済みサインイン情報および標準ワークスペースを含むCLI設定フォルダー全体を削除します。元に戻すコマンドはありません。クラウドファイルの削除やサーバー側のAPIキーの無効化は行いません。そのコンピューターからのアクセスを失効させる場合は、プロフィールでキーを無効化してください。ソースのチェックアウトからアンインストールを実行した場合は設定のみが削除され、`dosya upgrade`はソースからの実行を拒否します。

**Unsupported platform**は、検出されたシステムに対応するリリースがないことを示します。セレクターに対する**No CLI build found for**は、そのリリースファイルが利用できないことを示します。後で公式ダウンロードを再試行してください。**Authentication failed: invalid API key.**の場合は、CLIを再ダウンロードせず、完全なキー、有効期限、無効化の状態を確認してください。

## 確認できる結果

シェルが公式の実行ファイルを選択し、バージョンとヘルプを表示して、目的のアカウントで認証できます。インストールだけではワークスペースにファイルは作成されません。保存された標準ワークスペースは選択後にのみ適用されます。

## 関連ガイド

- [CLIでフォルダーをアップロード](/developers/cli-upload-directory)
- [APIキーの管理](/developers/api-key)
