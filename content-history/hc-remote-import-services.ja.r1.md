---
{
  "articleId": "hc-remote-import-services",
  "locale": "ja",
  "revision": 1,
  "title": "対応するクラウドインポートサービスを選ぶ",
  "summary": "リモートのクラウドインポートで利用できるサービスと対象外のインポート元を確認し、専用のインポート機能や、自分でrcloneを実行する方法が適している場合を説明します。",
  "category": "integrations",
  "articleSlug": "remote-import-services",
  "status": "published",
  "lastReviewed": "2026-11-08",
  "verification": "2026-11-08にapps/api/src/lib/rclone-import/allowlist.ts、apps/api/src/lib/rclone-import/options.ts、apps/web/src/components/rclone-import/remote-import-wizard.tsxのローカルコードを確認しました。操作、ラベル、適用される制限をコードで確認しました。実際のクラウドアカウント、ライブインポート、実機ではテストしていません。",
  "related": [
    "hc-remote-import",
    "hc-remote-import-tokens",
    "hc-rclone-copy"
  ],
  "keywords": [
    "リモートインポートのサービス",
    "MEGA pCloud Box インポート",
    "SFTP SMB WebDAV インポート"
  ],
  "sourceRevision": 1,
  "sourceHash": "a632bcb6afc455629cbfe5e44e84e385852933214f492a3e5045b9a0c4e4c9fa"
}
---
**連携 → 他のクラウドからインポート**でインポート元を選択します。**サービスを検索**、カテゴリフィルター、**すべてを表示**を使って探してください。転送はdosyaのサーバーで実行されます。[ローカルのrclone設定](/integrations/rclone)は、自分のコンピューターからファイルをコピーする別の方法です。

## 対応するサービスを選ぶ

| カテゴリ | サービス |
| --- | --- |
| オブジェクトストレージ | Amazon S3とS3互換ストレージ、Backblaze B2、Azure Blob Storage、Azure Files、Google Cloud Storage、OpenStack Swift、Storj、QingStor、Internet Archive、Akamai NetStorage、Cloudinary、ImageKit |
| サーバーとプロトコル | SFTP、FTP、SMB / CIFS、WebDAV、HTTPディレクトリー、Seafile、Enterprise File Fabric、DOI dataset |
| クラウドドライブ | MEGA、pCloud、Box、Citrix ShareFile、Yandex Disk、Zoho WorkDrive、put.io、premiumize.me、HiDrive、Koofr、OpenDrive、Mail.ru Cloud、SugarSync、PikPak、1Fichier、Gofile、Pixeldrain、Linkbox、Quatrix、FileLu、Filen、Internxt、Uloz.to、Files.com、Drime、Shade FS、Huawei Drive |

入力項目はサービスによって異なります。dosyaのパスワードではなく、インポート元のアカウントの認証情報を入力してください。**トークン**バッジは、追加の[認可手順](/integrations/remote-import-tokens)があることを示します。

## 別の方法を使うインポート元

Google Drive、OneDrive、Dropboxからインポートする場合は、それぞれの専用ガイドを参照してください。[Google Drive](/integrations/google-drive)、[OneDrive](/integrations/onedrive)、[Dropbox](/integrations/dropbox)のガイドがあります。

リモートインポートはiCloud、Proton Drive、Jottacloud、Google Photosに対応していません。Google Cloud StorageのバケットはGoogle PhotosやGoogle Driveとは異なります。

インポート元にはdosyaのサーバーから接続できる必要があります。プライベートネットワークのアドレス、localhost、dosya自体のアドレスは拒否されます。自宅ネットワーク内でしか利用できないNASは、そのプライベートアドレスを通じてリモートSMBやSFTPのインポート元として使えません。この拒否を回避するためだけにネットワークのセキュリティを変更しないでください。

サービスを選んだら、[接続をテストしてインポートを開始](/integrations/remote-import-start)してください。

## 完了後の状態

対応サービスを選択すると、接続に必要な入力項目が表示されます。接続テストに成功するとインポート元のファイルが一覧表示され、インポートするフォルダーを選べます。

## 関連ガイド

- [別のクラウドからインポートする](/integrations/remote-import)
- [リモートインポート用にクラウドサービスを認可する](/integrations/remote-import-tokens)
- [コンピューターでrcloneを実行する](/integrations/rclone)
