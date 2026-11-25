---
{
  "articleId": "hc-wordpress-plugin-install",
  "locale": "ja",
  "revision": 1,
  "title": "dosya WordPressバックアッププラグインをインストールする",
  "summary": "公式ZIPからdosya Backupをインストールし、既定のスケジュールを確認してワークスペースに接続し、利用する前に最初のクラウドバックアップを検証します。",
  "category": "integrations",
  "articleSlug": "wordpress-plugin-install",
  "status": "published",
  "lastReviewed": "2026-11-09",
  "verification": "2026-10-14に実装を確認しました。本番アカウントやネイティブクライアントへのインストールは行っていません。製品の確認先：src/lib/wordpress-integration.ts；src/pages/integration/wordpress.astro；apps/wordpress/dosya-backup.php；apps/wordpress/bin/build；apps/wordpress/src/Wp/Plugin.php；apps/wordpress/src/Wp/SettingsSchema.php；apps/wordpress/src/Wp/Scheduler.php；apps/wordpress/src/Wp/Connector.php；apps/wordpress/src/Wp/SiteKeyStore.php；apps/wordpress/src/Wp/Admin/ViewModel/ConnectCard.php；apps/wordpress/src/Wp/Admin/ViewModel/BackupRow.php；apps/wordpress/src/Wp/Admin/ViewModel/StatusCard.php；apps/wordpress/src/Wp/Admin/templates/partials/status-card.php；apps/wordpress/src/Wp/Admin/AdminPage.php；apps/wordpress/assets/js/backups.js；apps/api/src/lib/wp/connect.ts；apps/api/src/lib/wp/site-auth.ts；apps/api/src/lib/plans.ts；apps/api/src/pages/api/wp/connect/authorize.ts；apps/wordpress/tests/unit/Wp/ConnectorPkceTest.php；apps/wordpress/tests/unit/Wp/SettingsSchemaTest.php；apps/wordpress/src/Wp/Admin/Ajax.php；apps/wordpress/src/Wp/Admin/Connect.php；apps/api/src/pages/api/wp/connect/exchange.ts；apps/wordpress/src/Wp/Admin/ViewModel/RunningCard.php。外部クライアントの手順はhttps://wordpress.org/documentation/article/manage-plugins/とhttps://developer.wordpress.org/plugins/cron/で確認しました。ライト・ダークの手順図は実画面ではなく確認した操作と結果を示します。2026-10-23の限定的な確認：apps/wordpress/src/Wp/SiteKeyStore.php::sealはsodium_crypto_secretboxが利用できない場合plain:値を返し、apps/wordpress/src/Wp/Admin/templates/dosya.phpはキーが暗号化されていない警告を表示します。キーの保存に関する記述にその条件を反映し、記事全体の元の確認日は維持しています。",
  "related": [
    "hc-wordpress-connect",
    "hc-wordpress-backups"
  ],
  "keywords": [
    "WordPress クラウドバックアップ プラグイン インストール",
    "dosya-backup.zip インストール",
    "WordPress 6.0 PHP 7.4 要件",
    "Connect to dosya 接続",
    "WordPress バックアップ 検証",
    "WordPress バックアップ スケジュール"
  ],
  "sourceRevision": 6,
  "sourceHash": "973039d6af2e1191bb13731a39f0e33ea7b83b7e726e9428af8c17f5c97582d8"
}
---
WordPressで公式ZIPを使って**dosya Backup 0.3.0**をインストールし、サーバー外にバックアップを保存する場合はサイトをdosyaに接続してください。インストール、承認、最初のバックアップは別々に確認します。dosyaアカウントがなくてもローカルバックアップは作成できますが、クラウドへのアップロードにはサイトの接続が必要です。

## サイトを確認してダウンロードする

プラグインには**WordPress 6.0以降**、**PHP 7.4以降**、**64ビットPHP**、**mysqliを通じたMySQLまたはMariaDB接続**が必要です。プラグインのインストールと有効化が許可されたWordPress管理者を使用してください。マルチサイトではネットワーク管理からインストール・管理します。dosya管理ページには、単一サイトの`manage_options`ではなく`manage_network_options`が使われます。ホスティングサービスがプラグインのアップロードを無効にしている場合は、ZIPによる手順の前にその機能を有効にする必要があります。

[dosya-backup.zip](https://dosya.dev/downloads/wordpress/dosya-backup.zip)をダウンロードしてください。似た名前の検索結果ではなく、この公式の手動インストールパッケージを使用してください。WordPressへのアップロード時はZIPを展開しないでください。最上位フォルダーは`dosya-backup`で、`dosya-backup.php`と同梱のジョブスケジューラーが含まれます。

新規に有効化すると、サイトのWordPressタイムゾーンで**毎日03:00**のバックアップスケジュールが有効になります。手動のみで運用する場合は速やかに**Schedule**を確認してください。既定では**ローカルバックアップを3件**保持し、アーカイブボリュームは**64 MiB**、復元時の安全コピーと失敗メールは有効、成功メールは無効です。ローカル保持数は**1〜30件**、アーカイブボリュームは**16〜256 MiB**に設定できます。これらのローカル設定はクラウドの保持とは別です。

<figure class="help-screenshot"><a class="workflow-map-link" href="/screenshots/wordpress-plugin-install-process-2026-10-14.webp" data-light-href="/screenshots/wordpress-plugin-install-process-2026-10-14.webp" data-dark-href="/screenshots/wordpress-plugin-install-process-2026-10-14-dark.webp"><picture class="workflow-map"><source data-theme-source="dark" media="not all" srcset="/screenshots/wordpress-plugin-install-process-2026-10-14-dark.webp" type="image/webp" /><img src="/screenshots/wordpress-plugin-install-process-2026-10-14.webp" alt="WordPressバックアップの設定：dosya-backup.zipのアップロードと有効化、Scheduleの確認、dosyaへの接続、最初のクラウドバックアップの検証。" width="1200" height="675" loading="lazy" decoding="async" /></picture></a><figcaption>有効化すると既定のスケジュールが開始します。Connected to dosyaカードとdosya · verifiedバックアップは別々に確認します。<a class="workflow-map-full" href="/screenshots/wordpress-plugin-install-process-2026-10-14.webp" data-light-href="/screenshots/wordpress-plugin-install-process-2026-10-14.webp" data-dark-href="/screenshots/wordpress-plugin-install-process-2026-10-14-dark.webp">スクリーンショットを原寸で開く</a>。</figcaption></figure>

## 手順：インストールと有効化

1. wp-adminで**プラグイン → 新規プラグインを追加**（WordPressのバージョンによっては**新規追加**）を開き、**プラグインのアップロード**を選んでください。
2. `dosya-backup.zip`を選び、**今すぐインストール**をクリックしてください。完了後に**プラグインを有効化**を選択してください。マルチサイトでは対応するネットワーク有効化操作を使用してください。
3. **dosya Backup**管理メニューを開いてください。バックアップ前に接続する場合は、まず**Schedule**を確認し、設定が完了するまで自動バックアップをオフにしてください。そうしないと接続前にローカルのみのバックアップが実行される場合があります。
4. プラグイン一覧でバージョンを確認してください。有効化に失敗した場合は同じアーカイブを繰り返しインストールせず、該当する要件を解決してください。

有効化エラーには**dosya Backup needs 64-bit PHP.**と**dosya Backup needs a MySQL or MariaDB database connection.**があります。これらの場合プラグインは使用可能なまま残らず無効化されます。ホストにPHPのアーキテクチャまたはデータベース設定の修正を依頼してください。ZIPが破損・不完全な場合やスケジューラーの依存関係に失敗した場合は、新しい公式パッケージに交換してください。

## サイトをクラウドストレージに接続する

1. **dosya Backup → dosya**で**Connect to dosya**をクリックしてください。ブラウザのdosyaページにサインインし、サイトURL・名前とワークスペースを確認してください。
2. dosyaメンバーシップで**フォルダーを作成**と**ファイルをアップロード**ができるワークスペースを選んでください。フォルダーに制限されたメンバーはワークスペースのルートにサイトフォルダーを作成できません。ローカルまたはプライベートのサイトアドレスはクラウド接続サイトのURLとして使用できません。
3. サイトを承認してwp-adminに戻ってください。承認にはサイトのPKCEチャレンジで保護されたワンタイムコードを使用します。アカウントのAPIキーをWordPressに貼り付ける必要はありません。PHP sodiumが使える場合、サイトはセキュリティキーで専用の認証情報を暗号化します。sodiumがない場合、プラグインはキーを暗号化せずに保存し、その状態を警告します。
4. 接続カードの**Connected to dosya**、アカウント・ワークスペース、**Folder**を確認してください。**Open in dosya ↗**から格納先を確認できます。

WordPress側は保留中の接続を**15分**保持します。承認後の交換コードは**5分**有効で、一度しか使用できません。途中で中断した場合は古いコールバックを再送せず、Connect to dosyaからやり直してください。dosyaはサイトのアドレス、名前、作成したバックアップを受け取ります。バックアップにはデータベースの内容とサイトファイルが含まれる場合があります。アップロードする意図のないデータを保存する前に除外または暗号化を設定してください。

各サイトにはバックアップフォルダーに限定された削除不可の認証情報が発行されます。WordPressサーバーに通常のアカウント全体のREST、WebDAV、S3アクセスを与えるものではありません。バックアップは承認したワークスペースの**WordPress Backups**以下に保存され、dosyaのストレージを消費します。有効なアカウントプランによる接続数とクラウドの保持・保護の上限は次のとおりです。現在の接続カードには設定済みの値が表示されます。

| プラン | 接続サイト数 | 最大保持期間 | アップロード後の最大ロック期間 |
| --- | ---: | ---: | ---: |
| Free | 1 | 7日 | 24時間 |
| Starter | 3 | 30日 | 72時間 |
| Plus | 10 | 90日 | 168時間 |
| Pro | 25 | 180日 | 336時間 |
| Business | 無制限 | 365日 | 720時間 |

クラウドのロックは期限まで自分のアカウントを含め上書きと削除を防ぎます。すぐに削除したい場合は機密データを含むテストをアップロードしないでください。**Your dosya plan does not allow another connected site.**と表示された場合は、再試行前に接続枠を空けるかプランを変更してください。

## 最初のバックアップで結果を検証する

**Backups**で**Back up now**を選び、サイト全体を確認するには**Database and files**を選択して**Start backup**をクリックしてください。進行状況を確認する間、ページを開いたままにしてください。バックグラウンド処理は同梱のAction Schedulerで実行されます。バックグラウンドやループバックで実行できない場合は、開いている管理ページからも処理が進むことがあります。ジョブがキューに入っただけではデータがdosyaに届いた証拠にはなりません。

完了した行を待ち、**Stored**の状態を確認してください。**dosya · verified**はすべてのボリュームがdosyaによって確認されたことを示します。**dosya · not verified**はアップロード済みでボリュームの確認待ちであることを示します。ローカルのみの行はサーバーに残ります。アップロードが失敗した場合やストレージが満杯の場合、それはサーバー外の復旧用コピーではありません。Open in dosyaで格納先を確認し、利用する前にバックアップをダウンロードして別途復元テストを行ってください。

**Schedule**でオフ、毎日、毎週を選び、次回実行の表示を確認してください。WordPressの予定実行はホストやcronがスケジューラーに到達することに依存するため、03:00は目標時刻であり、完了時刻の保証ではありません。除外、ローカル保持、失敗メールの配信を確認してください。別のジョブが実行中の場合、予定された処理はその回をスキップします。復元は現在のサイトのデータベースやファイルを上書きし得る別の破壊的な操作です。インストールの確認だけのためにRestoreを使わないでください。

## 設定上の問題を解決する

| メッセージ・状態 | 対応 |
| --- | --- |
| **This connect link expired or was already used. Start again.** | wp-adminから新しい接続手順を開始し、承認後すぐに戻ってください。 |
| **This connect link does not match the request this site started. Start again.** | 同じサイトとブラウザのリクエストを使用し、古いコールバックは破棄してください。 |
| **Could not reach dosya to finish connecting. Please try again.** | ホストの外向きHTTPSを確認し、最初からやり直してください。 |
| サイトのセキュリティキーの変更後に**Connection to dosya lost** | Connect againをクリックしてください。古い暗号化済み認証情報は新しいソルトでは読み取れません。既存のクラウドバックアップは保持されます。 |
| **The site's folder in dosya no longer exists. Connect the site again.** | フォルダーを削除した人を調査してから再接続してください。 |
| 管理操作中に**Session expired** | wp-adminを再読み込みするかサインインし直して、新しいセッションと操作用nonceを取得してください。 |
| ジョブの停止やアップロード失敗 | **Log**を読み、ローカルディスク、スケジューラー・cron、ネットワークを確認し、別のジョブを開始する前に実際のバックアップ行を確認してください。 |

## アップグレード、無効化、削除

手動ZIPアップグレードでは、まず使用可能なバックアップを保存し、同じプラグイン画面から新しい公式ZIPをアップロードして、既存プラグインの置換をWordPressで確認してください。コードはバージョンに応じてジョブのテーブルをアップグレードし、既存の設定と接続を維持します。設定が保存されていない古いインストールでは、このアップグレードだけで新規インストールの毎日のスケジュールは追加されません。

無効化すると予定されたバックアップとキュー内のステップが削除されますが、プラグインの設定、ジョブデータ、接続は維持されます。再有効化すると保存済みのスケジュールが再び有効になります。**Disconnect**はリモートに到達できる場合にサイトの接続を失効させ、ローカルの認証情報を消去します。進行中のアップロードは可能な範囲で中止されます。確認には**Backups already stored in dosya are kept.**と表示されます。リモートの失効がdosyaに到達できなかった場合は、dosya側でも接続サイトを確認してください。

プラグインのコードを削除しても、保存された設定・ジョブテーブルやバックアップを削除する独自のアンインストール処理はありません。削除とデータ消去は別の作業です。先に接続を解除し、復旧用コピーを保持してから、ローカルとクラウドのバックアップおよびロックを明示的に管理してください。以前プラグインが有効だっただけでは、このサーバーの喪失後にローカルのみのバックアップは残りません。

## 期待される結果

WordPressの一覧でdosya Backupが有効になり、設定されたスケジュールが意図に合い、選択したワークスペースの最初のクラウドコピーが検証済みと表示されます。インストールだけでは検証済みのバックアップにはなりません。

## 関連ガイド

- [WordPressサイトを接続する](/integrations/wordpress-connect)
- [WordPressバックアップを管理する](/integrations/wordpress-backups)
