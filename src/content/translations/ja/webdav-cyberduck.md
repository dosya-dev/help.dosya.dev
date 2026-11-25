---
{
  "articleId": "hc-webdav-cyberduck",
  "locale": "ja",
  "revision": 1,
  "title": "CyberduckをWebDAVで接続する",
  "summary": "dosyaの正確なマウント情報を使ってCyberduckのHTTPSブックマークを保存し、Allまたはアンカー付きルートを選択して、両方向の転送を確認します。",
  "category": "integrations",
  "articleSlug": "webdav-cyberduck",
  "status": "published",
  "lastReviewed": "2026-11-09",
  "verification": "apps/web/src/pages/integrations/webdav.tsx、apps/web/src/components/api-keys/create-key-dialog.tsx、apps/api/src/lib/webdav/auth.ts、apps/api/src/pages/webdav/[...path].ts、apps/api/src/lib/webdav/path-resolver.ts、apps/api/src/lib/webdav/methods/propfind.ts、apps/api/src/lib/webdav/methods/put.ts、apps/api/src/lib/webdav/methods/get.ts、apps/api/src/lib/webdav/methods/delete.ts、apps/api/src/lib/webdav/views.ts、apps/api/src/lib/usage/plan-limits.ts、apps/api/src/lib/versioned-write.ts、apps/api/src/lib/folder-trash.ts、apps/api/src/pages/api/internal/files/purge-trash.ts、apps/api/src/pages/api/internal/files/trim-versions.ts、apps/api/src/lib/repo/repo-d1/files.ts、src/pages/developer/cyberduck.astroを参照して確認しました。ネイティブ画面と58バイトのCyberduck確認は、hc-webdav-connectで2026-10-11に分離された実装とmacOSで行った検証のままです。本番環境やWindowsクライアントの新たな検証は行っていません。公式リファレンス：https://docs.cyberduck.io/protocols/webdav/、https://docs.cyberduck.io/cyberduck/bookmarks/、https://docs.cyberduck.io/cyberduck/connection/。",
  "related": [
    "hc-webdav-connect",
    "hc-api-key-protocols"
  ],
  "keywords": [
    "WebDAV Cyberduck",
    "プロトコルクライアントの手順",
    "dosyaヘルプ",
    "クラウドストレージ"
  ],
  "sourceRevision": 6,
  "sourceHash": "cce7d7c0ad43b1f8086646ee30ba14583d911df9fd3f757da92ba08b69290e8f"
}
---
Cyberduckをdosyaのクラウドストレージに接続するには、**連携 → WebDAV**のアドレスを使い、**WebDAV HTTPS**ブックマークを保存します。サインインにはdosyaのメールアドレスとAPIキーを使用します。通常のマウントではコレクション一覧が開き、その**All**コレクションが書き込み可能なフォルダーツリーです。

## キーとアドレスを準備する

dosyaのWebアプリで移動先のワークスペースを選択してから**連携 → WebDAV**を開いてください。**エンドポイントと認証情報**の下にある完全なアドレスを、`/webdav/mount/…/`パスと末尾のスラッシュを含めてコピーします。ワークスペースIDがストレージを特定し、最後の名前の部分がマウントのラベルになります。共有URLはWebDAVエンドポイントではありません。

**プロフィール → API（APIキー） → 新しいAPIキー**で、このコンピューターのCyberduck接続を識別できる名前を**用途**に付けます。閲覧やダウンロードには**Read only**、以下のアップロード確認には**フルアクセス**を選択してください。**アップロードのみ**ではフォルダーを一覧表示できません。**制限と有効期限 → アクセス範囲はどこまでですか？ → プロトコル**で**選択したもののみ**を選び、**WebDAV**を選択して、**ワークスペース**を目的のワークスペースに固定します。**キーを生成**を選択し、**完了**の前に完全な`dos_…`シークレットをコピーしてください。保存されたプレフィックスでは足りず、シークレットは再表示できません。

ロールでWebDAVと要求する各ファイル操作が許可されている必要があります。フルアクセスのキーでも閲覧者のワークスペース権限を広げることはできません。ブックマークの保存前に有効期限、許可アドレス、利用可能時間、使用量の制限を確認してください。

<figure class="help-screenshot"><a href="/screenshots/webdav-endpoint-2026-10-11.webp"><img src="/screenshots/webdav-endpoint-2026-10-11.webp" alt="ワークスペースのマウントアドレス例とメールアドレスおよびAPIキーの認証情報の説明を示すdosyaのWebDAV設定。" width="1160" height="850" loading="lazy" decoding="async" /></a><figcaption>コピーしたマウントパスは選択したワークスペースのものです。Cyberduckの欄にアドレスを分ける際もそのパスを保持してください。<a href="/screenshots/webdav-endpoint-2026-10-11.webp">スクリーンショットを原寸大で開く</a>。</figcaption></figure>

## 手順：Cyberduckのブックマークを作成する

1. Cyberduckの**Bookmarks**画面を開き、**Bookmark → New Bookmark**を使用してください。セキュアな**WebDAV (HTTPS)**プロトコルを選びます。**WebDAV (HTTP/SSL)**と表示されるバージョンもHTTPSを意味します。このアドレスに通常のHTTP、FTP、SFTPを選択しないでください。
2. **Nickname**にワークスペースとコンピューターを識別できる名前を付けます。次の接続値を入力し、**Path**と**Server**は別々に入力してください。

| ブックマークの欄 | 値 |
| --- | --- |
| Server | `api.dosya.dev` |
| Port | `443` |
| Username | キーのオーナーのdosyaアカウントのメールアドレス |
| Password（求められた場合） | 完全なAPIキーのシークレット |
| Path | コピーしたエンドポイントのホスト名より後のパス全体 |
| Anonymous Login | オフ |

3. コピーしたパスのエンコードされた文字とワークスペースのラベルを保持してください。完全なURLを入力できるバージョンでは、接続前に入力後のServerとPathを確認します。キーをURLやブックマークの名前に入れないでください。
4. 編集画面を閉じ、ブックマークを開きます。パスワードの入力画面にAPIキーを入力してください。認証情報の保存は、信頼できるユーザーアカウントのコンピューターでのみ選択します。Cyberduckは保存したパスワードをmacOSのキーチェーンまたはWindowsの資格情報マネージャーに保存します。ブックマークの削除はシークレットの失効にはなりません。

<figure class="help-screenshot"><a href="/screenshots/webdav-cyberduck-connection-2026-10-11.webp"><img src="/screenshots/webdav-cyberduck-connection-2026-10-11.webp" alt="HTTPSサーバー、ポート、ユーザー名、パスを別々に入力するCyberduckの接続ダイアログ。パスワードはマスクされています。" width="1040" height="750" loading="lazy" decoding="async" /></a><figcaption>この検証済みダイアログではローカルのテスト接続を使用しました。実際のブックマークではサンプルサーバーをapi.dosya.devに置き換え、443を使用し、コピーしたマウントパスを保持してください。<a href="/screenshots/webdav-cyberduck-connection-2026-10-11.webp">スクリーンショットを原寸大で開く</a>。</figcaption></figure>

この接続画面は、分離された現在の実装のdosya APIに対するmacOSのCyberduck 9.5.4で取得しました。同じローカル確認では6つのコレクションを一覧表示し、58バイトのサンプルを転送しました。Windowsクライアントや本番環境の証明書の動作を検証したものではありません。実際の接続では`api.dosya.dev`の証明書を検証する必要があります。キーを入力する前に証明書やホスト名の警告を調べてください。

## 正しいルートを選択する

通常のワークスペースのブックマークには**All**、**Documents**、**Videos**、**Images**、**Shared**、**Deleted**が表示されます。アップロードする前に**All**を開き、移動先フォルダーに入ってください。マウントルートと他の5つのコレクションは、フルアクセスでも読み取り専用ビューです。**All**はワークスペースの実際のツリーを表すため、dosyaのファイル画面内に追加されたフォルダーではありません。

<figure class="help-screenshot"><a href="/screenshots/webdav-cyberduck-collections-2026-10-11.webp"><img src="/screenshots/webdav-cyberduck-collections-2026-10-11.webp" alt="サンプルのマウントに接続されたCyberduckに、All、Deleted、Documents、Images、Shared、Videosのコレクションが一覧表示されています。" width="2200" height="1600" loading="lazy" decoding="async" /></a><figcaption>AllをダブルクリックするとCyberduckのアップロードを受け付けるフォルダーに移動できます。Deletedは閲覧用ビューであり、復元操作ではありません。<a href="/screenshots/webdav-cyberduck-collections-2026-10-11.webp">スクリーンショットを原寸大で開く</a>。</figcaption></figure>

キーで**フォルダーを選択…**も使用する場合、選択されたフォルダーがルートになり、その子項目がすぐに表示されます。この場合Allコレクションはありません。同じコピー済みワークスペースマウントURLを使い、アンカーの名前を重ねて追加しないでください。アンカーをゴミ箱に移動すると、復元するまで接続できません。ワークスペースへの固定だけではフォルダーアンカーを意味しません。

## アップロードとダウンロードを確認する

1. `cyberduck-check-20261014.txt`など一意の名前で、小さなローカルテキストファイルを作成します。元ファイルはダウンロード先とは別の場所に保持してください。
2. **All**またはアンカー付きルート内の許可されたフォルダーを開きます。**File → Upload…**を使用し、サンプルを選んでCyberduckの転送完了を待ってください。この初回テストで上書きの確認が表示されたら停止してください。
3. ブラウザの一覧を更新します。dosyaの**ファイル**で同じワークスペースとフォルダーを開き、名前とバイト容量を比較してください。クライアントの転送完了だけでは目的の移動先を確認できません。
4. リモートのサンプルを別のローカルフォルダーにダウンロードします。ファイル比較またはSHA-256ツールを使い、元ファイルとバイトデータを比較してください。読み取り専用ブックマークでは、アップロードの代わりに内容がわかっている既存ファイルを使用します。
5. 接続を閉じて保存済みブックマークを開き直し、パスを確認してください。これはオンラインのファイル接続であり、オフラインのフォルダー同期の設定ではありません。

## 期待される結果

ブックマークで目的のルートを再び開け、Cyberduckからダウンロードしたテストファイルが元ファイルと一致します。クラウドコピーは同じdosyaワークスペースで使用できます。ブックマークを保存してもオフラインバックアップは作成されません。

## 制限と影響

WebDAVは無料と有料のアカウントで利用できます。ストレージ容量、ワークスペースの拡張子や容量のポリシー、明示的なロールやキーの制限は引き続き適用されます。プロトコルのプラン上限はWebDAVリクエストや同時接続を入口でカウントしませんが、日ごとのダウンロード送信量は対象です。別の制限としてユーザーごとに毎分600リクエスト、IPごとに1,200リクエストが許可されます。**429**の場合は**Retry-After**に従って待ち、並列転送を減らしてください。再接続を繰り返しても回数制限は解決しません。

新しいパスへのアップロードは201を返し、既存のパスの置換は204を返して新しいdosyaバージョンを書き込みます。ワークスペースで変更しない限り履歴は標準で10バージョンです。無料プランのオーナーのバージョンには7日後の保持期限による削除も適用されます。意図的に上書きする前に独立したコピーを保持してください。クライアントで削除すると対象の項目はゴミ箱に移動し、共有リンクは無効化されます。ゴミ箱は完全に消去するまでストレージを使用します。保持期間は無料プランのオーナーでは7日、その他のプランでは30日です。完全な消去は元に戻せず、復元しても無効化された共有リンクは再作成されません。

## 発生した問題を解決する

| レスポンス | 対処 |
| --- | --- |
| **401 Unauthorized**または再度のパスワード入力 | 完全なシークレット、オーナーのメールアドレス、有効期限、失効を確認してください。WordPressサイトキーではWebDAV認証できません。 |
| サインイン時の**500 Internal Server Error** | 認証情報サービスを待ってください。有効なシークレットが変わったと決めつけないでください。 |
| **403 This API key is not permitted to use WebDAV** | そのキーのプロトコル制限でWebDAVを選ぶか、このクライアント用の代替キーを作成してください。 |
| **403 This role is not permitted to use WebDAV** | ワークスペースのオーナーまたは管理者にWebDAVを許可するよう依頼してください。 |
| **403 This API key is pinned to a different workspace** | ブックマークのパスをキーの固定先ワークスペースに合わせてください。 |
| **411 Content-Length header is required** | アップロードリクエストにはバイト長が必要です。それを送信するクライアントモードで再試行してください。 |
| **409 Parent folder does not exist** | 更新し、Allまたはアンカーの下にある実際の移動先を開いてください。 |
| **423 Locked** | 再試行前にdosyaでファイルやフォルダーのロックを解決してください。 |
| **413**または**507** | 表示された容量の拒否理由または利用可能なストレージを確認してください。ブックマークを変更してもワークスペースの上限は上がりません。 |

Cyberduckはサーバーのレスポンスを独自のエラーダイアログにまとめることがあります。キーを伏せて、数値のレスポンス、ファイル名、時刻を記録してください。ルートでアップロードできない場合は**All**に入る必要があります。読み取り専用のスマートビューは再接続しても書き込み可能にはなりません。

## このコンピューターのアクセスを終了する

不要になったらCyberduckのセッションを切断し、ブックマークを削除してください。保存済み認証情報はキーチェーンアクセスまたは**Control Panel → User Accounts → Credential Manager → Windows Credentials**から別途削除します。dosyaの**プロフィール → API（APIキー）**で専用Cyberduckキーを失効させ、再利用を防いでください。ブックマークやキーを削除しても既存のクラウドファイルは残ります。ファイルの削除は別のクラウド操作です。

## 関連ガイド

- [WebDAV接続とプロトコルの動作](/integrations/webdav)
- [APIキーの管理](/developers/api-key)
