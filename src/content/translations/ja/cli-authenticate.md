---
{
  "articleId": "hc-cli-auth",
  "locale": "ja",
  "revision": 1,
  "title": "dosya CLIを安全に認証する",
  "summary": "対話形式、標準入力、DOSYA_API_KEYでサインインし、アカウントと認証情報の優先順位を確認して、保存済みのアクセスを安全に無効化します。",
  "category": "developers",
  "articleSlug": "cli-authenticate",
  "status": "published",
  "lastReviewed": "2026-11-08",
  "verification": "2026-10-14にソースを確認しました。apps/cli/src/commands/auth.ts、apps/cli/src/commands/whoami.ts、apps/cli/src/config.ts、apps/cli/src/output.ts、apps/cli/tests/integration/auth.test.ts、apps/cli/tests/integration/whoami.test.ts、apps/cli/README.mdでサインイン形式、キーの検証、認証情報の優先順位、設定の保存、ファイル権限、アカウント出力、サインアウト、サーバー側の無効化を確認しました。ローカルリポジトリの証拠のみを使用し、本番環境へのリクエストは行っていません。2026-10-22にapps/cli/src/commands/auth.ts、apps/api/src/pages/api/me/api-keys/current.ts、apps/api/src/lib/api-key-auth.ts、apps/api/src/lib/kv-cache.ts、apps/api/src/lib/kv-defer.tsを参照して修正をローカルで確認しました。自己無効化はキーを削除し、遅延キャッシュ無効化を要求します。キャッシュ済みの認証は直ちに全体で遮断されないことを確認しました。本番環境へのリクエストは行っていません。",
  "related": [
    "hc-cli-install",
    "hc-cli-workspace",
    "hc-api-key-scopes"
  ],
  "keywords": [
    "dosya CLI サインイン",
    "DOSYA_API_KEY 認証",
    "CLI認証",
    "dosya auth login コマンド",
    "CLI APIキーの無効化"
  ],
  "sourceRevision": 7,
  "sourceHash": "c38c6f8211f6421631148a1998b7fe5180342e02e51a0a848042c8857c6d5b53"
}
---
dosya CLIは`dos_` APIキーで認証します。個人のターミナルでは入力内容が表示されない対話式プロンプトを使い、セットアップスクリプトでは標準入力にキーをパイプするか、自動化環境に`DOSYA_API_KEY`を渡してください。再利用可能なシークレットを`--key`の直後に指定しないでください。シェルの履歴やプロセス一覧に露出する可能性があります。

## このCLI用のキーを作成する

[プロフィール → API（APIキー）](https://app.dosya.dev/profile/api)を開き、**API：APIキーを作成**を選択して、このマシンまたは自動化ジョブ用の名前を付けてください。実行するコマンドに必要な最小限の権限を選んでください。

- **読み取り専用**は一覧表示とダウンロードができますが、アップロード、移動、削除はできません。
- **アップロードのみ**はファイルを追加できますが、保存済みファイルの一覧表示やダウンロードはできません。
- **フルアクセス**はワークスペースのロール権限の範囲内で、コンテンツを読み取り変更するコマンドに対応します。

CLIはRESTエンドポイントを呼び出すため、**プロトコル**で**REST API**を含めてください。ジョブに適している場合は、ワークスペースの固定、IP範囲、利用可能時間、利用制限、有効期限を追加してください。一度だけ表示される完全なトークンを保存してください。その後、キーの一覧にはプレフィックスだけが表示されます。

<figure class="help-screenshot"><a class="workflow-map-link" href="/screenshots/cli-authenticate-workflow-map-2026-10-14.webp" data-light-href="/screenshots/cli-authenticate-workflow-map-2026-10-14.webp" data-dark-href="/screenshots/cli-authenticate-workflow-map-2026-10-14-dark.webp"><picture class="workflow-map"><source data-theme-source="dark" media="not all" srcset="/screenshots/cli-authenticate-workflow-map-2026-10-14-dark.webp" type="image/webp" /><img src="/screenshots/cli-authenticate-workflow-map-2026-10-14.webp" alt="非表示の入力欄、標準入力、環境シークレットを使うdosya CLIの認証方法と、その後の識別情報の確認。" width="1200" height="675" loading="lazy" decoding="async" /></picture></a><figcaption>環境に合う認証情報の取得元を選び、`dosya whoami`で確認し、名前付きのAPIキーレコードから無効化できるようにしてください。<a class="workflow-map-full" href="/screenshots/cli-authenticate-workflow-map-2026-10-14.webp" data-light-href="/screenshots/cli-authenticate-workflow-map-2026-10-14.webp" data-dark-href="/screenshots/cli-authenticate-workflow-map-2026-10-14-dark.webp">スクリーンショットを原寸で開く</a>。</figcaption></figure>

## 手順

対話式コマンドを実行し、入力内容が表示されないプロンプトが現れたらキーを貼り付けてください。

```bash
dosya auth login
dosya whoami
```

サインインに成功すると`Authenticated as NAME (EMAIL)`が表示されます。続いて`dosya whoami`はアカウント名、メールアドレス、ユーザーID、ワークスペース数を表示し、`dosya whoami --json`はスクリプト用のアカウントオブジェクトを出力します。

CLIはトークンとAPIベースを`~/.dosya/config.json`に保存します。`XDG_CONFIG_HOME`が設定されている場合は`$XDG_CONFIG_HOME/dosya/config.json`に保存します。Unix系システムではフォルダーはモード`0700`、ファイルは`0600`で作成されます。キーは保護されたファイル内に平文で保存されます。復元後の権限によりグループや他のユーザーが読み取れる場合、CLIは修正用の`chmod 600`コマンドと共に警告します。

## argvに露出させずにセットアップスクリプトを認証する

キーを標準入力にパイプしてください。

```bash
printf '%s\n' "$MY_KEY" | dosya auth login --key -
dosya whoami --json
```

空のパイプは`No API key on stdin.`で失敗します。`--key -`も`DOSYA_API_KEY`も指定しない非対話実行は`Cannot prompt for API key in non-interactive mode.`で失敗します。`dos_`で始まらない値はネットワークリクエストの前に拒否されます。

CIや短命のコンテナーでは、キーを環境シークレットとして渡し、ディスクへの書き込みを省いてください。

```bash
export DOSYA_API_KEY="$MY_KEY"
dosya whoami --json
```

認証情報の優先順位は`--key`、`DOSYA_API_KEY`、保存済み設定の順です。APIエンドポイントの優先順位は`DOSYA_API_BASE`、設定ファイル、`https://api.dosya.dev`の順です。想定外のアカウントや環境を調査する前に、どの取得元が優先されるか確認してください。

<figure class="help-screenshot"><a href="/screenshots/api-key-listed-2026-10-10.webp"><img src="/screenshots/api-key-listed-2026-10-10.webp" alt="CLIのインストールごとに識別して無効化できる、別々の名前付き認証情報を表示するdosyaのProfileのAPIキー一覧。" width="1160" height="750" loading="lazy" decoding="async" /></a><figcaption>各CLI認証情報にはマシンやジョブに合わせた名前を付けてください。無関係な連携を変更せずに正しいキーを無効化できます。<a href="/screenshots/api-key-listed-2026-10-10.webp">スクリーンショットを原寸で開く</a>。</figcaption></figure>

## よくある認証の失敗を解決する

| CLI出力 | 対処方法 |
| --- | --- |
| `Authentication failed: invalid API key.` | 一度だけ表示される完全なトークンをコピーしてください。元の値を取得できない場合は新しいキーを作成してください。 |
| `Not authenticated. Run: dosya auth login` | `DOSYA_API_KEY`を指定するか、サインインして認証情報を保存してください。 |
| `Authentication failed. Run 'dosya auth login' to re-authenticate.` | サーバーが401を返しました。有効期限や無効化を確認し、認証情報を更新してください。 |
| `Permission denied. You don't have access to this resource (403).` | キーは有効ですが、スコープ、プロトコル、接続元の条件、ワークスペースの固定、または現在のロールによって操作が拒否されました。 |
| ローカルでは使えるキーがCIでは使えない | 注入されたキー、`DOSYA_API_BASE`、接続元のIP許可リスト、利用可能時間のタイムゾーン、選択したワークスペースのメンバーシップを比較してください。 |

終了コード**3**は認証の失敗、**5**は有効な認証情報への権限拒否、**4**はネットワークの失敗、**2**はCLIの使い方が無効であることを示します。自動処理では終了コード5に対して繰り返しサインインし直さないでください。

## サインアウトまたはキーを無効化する

`dosya auth logout`はローカルの設定ファイルのみを削除します。APIキーは有効期限が切れるか無効化されるまで、他の場所では引き続き使えます。

```bash
dosya auth logout
```

サーバーに保存されたキーを破棄してからローカルファイルを消去するには、次を実行してください。

```bash
dosya auth logout --revoke
```

サーバー側の無効化は元に戻せません。キーを削除し、キャッシュの無効化を要求します。キャッシュが消去されるか期限切れになるまで、キャッシュ済みの認証が受け入れられる場合があります。アクセスが遮断されたと判断する前に、古いクライアントを停止し、拒否されることを確認してください。無効化に失敗した場合、コマンドを再試行できるようCLIはローカルの認証情報を保持します。401は保存済みキーがすでに無効であることを示すため、CLIは安全に消去します。環境変数のみの`DOSYA_API_KEY`はサインアウトでは管理されません。その認証情報は**プロフィール → API（APIキー）**から無効化してください。

## 確認できる結果

`dosya whoami`はキーを表示せずに目的のアカウントを識別します。認証情報の取得元とエンドポイントが明確になり、保存ファイルを使う場合はオーナーのみが読み取れます。このCLIの使用を終了するときに、キーを個別に無効化できます。

## 関連ガイド

- [dosya CLIをインストール](/developers/cli-install)
- [CLIの標準ワークスペースを選択](/developers/cli-workspace)
- [APIキーの権限を選択](/developers/api-key-scopes)
