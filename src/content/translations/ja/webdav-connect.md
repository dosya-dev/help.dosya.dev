---
{
  "articleId": "hc-webdav-connect",
  "locale": "ja",
  "revision": 1,
  "title": "WebDAVでdosyaに接続する",
  "summary": "確認済みの画面、APIキー、ワークスペースのパスを使ってCyberduckにdosya WebDAVを設定します。バイトを確認し、アクセス、転送、復元の具体的な制限を調べます。",
  "category": "integrations",
  "articleSlug": "webdav",
  "status": "published",
  "lastReviewed": "2026-11-08",
  "verification": "2026-10-14にローカルリポジトリの実装とテストを照合しました。2026-10-11に、ローカルHTTPS経由の分離された現行実装のAPI/D1/R2を使い、現在のウェブUIでのキー作成とmacOS上のネイティブCyberduck 9.5.4を確認しました。ワークスペースに固定しWebDAVに限定したフルアクセスキーで、6つのコレクションをすべて一覧表示し、サンプルフォルダーを作成し、58バイトのサンプルをAllにアップロードしてネイティブクライアントからダウンロードしました。API/クラウドからのダウンロードとネイティブのダウンロードは、いずれも元のバイト列と一致しました。プロトコルの確認では、読み取り専用のルートとスマートビューによる拒否、無効なキーの拒否、RESTからの除外を確認しました。既存の4つの統合テストスイートでは、メソッド、ロールのアクセス権、フォルダーアンカー、ラベル付きマウントに関する37件のテストが再試行なしで成功しました。既知のローカルテスト用証明書は永続的な信頼設定を追加せずに接続ごとに受け入れました。本番環境の証明書の動作は検証していません。Finder、Windows Explorer、Linuxマウント、他のクライアントバージョン、ネイティブのアンカー付きまたは読み取り専用マウント、本番環境は未確認です。すべての画面キャプチャにはサンプルアカウントと実際の操作画面を使用しています。表示と繰り返し使う文言を既存の手順と画面キャプチャの対象に照らして確認しました。移行: apps/help/scripts/rewrite-task-copy.mjs。製品の動作や画像アセットは変更していません。現行実装の追加確認: src/pages/developer/webdav.astro; apps/web/src/pages/integrations/webdav.tsx; apps/web/src/components/api-keys/create-key-dialog.tsx; apps/api/src/lib/webdav/auth.ts; apps/api/src/lib/webdav/path-resolver.ts; apps/api/src/pages/webdav/[...path].ts; apps/api/src/lib/webdav/methods/put.ts; apps/api/src/lib/webdav/methods/get.ts; apps/api/src/lib/webdav/methods/delete.ts; apps/api/src/lib/usage/plan-limits.ts; apps/api/src/lib/versioned-write.ts; apps/api/src/pages/api/internal/files/trim-versions.ts; apps/api/src/pages/api/internal/files/purge-trash.ts; apps/api/src/lib/files/purge.ts; apps/cron/src/index.ts。公式資料: https://docs.cyberduck.io/protocols/webdav/。外部コマンドは実装に基づき、記載された場合は一時的なローカルテスト環境で確認しました。本番の認証情報やリモートへの書き込みは使用していません。既存の画面キャプチャは元の検証範囲を維持しています。復元と共有の無効化の根拠: apps/api/src/pages/api/files/[id]/index.ts; apps/api/src/lib/repo/repo-d1/files.ts; apps/api/src/lib/folder-trash.ts; apps/api/src/lib/webdav/views.ts。",
  "related": [
    "hc-api-key",
    "hc-upload-files",
    "hc-version-history",
    "hc-desktop-sync-folder"
  ],
  "keywords": [
    "WebDAV",
    "Cyberduck",
    "ストレージ接続",
    "APIキー",
    "Allフォルダー",
    "ネットワークドライブ",
    "ワークスペースアドレス"
  ],
  "sourceRevision": 4,
  "sourceHash": "b12154ee1119856fd8b86541c4530ca2238362077774cdc5681efdb38e77f7d4"
}
---
目的のワークスペースで**連携 → WebDAV**を開き、アドレスをコピーしてください。**WebDAV over HTTPS**を使い、ユーザー名にアカウントのメールアドレス、パスワードに完全な`dos_…` APIキーを入力して接続します。通常のワークスペース接続では、アップロード前に**All**を開いてください。接続ルートの他のコレクションは読み取り専用ビューです。

## 始める前に

- dosyaにサインインし、接続するワークスペースを選択してください。ワークスペースのロールでWebDAVと使用するファイル操作が許可されている必要があります。
- HTTPSとユーザー名・パスワード認証に対応したWebDAVクライアントを使ってください。以下の手順ではmacOSのCyberduckを使います。他のクライアントでは項目名が異なる場合があります。
- クライアントに一覧表示とダウンロードだけが必要か、アップロードとファイル管理も必要かを決めてください。個別に交換または無効化できるよう、このクライアント専用のキーを用意します。
- 最初の転送には、他と重ならない名前の無害なサンプルファイルを用意してください。転送先を確認する間、ローカルの元ファイルを保管します。
- この接続は通常のワークスペースファイル用です。Vaultには専用の手順があり、WebDAV経由では公開されません。

## 手順: クライアントのキーを作成する

1. **プロフィール → API キー**を開きます。 **API：APIキーを作成**を選択します。**用途**にクライアント名とコンピューター名など、識別しやすいラベルを入力します。
2. **何ができますか？**を選択します。 一覧表示とダウンロードには**読み取り専用**を選択します。アップロードの手順には**フルアクセス**が必要です。これにより、アカウントで許可された範囲内で移動と削除も可能になります。**アップロードのみ**ではフォルダーを一覧表示できないため、この閲覧手順には適しません。

<figure class="help-screenshot">
  <a href="/screenshots/webdav-key-permission-2026-10-11.webp"><img src="/screenshots/webdav-key-permission-2026-10-11.webp" alt="WebDAVクライアントのサンプルラベルと、Read only、Upload only、Full accessの権限を選択できるNew API keyフォーム。" width="1160" height="850" loading="lazy" decoding="async" /></a>
  <figcaption>操作に必要な権限を選択します。この例ではアップロードの確認に<strong>Full access</strong>を使います。一覧表示とダウンロードには<strong>Read only</strong>で十分です。<a href="/screenshots/webdav-key-permission-2026-10-11.webp">スクリーンショットを原寸で開く</a>。</figcaption>
</figure>

3. **プロトコルとワークスペースを制限します。** **制限と有効期限**を開きます。**アクセス範囲はどこまでですか？ → プロトコル**で**選択したもののみ**を選択し、**WebDAV**にチェックを入れます。目的の**ワークスペース**を選択してください。設定した有効期限、アドレス、スケジュール、使用回数などの制限を確認します。これらの制限はクライアントでも引き続き適用されます。

<figure class="help-screenshot">
  <a href="/screenshots/webdav-key-restrictions-2026-10-11.webp"><img src="/screenshots/webdav-key-restrictions-2026-10-11.webp" alt="Only the ones I pickが選択され、WebDAVにチェックが入り、サンプルワークスペースが選択されたAPIキーの制限設定。" width="1160" height="850" loading="lazy" decoding="async" /></a>
  <figcaption>このサンプルキーは1つのワークスペースで<strong>WebDAV</strong>を許可します。プロトコルの制限とワークスペースの制限は別々に選択します。<a href="/screenshots/webdav-key-restrictions-2026-10-11.webp">スクリーンショットを原寸で開く</a>。</figcaption>
</figure>

4. **キーを生成して安全に保存します。** フォームの概要を確認し、**キーを生成**を選択します。キーは一度しか表示されないため、**完了**を選択する前に結果ダイアログから完全なキーをコピーしてください。保存済み一覧のラベルとプレフィックスではクライアントを認証できません。キーの詳しい手順は[APIキーの管理](/developers/api-key)を参照してください。

## 手順: ワークスペースに接続する

1. **ワークスペースのアドレスをコピーします。** **連携 → WebDAV**に戻り、**エンドポイントと認証情報**の下のURLをコピーします。パスと末尾のスラッシュを含む完全なアドレスをコピーしてください。ワークスペースIDで接続先が選択され、名前の部分が接続のラベルになります。URLをコピーするときは`%20`のようなエンコードされた空白をそのまま残してください。

<figure class="help-screenshot">
  <a href="/screenshots/webdav-endpoint-2026-10-11.webp"><img src="/screenshots/webdav-endpoint-2026-10-11.webp" alt="サンプルワークスペースのエンドポイントと、アカウントメールアドレスおよびAPIキーによる認証手順を示すdosyaのWebDAV連携ページ。" width="1160" height="850" loading="lazy" decoding="async" /></a>
  <figcaption><strong>現在選択中のワークスペース</strong>のアドレスをコピーします。ユーザー名にはアカウントのメールアドレス、パスワードにはAPIキーを使います。<a href="/screenshots/webdav-endpoint-2026-10-11.webp">スクリーンショットを原寸で開く</a>。</figcaption>
</figure>

2. **クライアントの接続ダイアログを開きます。** Cyberduckで**Open Connection**を選択し、**WebDAV (HTTPS)**を選びます。お使いのバージョンで**WebDAV (HTTP/SSL)**と表示される場合は、それが安全なWebDAVの選択肢です。[CyberduckのWebDAVドキュメント](https://docs.cyberduck.io/protocols/webdav/)でHTTPS認証を説明しています。
3. **アドレスと認証情報を入力します。** クライアントが完全なURLを受け付ける場合は、コピーしたアドレスを貼り付けます。設定が分かれている場合は、次の項目を使います。Cyberduckでは**Server**とは別の**Path**にパスを入力してください。

| 項目 | 入力する内容 |
| --- | --- |
| Protocol | WebDAV over HTTPS |
| Server | `api.dosya.dev` |
| Port | `443` |
| Path | コピーしたURLのホスト以降の部分すべて。`/webdav/mount/…/`を含む |
| Username | APIキーのオーナーのアカウントメールアドレス |
| Password | 完全な`dos_…` APIキー |

**Anonymous Login**はオフのままにしてください。パスワード欄にはアカウントのパスワードや共有リンクのパスワードではなく、APIキーを使います。このコンピューターで適切な場合に限り、クライアントのプライベートな認証情報保存領域に保存してください。

<figure class="help-screenshot">
  <a href="/screenshots/webdav-cyberduck-connection-2026-10-11.webp"><img src="/screenshots/webdav-cyberduck-connection-2026-10-11.webp" alt="Server、Port、Username、マスクされたPassword、Pathの各欄が分かれたCyberduckのWebDAV HTTPS接続ダイアログ。" width="1040" height="750" loading="lazy" decoding="async" /></a>
  <figcaption>ネイティブのダイアログでは<strong>Server</strong>と<strong>Path</strong>が分かれています。この画面ではローカルのサンプルサーバーを使っています。dosyaのアドレスには<strong>api.dosya.dev</strong>、ポート<strong>443</strong>、コピーしたパスを使ってください。<a href="/screenshots/webdav-cyberduck-connection-2026-10-11.webp">スクリーンショットを原寸で開く</a>。</figcaption>
</figure>

4. **接続して結果を確認します。** **接続**を選択し、続いてサインインダイアログが表示されたら同じメールアドレスとAPIキーを入力します。通常のワークスペース接続では、ルートに**All**、**Documents**、**Videos**、**Images**、**Shared**、**Deleted**が一覧表示されます。**All**を開いて実際のフォルダーツリーを閲覧し、アップロード先を選択してください。

<figure class="help-screenshot">
  <a href="/screenshots/webdav-cyberduck-collections-2026-10-11.webp"><img src="/screenshots/webdav-cyberduck-collections-2026-10-11.webp" alt="サンプルワークスペースのルートにAll、Deleted、Documents、Images、Shared、Videosを一覧表示した接続済みのネイティブCyberduckクライアント。" width="2200" height="1600" loading="lazy" decoding="async" /></a>
  <figcaption>通常の接続ルートには6つのコレクションが表示されます。書き込み可能なフォルダーツリーを見るには<strong>All</strong>を開いてください。他の5つのコレクションは読み取り専用ビューです。<a href="/screenshots/webdav-cyberduck-collections-2026-10-11.webp">スクリーンショットを原寸で開く</a>。</figcaption>
</figure>

## 手順: サンプル転送を確認する

1. **All内の転送先を選択します。** 通常のワークスペースルートには**All**自体を使うか、その下の目的のフォルダーを開きます。キーとワークスペースのロールで許可されていれば、サンプルフォルダーを作成できます。接続ルートと5つのスマートビューはアップロード先ではありません。
2. **サンプルをアップロードします。** Cyberduckで**File → Upload…**を選択し、一意の名前を付けたローカルのサンプルを選びます。転送が完了するまで待ってください。最初の確認では既存のファイル名を置き換えないようにします。

<figure class="help-screenshot">
  <a href="/screenshots/webdav-cyberduck-files-2026-10-11.webp"><img src="/screenshots/webdav-cyberduck-files-2026-10-11.webp" alt="CyberduckのAll内にアップロードされたwebdav-upload-check.txtのサンプル、58バイトの大きさ、別のWebDAV checksフォルダー。" width="2200" height="1600" loading="lazy" decoding="async" /></a>
  <figcaption>アップロードしたサンプルが<strong>All</strong>のルートに<strong>webdav-upload-check.txt</strong>として表示され、ファイル名の横に58バイトの大きさが表示されます。<a href="/screenshots/webdav-cyberduck-files-2026-10-11.webp">スクリーンショットを原寸で開く</a>。</figcaption>
</figure>

3. **dosyaで確認します。** 同じワークスペースとフォルダーで**ファイル**を開き、必要に応じて一覧を更新して、サンプルのファイル名と大きさを確認します。WebDAVの**All**コレクションは通常のワークスペースのフォルダーツリーに対応します。ウェブアプリで探す必要がある追加のフォルダーではありません。

<figure class="help-screenshot">
  <a href="/screenshots/webdav-destination-2026-10-11.webp"><img src="/screenshots/webdav-destination-2026-10-11.webp" alt="ネイティブWebDAVクライアントからアップロードした同じwebdav-upload-check.txtサンプルを表示するdosyaのFiles画面。" width="1160" height="850" loading="lazy" decoding="async" /></a>
  <figcaption>dosyaのファイルページで<strong>同じワークスペースと転送先</strong>を確認します。このサンプルはWebDAVのAllコレクションを通じて通常のワークスペースルートにアップロードされました。<a href="/screenshots/webdav-destination-2026-10-11.webp">スクリーンショットを原寸で開く</a>。</figcaption>
</figure>

4. **ダウンロードしたコピーを確認します。** クライアントからサンプルを別のローカルの場所にダウンロードし、そのコピーを開きます。他の作業で接続を使う前に、期待したファイルであることを確認してください。

## 期待される結果

クライアントに目的のワークスペースのフォルダーが表示されます。必要な権限があれば、サンプルはクライアントの**All**ツリーとdosyaの**ファイル**一覧の両方に表示され、ダウンロードしたコピーは元のファイルと一致します。

クライアントを接続解除すると接続は終了しますが、クラウドファイルの削除やキーの無効化は行われません。必要に応じて保存したアドレスと認証情報で再接続してください。WebDAV接続だけではデスクトップフォルダーとの同期は設定されず、オフラインコピーも保証されません。その作業を行う場合は[デスクトップフォルダーの同期](/desktop/sync-folder)を参照してください。

## フォルダーを制限したキーとその他の制限

ワークスペースに固定されたキーの作成時に**フォルダーを選択…**を選択すると、そのフォルダーが接続ルートになります。子項目が直接表示されるため、通常の**All**とスマートビューのコレクションは表示されません。ワークスペースからコピーしたマウントアドレスを使ってください。アンカーフォルダーがこの新しいルートの上にあるかのように、その名前をアドレスに追加しないでください。フォルダーアンカー付きキーはWebDAVとS3ゲートウェイで動作し、REST APIとSFTPでは拒否されます。アンカーをゴミ箱に移動すると、フォルダーを復元するまでその接続は利用できません。

キーの権限によってワークスペースのロールに追加の権限が与えられることはありません。そのため認証に成功しても、アップロード、フォルダーの作成、移動、削除が許可されるとは限りません。キーの有効期限、選択したプロトコル、許可アドレス、利用可能時間、使用制限、ワークスペースのストレージ制限も適用されます。

上記はCyberduckの手順です。FinderまたはExplorerのマウントでは操作とクライアント固有の動作が異なります。それらについては既存の[WebDAVマウントのチュートリアル](https://dosya.dev/tutorials/mount-your-storage-with-webdav/)と[プロトコルリファレンス](https://dosya.dev/developer/webdav/)を参照してください。


## 転送の動作と復元の範囲

新規のWebDAV PUTが成功すると**201**が返されます。同じパスの置き換えでは**204**が返され、dosyaのファイルバージョンが作成されます。どちらにもETagが付いています。したがってファイル名の重複は単なる無害な確認ではありません。クライアントの上書き確認を承認する前に転送先を確認してください。履歴はワークスペース設定で上限を変更しない限り既定で10バージョンです。無料プランのオーナーの古いバージョンは7日間の保持期間に基づく削除処理の対象になります。バージョン履歴だけに保管したバックアップは、永続的な独立したコピーではありません。

WebDAVのアップロードには**Content-Length**が必要です。長さがない場合は**411**と**Content-Length header is required**が返され、本文の長さが一致しない場合は400が返されます。親フォルダーが存在しない場合、PUTは**409 Parent folder does not exist**を返します。ワークスペースの拡張子ポリシー、最大ファイル容量、ストレージの上限は、キーやロールに明示されたバイト数の制限とともに適用されます。容量による拒否は413、ストレージ不足は507になることがあります。これらの数値は現在のポリシーに基づき、すべてのWebDAVに共通するアップロード容量の保証ではありません。

ダウンロードではGETが1つのバイト範囲をサポートし、**206**と**Content-Range**を返します。無効な範囲には**416**が返されます。GETはバイトを返す前にアクセス権、ダウンロード権限、ロックを確認します。各ダウンロードストリームは転送枠と1日あたりの外向き転送容量を消費することがあります。HEADまたは本文のない304はファイルのダウンロードではありません。クライアントが1つのファイルに複数の範囲ストリームを並列に開く場合、同時ファイル数だけを減らしてもストリームの同時数は減らないことがあります。明示的な制限に拒否された場合は、クライアントの並列転送数や範囲リクエスト数を減らしてください。

無料プランと有料プランの両方でこのプロトコルを使えます。プランのリクエスト数と同時実行数の上限はWebDAVの入口では適用されませんが、キーやロールに明示された制限は引き続き適用され、プランの毎日の外向き転送容量も関係します。別途、リクエストの制限は**ユーザーあたり毎分600リクエスト**、**IPあたり毎分1,200リクエスト**です。429には**Retry-After**が含まれることがあります。すぐに繰り返し接続せず、指定された時間を待ってから再試行してください。認証に成功しても、利用可能時間やアドレスの条件は回避されません。

フルアクセスのクライアントからの削除はクラウド上の操作です。対象となるファイルとフォルダー配下のツリーはゴミ箱に移動され、それらの共有リンクは無効になります。ロールによっては自分のファイルだけを削除できます。異なるオーナーの項目が混在するフォルダーは拒否されることがあります。ゴミ箱内のバイトは完全に削除されるまでストレージを消費し続けます。ゴミ箱の自動保持期間はオーナーに適用されるプランによって決まり、無料プランでは7日、その他のプランでは30日です。保持期間の終了後にcronで処理されます。完全な削除は取り消せません。ファイルを復元しても無効になった共有URLは再作成されません。WebDAVの**Deleted**ビューは読み取り専用です。項目の復元や完全な削除にはdosyaのゴミ箱の操作を使ってください。

## 接続が拒否される具体的な理由

| ステータスと応答 | 確認すること |
| --- | --- |
| 401 **Unauthorized**、`WWW-Authenticate: Basic realm="dosya.dev"`を伴う | Basic認証がないか形式が不正、キーのオーナーのメールアドレスが違う、キーが無効・期限切れ・無効化済み、またはWordPressサイトキーです。メールアドレスの照合では大文字と小文字を区別しません。完全なパスワードは`dos_`で始まる必要があります。 |
| 認証中の500 **Internal Server Error** | 認証情報ストアの障害はパスワードの誤りとは異なります。有効なキーを交換する前に待ってください。 |
| 403 **This API key is not permitted to use WebDAV** | 選択されたプロトコル一覧にWebDAVが含まれていません。 |
| 403 **This API key is pinned to a different workspace** | マウント先のワークスペースがキーの固定先と一致していません。 |
| 403 **Not a member of this workspace** | キーを持っているだけでなく、ワークスペースのメンバーである必要があります。 |
| 403 **This API key is anchored outside your permitted folder** | キーのルートとメンバーに設定されたより狭い範囲の制限が両立しません。 |
| 403 **This API key's anchor folder is no longer available** | 選択されたフォルダーが削除されたかゴミ箱に移動されました。許可されたアンカーを復元するか、適切な範囲の代わりのキーを作成してください。 |
| 403 **This role is not permitted to use WebDAV** | ワークスペースのオーナーまたは管理者にWebDAVアクセスを依頼してください。 |
| 403 **API key scope 'read' cannot upload files** | このキーを読み取り専用のままにするか、適切な範囲を持つ別のアップロード用クライアントを作成してください。 |
| 423 **Locked** | ファイル、その親階層または転送先がロックされています。上書きを再試行せず、dosyaでロックを解消してください。 |

入口ではパスと設定、IPのリクエスト制限を確認した後、認証、キーのプロトコル、キーの条件と使用状況、ユーザーのリクエスト制限、ワークスペース・メンバーシップ・アンカー、ロールの順に確認し、最後にメソッド固有のファイル権限を確認します。そのため1つのエラーを修正すると、別の有効な制限が現れることがあります。閲覧できない対象項目とその子孫は、その閲覧者には存在しないものとして扱われます。パスを推測してもマウント範囲は広がりません。

## トラブルシューティング

**クライアントがパスワードを繰り返し要求するか、Unauthorizedと表示します。** キーのオーナーのアカウントメールアドレスと完全なAPIキーを使ってください。キーの有効期限が切れていないか、無効化されていないかを確認します。コピーしたラベルやプレフィックスだけでは不十分です。紛失したキーはプロフィール → APIキーから交換し、クライアントを更新して、必要に応じて古い認証情報を無効化してください。

**クライアントにForbiddenと表示されます。** キーの**権限**、**プロトコル**、**アクセス範囲**を確認し、ワークスペースのロールでWebDAVが許可されていることを確認してください。ワークスペースに固定されたキーでは別のワークスペースに接続できません。アドレスやスケジュールの制限によって有効な認証情報が拒否されることもあります。ロールの変更が必要な場合は、ワークスペースのオーナーまたは管理者に依頼してください。

**一覧表示はできますが、アップロードできません。** 通常の接続では**All**またはその下のフォルダーを使ってください。**Documents**、**Videos**、**Images**、**Shared**、**Deleted**は読み取り専用ビューです。キーが読み取り専用か、ロールでアップロードが許可されているか、転送先がロックされていないか、上限に達していないかを確認します。親フォルダーがない場合は先に作成する必要があります。

**Allがなく、1つのフォルダーの子項目だけが表示されます。** キーまたはワークスペースのメンバーシップがフォルダーに制限されていないか確認してください。そのフォルダーが接続ルートなので、フォルダー自身が一覧に表示されないのは正常です。

**サーバーまたはワークスペースが見つかりません。** 目的のワークスペースの連携ページから現在のアドレスをコピーしてください。ホスト名だけを使ったりワークスペース名を推測したりせず、ワークスペースIDと完全なパスを含めます。一時的なメンテナンスやリクエスト制限が表示された場合は、指定された再試行までの時間を待ってください。

**クライアントに証明書の警告が表示されます。** 操作を止め、コピーしたHTTPSアドレスと目的のホストを使用したか確認してください。本番環境への接続を成功させるために、原因不明の証明書の警告を無視しないでください。プライベートサポートに伝えられるようメッセージを記録します。

**クライアントでは成功したように見えますが、転送先にありません。** 両方の画面でアクティブなワークスペースとフォルダーを確認し、一覧を更新して、クライアントの転送結果を調べてください。接続や完了のメッセージだけに頼らず、実際の転送先とダウンロードしたコピーを確認します。

問題が続く場合は、クライアントとそのバージョン、選択したプロトコル、操作、エラーメッセージを添えて[プライベートサポート](https://app.dosya.dev/support)にお問い合わせください。共有するスクリーンショットには完全なAPIキー、パスワード欄、認証ヘッダー、非公開のファイル名を含めないでください。

## よくある質問

### dosyaアカウントのパスワードを使いますか？

いいえ。ユーザー名にはアカウントのメールアドレス、パスワードには完全なAPIキーを使います。キーでWebDAVが許可されている必要があります。

### DocumentsやImagesにアップロードできますか？

通常のワークスペース接続では、それらのルートコレクションは読み取り専用ビューです。**All**またはその下の目的のフォルダーにアップロードしてください。

### このクライアントを1つのフォルダーに制限できますか？

はい。キーの作成時にワークスペースとフォルダーを選択します。そのフォルダーが接続ルートになり、ワークスペース全体のコレクションは表示されません。

### Vaultにも接続されますか？

いいえ。WebDAVで公開されるのは通常のワークスペースファイルです。VaultのコンテンツにはdosyaのVault専用の手順を使ってください。

## 関連ガイド

- [APIキーの管理](/developers/api-key)
- [ファイルとフォルダーのアップロード](/uploading/files-and-folders)
- [以前のファイルバージョンの復元](/files/version-history)
- [WebDAVプロトコルリファレンス](https://dosya.dev/developer/webdav/)
- [WebDAVの概要と使用する場面](https://dosya.dev/blog/what-is-webdav/)
