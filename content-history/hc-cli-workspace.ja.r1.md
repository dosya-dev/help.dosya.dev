---
{
  "articleId": "hc-cli-workspace",
  "locale": "ja",
  "revision": 1,
  "title": "dosya CLIのワークスペースを選択して確認する",
  "summary": "ワークスペースIDを一覧表示し、CLIの既定値を設定または上書きして、パスの優先順位とアップロード、移動、削除前の転送先の確認方法を理解します。",
  "category": "developers",
  "articleSlug": "cli-workspace",
  "status": "published",
  "lastReviewed": "2026-11-08",
  "verification": "2026-10-14に原文を確認しました。apps/cli/src/commands/workspace.ts、apps/cli/src/commands/config-cmd.ts、apps/cli/src/commands/ls.ts、apps/cli/src/resolver.ts、apps/cli/src/config.ts、apps/cli/tests/integration/workspace.test.ts、apps/cli/tests/unit/resolver.test.ts、apps/cli/README.mdでワークスペースのlist/useコマンド、保存設定、解決の優先順位、パス構文、一覧表示の動作、コンテキストがない場合の正確なエラーを確認しました。ローカルリポジトリの証拠のみで、本番環境へのリクエストは送信していません。",
  "related": [
    "hc-cli-auth",
    "hc-cli-review-config",
    "hc-switch-workspaces"
  ],
  "keywords": [
    "dosya CLI ワークスペース",
    "dosya workspace use 設定",
    "default_workspace 設定",
    "CLI ワークスペースID",
    "ワークスペース パス プレフィックス"
  ],
  "sourceRevision": 6,
  "sourceHash": "d1d9ad2bead972d9288e9eaa5436c36df992726feb96d6e914ebae239fe50b38"
}
---
CLIのほとんどのパスはワークスペースを基準にします。通常のコマンド用に既定値を設定するか、1回だけ上書きするには`--workspace`を指定してください。参照自体でワークスペースを指定する必要がある場合は、パスの先頭に`ws_ID:`を付けてください。アップロード、移動、コピー、削除の前に、使用されるコンテキストを確認してください。

## 手順

まず認証し、認証情報から見えるすべてのワークスペースを一覧表示してください。

```bash
dosya workspace list
```

表には**ID**、**NAME**、**STORAGE**が表示されます。`ws_`で始まる値を使用してください。表示名はワークスペースの識別子として使用できません。スクリプトでは、`dosya workspace list --json`が`workspaces`配列を含むサーバーの応答を返します。

ワークスペースに固定されたAPIキーからは、そのワークスペースだけが見えます。アカウント全体のキーでも、オーナーがメンバーであるワークスペースだけが見えます。目的の行がない場合は、既定値を設定する前にAPIキーの**アクセス範囲**、現在のメンバーシップ、エンドポイントを確認してください。

<figure class="help-screenshot"><a class="workflow-map-link" href="/screenshots/cli-workspace-workflow-map-2026-10-14.webp" data-light-href="/screenshots/cli-workspace-workflow-map-2026-10-14.webp" data-dark-href="/screenshots/cli-workspace-workflow-map-2026-10-14-dark.webp"><picture class="workflow-map"><source data-theme-source="dark" media="not all" srcset="/screenshots/cli-workspace-workflow-map-2026-10-14-dark.webp" type="image/webp" /><img src="/screenshots/cli-workspace-workflow-map-2026-10-14.webp" alt="IDの一覧表示から既定値または単一コマンドのコンテキストを選び、転送先を安全に確認するdosya CLIの手順。" width="1200" height="675" loading="lazy" decoding="async" /></picture></a><figcaption>表示されたワークスペースIDをコピーし、コマンドでの指定方法を選び、データを書き込む前に既知のフォルダーを比較してください。<a class="workflow-map-full" href="/screenshots/cli-workspace-workflow-map-2026-10-14.webp" data-light-href="/screenshots/cli-workspace-workflow-map-2026-10-14.webp" data-dark-href="/screenshots/cli-workspace-workflow-map-2026-10-14-dark.webp">スクリーンショットを原寸大で開く</a>。</figcaption></figure>

## 既定値を設定して確認する

選択したIDを保存してください。

```bash
dosya workspace use ws_REPLACE_ME
dosya config get default_workspace
dosya ls
```

`workspace use`はCLIの設定に`default_workspace`を書き込み、`Default workspace set to …`を表示します。APIには接続せず、IDの存在も検証しません。続く`dosya ls`で確認してください。既知のルートフォルダーまたはファイルを、ウェブアプリの同じワークスペースと比較します。

`dosya config path`で使用中の設定ファイルの場所を確認してください。通常は`~/.dosya/config.json`または`$XDG_CONFIG_HOME/dosya/config.json`です。再度サインインすると認証情報がこのファイルに統合され、既定のワークスペースは保持されます。

## 既定値を明示的に上書きする

パスを扱うコマンドでは、ワークスペースは次の順に優先されます。

1. 参照に明示された`ws_ID:path/to/item`プレフィックス。
2. コマンドの`--workspace ws_ID`または`-w ws_ID`。
3. 保存された`default_workspace`。

例：

```bash
# Uses the saved default.
dosya info reports/q3.pdf

# Overrides the default for this command.
dosya info reports/q3.pdf --workspace ws_OTHER

# The prefix belongs to the reference and wins over --workspace.
dosya info ws_EXPLICIT:reports/q3.pdf --workspace ws_OTHER
```

`file_…`のようなファイルIDはグローバルに指定でき、検索にワークスペースは不要です。ワークスペースを必要とするコマンドで使うフォルダーIDや名前には、コンテキストが必要な場合があります。パスにコンテキストがない場合、次のエラーが表示されます。`No workspace for "PATH". Use ws_id:path, --workspace <id>, or set a default workspace.`

`dosya ls`には独自の位置引数形式があります。`dosya ls ws_ID`は`--workspace`と保存された既定値より先に最初の引数を選びます。競合する値を確認する必要がないよう、1つのコマンドにつき1つのコンテキスト指定方法を使用してください。

## 書き込みや削除の前に確認する

使用予定と同じコンテキストで安全な読み取りを実行してください。

```bash
TARGET_WORKSPACE='ws_REPLACE_ME'
dosya ls --workspace "$TARGET_WORKSPACE" --json > workspace-check.json
```

`workspace_id`、既知のフォルダー名、返されたファイルIDを確認してください。その後、書き込み時に同じ`--workspace`値を指定してください。

```bash
dosya upload ./sample.txt --workspace "$TARGET_WORKSPACE" --folder fld_REPLACE_ME
```

自動化では、変更される可能性があるマシンの既定値を引き継ぐより、明示的な`--workspace`または`ws_ID:`プレフィックスの方が確認しやすくなります。既定値の変更は以降のパスを使うコマンドに影響しますが、既存ファイルの移動やウェブアプリのアクティブなワークスペースの変更は行いません。

<figure class="help-screenshot"><a href="/screenshots/api-key-listed-2026-10-10.webp"><img src="/screenshots/api-key-listed-2026-10-10.webp" alt="CLIで選択したワークスペースと認証情報のアクセス範囲を比較できるdosyaのAPIキー一覧。" width="1160" height="750" loading="lazy" decoding="async" /></a><figcaption>CLIでワークスペースを指定してもAPIキーに保存されたアクセス範囲は広がりません。目的のワークスペースが表示されない、または拒否される場合は両方を確認してください。<a href="/screenshots/api-key-listed-2026-10-10.webp">スクリーンショットを原寸大で開く</a>。</figcaption></figure>

## 想定外のコンテキストを解決する

**`Workspace ID required.`** `dosya ls ws_ID`を指定するか、`--workspace ws_ID`を追加するか、`default_workspace`を設定してください。

**パスが別のワークスペースに解決される。** まず`ws_ID:`プレフィックス、次にコマンドのフラグ、最後に`dosya config get default_workspace`を確認してください。

**既定値は受け入れられたが、一覧表示できない。** `workspace use`は検証せずにテキストをローカルに保存します。`dosya workspace list`から現在のIDをコピーして再設定してください。

**ワークスペースは一覧にあるが、操作が403を返す。** 選択は成功しています。対象の操作について、キーの権限、プロトコルへのアクセス、ワークスペースのロール、フォルダーの制限、ロック、元の条件を確認してください。

**2つのワークスペースに同じファイルパスがある。** 繰り返し使うスクリプトでは`ws_ID:path`またはファイルIDを使用してください。フォルダー名やファイル名だけではアカウント全体で識別できません。

## 期待される結果

安全な一覧表示とウェブアプリで、同じワークスペースと既知のコンテンツを確認できます。以降のコマンドは目的のワークスペースを明示的に指定するか、確認済みの既定値を引き継ぎます。曖昧な表示名での検索は行いません。

## 関連ガイド

- [CLIを認証する](/developers/cli-authenticate)
- [CLIのエンドポイントと設定を確認する](/developers/cli-review-config)
- [ウェブアプリでワークスペースを切り替える](/account/switch-workspaces)