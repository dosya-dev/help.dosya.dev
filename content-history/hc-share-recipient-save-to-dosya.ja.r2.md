---
{
  "articleId": "hc-share-recipient-save-to-dosya",
  "locale": "ja",
  "revision": 2,
  "title": "共有されたファイルを自分のdosyaに保存する",
  "summary": "共有されたファイル、フォルダー、複数のファイルを自分がオーナーのワークスペースにコピーする方法と、「dosyaに保存」が表示されない理由や保存が拒否される理由を説明します。",
  "category": "sharing",
  "articleSlug": "share-recipient-save-to-dosya",
  "status": "published",
  "lastReviewed": "2026-11-27",
  "verification": "2026-11-27にapps/web/src/pages/save-share.tsx、apps/web/src/pages/save-share.test.tsx、apps/web/src/router.tsx、apps/web/src/lib/post-auth-path.ts、apps/web/src/i18n/messages/en.json、src/components/share/ShareShell.astro、apps/api/src/pages/api/share/[token]/save.ts、apps/api/src/lib/share/shared-files.ts、apps/api/src/lib/share/egress.ts、apps/api/src/lib/share/downloads.tsと照合してローカルで確認しました。このガイドのために実際の保存は行っておらず、アカウント作成後に戻る流れも最初から最後までは確認していません。",
  "related": [
    "hc-share-recipient-open-link",
    "hc-share-recipient-download-file",
    "hc-share-recipient-password"
  ],
  "keywords": [
    "dosyaに保存",
    "共有ファイルを保存",
    "共有を自分のアカウントにコピー",
    "共有フォルダーを自分のファイルに追加",
    "共有リンクからワークスペースへ"
  ],
  "sourceRevision": 2,
  "sourceHash": "7f6fbd344dfd10991d620101408000341f060fd3afd786638389da2429f19c13"
}
---
dosyaの共有リンクを受け取ったら、先にダウンロードしなくても自分のコピーを保存できます。**dosyaに保存**を使うと、リンクの内容が自分のワークスペースのいずれかに直接コピーされます。1つのファイル、共有フォルダー、複数のファイルを含むリンクのどれにも使えます。

<figure class="help-screenshot"><a class="workflow-map-link" href="/screenshots/share-recipient-save-to-dosya-help-workflow-2026-11-27.webp" data-light-href="/screenshots/share-recipient-save-to-dosya-help-workflow-2026-11-27.webp" data-dark-href="/screenshots/share-recipient-save-to-dosya-help-workflow-2026-11-27-dark.webp"><picture class="workflow-map"><source data-theme-source="dark" media="not all" srcset="/screenshots/share-recipient-save-to-dosya-help-workflow-2026-11-27-dark.webp" type="image/webp" /><img src="/screenshots/share-recipient-save-to-dosya-help-workflow-2026-11-27.webp" alt="Save to dosyaを選ぶ、共有されたアイテムを確認する、ワークスペースとフォルダーを選ぶ、コピーを保存する、の4つのパネルで構成された手順図です。" width="1200" height="675" loading="lazy" decoding="async" /></picture></a><figcaption>保存したコピーは自分のものになり、自分のストレージを使います。<a class="workflow-map-full" href="/screenshots/share-recipient-save-to-dosya-help-workflow-2026-11-27.webp" data-light-href="/screenshots/share-recipient-save-to-dosya-help-workflow-2026-11-27.webp" data-dark-href="/screenshots/share-recipient-save-to-dosya-help-workflow-2026-11-27-dark.webp">スクリーンショットを原寸で開く</a>。</figcaption></figure>

## ボタンの場所

共有リンクを開きます。パスワードやメールで届いたコードを求められた場合は、先に入力してください。これらの認証については[共有リンクを開くガイド](/sharing/share-recipient-open-link)で説明しています。

内容が表示されたら、ページ下部のバーを確認します。**dosyaに保存**は**ダウンロード**と**リンクをコピー**の隣にあります。

次の2つの場合、ボタンは表示されません。

- 送信者がリンクを**閲覧のみ**に設定している場合。保存には元のデータが必要なため、閲覧のみのリンクは保存できません。
- 送信者のワークスペースが独自の共有ページのブランディングを使い、ボタンを非表示にしている場合。

## 手順：共有を保存する

1. **dosyaに保存**を選択します。dosyaのWebアプリが開きます。
2. サインインしていない場合は、サインインするか無料アカウントを作成します。サインインすると保存ページに戻ります。
3. 上部のカードを確認します。ファイルまたはフォルダーの名前、サイズまたは中身、**Shared by**と送信者の名前が表示されます。送信者のタイトルやメモがある場合は、その下に表示されます。
4. **ワークスペース**で、コピーを受け取るワークスペースを選びます。
5. **フォルダー**の初期値は**ルート（最上位）**です。**変更**を選択し、目的のフォルダーを開いてから、**このフォルダーを使用**を選択します。
6. **Save to**の後にワークスペース名が付いたボタンを選択します。コピー中は、ボタンの表示が**Saving to**に変わります。

共有フォルダーの場合、dosyaは選んだフォルダーの中に同じ名前の新しいフォルダーを作成します。サブフォルダーもコピーされます。このことは保存前にページに表示されます。

## 結果

**Saved to**に続けてワークスペース名と保存したファイルの件数を示すメッセージが表示されます。その後、dosyaの**ファイル**画面が開き、コピー先が表示されます。

一部のファイルをコピーできなかった場合は、同じメッセージに最初のファイル名とその理由が表示されます。残りのファイルは通常どおり保存されます。

## 保存するとどうなるか

- **完全なコピーです。**ファイルは自分のワークスペースに保存されます。送信者が後から行う変更やリンクの無効化は、コピーに影響しません。
- **自分のストレージを使います。**コピーしたファイルの容量は、アップロードと同じように、保存したワークスペースの使用量に加算されます。
- **1回のダウンロードとして数えられます。**送信者のリンクにはダウンロードが1回記録されますが、どこに保存したかは送信者にはわかりません。ダウンロード回数に上限があるリンクでは、含まれるファイルの数にかかわらず、1回の保存で1回分を使います。
- **写真の情報が削除される場合があります。**送信者が写真のメタデータを削除する設定にしている場合、保存された写真には位置情報、カメラ、撮影日時の情報が含まれません。

## 保存が拒否された場合

**Open the link and unlock it first.** リンクにはパスワードまたは招待されたメールアドレスが必要で、このブラウザではまだその認証を済ませていません。**共有ページを開く**を選択してロックを解除し、もう一度**dosyaに保存**を選択してください。この手順のヒントは[パスワードのガイド](/sharing/share-recipient-password)にあります。

**The sender turned off downloads.** リンクは閲覧のみです。共有ページで内容を見ることはできますが、保存はできません。

**This link has no downloads left.** 保存はダウンロードとして数えられ、送信者が設定した上限に達しています。上限を引き上げるか、新しいリンクを送るよう送信者に依頼してください。

**This link cannot be opened.** リンクの有効期限が切れたか、削除されています。有効なリンクを送れるのは送信者だけです。

**Your role cannot add files.** 現在のロールではアップロードが許可されていないワークスペースを選んでいます。別のワークスペースを選ぶか、そのワークスペースの管理者にアップロード権限を依頼してください。共有フォルダーを保存するには、フォルダーを作成する権限も必要です。

**You have no workspace to save into.** ワークスペースを作成してから、もう一度リンクを開いてください。

**The workspace is out of space.** dosyaはファイルを一切コピーせず、保存を中止します。空き容量を確保するか、残り容量に余裕のあるワークスペースを選んでください。

**The owner's daily share allowance is used up.** 無料プランのオーナーが共有したリンクには、日ごとの転送量の上限があります。時間をおいてもう一度お試しください。

## 1回の保存の上限

| 上限 | 値 |
| --- | --- |
| 1回の保存のファイル数 | 200 |
| 1回の保存の合計容量 | 10 GiB |
| 共有フォルダーから再作成されるフォルダー数 | 1,000 |
| アカウントあたりの保存回数 | 1時間あたり30回 |

リンクがこれらの上限のいずれかを超える場合は、より小さな単位のリンクに分けるよう送信者に依頼してください。[ダウンロードのガイド](/sharing/share-recipient-download-file)の説明に従って、ファイルをダウンロードしてから自分でアップロードすることもできます。

## スキップされるファイル

保存が成功しても、一部のファイルが含まれない場合があります。スキップされたファイルには、次のような理由が表示されます。

- 送信者がそのファイルだけダウンロードをオフにしている場合
- 写真のメタデータを削除する必要があるが、その形式では削除できないか、写真が大きすぎる場合
- ワークスペースでそのファイル形式がブロックされているか、ファイルがプランの1ファイルあたりの上限を超えている場合
- ファイルが送信者のストレージにもう存在しない場合

すべてのファイルがスキップされた場合は何も保存されず、ページに理由が赤字で表示されます。

## 関連ガイド

- [dosyaの共有リンクを初めて開く](/sharing/share-recipient-open-link)
- [共有から許可されたファイルをダウンロードする](/sharing/share-recipient-download-file)
- [利用できない共有リンクのトラブルシューティング](/sharing/unavailable-link)