---
{
  "articleId": "hc-rclone-download",
  "locale": "ja",
  "revision": 1,
  "title": "rcloneでファイルをダウンロードする",
  "summary": "読み取り専用のrclone WebDAVリモートを使ってクラウドのファイルをダウンロードします。パスをプレビューし、ローカルでの競合に対処して、ファイルの内容を検証します。",
  "category": "integrations",
  "articleSlug": "rclone-download",
  "status": "published",
  "lastReviewed": "2026-11-08",
  "verification": "2026-10-14にコードを確認：apps/api/src/lib/webdav/auth.ts、apps/api/src/pages/webdav/[...path].ts、apps/api/src/lib/webdav/views.ts、apps/api/src/lib/webdav/methods/get.ts、apps/api/src/lib/webdav/methods/get.conditional.unit.test.ts、apps/api/src/lib/webdav/methods/get.ancestor-lock.unit.test.ts、apps/api/src/lib/webdav/xml.ts、apps/api/src/lib/usage/plan-limits.ts、apps/api/src/lib/plans.ts、apps/web/src/pages/integrations/webdav.tsx、apps/web/src/components/api-keys/create-key-dialog.tsx、src/pages/developer/rclone.astro。公式資料を確認：https://rclone.org/webdav/; https://rclone.org/commands/rclone_copy/; https://rclone.org/commands/rclone_check/; https://rclone.org/local/; https://rclone.org/docs/; https://rclone.org/commands/rclone_obscure/。無関係なCyberduck画像を削除し、2026-10-11の実際のrclone-download-completeスクリーンショットと、hc-rclone-copy履歴で検証した元バイトの確認結果を再利用しました。手順図は維持し、新しいチェックとフラグはドキュメントのみで、本番ではなくローカルのテストデータで安全に実行しました。リポジトリをローカルで確認し、本番の認証情報を使わずにコマンドを確認しました。レビュー修正：GETごとの使用スロット取得をapps/api/src/lib/webdav/methods/get.tsで確認し、並列ファイルとファイルごとの範囲ストリームをhttps://rclone.org/docs/#multi-thread-streams-intと#multi-thread-cutoff-sizesuffixで確認しました。逐次ダウンロードコマンドのフラグ解析と内容は、本番リモートではなく一時的なローカルのテストデータで検証しました。",
  "related": [
    "hc-webdav-connect",
    "hc-api-key-protocols"
  ],
  "keywords": [
    "rclone クラウドストレージ ファイル ダウンロード",
    "rclone WebDAV ダウンロード",
    "リモートからローカルへコピー",
    "rclone check 検証",
    "読み取り専用APIキー",
    "ファイル ダウンロード"
  ],
  "sourceRevision": 6,
  "sourceHash": "43ee537b264f63e493d012306cf6ac020ebf0f3cbbe76e612dfa975612ba844a"
}
---
rcloneでdosyaのクラウドストレージからファイルをダウンロードするには、リモートパスを先に、ローカルフォルダーを後に指定してください。この例では`All/rclone-checks`の内容を`./sample-download`に取得し、クラウド上の元ファイルはそのまま残します：

```sh
rclone copy dosya-webdav:All/rclone-checks ./sample-download --progress
```

新しいローカルの保存先を用意してください。自分のファイルで実行する前に、以下の設定とプレビューを確認してください。

<figure class="help-screenshot"><a class="workflow-map-link" href="/screenshots/rclone-download-workflow-map-2026-10-14.webp" data-light-href="/screenshots/rclone-download-workflow-map-2026-10-14.webp" data-dark-href="/screenshots/rclone-download-workflow-map-2026-10-14-dark.webp"><picture class="workflow-map"><source data-theme-source="dark" media="not all" srcset="/screenshots/rclone-download-workflow-map-2026-10-14-dark.webp" type="image/webp" /><img src="/screenshots/rclone-download-workflow-map-2026-10-14.webp" alt="「rcloneでファイルをダウンロードする」の手順図。リモートから空のローカルフォルダーにコピーし、ローカルファイルがリモートで選択した内容と一致することを確認します。" width="1200" height="675" loading="lazy" decoding="async" /></picture></a><figcaption>「rcloneでファイルをダウンロードする」の手順図。リモートから空のローカルフォルダーにコピーし、ローカルファイルがリモートで選択した内容と一致することを確認します。<a class="workflow-map-full" href="/screenshots/rclone-download-workflow-map-2026-10-14.webp" data-light-href="/screenshots/rclone-download-workflow-map-2026-10-14.webp" data-dark-href="/screenshots/rclone-download-workflow-map-2026-10-14-dark.webp">スクリーンショットを原寸で開く</a>。</figcaption></figure>

## 読み取り専用WebDAVリモートを準備する

[公式ダウンロードページ](https://rclone.org/downloads/)からrcloneをインストールし、`rclone version`を実行してください。dosyaでキーのオーナーのアカウントにサインインし、ファイルがあるワークスペースを選択してください。アカウントにはファイルへのアクセス権限とダウンロード権限が必要で、ロールでWebDAVが許可されている必要があります。

[プロフィール→API キー](https://app.dosya.dev/profile/api)で**API：APIキーを作成**を選択し、このダウンロード用に**読み取り専用**を選び、**制限と有効期限 → プロトコル**で**WebDAV**を許可してください。アクセス可能なワークスペースとフォルダーの範囲を確認し、**キーを生成**の後でキー全体を保存してください。**アップロードのみ**の認証情報では読み取りが拒否されます。選択したワークスペースの**連携 → WebDAV**で、**エンドポイントと認証情報**にあるHTTPSアドレス全体を、マウントパスと末尾のスラッシュを含めてコピーしてください。

`rclone config`を実行し、`dosya-webdav`という名前のリモートを作成して、次のように入力してください：

| 設定 | 値 |
| --- | --- |
| Storage | `webdav` |
| URL | コピーしたワークスペースのWebDAVマウントアドレス |
| Vendor | `other` |
| User | APIキーのオーナーのメールアドレス |
| Password | 非表示のパスワード入力画面でAPIキー全体を入力 |
| Bearer token | 空欄 |
| Advanced configuration | この設定ではNo |
| Keep remote | Yes |

これらの設定は[公式WebDAVバックエンドリファレンス](https://rclone.org/webdav/)に記載されています。設定ファイルを保護し、プロセスの引数に認証情報を含めないでください。パスワードの難読化は元に戻せます。[rclone obscure](https://rclone.org/commands/rclone_obscure/)を参照してください。

## 手順：正しいコピー元を探してプレビューする

```sh
rclone listremotes
rclone lsf dosya-webdav:
rclone lsf dosya-webdav:All/rclone-checks --recursive
rclone copy dosya-webdav:All/rclone-checks ./sample-download --dry-run --progress
```

読み取り可能な既存のクラウドフォルダーに置き換えてください。通常の接続では**All**、**Documents**、**Videos**、**Images**、**Shared**、**Deleted**が一覧表示され、`All/`で現在のワークスペースのツリーにアクセスできます。アンカー付きキーでは許可されたフォルダーの子項目が直接表示されるため、代わりに`dosya-webdav:rclone-checks`が正しいコピー元となる場合があります。キーが`rclone-checks`自体に固定されている場合は`dosya-webdav:`を使ってください。すべてのアドレスに`All/`を追加するのではなく、ルートの一覧を確認してください。

プレビューでは実際の転送は行われません。名前とリモートからローカルへの方向を確認し、`--dry-run`を外してコピーを再実行してください。スペースを含むローカルパスは引用符で囲む必要があります。相対ローカルパスはターミナルの現在のフォルダーを基準に解決されます。保存先フォルダーがなければ作成され、`rclone-checks`という階層を追加せずにコピー元フォルダーの内容が保存されます。これらのパスの規則は[rclone copy](https://rclone.org/commands/rclone_copy/)に記載されています。

<figure class="help-screenshot">
  <a href="/screenshots/rclone-download-complete-2026-10-11.webp"><img src="/screenshots/rclone-download-complete-2026-10-11.webp" alt="rclone-checksサンプルをダウンロードするターミナルの画面。sample-downloadへの2件の転送が完了し、コマンドは正常に終了しています。" width="2360" height="1000" loading="lazy" decoding="async" /></a>
  <figcaption>ネイティブターミナルでの検証：rcloneが<strong>All/rclone-checks</strong>内の2件のファイルを別の<strong>sample-download</strong>フォルダーにダウンロードし、終了コード0で終了します。<a href="/screenshots/rclone-download-complete-2026-10-11.webp">スクリーンショットを原寸で開く</a>。</figcaption>
</figure>

この実際の画面では、分離されたdosyaワークスペースのテストデータに対して**macOS上のrclone 1.75.2**を使用しています。ダウンロードした2件のファイルは元のバイトと照合しました。実際のワークスペースアドレスと選択するファイル名は異なります。この画面は本番での転送やすべてのOSでの動作を検証したものではありません。

## 既存のローカルファイルと中断されたダウンロード

`copy`は保存先にしか存在しないローカルファイルを保持しますが、同じ相対パスにある異なるファイルは置き換えられることがあります。競合を避けるには空のフォルダーを選んでください。既存のフォルダーに意図的に追加ダウンロードする場合、`--ignore-existing`は既存のパスをスキップします。同名の古いファイルや不完全なファイルもスキップするため、整合性の確認にはなりません。このフラグはrcloneの[コピーオプション](https://rclone.org/docs/#ignore-existing)に記載されています。

rcloneは標準で一時ファイルを経由してダウンロードし、完了時に名前を変更します。`--inplace`はこの動作を変更し、保存先ファイルが途中までしか書き込まれない場合があります。中断後は正常に取得したローカルファイルを残し、確認済みのコピーを再実行してください。rcloneは変更がないと判断した項目をスキップできますが、途中までダウンロードしたファイルが次の実行で同じバイト位置から再開されるとは限りません。特に比較用メタデータが限られる場合は、再試行後に結果を確認してください。[rcloneのローカルバックエンド](https://rclone.org/local/)と[インプレース転送オプション](https://rclone.org/docs/#inplace)を参照してください。

dosya WebDAVはバイト範囲取得への対応を通知し、**1リクエストにつき1つのバイト範囲**を返します。有効な範囲には`Content-Range`とともに**206**を返し、満たせない範囲には**416**を返します。範囲リクエストを含む各ストリーミングGETは、それぞれ使用スロットを占有します。範囲取得への対応は、クライアントが途中のファイルを再開できることを保証するものではありません。

rcloneは通常**4件のファイルを同時に**転送します。これとは別に、リモートからローカルへのファイルが標準のしきい値である**256 MiB**を超える場合、**4つの範囲ストリームを同時に**使うことがあります。`--transfers 1`だけを設定すると並列ファイル数は制限されますが、1件の大きなファイルが1スロットの利用枠を超える場合があります。両方の同時実行設定を使って確認済みのダウンロードを再試行してください：

```sh
rclone copy dosya-webdav:All/rclone-checks ./sample-download --progress --transfers 1 --multi-thread-streams 0
```

`--multi-thread-streams 0`は各ファイル内の複数ストリームを無効にします。[並列ファイル数の設定](https://rclone.org/docs/#transfers-int)と[マルチスレッド設定](https://rclone.org/docs/#multi-thread-streams-int)は異なる種類の同時実行を制御します。どちらも日次送信量やリクエスト頻度の制限を解除しません。再試行する前に、HTTP **429**の再試行に関する指示があれば従ってください。

## ダウンロードしたバイトを検証する

コピー直後に完了サマリーと終了ステータスを確認してください。macOS/Linuxでは`echo $?`、PowerShellでは`$LASTEXITCODE`を使います。rcloneはファイルを転送する必要がなかった場合も含め、エラーが残っていなければ**0**を返します。0以外が返された場合は、それ以前のエラーを確認してください。[終了コードのリファレンス](https://rclone.org/docs/#exit-code)に分類が記載されています。

ダウンロードしたフォルダーを一覧表示し、名前と容量をリモートで選択した内容と比較して、代表的なファイルを開いてください。バックエンドが互換性のあるハッシュを公開していることに依存しない、より詳細な確認方法は次のとおりです：

```sh
rclone check dosya-webdav:All/rclone-checks ./sample-download --download --one-way
```

この操作はリモートのデータを再度読み取り、ローカルのデータと比較します。どちらも変更しません。`--one-way`はローカルにのみある余分なファイルを無視します。不一致やファイルの欠落に関する報告の読み方は[rclone checkリファレンス](https://rclone.org/commands/rclone_check/)を参照してください。フォルダー全体を取得する場合は、成功件数だけでなく、想定したファイルを確認してください。

`other`ベンダーを使う場合、通常のWebDAVではrcloneのハッシュと更新日時の比較機能をすべて利用できません。dosyaは利用可能な場合にファイルの日付、ETag、保存済みのSHA-256プロパティを返しますが、汎用クライアントがそれらをバイト単位の比較に使うことは保証されません。この設定ではUnixの所有権、権限、拡張属性、元のメタデータ全体は保証されません。

## 送信量、権限による失敗、クラウドに残る内容

ダウンロードしてもdosyaのコピー元ファイル、共有設定、バージョン履歴はそのまま残ります。独立したローカルコピーが作成され、後でクラウドへのアクセスが取り消されてもパソコンに残ります。アカウントのアクセス権を取り消しても、ダウンロード済みファイルは消去されません。

各WebDAV GETは、ストリーミング開始前にリクエストされた本文容量を適用される送信量の利用枠に計上します。範囲リクエストは要求した長さで計上されます。HEADと変更なしを示す条件付きレスポンスでは本文の送信量は計上されません。繰り返しのダウンロードと`check --download`は追加の利用枠を消費し、中断しても返還されるとは限りません。組み込みの無料プランのフォールバックは**日次100 GiB**で、実際の上限は有効なプランカタログと、より厳しいキーやロールの制限によって決まります。プロトコル通信にはプランによるリクエスト数や同時実行数の上限は適用されませんが、キーやロールに明示された制限は引き続き適用されます。

| サーバーの応答 | 再試行前の対処 |
| --- | --- |
| `Unauthorized` (401) | キーのオーナーのメールアドレス、キー全体、有効期限、取り消しの有無を確認してください。 |
| `API key scope 'upload' cannot download files` (403) | アップロード専用の認証情報を読み取り可能なものに置き換えてください。 |
| `Download not allowed` (403) | ワークスペースの管理者にダウンロード権限の確認を依頼してください。 |
| `Resource not found` (404) | リモートのルート、パス、フォルダーの範囲、このメンバーシップで項目を表示できるかを確認してください。 |
| `Locked` (423) | 許可されたdosyaの手順でファイルまたは上位フォルダーのロックを解除してください。 |
| 使用量による拒否 (429) | `Retry-After`がある場合は従い、送信量、リクエスト、転送の制限を確認してください。 |

検証が完了するまで、ダウンロードしたフォルダーと元のクラウドの一覧を保持してください。読み取りの失敗を解決するためだけに`move`や`sync`を代わりに使わないでください。これらのコマンドは削除への影響が異なります。

## 期待される結果

選択したリモートファイルがsample-download内で読み取れ、想定した内容と一致します。元のワークスペースフォルダーは残り、コピーによってクラウドファイルやローカルにのみある余分なファイルは削除されていません。

## 関連ガイド

- [rclone WebDAVを設定する](/integrations/rclone)
- [コピーと同期を選ぶ](/integrations/rclone-copy-vs-sync)
