---
{
  "articleId": "hc-rclone-copy-vs-sync",
  "locale": "ja",
  "revision": 1,
  "title": "rcloneのcopyとsyncを使い分ける",
  "summary": "rcloneのcopyとsyncを比較し、転送先の削除を事前確認します。dosyaのバージョンとゴミ箱の保持期間を理解し、完了した操作を確認します。",
  "category": "integrations",
  "articleSlug": "rclone-copy-vs-sync",
  "status": "published",
  "lastReviewed": "2026-11-08",
  "verification": "2026-10-14に原文を確認：src/pages/developer/rclone.astro; apps/api/src/lib/webdav/auth.ts; apps/api/src/pages/webdav/[...path].ts; apps/api/src/lib/webdav/views.ts; apps/api/src/lib/webdav/methods/put.ts; apps/api/src/lib/webdav/methods/delete.ts; apps/api/src/lib/webdav/methods/delete.subtree-authz.unit.test.ts; apps/api/src/lib/webdav/methods/delete.ancestor-lock.unit.test.ts; apps/api/src/lib/versioned-write.ts; apps/api/src/pages/api/internal/files/trim-versions.ts; apps/api/src/pages/api/internal/files/purge-trash.ts; apps/api/src/lib/files/purge.ts; apps/api/src/lib/usage/plan-limits.ts; apps/cron/src/index.ts。公式資料：https://rclone.org/commands/rclone_copy/; https://rclone.org/commands/rclone_sync/; https://rclone.org/commands/rclone_check/; https://rclone.org/webdav/; https://rclone.org/docs/。2026-10-11時点のrclone-copyの履歴はコピー時の保持のみを検証し、リモート同期による削除は検証していません。正確なcopyとsyncの比較図を残し、マーケティング用の概要図を削除しました。例はローカルファイルで安全に確認し、本番環境で同期を実行していません。ローカルリポジトリを確認し、本番の認証情報を使わずにコマンドを確認しました。",
  "related": [
    "hc-rclone-copy",
    "hc-rclone-download"
  ],
  "keywords": [
    "rclone copyとsyncの比較",
    "rclone ドライラン",
    "転送先の削除",
    "WebDAV同期",
    "ファイルのバージョン",
    "ゴミ箱の保持期間",
    "クラウドストレージ"
  ],
  "sourceRevision": 5,
  "sourceHash": "7bbcabd45036e823c8d6f328c0e2f5d5d25726c9c871ea935d6f4e51de7ab0d3"
}
---
転送先にのみ存在するファイルを残す場合は`rclone copy`を選択してください。転送先を完全で信頼できる転送元のミラーにする場合に限り、`rclone sync`を選択してください。どちらも同じ相対パスにある変更済みファイルを置き換えることがあります。syncだけはさらに、転送元にない転送先のファイルを削除します。

| 操作 | ローカルからdosyaへの影響 | dosyaからローカルへの影響 |
| --- | --- | --- |
| `copy` | 選択したクラウドファイルを追加または更新し、クラウドにのみ存在するファイルを残す | ローカルファイルを追加または更新し、ローカルにのみ存在するファイルを残す |
| `sync` | 選択したクラウドの転送先を転送元に一致させ、必要に応じて削除する | 選択したローカルの転送先をクラウドの転送元に一致させ、必要に応じて削除する |

転送元は**1番目**のパス、転送先は**2番目**のパスです。これらは一方向の操作であり、双方向同期のペア設定ではありません。公式の[copy](https://rclone.org/commands/rclone_copy/)と[sync](https://rclone.org/commands/rclone_sync/)の資料を参照してください。

<figure class="help-screenshot"><a href="/screenshots/rclone-copy-vs-sync-help-workflow-2026-10-14.webp"><img src="/screenshots/rclone-copy-vs-sync-help-workflow-2026-10-14.webp" alt="「rcloneのcopyとsyncを使い分ける」の手順：コマンドを比較し、転送先だけにあるファイルを残すにはcopy、完全なミラーにはsyncを選択します。選択したコマンドは意図した削除動作を行います。" width="1200" height="675" loading="lazy" decoding="async" /></a><figcaption>「rcloneのcopyとsyncを使い分ける」の手順：コマンドを比較し、転送先だけにあるファイルを残すにはcopy、完全なミラーにはsyncを選択します。選択したコマンドは意図した削除動作を行います。<a href="/screenshots/rclone-copy-vs-sync-help-workflow-2026-10-14.webp">スクリーンショットを原寸大で開く</a>。</figcaption></figure>

## 操作を選ぶ前にリモートの動作を確認する

[rcloneのダウンロードページ](https://rclone.org/downloads/)からインストールした後、`rclone version`を実行してください。dosya WebDAVの場合は[Profile → API keys](https://app.dosya.dev/profile/api)でキーを作成し、プロトコル制限で**WebDAV**を許可してください。ミラーにするリモートの転送先には**フルアクセス**を選択してください。削除にはそのスコープが必要です。また、メンバーにはアップロード、フォルダー作成、適切な削除の権限が必要です。クラウドの転送元からローカルにダウンロードする場合は読み取り専用キーで十分です。

対象ワークスペースの**Integrations → WebDAV → Endpoint & credentials**をコピーしてください。`rclone config`で`dosya-webdav`を作成し、Storageに`webdav`、Vendorに`other`、完全なHTTPS URL、Userにキーのオーナーのメールアドレスを指定し、非表示のPassword入力欄にAPIキー全体を入力してください。Bearer tokenは空欄のままにしてリモートを保持してください。これらのオプションは[WebDAVの資料](https://rclone.org/webdav/)に記載されています。非公開の設定を共有する診断情報に含めないでください。

```sh
rclone lsf dosya-webdav:
rclone lsf dosya-webdav:All/rclone-checks --recursive
```

通常のマウントには6つのコレクションが表示されます。実際に書き込み可能なツリーには**すべて**を使用してください。フォルダーにアンカーされたキーでは、許可されたフォルダーの子項目が直接表示されます。`All/`接頭辞を外し、子項目の相対パスを使用してください。ミラーの対象は専用のサブフォルダーに限定し、接続ルート、スマートビュー、他の人のファイルがあるワークスペースを対象にしないでください。非表示またはアクセスできない転送元ファイルがあると一覧が不完全になることがあります。転送先に残すべきものがすべて含まれていることを確認してください。

## 手順：安全なサンプルを事前確認する

内容を確認したローカルの`sample-source`フォルダーと、別のテスト用転送先`rclone-checks`を使用してください。転送元フォルダーの中身が転送先に入り、転送元フォルダー自体の階層は追加されません。

```sh
rclone copy ./sample-source dosya-webdav:All/rclone-checks --dry-run --progress
rclone sync ./sample-source dosya-webdav:All/rclone-checks --dry-run --progress
```

表示されたパスと予定されるすべての削除を確認してください。ドライランには予定の合計が表示されることがありますが、実際のコピーや削除は行われていません。リモートにのみ存在するファイルを残す必要がある場合、そのフォルダーに対して2番目のプランは適切ではありません。スペースを含むパスは引用符で囲み、相対パスを使用する前にターミナルの現在のフォルダーを確認してください。

空または誤ったローカルの転送元はミラーにとって特に危険です。転送先のファイルが不要と判断されることがあります。フィルターは選択対象を変更し、`--delete-excluded`を指定するとsyncは除外された転送先項目も削除できます。原因不明の不一致を解消するために追加しないでください。rcloneは通常、エラー後の転送先の削除を避けますが、`--ignore-errors`はこの保護を変更します。詳細は[rclone sync](https://rclone.org/commands/rclone_sync/)を参照してください。

## copyを実行するか、ミラーを自分で確認して実行する

追加するテストの場合：

```sh
rclone copy ./sample-source dosya-webdav:All/rclone-checks --progress
```

正確なsyncのプレビューを確認し、転送先にのみ存在するすべての項目を削除してよい場合は、次を実行してください：

```sh
rclone sync ./sample-source dosya-webdav:All/rclone-checks --progress
```

2番目のコマンドは実際に削除を行います。このガイドが代わりに実行することはありません。検証済みの既存のdosyaスクリーンショットは、サンプルの**コピー**の成功とリモートにのみ存在するファイルの保持を示しています。syncによる削除の完了は示していません。このガイドのsync例は公式コマンドの仕様と、原文で確認したdosyaの削除動作に基づきます。

パスを逆にするとローカルフォルダーが転送先になります。例えば`rclone sync dosya-webdav:All/rclone-checks ./sample-download`は`sample-download`にのみ存在するローカルファイルを削除することがあります。コンピューターからのみ削除されたファイルはdosyaのゴミ箱から復元できません。この方向で同期する前に、独立したローカルバックアップを保持してください。

## dosyaでの置き換えと削除

rcloneが同じ実際のクラウドフォルダー内の既存ファイル名に異なる内容を送ると、WebDAVはファイルの同一性を維持し、**既存ファイルの新しいバージョン**を書き込みます。そのため`copy`は「上書きしない」という意味ではありません。Vendorが`other`の場合、rcloneのメタデータやハッシュの比較には制限があります。再転送すると判断されたファイルは、追加のバージョンを作成することがあります。

ワークスペースの履歴上限は標準で**10バージョン**です。設定された上限が正の値でない場合、件数の制限は無効になります。無料プランのオーナーの古いバージョンは**7日**後に削除対象になりますが、最新バージョンは保持されます。有料ワークスペースにも件数制限が適用されるため、置き換え履歴による無制限の復元は保証されません。オリジナルと保持されたバージョンのバイトはストレージを消費します。

WebDAVのDELETEはクラウドファイルをゴミ箱に移動し、共有リンクを失効させます。フォルダーを削除するとその配下もゴミ箱に移動します。削除権限は対象の各項目を所有しているかどうかによって異なります。ファイル、上位フォルダー、バックアップがロックされている場合、フルアクセスキーでも操作が拒否されることがあります。ゴミ箱のファイルは完全に削除されるまでストレージを消費します。

保持期限が切れる前に、**ゴミ箱**から復元可能な削除済みクラウドコンテンツを復元してください。自動的に完全削除されるまでの期間は、実質的に無料のワークスペースオーナーでは**7日**、その他のオーナーでは**30日**です。rcloneの操作者の契約ではなく、オーナーの実効プランに基づきます。完全削除するとデータと保持されたバージョンは元に戻せません。コンテンツを復元しても、失効した共有リンクが再び有効になるとは限りません。

## 進行状況バーだけでなく完了を確認する

```sh
rclone lsf dosya-webdav:All/rclone-checks --recursive
rclone check ./sample-source dosya-webdav:All/rclone-checks --download --one-way
```

一覧表示の前に、転送コマンドの終了ステータスを記録してください。POSIXシェルでは`echo $?`、PowerShellでは`$LASTEXITCODE`を使用します。終了コード**0**は未解決のエラーがないことを示しますが、必ずしも転送が行われたことを意味しません。0以外の終了コードとエラーは[rcloneの終了コード一覧](https://rclone.org/docs/#exit-code)に従って確認してください。

`check --download --one-way`はファイルを変更せず、転送元の内容をダウンロードした転送先のバイトと比較します。copy後に転送先だけに存在する余分なファイルは許容されます。sync後に両側の差異も報告する必要がある場合は`--one-way`を省いてください。[rclone check](https://rclone.org/commands/rclone_check/)を参照してください。**ファイル**でdosyaフォルダーを確認し、削除を意図した場合は**ゴミ箱**と残っているファイルの一覧も確認してください。

これらの確認はクラウドのバイトを再度読み取り、送信量を消費します。ワークスペースのストレージ、アップロード制限、キーやロールの並行数、日次送信量の利用枠も実行に適用されます。HTTP **429**が返された場合は、サーバーから再試行の指示があればそれに従い、すぐに繰り返すのではなく適用される制限を調べてください。

## 拒否されたミラーや途中で終わったミラーから復旧する

- **API key scope must be 'full' to delete**はキーのスコープ不足を、**Delete not allowed**はロールまたは所有権による拒否を示します。アップロードが成功しても、転送先のすべての項目を削除できるとは限りません。
- **ロック中**（423）の場合は、該当するファイルまたは上位フォルダーのロックを解除する必要があります。コマンドを繰り返しても解除できません。
- 後から失敗する前に一部の転送が完了することがあります。再試行前に現在の転送先、ゴミ箱、バージョン履歴を確認してください。非ゼロの終了コードでも、成功したアップロードはロールバックされません。
- 誤ったファイルがゴミ箱に移動された場合はジョブを停止し、復元可能なクラウド項目を速やかに復元して、置き換えられたバージョンを別途確認してください。ローカルの転送先が損なわれた場合はローカルバックアップから復旧してください。

転送先に独立して作成されたファイルがある場合はcopyを標準として使用してください。転送元の選択や転送先が変わるたびに、専用のミラーフォルダーを使用し、新たにドライランを確認してください。

## 想定される結果

copyは転送先にのみ存在する項目を残します。意図的に確認して実行したsyncは、選択した転送先からそれらを削除します。転送成功のサマリーだけで完全に復旧できると判断せず、置き換えと削除をそれぞれ確認してください。

## 関連ガイド

- [rcloneを設定してテストする](/integrations/rclone)
- [rcloneでファイルをダウンロードする](/integrations/rclone-download)
