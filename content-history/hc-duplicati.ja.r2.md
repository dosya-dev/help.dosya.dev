---
{
  "articleId": "hc-duplicati",
  "locale": "ja",
  "revision": 2,
  "title": "S3、WebDAV、SFTPを使ってDuplicatiでバックアップする",
  "summary": "S3、WebDAV、SFTP経由でdosyaをDuplicatiのバックアップ先に設定し、アップロードボリュームを上限内に保ち、ファイルを新しいフォルダーに復元します。",
  "category": "integrations",
  "articleSlug": "duplicati",
  "status": "published",
  "lastReviewed": "2026-11-29",
  "verification": "2026-11-08にsrc/pages/integration/duplicati.astro、apps/web/src/components/api-keys/create-key-dialog.tsx、apps/web/src/components/api-keys/api-keys-section.tsx、apps/web/src/lib/api-keys.ts、apps/web/src/pages/integrations/s3.tsx、apps/web/src/pages/integrations/webdav.tsx、apps/web/src/pages/integrations/sftp.tsx、apps/web/src/lib/integrations.ts、apps/api/src/pages/api/me/api-keys/s3-credentials.ts、apps/api/src/lib/s3/host-style.ts、apps/api/src/lib/s3/router.ts、apps/api/src/lib/s3/operations/subresources.ts、apps/api/src/lib/webdav/utils.ts、apps/api/src/pages/api/internal/files/purge-trash.ts、apps/ftp-server/src/vfs.tsをローカルで確認しました。Duplicatiの項目名とボリューム容量の案内はリポジトリ内のDuplicati 2.4.1向けガイドに従っています。Duplicatiのインストール、接続、バックアップ、復元、エンドツーエンドのテストは行っていません。 2026年11月29日、英語版リビジョン2に合わせてリビジョン2に更新しました。",
  "related": [
    "hc-s3-connect",
    "hc-webdav-connect",
    "hc-sftp-connect",
    "hc-nas-backup"
  ],
  "keywords": [
    "Duplicati バックアップ",
    "Duplicati S3 設定",
    "Duplicati WebDAV 設定",
    "Duplicati SFTP 設定",
    "バックアップ 復元",
    "リモートボリューム 容量"
  ],
  "sourceRevision": 1,
  "sourceHash": "50882ecc0520697fd70166193e60585d50d307226a0f00fd62e85bc04e724711"
}
---
DuplicatiはコンピューターまたはNAS上で動作し、バックアップの暗号化、スケジュール、保持、復元を管理します。dosyaはバックアップファイルを保存します。小さな元フォルダーから始め、残りのデータを追加する前に復元してください。

## 手順：バックアップ用の認証情報を準備する

1. dosyaでバックアップ先のワークスペースを選びます。S3の場合は**連携 → S3**を開き、**接続設定**にある`ws-`で始まる小文字のバケット名をコピーします。この名前でも、**Bucket**の横に表示されるワークスペースIDと同じワークスペースにアクセスできます。
2. **プロフィール → API（APIキー） → API：APIキーを作成**を開き、このバックアップ用のキー名を付けて**フルアクセス**を選びます。Duplicatiは検証や保持の処理においてバックアップファイルの一覧表示、アップロード、ダウンロード、削除を行う必要があります。
3. **制限と有効期限**の**プロトコル**で**選択したもののみ**を選び、バックアップ先に合わせて**「S3」ゲートウェイ**、**WebDAV**、**SFTP**のいずれかを選択します。バックアップ先の**ワークスペース**を選び、有効期限や時間の制限を確認します。
4. **キーを生成**を選択します。WebDAVまたはSFTPでは、`dos_…` APIキーをこの時点で保存し、接続パスワードとして使用します。
5. S3では保存したキーの行を展開し、**S3認証情報**の横にある**有効化**を選択します。ダイアログを閉じる前に**アクセスキーID**と**シークレットアクセスキー**を保存してください。シークレットは生成時に一度だけ表示されます。

ワークスペースのロールには、選択したプロトコルとDuplicatiに必要なファイル操作が許可されている必要があります。バックアップジョブごとに別のバックアップ先フォルダーを使用してください。

## S3でバックアップを追加する

Duplicatiで**Add backup → New backup**を選択します。バックアップに名前を付け、**Encryption**をAES-256のままにしてパスフレーズを設定します。コンピューターやNAS以外の場所に保存してください。dosyaはこのパスフレーズなしに暗号化されたバックアップを復旧できません。

バックアップ先の手順では**Select storage type**で**S3 Compatible**を選択します。

| 項目 | 値 |
| --- | --- |
| Server | `s3.dosya.dev` |
| Use TLS (https) | オン |
| Bucket name | 連携 → S3にある小文字の`ws-…`名 |
| Folder path | `duplicati/laptop`などの専用パス |
| Access Key ID | 生成した`DOSYA…`アクセスキーID |
| Secret Access Key | 対応するS3シークレット |

**AWS Library**は既定のままにしてください。既存のワークスペースバケットを使います。Duplicatiでは新しいdosyaワークスペースは作成できません。ここにワークスペースIDを入力しないでください。IDには大文字が含まれるため、Duplicatiは無効なバケット名として扱い、MinIO Libraryは拒否します。

**Test now**を選択し、続行前に接続の成功を確認します。未使用のバックアップ先であれば、空と表示されます。Duplicatiがバケットの作成を求める場合は、先にバケット名とキーのアクセス権限を再確認してください。

## 代わりにWebDAVを使用する

バックアップ先の種類に**WebDAV**を選び、次のように設定します。

| 項目 | 値 |
| --- | --- |
| Server | `api.dosya.dev` |
| Use SSL | オン |
| Path on server | 連携 → WebDAVのアドレスにあるパスに専用のバックアップフォルダーを追加 |
| Username | dosyaアカウントのメールアドレス |
| Password | WebDAVを許可する`dos_…` APIキー |

たとえばアプリに`https://api.dosya.dev/webdav/mount/ws_example/Personal/`と表示される場合、**Path on server**には`webdav/mount/ws_example/Personal/duplicati-laptop`を使用します。自分のアドレスにあるワークスペースIDとラベルを維持してください。URL全体をサーバー欄に貼り付けないでください。

**Test now**を選択します。新しいバックアップフォルダーはワークスペースのパス内に置く必要があります。

## 代わりにSFTPを使用する

バックアップ先の種類に**SFTP (SSH)**を選択します。

| 項目 | 値 |
| --- | --- |
| Server | `sftp.dosya.dev` |
| Port | `2222` |
| Folder path | `/<workspace name>/duplicati-laptop` |
| Username | dosyaアカウントのメールアドレス |
| Password | SFTPを許可する`dos_…` APIキー |

SFTPのパスにはワークスペースの表示名を使用してください。サーバーのルートにはワークスペースが一覧表示されるため、バックアップフォルダーはその中に置く必要があります。深いパスを選ぶ場合は親フォルダーを先に作成してください。Duplicatiが設定時に作成できるのは、存在しないフォルダーの連続した階層全体ではなく1階層です。

**Test now**を選択します。SSHホスト鍵の警告が表示された場合は、予期しない鍵を承認する前に[SFTPホスト鍵のガイド](/integrations/sftp-host-key-warning)に従ってください。

## 元、スケジュール、保持を選ぶ

1. Duplicatiで元のファイルとフォルダーを選び、コンピューターまたはNASが稼働している時間に合うスケジュールを設定します。
2. オプションの手順で**Remote volume size**を**50 MB**のままにします。**64 MB以下**を維持してください。大きなアップロードリクエストは拒否される場合があり、この値を上げるとバックアップが失敗する可能性があります。
3. **Smart backup retention**などの**Backup retention**を選び、保持するバージョンのために十分なワークスペース容量を確保します。
4. リモートファイルロックやS3 Object Lockのオプションはオフのままにします。dosyaゲートウェイはS3 Object Lockに対応していません。
5. ジョブを保存して実行します。Duplicatiの完了を待ち、復元をテストしてください。

削除されたボリュームはdosyaのゴミ箱に残り、完全に削除されるまでストレージに計上されます。自動削除の期間はワークスペースオーナーが無料プランなら7日、有料プランなら30日です。そのためDuplicatiの保持期間を短くしてもdosyaの容量は直ちには解放されない場合があります。

## ファイルを復元して確認する

Duplicatiで**Restore**を開いてバックアップを選び、バージョンと復元するファイルを選択します。最初のテストでは新しいフォルダーに復元し、復元されたファイルを開いて内容を確認してください。

元のコンピューターが利用できない場合は別のコンピューターにDuplicatiをインストールし、**Restore → Direct restore from backup files**を選択します。同じバックアップ先と暗号化パスフレーズを入力してください。接続用の認証情報を失った場合はバックアップ先にアクセスできる新しいdosyaキーで代替できますが、暗号化パスフレーズの代わりにはなりません。

バックアップファイルはDuplicatiで管理してください。個々のボリュームをdosyaで名前変更または削除すると復元できなくなる場合があります。

## よくある問題への対処

- **Bucket name is invalid**または**Bucket name cannot have upper case**：ワークスペースIDを、連携 → S3にある小文字の`ws-`名に置き換え、**AWS Library**のままにしてください。同じワークスペースにつながるため、既存のバックアップはそのまま残ります。
- 接続拒否または認証失敗：TLSまたはSSL、認証情報の種類、プロトコルの制限、ワークスペースの権限を確認します。S3には生成されたアクセスキーの組が必要で、WebDAVとSFTPには`dos_…`キーが必要です。
- 大きなボリュームのアップロードが失敗する：**Remote volume size**を50 MBに戻し、ジョブのアップロードエラーを確認します。
- SFTPフォルダーが見つからない：ワークスペース名を含め、存在しない親フォルダーを作成します。
- ストレージがいっぱい：ジョブの保持期間を変える前に、有効なバックアップ、保持されたバージョン、ゴミ箱を確認します。

## 期待される結果

Duplicatiがバックアップを完了し、テストファイルを別のフォルダーに復元します。スケジュールされたジョブを信頼する前に、復元したファイルを開いてください。

## 関連ガイド

- [S3互換クライアントを接続する](/integrations/s3-connect)
- [WebDAVで接続する](/integrations/webdav)
- [SFTPで接続する](/integrations/sftp-connect)
- [NASをバックアップする](/integrations/nas-backup)
