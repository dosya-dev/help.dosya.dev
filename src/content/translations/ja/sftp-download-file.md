---
{
  "articleId": "hc-sftp-download-file",
  "locale": "ja",
  "revision": 1,
  "title": "SFTPでファイルをダウンロード",
  "summary": "SFTPでdosyaのファイルをダウンロードし、ローカルのバイト数またはチェックサムを確認します。オフセット読み取り、権限、古くなったパスによる失敗について説明します。",
  "category": "integrations",
  "articleSlug": "sftp-download-file",
  "status": "published",
  "lastReviewed": "2026-11-08",
  "verification": "2026-10-14にapps/ftp-server/src/sftp.ts、apps/ftp-server/src/vfs.ts、apps/ftp-server/src/api.ts、apps/ftp-server/src/block-cache.ts、packages/test-harness/tests/sftp.int.test.tsとローカルでソースを照合しました。本番環境のオブジェクトはダウンロードしていません。",
  "related": [
    "hc-sftp-connect",
    "hc-sftp-restricted-key"
  ],
  "keywords": [
    "SFTP ファイル ダウンロード",
    "SFTPクライアント操作",
    "dosyaヘルプ",
    "クラウドストレージ連携"
  ],
  "sourceRevision": 5,
  "sourceHash": "ec2badf29d6a0232f95ea9a453c1f0e8b8f0020fe8b3dbebebecf0a6d5706ea5"
}
---
dosyaのSFTPは通常の読み取りとオフセット読み取りに対応しています。64 MiB未満のファイルはメモリ内の読み取り経路を使用し、64 MiB以上のファイルは範囲を限定したリクエストを使用します。そのため、大きなダウンロードは開始までに時間がかかったり速度が異なったりする場合があります。SFTPのダウンロードサイズに上限はありませんが、ロール、キー、送信量、同時実行数の制限によってリクエストが拒否される場合があります。

<figure class="help-screenshot"><a class="workflow-map-link" href="/screenshots/sftp-download-file-help-workflow-2026-10-14.webp" data-light-href="/screenshots/sftp-download-file-help-workflow-2026-10-14.webp" data-dark-href="/screenshots/sftp-download-file-help-workflow-2026-10-14-dark.webp"><picture class="workflow-map"><source data-theme-source="dark" media="not all" srcset="/screenshots/sftp-download-file-help-workflow-2026-10-14-dark.webp" type="image/webp" /><img src="/screenshots/sftp-download-file-help-workflow-2026-10-14.webp" alt="リモートのパスとサイズを記録し、新しいローカルパスにダウンロードし、バイトとSHA-256を比較して、変更されていないファイルのみ再開する4段階の手順。" width="1200" height="675" loading="lazy" decoding="async" /></picture></a><figcaption>リモートのパスとサイズを記録し、新しいローカルパスにダウンロードし、バイトとSHA-256を比較して、変更されていないファイルのみ再開する4段階の手順。<a class="workflow-map-full" href="/screenshots/sftp-download-file-help-workflow-2026-10-14.webp" data-light-href="/screenshots/sftp-download-file-help-workflow-2026-10-14.webp" data-dark-href="/screenshots/sftp-download-file-help-workflow-2026-10-14-dark.webp">スクリーンショットを原寸で開く</a>。</figcaption></figure>

SFTPプロトコルと目的のワークスペースを含む**読み取り専用**または**フルアクセス**のAPIキーを使用してください。サインインのユーザー名はキーオーナーのメールアドレスと、大文字と小文字も含めて完全に一致する必要があります。`/`で一覧にあるワークスペース名またはスラッグを選んでから、そのフォルダーにアクセスしてください。

## 手順

1. `sftp.dosya.dev`のポート`2222`に接続し、`ls`を実行して、ファイルがあるワークスペースに入ってください。リモートのパス名と、`stat`またはクライアントの一覧に表示されるサイズを記録します。
2. 古い部分コピーを今回のものと間違えないよう、新しいローカルの保存先を選んでください。OpenSSHでは`get "remote-name.ext" "./remote-name.ext"`を使います。GUIクライアントでは**ダウンロード**を使用できます。
3. `read failed`、**Permission denied**、**No such file**の応答がなく転送が完了するまで待ってください。フォルダーキャッシュでパスが見つからなかった場合、そのパスは一度再確認されます。
4. ローカルのバイト数をリモートの一覧と比較してください。整合性を確認するには、ダウンロードしたファイルのSHA-256を計算し、信頼できるチェックサムまたは別途検証した元ファイルのコピーと比較します。
5. 転送が停止してもリモートファイルが変更されていなければ、オフセット読み取りを行うクライアントで再開してください。中断中にリモートの名前、サイズ、現在のバージョンが変わった場合は必ず0からやり直します。
6. 完了したローカルファイルを開き、リモートフォルダーの一覧を再表示してください。2回目のダウンロードで異なるバイトが返った場合は、クライアントログと正確な操作を保存します。SFTPにはシェルやサーバー側のハッシュコマンドはありません。

<figure class="help-screenshot"><a href="/screenshots/developer-sftp-overview-2026-10-13.webp"><img src="/screenshots/developer-sftp-overview-2026-10-13.webp" alt="ダウンロードに使うgetを含むputとgetのコマンドがTransferカードに表示されたdosyaのSFTP概要。" width="1200" height="630" loading="lazy" decoding="async" /></a><figcaption>ダウンロードに使うgetを含むputとgetのコマンドがTransferカードに表示されたdosyaのSFTP概要。<a href="/screenshots/developer-sftp-overview-2026-10-13.webp">スクリーンショットを原寸で開く</a>。</figcaption></figure>

**Permission denied**は、ワークスペースのロールにSFTPまたはダウンロードへのアクセス権がないことを意味する場合があります。**No such file**は存在しないパスや非表示のパスを示します。ファイルが置き換わるとキャッシュされた識別子が古くなる場合があり、古いオブジェクトが404を返したときにゲートウェイはパスを一度更新します。回数制限された読み取りでは`Retry-After`に従って最大3回再試行し、一時的なGETのネットワークエラーまたは500/502/504エラーでは最大2回再試行します。

ダウンロードが成功するとローカルコピーだけが作成されます。リモートのdosyaファイルが削除、共有、変更されることはありません。クライアントが別途リモート削除を送信しない限り、ローカルでの削除はクラウドストレージに影響しません。

## 期待される結果

選択した保存先に完全なローカルファイルが1件あり、サイズが現在のリモート一覧と一致します。チェックサムの比較には実際にダウンロードされたバイトを使用します。元のファイルは同じdosyaワークスペースとフォルダーに残ります。

## 関連ガイド

- [SFTPクライアントを接続](/integrations/sftp-connect)
- [制限付きキーを使ってSFTPに接続](/integrations/sftp-restricted-key)
