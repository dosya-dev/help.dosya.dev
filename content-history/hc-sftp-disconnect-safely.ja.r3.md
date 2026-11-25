---
{
  "articleId": "hc-sftp-disconnect-safely",
  "locale": "ja",
  "revision": 3,
  "title": "SFTPクライアントを安全に切断",
  "summary": "キュー内のすべてのSFTP転送を完了し、最終クローズ応答を待ってからセッションを切断し、保存されたAPIキーを安全に削除または無効化します。",
  "category": "integrations",
  "articleSlug": "sftp-disconnect-safely",
  "status": "published",
  "lastReviewed": "2026-11-08",
  "verification": "2026-10-14にapps/ftp-server/src/sftp.ts、apps/ftp-server/src/api.ts、apps/ftp-server/src/access.ts、apps/web/src/components/api-keys/api-keys-section.tsx、apps/help/src/content/articles/sftp-connect.mdとローカルでソースを照合しました。本番環境のSFTPセッションの切断や認証情報の無効化は行っていません。2026-10-23にapps/ftp-server/src/api.ts、apps/ftp-server/src/access.ts、apps/ftp-server/src/config.ts、apps/api/src/lib/api-key-auth.ts、apps/api/src/lib/kv-cache.tsと照合し、限定的なソース修正を確認しました。SFTPキャッシュのTTLと別のAPI認可キャッシュの伝播を区別し、設定可能な一覧反映遅延とバージョン置換について該当箇所に条件を明記しました。既存の全記事レビュー日とキャプチャーの対象範囲は変わりません。本番環境での操作は行っていません。",
  "related": [
    "hc-sftp-connect",
    "hc-sftp-troubleshoot"
  ],
  "keywords": [
    "SFTP 安全な切断",
    "SFTP接続の信頼性",
    "dosyaヘルプ",
    "クラウドストレージ連携"
  ],
  "sourceRevision": 6,
  "sourceHash": "e55d92ff90b1fae31d48b3f7164eeacc0d64fcddbbfd2903f061ec5cf13e0c45"
}
---
進行状況が初めて100%に達した時点では、転送はまだ安全に完了していません。dosyaはクライアントがファイルハンドルを閉じるまでSFTPアップロードをバッファーします。CLOSEの成功応答が返って初めて、クラウドへのアップロードが確定したことを確認できます。それより前に接続を閉じるとリモートファイルが残らない場合があり、ダウンロードが中断するとローカルに不完全なコピーが残る場合があります。

<figure class="help-screenshot"><a class="workflow-map-link" href="/screenshots/sftp-disconnect-safely-help-workflow-2026-10-14.webp" data-light-href="/screenshots/sftp-disconnect-safely-help-workflow-2026-10-14.webp" data-dark-href="/screenshots/sftp-disconnect-safely-help-workflow-2026-10-14-dark.webp"><picture class="workflow-map"><source data-theme-source="dark" media="not all" srcset="/screenshots/sftp-disconnect-safely-help-workflow-2026-10-14-dark.webp" type="image/webp" /><img src="/screenshots/sftp-disconnect-safely-help-workflow-2026-10-14.webp" alt="キュー内の転送のクローズを待ち、開いているSFTPハンドルを閉じ、端末に保存した認証情報を削除して専用キーを無効化する4段階の手順。" width="1200" height="675" loading="lazy" decoding="async" /></picture></a><figcaption>キュー内の転送のクローズを待ち、開いているSFTPハンドルを閉じ、端末に保存した認証情報を削除して専用キーを無効化する4段階の手順。<a class="workflow-map-full" href="/screenshots/sftp-disconnect-safely-help-workflow-2026-10-14.webp" data-light-href="/screenshots/sftp-disconnect-safely-help-workflow-2026-10-14.webp" data-dark-href="/screenshots/sftp-disconnect-safely-help-workflow-2026-10-14-dark.webp">スクリーンショットを原寸で開く</a>。</figcaption></figure>

切断前に、キューにアップロードやダウンロードが残っているか、完了した項目だけになっているかを確認してください。ワークスペースへのアクセスの変更、ストレージやポリシーによる拒否、サービスからのAPIエラーにより、アップロードはCLOSE時にも失敗する場合があります。ダウンロードはローカルクライアントが想定されるバイト数を書き込んだ時点で完了します。

## 手順

1. SFTPキューへの新しい作業の追加を止め、必要な転送がすべて実行中または再試行中でなくなるまで待ってください。`close`、`read`、`write`、ステータス2、ステータス3、ステータス4を示す失敗メッセージは保存してください。
2. アップロードの場合は保存先を更新するか一覧を再表示し、リモートの名前とサイズをローカルの元ファイルと比較してください。ダウンロードの場合はローカルのサイズを比較するか、ローカルでチェックサムを計算して正常なコピーと比較します。
3. セッションを終了する前に、開いているリモートエディターとファイルハンドルを閉じてください。OpenSSHのプロンプトでは`bye`を使います。グラフィカルクライアントではプロセスを終了せず、通常の切断コマンドを選びます。
4. クライアントにキュー内の転送や有効なdosyaセッションがないことを確認してください。それでも自動再接続する場合は、保存済みサイトのバックグラウンド同期を無効にするか、クライアントの起動リストからサイトを削除してください。
5. このコンピューターから接続できなくする場合は、クライアントのプライベートな認証情報ストアから保存された`dos_…`パスワードを削除してください。保存されたパスワードを削除しても、別の場所に保存された同じAPIキーのコピーは無効になりません。
6. アクセスを終了する場合は**プロフィール → API（APIキー）**を開き、専用キーを選んで**無効化**を選択してAPIキーを無効化してください。操作後に**APIキーを無効化しました。**と表示されます。SFTPはサインイン成功を最大60秒キャッシュしますが、API認可には別のキャッシュがあります。無効化が反映された後に再接続し、影響のない操作が拒否されることを確認してください。60秒は無効化全体の上限ではありません。

<figure class="help-screenshot"><a href="/screenshots/developer-sftp-overview-2026-10-13.webp"><img src="/screenshots/developer-sftp-overview-2026-10-13.webp" alt="クライアントセッションの終了前に使うGet API Key、ポート2222でのConnect、Transferの各段階が表示されたdosyaのSFTP概要。" width="1200" height="630" loading="lazy" decoding="async" /></a><figcaption>クライアントセッションの終了前に使うGet API Key、ポート2222でのConnect、Transferの各段階が表示されたdosyaのSFTP概要。<a href="/screenshots/developer-sftp-overview-2026-10-13.webp">スクリーンショットを原寸で開く</a>。</figcaption></figure>

キーを無効化すると以降の操作はできなくなりますが、転送済みのファイルは削除されません。セッションを終了しても、CLOSEの成功応答がすでに返ったクラウド上の変更は取り消されません。後片付けが必要か判断する前に保存先を確認してください。

キューが止まった場合は、操作名と長さが制限されたサーバーメッセージを保存してください。dosyaはAPIの403を**Permission denied**、404を**No such file**、それ以外の失敗をステータス4に変換します。キーと同じ形式の文字列は伏せられ、メッセージは180文字に制限されます。

## 期待される結果

クライアントに有効なファイルハンドルやキュー内の転送がなく、必要なファイルの最終的なバイトが確認され、セッションが閉じています。ローカルで削除した認証情報はその端末に残らず、無効化したキーはキャッシュの無効化が反映された後、新しい接続または認証済み操作で拒否されます。

## 関連ガイド

- [SFTPクライアントを接続](/integrations/sftp-connect)
- [SFTPのトラブルシューティング](/troubleshooting/sftp)
