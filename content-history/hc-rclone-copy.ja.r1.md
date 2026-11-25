---
{
  "articleId": "hc-rclone-copy",
  "locale": "ja",
  "revision": 1,
  "title": "WebDAV経由でrcloneを使ってファイルをコピーする",
  "summary": "ワークスペースのAPIキーでrclone WebDAVを設定し、サンプルのコピーをプレビューしてアップロードしたファイルを確認します。ルートパスと置き換えの制限も説明します。",
  "category": "integrations",
  "articleSlug": "rclone",
  "status": "published",
  "lastReviewed": "2026-11-08",
  "verification": "2026-10-14にコードを確認：src/pages/developer/rclone.astro；apps/web/src/pages/integrations/webdav.tsx；apps/web/src/components/api-keys/create-key-dialog.tsx；apps/api/src/lib/webdav/auth.ts；apps/api/src/pages/webdav/[...path].ts；apps/api/src/lib/webdav/views.ts；apps/api/src/lib/webdav/methods/get.ts；apps/api/src/lib/webdav/methods/put.ts；apps/api/src/lib/webdav/methods/mkcol.ts；apps/api/src/lib/webdav/xml.ts；apps/api/src/lib/versioned-write.ts；apps/api/src/pages/api/internal/files/trim-versions.ts；apps/api/src/lib/usage/plan-limits.ts；apps/api/src/lib/plans.ts。公式の外部資料：https://rclone.org/webdav/；https://rclone.org/commands/rclone_copy/；https://rclone.org/commands/rclone_sync/；https://rclone.org/commands/rclone_obscure/；https://rclone.org/docs/。2026-10-11の確認結果を保持：公式rclone 1.75.2のmacOS ARM64チェックサムとネイティブ設定、HTTPSで分離した現行コードのフィクスチャ、6つのルートコレクション、56バイトの実際のアップロードとリモートにのみあるファイルの保持、元のバイトデータと一致する別途ダウンロードしたファイル、終了コード0で変更のないドライラン。スクリーンショットはそのサンプルを保持しています。コードで確認した制限と置き換えルールを追加しました。syncによる削除と本番環境は未確認です。レビューの訂正：GETごとの使用枠の取得をapps/api/src/lib/webdav/methods/get.tsで確認し、ファイルの並行処理とファイルごとの範囲ストリームをhttps://rclone.org/docs/#multi-thread-streams-intおよび#multi-thread-cutoff-sizesuffixと照合しました。直列ダウンロードコマンドのフラグ解析と内容は、本番リモートではなく一時的なローカルフィクスチャで確認しました。apps/web/src/components/rclone-import/remote-import-wizard.tsxとapps/rclone-worker/src/args.tsを読んだ後、2026-11-08に手順の違いを追加しました。サーバー側のインポートは実行していません。",
  "related": [
    "hc-webdav-connect",
    "hc-api-key",
    "hc-upload-files",
    "hc-desktop-sync-folder",
    "hc-remote-import"
  ],
  "keywords": [
    "rclone WebDAV 設定",
    "rclone copy コマンド",
    "dosya リモート",
    "WebDAV APIキー",
    "All コレクション",
    "ドライラン",
    "クラウドストレージ アップロード"
  ],
  "sourceRevision": 4,
  "sourceHash": "188ab6fdc47edb487adddce0572cfe1c636427289fa81d62eec91e319a12988e"
}
---
このガイドではコンピューター上でrcloneを実行するため、コピー中はコンピューターを使用できる状態にしておく必要があります。別のクラウドからdosyaのサーバー上でコピーする場合は、[別のクラウドからインポート](/integrations/remote-import)を使ってください。

**WebDAV**、コピーしたワークスペースのHTTPSアドレス、アカウントのメールアドレス、APIキーを使ってrcloneリモートを作成します。通常のワークスペース接続では、最初のサンプルを**All**またはその下のフォルダーに送ってください。`--dry-run`でプレビューし、`copy`を実行してから、転送先と別途ダウンロードしたコピーを確認してください。

## 始める前に

- [公式ダウンロードページ](https://rclone.org/downloads/)からOSに対応するrcloneをインストールし、ターミナルで`rclone version`が実行できることを確認してください。この手順はmacOSのバージョン1.75.2で確認しました。プロンプトはバージョンによって異なる場合があります。
- dosyaにサインインし、目的のワークスペースを選択してください。ロールでWebDAVと実行予定の操作が許可されている必要があります。
- `sample-source`という名前のローカルフォルダーを用意し、安全で中身があり、他と重ならない名前のサンプルファイルを1件入れてください。オリジナルは残してください。このフォルダーを含むフォルダーからコマンドを実行するか、実際の転送元パスに置き換えてください。
- 別のテスト用転送先を選んでください。このガイドではワークスペースの既存フォルダー`rclone-checks`を使います。必要なら**ファイル**内に作成してください。
- この手順では通常のワークスペースファイルにアクセスします。Vaultには専用の手順があります。

## 手順：キーとアドレスを準備する

1. **Profile → API keysで専用キーを作成します。** **rclone on this Mac**など、分かりやすいラベルを付けてください。アップロードの手順では**フルアクセス**を選択してください。この権限ではアカウントに許可された範囲内で移動と削除もできます。一覧表示とダウンロードには**Read only**で十分です。**アップロードのみ**ではフォルダーを参照できません。
2. **アクセス範囲を制限します。** **制限と有効期限**を開き、**プロトコル**で**選択したもののみ**を選び、**WebDAV**にチェックを入れて目的の**ワークスペース**を選択してください。キーを生成する前に他の制限も確認してください。

<figure class="help-screenshot">
  <a href="/screenshots/rclone-key-restrictions-2026-10-11.webp"><img src="/screenshots/rclone-key-restrictions-2026-10-11.webp" alt="WebDAVをプロトコルに選び、rcloneヘルプのサンプルワークスペースを固定したrclone用APIキーのサンプルフォーム。" width="1160" height="850" loading="lazy" decoding="async" /></a>
  <figcaption>このWebDAVリモートでは<strong>WebDAV</strong>と目的のワークスペースを選択してください。権限、プロトコル、ワークスペースの制限は別々の設定です。<a href="/screenshots/rclone-key-restrictions-2026-10-11.webp">スクリーンショットを原寸で開く</a>。</figcaption>
</figure>

3. **キー全体を非公開で保存します。** **キーを生成**を選択し、結果のダイアログを閉じる前にコピーしてください。rcloneのパスワード入力欄に入力します。ラベルや保存された接頭辞ではクライアントを認証できません。[APIキーの管理](/developers/api-key)をご覧ください。
4. **ワークスペースのWebDAVアドレスをコピーします。** **Integrations → WebDAV**を開き、**エンドポイントと認証情報**の下にあるURL全体をコピーしてください。マウントパス、エンコードされた空白、末尾のスラッシュも含めます。

<figure class="help-screenshot">
  <a href="/screenshots/rclone-endpoint-2026-10-11.webp"><img src="/screenshots/rclone-endpoint-2026-10-11.webp" alt="完全なマウントアドレスとアカウントのメールアドレスおよびAPIキーの認証情報を示すサンプルワークスペースのWebDAV連携ページ。" width="1160" height="850" loading="lazy" decoding="async" /></a>
  <figcaption>現在のワークスペースの<strong>Integrations → WebDAV</strong>からアドレスをコピーしてください。アカウントのメールアドレスがユーザー名、APIキーがパスワードです。<a href="/screenshots/rclone-endpoint-2026-10-11.webp">スクリーンショットを原寸で開く</a>。</figcaption>
</figure>

## 手順：リモートを設定する

1. **設定ウィザードを開始します。** `rclone config`を実行し、**New remote**を選んで`dosya-webdav`という名前を付けてください。その名前がすでにある場合は別の名前を選び、以下のコマンドでも同じ名前を使ってください。
2. **バックエンドと認証情報を選択します。** スクリーンショットに表示されたプロバイダーの番号をコピーせず、テキストの選択肢を入力してください。番号は変わることがあります。[rcloneのWebDAV設定](https://rclone.org/webdav/)に従い、次の値を指定してください。

| プロンプト | 入力する内容 |
| --- | --- |
| Storage | `webdav` |
| URL | コピーしたdosyaのHTTPSマウントアドレス全体 |
| Vendor | `other` |
| User | APIキーのオーナーのアカウントのメールアドレス |
| Password | 自分のパスワードを入力する選択肢を選び、APIキー全体を入力して確認 |
| Bearer token | 空欄のままにする |
| Edit advanced config? | 最初の接続ではNo |
| Keep this remote? | Yesを選び、ウィザードを終了 |

入力内容が表示されないパスワード入力欄を使ってください。作成された設定ファイルは非公開にしてください。rcloneのパスワードの難読化は元に戻せるため、設定ファイルを暗号化された秘密情報の保管場所として保護するものではありません。[rcloneによる難読化の説明](https://rclone.org/commands/rclone_obscure/)をご覧ください。キーをコマンドの引数、共有する設定例、スクリーンショットに含めないでください。

3. **リモートとフォルダー一覧を確認します。** 次を実行してください。

```sh
rclone listremotes
rclone lsf dosya-webdav:
```

通常のワークスペース接続では、**All**、**Documents**、**Videos**、**Images**、**Shared**、**Deleted**が表示されます。コロンはリモート名とパスを区切ります。フォルダーに制限されたキーではルートが異なります。以下の制限をご覧ください。

<figure class="help-screenshot">
  <a href="/screenshots/rclone-config-list-2026-10-11.webp"><img src="/screenshots/rclone-config-list-2026-10-11.webp" alt="rcloneによって認証情報を伏せたWebDAVリモートとdosyaの6つのルートコレクションを表示する実際のターミナル出力。" width="2360" height="1000" loading="lazy" decoding="async" /></a>
  <figcaption>実際のクライアントには6つのコレクションが表示されます。この診断画面では<strong>rclone config redacted</strong>を使用してユーザー名とパスワードを伏せています。画面のローカルのサンプルURLは、コピーしたご自身のdosya HTTPSアドレスに置き換える必要があります。<a href="/screenshots/rclone-config-list-2026-10-11.webp">スクリーンショットを原寸で開く</a>。</figcaption>
</figure>

## 手順：サンプルをプレビューしてコピーする

1. **両方のパスを確認します。** ローカルの`./sample-source`フォルダーがターミナルの現在のフォルダーに存在する必要があります。`dosya-webdav:All/rclone-checks`は書き込み可能な**All**コレクションの下の`rclone-checks`フォルダーを意味します。空白を含むパスは引用符で囲んでください。
2. **操作をプレビューします。** 次を実行してください。

```sh
rclone copy ./sample-source dosya-webdav:All/rclone-checks --dry-run --progress
```

ファイル名と転送方向を確認してください。ドライランには予定の転送合計や進捗100%が表示されることがあります。**Skipped copy as --dry-run is set**というメッセージを確認してください。これはプレビューであり、ファイルが届いた証拠ではありません。

<figure class="help-screenshot">
  <a href="/screenshots/rclone-copy-dry-run-2026-10-11.webp"><img src="/screenshots/rclone-copy-dry-run-2026-10-11.webp" alt="ドライランが設定されているため56バイトのサンプルのコピーをスキップしたと明示するrcloneの実際のドライラン出力。" width="2360" height="1000" loading="lazy" decoding="async" /></a>
  <figcaption><strong>Skipped copy as --dry-run is set</strong>はプレビューを示します。サンプルは予定に表示されていますが、このコマンドではアップロードされていません。<a href="/screenshots/rclone-copy-dry-run-2026-10-11.webp">スクリーンショットを原寸で開く</a>。</figcaption>
</figure>

3. **コピーを実行します。** パスとプレビューが正しいことを確認したら、`--dry-run`を外してください。

```sh
rclone copy ./sample-source dosya-webdav:All/rclone-checks --progress
rclone lsf dosya-webdav:All/rclone-checks
```

コマンドが完了するまで待ち、エラーを確認してください。`copy`は転送先の同名ファイルを更新することがありますが、他の転送先ファイルは削除しません。`sample-source`内のファイルを選択した転送先に配置し、その中に別の`sample-source`フォルダーを追加することはありません。[rcloneのcopyリファレンス](https://rclone.org/commands/rclone_copy/)でこの動作を説明しています。

<figure class="help-screenshot">
  <a href="/screenshots/rclone-copy-complete-2026-10-11.webp"><img src="/screenshots/rclone-copy-complete-2026-10-11.webp" alt="終了コード0で完了した実際のrcloneコピーと、アップロードされたサンプルおよび既存のリモートにのみあるファイルの一覧。" width="2360" height="1000" loading="lazy" decoding="async" /></a>
  <figcaption>サンプルのコピーが完了した後に転送先の一覧が表示されます。<strong>existing-remote-only.txt</strong>は新しいサンプルとともに残っています。<a href="/screenshots/rclone-copy-complete-2026-10-11.webp">スクリーンショットを原寸で開く</a>。</figcaption>
</figure>

4. **dosyaで確認します。** 同じワークスペースの**Files → rclone-checks**を開き、必要に応じて更新してください。サンプルのファイル名と容量を確認してください。WebDAVの**All**コレクションは、ファイル画面の通常のワークスペース階層に対応します。

<figure class="help-screenshot">
  <a href="/screenshots/rclone-destination-2026-10-11.webp"><img src="/screenshots/rclone-destination-2026-10-11.webp" alt="rclone-checks内のdosyaのファイル画面に表示された56バイトのアップロード済みサンプルと、保持されたexisting-remote-only.txtファイル。" width="1440" height="900" loading="lazy" decoding="async" /></a>
  <figcaption>サンプルは目的のワークスペースフォルダーに<strong>rclone-upload-check.txt</strong>として表示され、容量は56バイトです。既存のリモートファイルも横に残っています。<a href="/screenshots/rclone-destination-2026-10-11.webp">スクリーンショットを原寸で開く</a>。</figcaption>
</figure>

5. **別途ダウンロードしたコピーを確認します。** 新しい空のローカルフォルダーを選び、リモートからそこにコピーしてください。

```sh
rclone copy dosya-webdav:All/rclone-checks ./sample-download --progress
```

この方向ではリモートフォルダー内のファイルがダウンロードされます。ダウンロードしたサンプルを開き、目的のファイルであることを確認してください。確認中は転送元のオリジナルを残してください。

<figure class="help-screenshot">
  <a href="/screenshots/rclone-download-complete-2026-10-11.webp"><img src="/screenshots/rclone-download-complete-2026-10-11.webp" alt="ワークスペースのテストフォルダーからsample-downloadへの実際のrcloneダウンロード。2件の転送が終了コード0で完了しています。" width="2360" height="1000" loading="lazy" decoding="async" /></a>
  <figcaption>この例では転送元がリモートフォルダー、転送先が別のローカルフォルダーです。<strong>rclone-checks</strong>から両方のファイルをダウンロードします。<a href="/screenshots/rclone-download-complete-2026-10-11.webp">スクリーンショットを原寸で開く</a>。</figcaption>
</figure>

## 想定される結果

目的のサンプルがrcloneの転送先一覧とdosyaの**ファイル**ページに表示されます。転送元になかった既存の転送先ファイルは`copy`の後も残り、ダウンロードしたサンプルはオリジナルと一致します。

## 制限と別の操作の選択

- **copyとsyncの効果は異なります。** `sync`は転送先を転送元に合わせて更新し、必要に応じて削除も行います。選ぶ前にドライランを行い、方向と転送先を確認してください。このガイドでは`copy`を使います。ミラー操作を実行する前に[syncのリファレンス](https://rclone.org/commands/rclone_sync/)をご覧ください。
- **通常のルートはコレクションのフォルダーです。** **All**またはその下のフォルダーにアップロードしてください。接続ルートと**Documents**、**Videos**、**Images**、**Shared**、**Deleted**は読み取り専用のビューです。
- **フォルダーに制限されたルートは異なります。** アンカー付きキーでは許可されたフォルダーの子項目が直接表示され、**All**コレクションはありません。確認せずに`All/`を追加しないでください。[WebDAVのフォルダー制限](/integrations/webdav#folder-restricted-keys-and-other-limits)をご覧ください。
- **メタデータの対応状況は異なります。** ベンダーが`other`の場合、rcloneはこれを通常のWebDAVとして扱い、ハッシュや更新時刻の比較機能をすべて使えるわけではありません。dosyaは利用可能な場合、ファイルの日付、ETag、保存されたSHA-256プロパティを提供しますが、このバックエンドがそれらを完全な内容の確認に使うことを意味しません。繰り返し転送するかどうかの判断を信頼する前に、ダウンロードしたサンプルを比較してください。
- **他のバックエンドは設定が異なります。** dosyaの**Integrations → rclone**ページではネイティブバックエンドの設定を説明しています。このガイドでは`webdav`を選びます。`dosya`、S3、SFTPのリモートでは認証情報、オプション、パスが異なります。
- **copyコマンドは自動でスケジュールされません。** 自動ジョブ、マウント、双方向同期にはそれぞれ設定が必要です。この手順ではデスクトップフォルダーの同期ペアは設定されません。


## ワークスペースのルール、制限、置き換え

キーでメンバーシップにない権限を付与することはできません。一覧表示にはファイルへのアクセス権が必要です。ダウンロードにはさらにダウンロード権限が必要で、アップロードとフォルダー作成にもそれぞれロールの権限が必要です。キーとロールの両方で**WebDAV**プロトコルを許可する必要があります。ワークスペースを固定したキーでは別のワークスペースにアクセスできず、フォルダーアンカーはリモートをそのフォルダー階層に制限します。通常のロール権限で操作が許可されていても、ファイルまたは上位フォルダーがロックされているとHTTP **423 Locked**が返されることがあります。

フォルダーに制限された接続では、まず`rclone lsf dosya-webdav:`を使ってください。`rclone-checks`がそのルートの子フォルダーであれば、`All/`を付けずに`dosya-webdav:rclone-checks`として指定します。テストフォルダー自体をルートとするキーでは、その内容を`dosya-webdav:`として指定します。スマートコレクションは通常のマウント上の仮想ビューです。そのルートを書き込み可能なファイルシステムとして同期しないでください。

転送したファイルと同じ名前が選択した実際のフォルダーにすでに存在する場合、現在の内容が**そのファイルの新しいバージョン**として置き換えられます。以前のバージョンはストレージを消費し、履歴の制限を受けます。ワークスペースの上限は標準で**10バージョン**で、設定した上限が正の値でない場合は件数制限がなくなります。無料プランのオーナーの古いバージョンも**7日**後に削除対象になりますが、最新のものは保持されます。そのため、copyはリモートにのみある項目についてはミラーより安全ですが、同名ファイルが変更されない保証はありません。

アップロードの拡張子ルール、ワークスペースの最大ファイル容量、認証情報やロールの容量制限、利用可能なストレージはWebDAVにも適用されます。リクエストには`Content-Length`が必要です。長さが不明なストリーミングを試みるクライアントでは、アップロードが使える状態にならず**Content-Length header is required**が返されることがあります。ダウンロードも日次送信量の利用枠を消費します。組み込みの無料プランのフォールバックは**日ごとに100 GiB**で、有効なプランカタログまたは明示的なキーやロールの制限によって上限が異なる場合があります。プランによる呼び出し数と並行数の上限はWebDAV通信には適用されませんが、明示的なリクエストと転送の並行数の制限は引き続き適用されます。

rcloneの標準設定は**4ファイルの並行処理**です。`--transfers 1`でファイル数を減らせますが、それだけでは大きなダウンロードを直列化できません。リモートからローカルへのファイルが並列処理の標準しきい値**256 MiB**を超える場合、クライアントは**1ファイルに4本の範囲ストリーム**を開くことがあります。dosyaはストリーミングGETごとに転送枠を取得するため、1ファイルでもキーやロールの1枠の制限を超える場合があります。ダウンロードを制御して再試行するには、ファイルごとの並列処理も無効にしてください。

```sh
rclone copy dosya-webdav:All/rclone-checks ./sample-download --progress --transfers 1 --multi-thread-streams 0
```

[rcloneの並行ファイル数設定](https://rclone.org/docs/#transfers-int)と[ファイルごとのストリーム設定](https://rclone.org/docs/#multi-thread-streams-int)をご覧ください。これらは同時ダウンロード数を減らしますが、リクエスト頻度や送信量の制限を回避するものではありません。使用量ポリシーが再試行の指示を提供する場合、HTTP **429**にはその指示が含まれます。確認のためにダウンロード済みのファイルを再度読み取ると送信量をさらに消費するため、サンプルは小さくしてください。

コピー後はコマンドの終了ステータスをすぐに確認してください。POSIXシェルでは`echo $?`、PowerShellでは`$LASTEXITCODE`を使います。終了コード**0**は未解決のコマンドエラーがないことを示し、転送が不要だった場合にも返されます。0以外の状態では、スケジュール済みジョブが実行を完了と扱う前にエラーログを確認する必要があります。[rcloneの終了コード](https://rclone.org/docs/#exit-code)と[転送の制御](https://rclone.org/docs/#transfers-int)をご覧ください。

## トラブルシューティング

**コマンドが見つからない。** 公式のインストール手順で実行ファイルのインストールとPATHを確認してください。PATHを変更した場合は新しいターミナルを開いてください。

**リモートが不明、または設定ファイルが見つからない。** コマンドを実行するのと同じアカウントと環境で`rclone listremotes`と`rclone config file`を実行してください。選択した名前、コロン、カスタムの`--config`パスを確認してください。別のシェル、スケジュール済みジョブ、コンテナーでは別の設定が使われる場合があります。

**転送元フォルダーが見つからない。** ターミナルの現在のフォルダーとローカルフォルダーのパスを確認してください。`./sample-source`のような相対パスは現在のフォルダーから解決されます。空白を含むパスは引用符で囲んでください。

**認証が拒否される、または繰り返し失敗する。** ウィザードではキーのオーナーのメールアドレスを指定し、パスワード入力欄にAPIキー全体を入力してください。有効期限と失効を確認し、キーを交換した場合はこのリモートを更新してください。加工していないキーを設定の`pass`欄に直接貼り付けることは、パスワード入力欄での手続きを完了することとは異なります。

**アクセスが禁止される、またはアップロードが拒否される。** **This API key is not permitted to use WebDAV**、**This role is not permitted to use WebDAV**、**Upload not allowed**、**API key scope 'read' cannot upload files**はそれぞれ異なる制限を示します。有効なパスワードは変更せず、対応する設定を確認してください。通常の接続ではスマートビューではなく**All**を使ってください。アドレス、スケジュール、使用量、転送先の制限も引き続き適用されます。

**証明書エラーが発生する。** コピーしたHTTPSアドレスと目的のホストを確認してください。原因不明の本番環境エラーを解消するために証明書の確認を無効にしないでください。エラーはサポートに非公開で共有してください。

**ドライランに100%と表示されるがファイルがない。** ドライランは転送の予定を示すものです。確認済みのcopyを`--dry-run`なしで実行し、実際の転送先を確認してください。

問題が続く場合は、rcloneのバージョン、バックエンド、操作、エラーを[非公開のサポート窓口](https://app.dosya.dev/support)に送ってください。診断情報から認証情報と非公開のパスを取り除いてください。伏せ字にした設定でも共有前に再確認してください。

## よくある質問

### WebDAVはdosyaのネイティブバックエンドと同じですか？

異なるrcloneバックエンドです。このガイドでは`type = webdav`、ワークスペースのWebDAVアドレス、通常のルートに対する**All**パスを使います。

### copyはdosyaにのみあるファイルを削除しますか？

`copy`は他の転送先ファイルを残します。ただし、同名ファイルは更新することがあります。`sync`には削除動作があるため、その操作は別途確認してください。

### Allが見つからない場合はどこにアップロードしますか？

キーまたはワークスペースのメンバーシップがフォルダーに制限されているか確認してください。許可されたフォルダーがルートとなるため、その子項目が直接表示されます。

## 関連ガイド

- [WebDAVでdosyaに接続する](/integrations/webdav)
- [APIキーを管理する](/developers/api-key)
- [ファイルとフォルダーをアップロードする](/uploading/files-and-folders)
- [デスクトップ同期を設定する](/desktop/sync-folder)
