---
{
  "articleId": "hc-nas-backup",
  "locale": "ja",
  "revision": 1,
  "title": "Synology、QNAP、ASUSTORのNASをバックアップする",
  "summary": "S3認証情報でNASのバックアップアプリをdosyaに接続し、Synology、QNAP、ASUSTORに適した設定を選んで復元をテストします。",
  "category": "integrations",
  "articleSlug": "nas-backup",
  "status": "published",
  "lastReviewed": "2026-11-09",
  "verification": "2026-11-08にsrc/lib/nas-guides.ts、src/pages/nas-cloud-backup/synology-hyper-backup.astro、src/pages/nas-cloud-backup/qnap-hybrid-backup-sync.astro、src/pages/nas-cloud-backup/asustor-cloud-backup.astro、apps/web/src/components/api-keys/create-key-dialog.tsx、apps/web/src/components/api-keys/api-keys-section.tsx、apps/web/src/lib/api-keys.ts、apps/web/src/pages/integrations/s3.tsx、apps/web/src/pages/integrations/sftp.tsx、apps/web/src/lib/integrations.ts、apps/api/src/pages/api/me/api-keys/s3-credentials.ts、apps/api/src/lib/s3/host-style.ts、apps/api/src/lib/s3/router.ts、apps/api/src/lib/s3/operations/subresources.ts、apps/api/src/pages/api/internal/files/purge-trash.ts、apps/ftp-server/src/vfs.tsをローカルで確認しました。ベンダーの項目名とバックアップ手順はリポジトリの各ガイドに従っています。NAS実機、バックアップ、復元、エンドツーエンドのテストは行っていません。",
  "related": [
    "hc-s3-connect",
    "hc-api-key",
    "hc-duplicati",
    "hc-trash-retention"
  ],
  "keywords": [
    "NAS バックアップ",
    "Synology Hyper Backup 設定",
    "QNAP HBS 3 設定",
    "ASUSTOR Cloud Backup Center 設定",
    "S3 バックアップ",
    "NAS 復元"
  ],
  "sourceRevision": 1,
  "sourceHash": "09ff1b6556424559a32c5c8f71255dcc7fb3307f882c86f49859ebe3a739458b"
}
---
NASのバックアップアプリはスケジュールに従ってファイルをdosyaに送信できます。SynologyではHyper Backup、QNAPではHybrid Backup Sync 3、ASUSTORではCloud Backup Centerを使用します。バックアップジョブと復元は各アプリで管理します。

## 手順：バックアップ先と認証情報を準備する

NASのバックアップアプリをインストールまたは更新してください。時計が正しくないとS3認証が失敗する場合があるため、NASの時計を時刻サーバーと同期します。ファイル、保持するバックアップバージョン、削除済みバックアップデータを収容できる容量のdosyaワークスペースを選びます。

1. dosyaでバックアップ先のワークスペースを選択し、**連携 → S3**を開きます。表示名ではなくワークスペースIDである**Bucket**をコピーします。
2. **プロフィール → API（APIキー） → API：APIキーを作成**を開きます。このNAS用のキー名を付け、**フルアクセス**を選択します。これによりバックアップアプリはアップロード、検証、復元、古いバックアップデータの削除を行えます。
3. **制限と有効期限**を開き、**プロトコル**で**選択したもののみ**と**「S3」ゲートウェイ**を選びます。**ワークスペース**をバックアップ先に設定します。有効期限や利用時間の制限がバックアップのスケジュールに合うことを確認します。
4. **キーを生成**を選択します。新しいキーの行を展開し、**S3認証情報**の横にある**有効化**を選択します。
5. **アクセスキーID**と**シークレットアクセスキー**を保存します。シークレットは生成時に一度だけ表示されます。これらがNASのS3フォーム用の認証情報です。`dos_…` APIキーは別の認証情報です。

既存のワークスペースをバケットとして使用してください。バックアップアプリでバケットを作成してもdosyaワークスペースは作成できません。ワークスペースのロールにも、ジョブに必要なS3アクセスとファイル操作が許可されている必要があります。

## Synology：Hyper Backup

DSM 7の**Package Center**からHyper Backupをインストールします。Hyper Backupで**+ → Data backup task**を選び、**S3 Storage**、**Next → Create backup task**の順に選択します。

| 項目 | 値 |
| --- | --- |
| S3 Server | **Custom Server URL** |
| Server address | `s3.dosya.dev` |
| Signature version | **v4** |
| Request style | **Path Style** |
| Access key / Secret key | 生成したS3認証情報 |
| Bucket name | 一覧からワークスペースIDを選択 |
| Directory | `HyperBackup`など専用のフォルダー |

1. バックアップする共有フォルダーと対応するアプリ設定を選択します。
2. **Backup Settings**でスケジュールと整合性チェックを設定します。**Enable client-side encryption**を有効にする場合は、パスワードとダウンロードしたキーファイルをNAS以外の場所に保存します。暗号化と圧縮はタスク作成後に変更できないため、先に決めてください。
3. **Rotation Settings**でバックアップのローテーションを有効にし、**Smart Recycle**などの保持ポリシーを選びます。ストレージに収まるバージョン数を設定します。
4. すぐにバックアップするか尋ねられたら**No**を選びます。タスク設定を開き、**Multipart Upload Part Size**を**64 MB**に変更してから**Back up now**を選択します。既定の512 MBのパートはこの接続には大きすぎます。

最初のバックアップ後、タスクの虫眼鏡から**Backup Explorer**を開きます。バージョンを選び、**Copy to**または**Download**で数ファイルを復元します。フォルダー全体の場合は**Restore → Data**を使い、最初のテストでは別のバックアップ先を選んでください。

NASを交換した場合は**Restore → Data → Restore from existing repositories**を使い、同じS3情報を入力してバックアップフォルダーを選択します。暗号化を有効にした場合はパスワードまたはキーファイルが必要です。

## QNAP：Hybrid Backup Sync 3

**App Center**からHBS 3をインストールし、**Storage Spaces → Create → Amazon S3 & S3 Compatible**を開きます。

| 項目 | 値 |
| --- | --- |
| Name | `dosya` |
| Service provider | **S3 Compatible** |
| Server address | `s3.dosya.dev` |
| Signature version | **v4** |
| Region | `us-east-1` |
| Access key / Secret key | 生成したS3認証情報 |
| Use SSL connection | オン |
| Validate SSL certificate | オン |
| Use a proxy server | ネットワークで必要な場合を除きオフ |

1. **Create**を選び、**Backup & Restore → Create → New backup job**を開きます。
2. 元フォルダー、**dosya**ストレージスペース、バケットとしてワークスペースID、`HBS3`などの専用フォルダーを選びます。
3. **Scheduler**と**Version Management**を設定します。バージョン管理を有効にし、保持するバージョン数を選びます。
4. **Methods**で**Use QuDedup**と**Use data compression**を有効にします。必要に応じて**Policies**で**Use client-side encryption**を有効にし、パスワードをNAS以外に保存します。後から変更できません。
5. **Back up now**を選択します。完了後、**Backup & Restore**でジョブを選び、**Restore**を選択します。別のフォルダーに復元するには**Selected location**を使用します。

NAS交換後にこのクラウドバックアップを再接続する場合はQuDedupを有効のままにしてください。新しいNASで同じストレージスペースを追加し、**Create → Restore job**で復元するか、**Create → Relink backup job**で既存バックアップを継続できます。HBS 3にはSFTPのバックアップ先はありません。

## ASUSTOR：Cloud Backup Center

**App Central**からCloud Backup Centerをインストールまたは更新します。カスタムS3サーバーにはADM 4でバージョン1.0.3以降、ADM 5で1.0.4以降を使用します。**Start**または**+**を開き、**Amazon S3**を選んで**Next**を選択します。

| 項目 | 値 |
| --- | --- |
| Server | **Optional Server** |
| Server address | `s3.dosya.dev` |
| Signature | **Version 4** |
| Access key / Secret key | 生成したS3認証情報 |
| Transfer mode | **Upload** |
| Enable SSL/TLS | オン |

1. NASの元フォルダーと、バケット一覧のワークスペースIDを選びます。専用のバックアップ先フォルダーを選択します。
2. **1-on-1 Folder Synchronization**を選ぶと、以後の実行では変更が送信され、削除も反映されます。そのため元ファイルを削除するとdosyaのコピーも削除される場合があります。
3. **Scheduled backup**を選んで時刻を設定します。詳細設定で**Enable multipart uploads**を有効にし、**Maximum simultaneous transfer**を4以下に設定して、ジョブに名前を付けて**Finish**を選択します。
4. **Back up now**を実行します。復元をテストするには、同じ接続と**Transfer mode → Download**で別のジョブを作成します。バックアップフォルダーを空のNASフォルダーにダウンロードします。

代わりに**SFTP**を使用する場合、**Host**に`sftp.dosya.dev`、**Port**に`2222`、**Username**にアカウントのメールアドレス、**Password**にSFTPが許可された`dos_…` APIキーを設定します。ワークスペースを名前で選び、その後バックアップフォルダーを選択します。S3認証情報はSFTPのパスワードではありません。

Cloud Backup Centerの文書化された手順では、クライアント側の暗号化やバックアップバージョンの保持は確立されません。暗号化されたバージョン管理付きバックアップが必要な場合は[Duplicati](/integrations/duplicati)を検討してください。

## 結果の確認と失敗への対処

NASアプリでジョブの完了を確認し、数ファイルを別のフォルダーに復元して開いてください。dosyaにバックアップファイルが見えるだけでは、アプリで復元できることの証明にはなりません。リポジトリのファイルをdosyaで名前変更や削除するのではなく、バックアップアプリで管理してください。

認証エラーでは時計、コピーしたS3のキーの組、署名バージョン、プロトコルの制限、ワークスペースへのアクセスを確認してください。Synologyで大きなアップロードが失敗する場合は64 MBのパート容量を確認します。dosyaゲートウェイはS3 Object Lockと不変ストレージのオプションに対応していないため、オフにしてください。

削除されたバックアップデータはゴミ箱にある間もストレージに計上されます。自動削除はワークスペースオーナーのプランにより、無料プランでは7日、有料プランでは30日です。保持期間を選ぶ際にその分の余裕を確保してください。

## 期待される結果

NASアプリでジョブが完了し、別のフォルダーへの復元で開けるファイルが得られます。今後の復元のために接続情報と暗号化の復旧情報を保管してください。

## 関連ガイド

- [S3互換クライアントを接続する](/integrations/s3-connect)
- [APIキーを管理する](/developers/api-key)
- [ゴミ箱の保持期間を理解する](/files/trash-retention)
