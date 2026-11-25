---
{
  "articleId": "hc-rclone-transfer-filters",
  "locale": "ja",
  "revision": 1,
  "title": "rcloneの転送でファイルをフィルターする",
  "summary": "rcloneのルールでファイルを除外し、選択されたパスを確認して、dosya WebDAVへのコピーをドライランで確認し、意図しない同期削除を避けてバイトを検証します。",
  "category": "integrations",
  "articleSlug": "rclone-transfer-filters",
  "status": "published",
  "lastReviewed": "2026-11-08",
  "verification": "2026-10-14にローカルリポジトリの実装とテストを基に確認しました。ローカルの根拠：src/pages/developer/rclone.astro；apps/web/src/components/api-keys/create-key-dialog.tsx；apps/web/src/pages/integrations/webdav.tsx；apps/api/src/pages/webdav/[...path].ts；apps/api/src/lib/webdav/methods/put.ts；apps/api/src/lib/webdav/methods/get.ts；apps/api/src/lib/webdav/methods/delete.ts；apps/api/src/lib/versioned-write.ts。公式参照： https://rclone.org/filtering/; https://rclone.org/webdav/; https://rclone.org/commands/rclone_copy/; https://rclone.org/commands/rclone_sync/; https://rclone.org/commands/rclone_check/; https://rclone.org/docs/; https://rclone.org/commands/rclone_obscure/。外部コマンドは実装に基づき、記載箇所では一時的なローカルのテストデータで確認しました。本番の認証情報やリモートへの書き込みは使用していません。既存のキャプチャーは当初の検証範囲を維持しています。レビュー修正：以前の図を現行ガイドに沿った実装に基づくの手順図に置き換え、1200x675の両テーマで文字の切れと狭いページ・実物大の動作を確認しました。図はコマンドの段階を示し、架空のアプリ画面ではありません。",
  "related": [
    "hc-rclone-copy",
    "hc-rclone-download"
  ],
  "keywords": [
    "rclone 転送 ファイル 除外",
    "rclone filter-from フィルターファイル",
    "包含 除外 ルール",
    "WebDAV アップロード"
  ],
  "sourceRevision": 5,
  "sourceHash": "fb0cff1d62ccf508cad476e232637e5ed5872e6b9f7afcbfc24a87d928e86b4e"
}
---
rcloneのフィルターを使うと、バックアップファイル、一時フォルダー、不要な拡張子を転送から除外できます。まず選択されたパスを一覧表示し、同じルールで**copy**をプレビューしてください。フィルターはクライアントのコマンドの対象を絞りますが、盗まれたdosyaの認証情報でアクセスできる範囲は制限しません。

<figure class="help-screenshot"><a class="process-diagram-link" href="/screenshots/rclone-transfer-filters-help-workflow-2026-10-14.webp" data-light-href="/screenshots/rclone-transfer-filters-help-workflow-2026-10-14.webp" data-dark-href="/screenshots/rclone-transfer-filters-help-workflow-2026-10-14-dark.webp"><picture class="process-diagram"><source data-theme-source="dark" media="not all" srcset="/screenshots/rclone-transfer-filters-help-workflow-2026-10-14-dark.webp" type="image/webp" /><img src="/screenshots/rclone-transfer-filters-help-workflow-2026-10-14.webp" alt="手順図：transfer.rulesで選択されたパスを一覧表示し、同じフィルター付きコピーをプレビューして実行し、選択されたコピー先のバイトを比較します。" width="1200" height="675" loading="lazy" decoding="async" /></picture></a><figcaption>手順図：transfer.rulesで選択されたパスを一覧表示し、同じフィルター付きコピーをプレビューして実行し、選択されたコピー先のバイトを比較します。<a class="process-diagram-full" href="/screenshots/rclone-transfer-filters-help-workflow-2026-10-14.webp" data-light-href="/screenshots/rclone-transfer-filters-help-workflow-2026-10-14.webp" data-dark-href="/screenshots/rclone-transfer-filters-help-workflow-2026-10-14-dark.webp">スクリーンショットを実物大で開く</a>。</figcaption></figure>

## 始める前に

この例では、`./sample-source`の**内容**を、`dosya-webdav`という名前のWebDAVリモートを通じて既存の`filter-checks`フォルダーにアップロードします。`report.pdf`、`draft.bak`、`tmp/cache.txt`、`photos/photo.jpg`を含む無害なコピー元ツリーを作成し、重要なファイルがないコピー先を選んでください。

新しいリモートを設定するには、**プロフィール → API（APIキー） → 新しいAPIキー**でキーを作成してください。**フルアクセス**を選び、対象の**ワークスペース**を選択して、**制限と有効期限 → プロトコル → 選択したもののみ**で**WebDAV**を許可します。生成した`dos_…`キー全体を保存してください。**連携 → WebDAV**でHTTPSマウントURL全体をコピーします。`rclone config`を実行し、新しい`webdav`リモート、Vendorの`other`、そのURL、Userとしてキーのオーナーのメールアドレスを選び、非表示のPassword入力欄にAPIキーを入力してください。設定は非公開にしてください。rcloneで難読化されたパスワードは元に戻せます。

通常のマウントには6つのコレクションが表示されます。`Images`のようなスマートビューではなく、`All`を通して書き込んでください。フォルダーを起点とするキーでは、選択したフォルダーの子項目が既にルートです。以下の`dosya-webdav:All/filter-checks`を`dosya-webdav:filter-checks`に置き換えてください。先に**ファイル**または`rclone mkdir`でコピー先を作成します。キーの権限とワークスペースのロールの両方でWebDAVと転送が許可されている必要があります。フルアクセスを選んでもロールの権限は広がりません。

## 手順：ファイルを除外して転送をプレビューする

1. **2つのパスを確認する。** copyの最初の引数はコピー元、2番目はファイルのコピー先です。ダウンロードする場合は順序を逆にし、空のローカルのコピー先を選んでください。この例では`sync`を使いません。
2. **選択されたコピー元ファイルを一覧表示する。** `--exclude`オプションを繰り返し指定すると、どの場所にある`.bak`ファイルも、最上位の`tmp`サブツリーも除外されます：

```sh
rclone lsf ./sample-source --recursive --files-only --exclude '*.bak' --exclude '/tmp/**'
```

サンプルツリーから`report.pdf`と`photos/photo.jpg`が表示されます。`draft.bak`と`tmp/cache.txt`は表示されません。先頭の`/`はルールを**コピー元の引数のルート**に固定します。`/tmp/**`は`photos/tmp/cache.txt`を除外しません。`**`はフォルダーの区切りを越えて一致しますが、`*`はパスの一区間内に限られます。どのプラットフォームでもパターンにはスラッシュを使ってください。意図的に`--ignore-case`を追加しない限り、大文字と小文字は区別されます。

3. **書き込まずにプレビューする。** 同じフィルターをそのまま使ってください：

```sh
rclone copy ./sample-source dosya-webdav:All/filter-checks --exclude '*.bak' --exclude '/tmp/**' --dry-run -vv
```

予定されたパスとエラーを確認してください。ドライランはコピー先への接続や一覧表示を行うことがありますが、予定されたファイルをアップロードしません。シミュレーションの転送カウンターは、バイトが到着した証拠にはなりません。予期しないファイル名が選ばれた場合はルールを修正し、一覧表示とプレビューを繰り返してください。

4. **確認済みのコピーを実行する。** `--dry-run`だけを外し、パスとルールはそのままにしてください：

```sh
rclone copy ./sample-source dosya-webdav:All/filter-checks --exclude '*.bak' --exclude '/tmp/**' --progress
```

シェルがワイルドカードをrcloneに渡すように、パターンを引用符で囲んでください。この例ではPOSIXシェルとPowerShellで一重引用符を使えます。Windowsコマンドプロンプトでは二重引用符を使ってください。フィルターの代わりに`dosya-webdav:*.pdf`を記述しないでください。

## 特定の種類を含める、または混在するルールを並べる

PDFだけを対象にするには、include系のオプションを単独で使ってください：

```sh
rclone lsf ./sample-source --recursive --files-only --include '*.pdf'
```

`--include`は最後にすべてを除外するルールを暗黙に追加します。許可する種類と例外の両方が必要な場合は、`--include`、`--exclude`、`--filter`を混在させず、filter系のオプション**だけ**を使ってください。コピー元ツリーの外に、次の内容の`transfer.rules`を作成します：

```text
# Drop private and temporary material before allowing document types.
- /private/**
- *.bak
+ *.pdf
+ *.jpg
- **
```

ルールは上から順に適用され、最初に一致したルールが優先されます。`+ *.pdf`だけではそれ以外をすべて除外できないため、最後の明示的な`- **`が必要です。行全体の`#`と`;`のコメントに対応しています。行内コメントはパターンの一部になります。手順全体で同じファイルを使ってください：

```sh
rclone lsf ./sample-source --recursive --files-only --filter-from ./transfer.rules
rclone copy ./sample-source dosya-webdav:All/filter-checks --filter-from ./transfer.rules --dry-run -vv --dump filters
rclone copy ./sample-source dosya-webdav:All/filter-checks --filter-from ./transfer.rules --progress
rclone check ./sample-source dosya-webdav:All/filter-checks --filter-from ./transfer.rules --one-way --download
```

サンプルツリーでは、このルールファイルは`report.pdf`と`photos/photo.jpg`を選択します。`check --download`はバイトを読み取って比較し、ダウンロードの許容量を消費します。`--one-way`はコピー先に余分なファイルがないことを要求せず、コピー元で選択されたファイルを確認します。終了ステータスが0で、候補一覧が期待どおりであり、バイトの確認が成功すれば、このフィルター付きコピーの結果を確認できます。0以外の場合は調査が必要です。

## 期待される結果と削除のリスク

確認済みのルールで選ばれたファイルだけがコピーされます。除外されたローカルファイルはコンピューターに残り、通常の**copy**はコピー先だけにあるオブジェクトを削除しません。rcloneが転送を必要と判断した場合、コピー先の同名ファイルは置き換えられることがあります。dosyaは新しいファイルバージョンを書き込みますが、履歴の保持には期限があり、永続的な復元は保証されません。

コマンドを**sync**に変更すると、選択範囲内のコピー先ファイルはコピー元に合わせるために削除される場合があります。通常、除外されたコピー先パスは同期による削除から保護されます。`--delete-excluded`はその保護を解除し、フィルターで隠したファイル自体を削除する場合があります。`rclone purge`はフィルターを無視します。このテストの後片付けを簡単にするために、どちらも使わないでください。リモートで削除すると対象のファイルはゴミ箱に移動し、共有リンクは失効します。ローカルのコピー先で削除した場合はdosyaのゴミ箱から復元できません。

## トラブルシューティング

**何も選択されない場合。** ルートからの相対パスのスラッシュ、ファイル名の大文字と小文字、ファイル（`/photos/**`）ではなく誤ってフォルダー（`/photos/`）だけに一致していないか確認してください。`--dump filters -vv`には適用されたルールが表示されます。パターンの問題を調べている間は転送方向を変えないでください。

**例外が無視される場合。** フィルターファイルで、より広い包含ルールの前に除外ルールを置いてください。フィルターの種類を混在させると、コマンドライン上の見た目の順序は維持されません。コマンドを1つの`--filter-from`ファイルに変換してください。

**403、Locked、または容量制限による拒否の場合。** フィルターではロールやキーの制限、ロックされたコピー先、ブロックされた拡張子、ストレージの許容量を回避できません。WebDAVアップロードにはContent-Lengthと既存の親フォルダーが必要です。429の場合はRetry-Afterに従い、クライアントの並行数を減らしてください。ダウンロード時に複数のGET範囲ストリームを使う場合は、`--transfers 1`に加えて`--multi-thread-streams 0`も必要な場合があります。

## 関連ガイド

- [dosyaのrcloneリモートを設定する](/integrations/rclone)
- [copyとsyncの削除の違いを理解する](/integrations/rclone-copy-vs-sync)
- [公式rcloneフィルタールール](https://rclone.org/filtering/)
