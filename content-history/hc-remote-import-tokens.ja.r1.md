---
{
  "articleId": "hc-remote-import-tokens",
  "locale": "ja",
  "revision": 1,
  "title": "リモートインポート用にクラウドサービスを認可する",
  "summary": "pCloudやBoxなど、トークンを使うインポート元に必要なトークンを生成してインポートフォームに貼り付け、コピー前に接続をテストします。",
  "category": "integrations",
  "articleSlug": "remote-import-tokens",
  "status": "published",
  "lastReviewed": "2026-11-08",
  "verification": "2026-11-08にapps/api/src/lib/rclone-import/allowlist.ts、apps/api/src/lib/rclone-import/backends.generated.ts、apps/web/src/components/rclone-import/rclone-form.tsx、apps/web/src/components/rclone-import/form-model.tsのローカルコードを確認しました。操作、ラベル、適用される制限をコードで確認しました。実際のクラウドアカウント、ライブインポート、実機ではテストしていません。",
  "related": [
    "hc-remote-import-start",
    "hc-remote-import-services",
    "hc-rclone-copy"
  ],
  "keywords": [
    "rclone authorize トークン",
    "pCloud Box 認可",
    "クラウドインポートのトークン"
  ],
  "sourceRevision": 1,
  "sourceHash": "da3e520a4989d4b53831999914af4eb3436b5ba2156dc764a79efa5a90f71847"
}
---
インポート元によっては、自分のコンピューターで**rclone authorize**を1回実行し、サインインしてトークンを取得する必要があります。その後のコピーは引き続きdosyaのサーバーで実行されます。インポート中にrcloneを起動したままにする必要はありません。

この認可手順は、自分のコンピューターでコピーを実行する[手元でのrclone転送](/integrations/rclone)とは異なります。

## トークンが必要なサービス

インポートフォームには、選択したサービスの正確なコマンドが表示されます。

| サービス | コマンド |
| --- | --- |
| pCloud | `rclone authorize "pcloud"` |
| Box | `rclone authorize "box"` |
| Citrix ShareFile | `rclone authorize "sharefile"` |
| Yandex Disk | `rclone authorize "yandex"` |
| Zoho WorkDrive | `rclone authorize "zoho"` |
| put.io | `rclone authorize "putio"` |
| premiumize.me | `rclone authorize "premiumizeme"` |
| HiDrive | `rclone authorize "hidrive"` |
| Huawei Drive | `rclone authorize "huaweidrive"` |

## トークンを取得して使う

1. **他のクラウドからインポート**を開き、**トークン**と表示されたサービスを選択します。
2. rcloneがまだインストールされていない場合は、[rclone設定ガイド](/integrations/rclone)のインストールリンクを使って自分のコンピューターにインストールします。
3. 認可コマンドの横にある**コピー**を使います。そのコマンドを自分のコンピューターのターミナルで実行します。
4. インポート元サービスのサインインと認可の案内に従って手続きを完了します。インポートしたいファイルがあるアカウントにサインインしていることを確認してください。
5. rcloneが出力したJSONトークン全体をコピーし、フォームの**トークン**欄に貼り付けます。前後に表示されるターミナルの案内は含めないでください。また、アクセストークンの値だけを貼り付けないでください。
6. ほかの必須の接続項目を入力し、**接続をテスト**を選択します。ファイル一覧が意図したアカウントのものか確認してください。
7. [クラウドインポートを開始する](/integrations/remote-import-start)へ進みます。

トークンは非公開にしてください。スクリーンショットやサポートへのメッセージに含めないでください。サービスがトークンを拒否した場合は、もう一度認可し、欄の値を入れ替えてから接続をテストしてください。トークンがあっても、ホスト名やリージョンなどサービスが求めるほかの項目は省略できません。

## 完了後の状態

接続テストを行うと、認可したアカウントのファイルが一覧表示されます。その後、ローカルのrcloneを起動したままにしなくても、インポート先を選んでサーバー側のコピーを開始できます。

## 関連ガイド

- [クラウドインポートを開始する](/integrations/remote-import-start)
- [対応するクラウドインポートサービスを選ぶ](/integrations/remote-import-services)
- [コンピューターでrcloneを実行する](/integrations/rclone)
