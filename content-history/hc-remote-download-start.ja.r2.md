---
{
  "articleId": "hc-remote-download-start",
  "locale": "ja",
  "revision": 2,
  "title": "直接URLからリモートダウンロードを開始する",
  "summary": "HTTPSファイルの直接URLからサーバー側でリモートダウンロードを開始し、dosyaの保存先フォルダーを選択します。権限、サイズ、容量、URLによる開始拒否にも対処します。",
  "category": "integrations",
  "articleSlug": "remote-download-start",
  "status": "published",
  "lastReviewed": "2026-12-18",
  "verification": "2026-10-14にapps/web/src/pages/integrations/remote-download.tsx、apps/api/src/pages/api/remote-downloads/index.ts、apps/api/src/lib/remote-download/probe.ts、apps/api/src/lib/remote-download/types.ts、apps/api/src/lib/ingest/register.tsのコードをローカルで確認しました。外部URLや本番ワークスペースへの取得は行っていません。2026-12-18にapps/api/src/lib/remote-download/daily-cap.tsのプラン別リモートダウンロード上限に合わせて改訂しました。",
  "related": [
    "hc-remote-download",
    "hc-storage-usage"
  ],
  "keywords": [
    "リモートダウンロード 直接URL",
    "サーバー側 ファイルアップロード",
    "クラウドストレージ URL取得",
    "dosya リモートダウンロード 制限"
  ],
  "sourceRevision": 6,
  "sourceHash": "3a8b4cd9b1a7cfdf7b289cfddeceed185d7f0f7173e3bcec9849f7ce5deafb5d"
}
---
リモートダウンロードでは、公開されたHTTPSファイルをdosyaのサーバーで取得し、選択したワークスペースのフォルダーに登録します。ファイル転送にブラウザの接続は使われません。ジョブ開始後はページを閉じられます。

<figure class="help-screenshot"><a href="/screenshots/remote-download-start-help-workflow-2026-10-14.webp"><img src="/screenshots/remote-download-start-help-workflow-2026-10-14.webp" alt="HTTPSファイルの直接URL、Homeまたは選択したフォルダーの保存先、Fetch fileボタン、待機中のジョブ行を示すリモートダウンロードの開始画面。" width="1200" height="675" loading="lazy" decoding="async" /></a><figcaption>直接ダウンロードできるHTTPSオブジェクトを目的のフォルダーに送信し、dosyaがサーバー側に待機中のジョブを作成したことを確認します。<a href="/screenshots/remote-download-start-help-workflow-2026-10-14.webp">スクリーンショットを原寸で開く</a>。</figcaption></figure>

## 要件と制限

保存先にファイルを追加できる権限がロールに必要です。フォルダーにアクセスを限定されたメンバーは、許可されたフォルダー階層にのみ取得できます。ワークスペースのストレージ容量、ファイルごとの上限、許可またはブロックされた拡張子、ロックされたバックアップのルールは、完了前または完了時に適用されます。

取得元は、公開ネットワークから名前解決でき、ファイルのバイトデータと正のサイズを返す`https` URLである必要があります。Google DriveやDropboxの共有ページはHTMLなので拒否されます。代わりに直接ダウンロードできるアドレスを取得してください。dosyaは最大**5回のリダイレクト**をたどり、各転送先をプライベートアドレスの制限に照らして再確認します。

実行できるジョブの数は、ワークスペースのオーナーのプランによって異なります。無料プラン、および支払いが滞っている有料プランでは、1つのワークスペースで同時に実行できるリモートジョブは最大**3件**で、直近**24時間**に開始できるジョブは**20件**です。有料プラン（トライアルを含む）では、ワークスペースごとに同時に**30件**まで実行でき、ワークスペース単位の1日の件数はありません。さらにどのプランでも、1つのアカウントが所有するすべてのワークスペースで開始したジョブが数えられ、別の上限を個別に取り決めていない限り、直近24時間で最大**1,000件**です。古い行を非表示にしても、どちらの件数の枠も空きません。

リンクのカードの下部にある帯には、適用される件数が**過去24時間で 4 / 20**のように表示されます。無料プランのワークスペースでは、上限の80%未満の間はそこに**今すぐアップグレード**のリンクも表示されます。上限の80%に達すると、帯に**1日の上限にまもなく達します。**が加わります。上限に達すると**1日の上限に達しました。**と表示され、次の枠が空くまでの時間が**次の枠は … 後に空きます。**の形で示されます。それまで**ファイルを取得**は無効のままです。ダウンロードの実行中は、サイドバーの**連携**の項目に表示される進行状況のポップオーバーにも同じ件数が表示されます。

範囲取得に対応し強いETagを持つ取得元は最大**1 TB**、再開できない取得元は最大**10 GiB**です。いずれの場合も、ワークスペースのポリシーでさらに小さい上限が設定されていれば拒否されることがあります。

## 手順

1. 保存先のワークスペースに切り替え、**連携 → Remote Downloads**を開きます。
2. `https://example.com/big-file.zip`が表示されている欄に直接URLを貼り付けます。
3. ワークスペースのルートを保存先にするにはフォルダーボタンを**ホーム**のままにします。別の保存先にするにはボタンを選択して**フォルダーにダウンロード**を開き、有効なフォルダーを選んで**選択**を押します。
4. **ファイルを取得**を選択します。dosyaはまずURL、報告されたサイズ、コンテンツタイプ、範囲取得への対応、容量、ワークスペースのポリシーを確認します。
5. **ダウンロードを開始しました。**が表示されるまで待ちます。メッセージには**「dosya」がファイルを取得中です。このページを閉じても問題ありません。**と表示されます。ステータスが**待機中**の新しい行が現れます。

<figure class="help-screenshot"><a href="/screenshots/remote-downloads-overview-2026-10-13.webp"><img src="/screenshots/remote-downloads-overview-2026-10-13.webp" alt="URL入力欄、Homeの保存先選択、Fetch fileの操作、ジョブ一覧を示すdosyaのRemote Downloadsページ。" width="1200" height="630" loading="lazy" decoding="async" /></a><figcaption>開始ページでは、URLの送信、保存先の選択、最初の待機中ステータスをワークスペースごとの画面で確認できます。<a href="/screenshots/remote-downloads-overview-2026-10-13.webp">スクリーンショットを原寸で開く</a>。</figcaption></figure>

## 開始が拒否された場合

- **Could not start download – You don't have permission to add files**が表示された場合は、ロールまたは保存先を変更する必要があります。
- **That looks like a web page, not a file – paste a direct link to the file itself**は、取得元がHTMLを返したことを示します。
- **The server didn't report a file size, so this link can't be fetched**は、必要な正のサイズをdosyaが確認できなかったことを示します。
- **This address isn't allowed**は、プライベート、ループバックなど許可されていないネットワークへの接続を防ぐものです。
- **This file is too large to fetch**は、転送方式の上限である再開可能な場合の1 TBまたはストリームの10 GiBを超えたことを示します。
- **Only 3 downloads can run at once - wait for one to finish**は無料プランの同時実行数の上限です。有料プランではメッセージの数字が30になります。**Daily limit of 20 remote downloads reached**は無料プランのワークスペースごとの件数で、以前の開始が直近1日の対象外になると解除されます。**Daily limit of 1,000 remote downloads per account reached**は、すべてのプランに適用されるアカウント全体の件数です。
- **Folder not found in this workspace**は、選択した保存先が古い、ゴミ箱にある、または別のワークスペースに属していることを示します。

保存されるファイル名は、利用可能な場合は`Content-Disposition`から、それ以外は最終URLから取得され、最大200文字の単一パスセグメントに整形されます。同名の有効なファイルがある場合は、新しいファイルに`report (2).pdf`のような接尾辞を付けます。既存のファイルは上書きされません。

## 操作後の状態

開始通知が表示され、最新のジョブ行に整形されたファイル名、`queued`のステータス、転送済み0バイト、選択したワークスペースの保存先が記録されます。ジョブが**完了**になり、サーバーが完了したオブジェクトを登録するまで、ファイルはファイル一覧に表示されません。

## 関連ガイド

- [リモートURLをダウンロードする](/integrations/remote-download)
- [ストレージの制限を理解する](/uploading/storage-usage)
