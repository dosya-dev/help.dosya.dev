# Reviewer packet: ja, create-account.reviewer.batch

Prepared 2026-11-08. Screen: Complete help article flow: Creating an account and verifying your email. Create a Dosya account with an identity provider or email and password, enter the six-digit verification code and recover when the message does not arrive.

## Brief

You are checking ja copy for dosya, a cloud storage app for teams. The app addresses users as です/ます. Mark anything a native speaker would not write for that screen element, anything that sounds translated, and any product term you would say differently. You may rewrite freely in the "Your version" column. Keep placeholders like {count} and the ICU plural blocks as they are. The English is there only so you know the intent; do not comment on it.

## 1. Product terms

Tick the ones you agree with. Replace the ones you would say differently.

| English | ja | Where | Agree? / Your term |
|---|---|---|---|
| workspace | ワークスペース | everywhere | |
| workspace settings | ワークスペースの設定 | settings page heading | |
| member | メンバー | people in a workspace | |
| owner | オーナー | workspace owner | |
| ownership | オーナー権限 | transfer ownership | |
| transfer ownership | オーナー権限を譲渡 | danger zone button | |
| danger zone | 危険な操作 | settings section | |
| hard limits | 上限 | settings section | |
| session timeout | セッションのタイムアウト | security select label | |
| share link | 共有リンク | everywhere | |
| expiry | 有効期限 | link lifetime labels | |
| download rate limit | ダウンロード回数の制限 | security select label; the value is a count per hour, so the label says what is counted | |
| location | 保存場所 | storage region field | |
| region | リージョン | storage region picker | |
| plan | プラン | billing | |
| see plans | プランを見る | locked feature cards | |
| configure | 設定 | feature cards | |
| manage | 管理 | everywhere | |
| remove | 外す | detaches, does not destroy | |
| delete | 削除 | destroys data | |
| cancel | キャンセル | dialogs | |
| save | 保存 | forms | |
| edit | 編集 | roles table | |
| view | 表示 | roles table | |
| permission | 権限 | roles | |
| role | ロール | roles | |
| file | ファイル | everywhere | |
| folder | フォルダー | everywhere | |
| upload | アップロード | everywhere | |
| download | ダウンロード | everywhere | |
| download (noun) | ダウンロード | limits, billing | |
| password | パスワード | everywhere | |
| sign in | サインイン | auth | |
| sign out | サインアウト | auth | |
| sign up | 新規登録 | auth | |
| two-factor authentication | 2段階認証 | security | |
| verification code | 確認コード | emails, 2FA | |
| trash | ゴミ箱 | files | |
| backup | バックアップ | photos, NAS, WordPress | |
| back up | バックアップ | photos, NAS | |
| camera roll | カメラロール | mobile photo backup; iOS album name | |
| file request | ファイルリクエスト | collect files from anyone | |
| invite | 招待 | team | |
| invitation | 招待 | team, email | |
| settings | 設定 | everywhere | |
| branding | ブランディング | white-label feature | |
| team | チーム | everywhere | |
| teammate | チームメイト | marketing | |
| cloud storage | クラウドストレージ | marketing | |
| storage | ストレージ | quota, plans | |
| locked | ロック中 | password-protected folder | |
| no entries | 項目はありません | tables | |
| workspace info | ワークスペース情報 | settings section heading | |
| icon | アイコン | workspace icon upload field | |
| colour | カラー | workspace colour picker | |
| max expiry | 最長の有効期限 | share link lifetime select | |
| default expiry | 標準の有効期限 | share link lifetime select | |
| permanently (delete) | 完全に | destructive action hints | |
| leave (workspace) | 退出 | danger zone button, confirmation | |
| email (message) | メール | emails, auth | |
| map | マップ | photos map view | |
| dashboard | ダッシュボード | desktop main navigation and workspace overview | |
| shared | 共有 | desktop navigation and search tabs for shared content | |
| sync | 同期 | desktop navigation, menus and sync feature | |
| A-B loop | A-Bリピート | audio player repeat-region controls | |
| playback speed | 再生速度 | audio player speed control and accessible name | |
| sleep timer | スリープタイマー | audio player timer that stops playback | |
| archive | アーカイブ | archive viewer | |
| archive entry | アーカイブ内の項目 | archive viewer | |
| disk image | ディスクイメージ | archive viewer | |
| audio file | 音声ファイル | file-kind labels and descriptions | |
| book | ブック | file-kind label | |
| contact | 連絡先 | file-kind label | |
| document | ドキュメント | file-kind label | |
| image | 画像 | file-kind label | |
| video | 動画 | file-kind label | |
| bookmark | しおり | book reader | |
| reading theme | 読書テーマ | book reader appearance control | |
| sync folder | 同期フォルダー | desktop menu and tray | |
| sync (verb) | 同期 | synchronization commands and status copy | |
| Live Photo | Live Photos | Apple paired still-image and short-video format and its badges | |
| Finder | Finder | Apple's native file manager | |
| macOS | macOS | Apple operating system name | |
| System Settings (macOS) | システム設定 | native macOS settings application | |
| Locations (Finder section) | 場所 | section heading in the Finder sidebar | |
| File Providers (macOS section) | ファイルプロバイダ | extension section in macOS System Settings | |
| container file | コンテナファイル | EPUB parser | |
| package document | パッケージドキュメント | EPUB parser | |
| HEIC decoder | HEICデコーダ | HEIC image decoding errors | |
| HEIC decoding | HEICのデコード | HEIC image decoding errors | |
| update | アップデート | desktop updater and update controls | |
| lock (verb) | ロック | Vault and file browser actions | |
| destination folder | 保存先フォルダー | folder pickers for moving, copying, saving, and uploading | |
| compression method | 圧縮方式 | archive entry skip reasons | |
| session | セッション | authentication and account access | |
| admin | 管理者 | workspace role labels | |
| viewer | 閲覧者 | workspace role labels | |
| Terms of Service | 利用規約 | legal consent copy and linked document name | |
| Privacy Policy | プライバシーポリシー | legal consent copy and linked document name | |
| lyrics | 歌詞 | audio player lyrics panel | |
| file type | ファイルの種類 | file format support errors | |
| path | パス | book reader parser and paginator errors | |
| resume | 再開 | controls that resume a paused sync or upload operation (2026-10-16: generic rejection removed; the checker matches rejected words in every string) | |
| account | アカウント | authentication and profile | |
| onboarding | はじめに | first-run desktop walkthrough | |
| encryption at rest | 保存時の暗号化 | security descriptions for stored files | |
| system tray | システムトレイ | operating system notification area | |
| versioning | バージョン管理 | automatic file versions after changes | |
| library | ライブラリ | photo, video and document collection in Files | |
| reset code | リセットコード | forgot-password flow | |
| recovery code | リカバリーコード | one-time sign-in code used when the usual two-factor method is unavailable | |
| authenticator app | 認証アプリ | app that generates sign-in verification codes | |
| instant sharing | すぐに共有 | Create Workspace feature overview heading | |
| favourites | お気に入り | files screen collection and file actions | |
| upload (noun) | アップロード | upload queue, status, and security labels | |
| egress fees | 送信データ料金 | upload benefit label for fees on outgoing data transfer | |
| sync pair | 同期ペア | sync folder configuration and errors | |
| sync engine | 同期エンジン | background synchronization process and errors | |
| conflict copy | 競合コピー | automatic copy created when both sides changed | |
| Issues (sync tab) | 問題 | sync page tab for conflicts and file errors | |
| one-way upload | 一方向アップロード | sync mode description | |
| one-way download | 一方向ダウンロード | sync mode description | |
| safe upload mode | セーフアップロードモード | sync mode that never deletes cloud files | |
| safe download mode | セーフダウンロードモード | sync mode that never deletes local files | |
| sync mode | 同期モード | Sync screen transfer-direction and deletion-behavior setting | |
| cloud folder | クラウドフォルダー | Sync screen folder stored in the Workspace | |
| rate limit | レート制限 | Sync runtime status after too many server requests | |
| upload batch | アップロードバッチ | Sync runtime status for a grouped upload operation | |
| app data | アプリのデータ | desktop troubleshooting reset controls | |
| cache | キャッシュ | desktop troubleshooting and temporary preview data | |
| support ticket | サポートチケット | bug-report and troubleshooting copy | |
| troubleshooting | トラブルシューティング | settings section for diagnostics, cache clearing and reset | |
| avatar | プロフィール画像 | profile picture controls and success messages | |
| billing | 請求 | profile billing section and web billing link | |
| API key | APIキー | developer credentials in the profile | |
| subscription | サブスクリプション | profile billing management heading | |
| Space (Vault) | スペース | Vault encrypted collaboration container | |
| passphrase | パスフレーズ | Vault encryption setup and unlock (2026-10-16: generic rejection removed; the checker matches rejected words in every string) | |
| recovery key | リカバリーキー | Vault identity recovery and unlock | |
| trust on first use | 初回利用時の信頼 | Vault member-key verification disclosure | |
| key transparency | 鍵の透明性 | Vault automatic member-key verification disclosure | |
| family plan | ファミリープラン | family membership, confirmations and status | |
| family storage pool | ファミリー共有ストレージ | family shared-capacity summaries and accessible labels | |
| recipient | 宛先 | sharing dialog email recipients | |
| photo metadata | 写真のメタデータ | sharing option that removes photo details | |
| access level | アクセスレベル | file and folder lock-mode selector | |
| password lock | パスワードロック | file and folder access restriction | |
| lock password | ロック用パスワード | password used to unlock a file or folder | |
| view only | 閲覧のみ | file and folder access restriction | |
| LAN transfer | LAN転送 | direct local-network file exchange | |
| transfer ID | 転送ID | identifier shown in LAN transfer receive errors | |
| signalling | シグナリング | WebRTC connection setup | |
| room | ルーム | temporary LAN transfer room (2026-10-16: generic rejection removed; the checker matches rejected words in every string) | |
| group | グループ | personal collection of file and folder shortcuts | |
| view (share link) | 閲覧 | share-link view counts | |
| keyboard shortcut | キーボードショートカット | keyboard shortcut dialog | |
| map pin | マップのピン | markers for located files on the map | |
| app theme | アプリのテーマ | appearance selector and save error | |
| duplicate | 重複 | duplicate-file cleanup screen | |
| sidebar | サイドバー | desktop navigation visibility control | |
| log folder | ログフォルダー | desktop diagnostics menu | |
| View desktop menu | 表示 | desktop menu bar (2026-10-16: generic rejection removed; the checker matches rejected words in every string) | |
| Go desktop menu | 移動 | desktop menu bar | |
| desktop build | デスクトップ版のビルド | desktop release and installer list | |
| pre-release | プレリリース | desktop build badge | |
| file ID | ファイルID | desktop IPC validation errors | |
| OAuth provider | OAuthプロバイダ | desktop authentication validation | |
| inspector | インスペクタ | file viewer side panel with details, comments and versions | |
| filmstrip | フィルムストリップ | file viewer thumbnail navigation strip | |
| anchor (comment) | アンカー | comment association with a file location; removing it keeps the comment | |
| remote download | リモートダウンロード | server fetches an external file into a workspace | |
| safe harbor | セーフハーバー | bug bounty rules protecting researchers who follow the stated test conditions | |
| scope (bug bounty) | 対象範囲 | security research program coverage | |
| storage package | ストレージパッケージ | additional storage granted by a coupon or license code, separate from a billing plan | |
| Zap | Zap | Zapier named automation workflow | |
| workflow | ワークフロー | n8n or Zapier automation sequence | |
| plugin | プラグイン | application extension for WordPress or Lightroom | |
| scope (API key) | スコープ | API key permissions, separate from security-program coverage | |
| surface (API key) | アクセス経路 | API key allowed REST, WebDAV, SFTP and S3 access surfaces | |
| upload dock | アップロードドック | dock showing upload queue and progress | |
| array | 配列 | JavaScript or JSON array data type | |
| VLC | VLC | media player application | |
| coupon code | クーポンコード | billing or promotional storage redemption code | |
| command line | コマンドライン | terminal command interface | |
| AI app | AIアプリ | external AI application connected to workspace read access | |
| duplicate scanning | 重複のスキャン | automatic scan for byte-identical copies | |
| IP allowlist | IP許可リスト | allowed client IP addresses or ranges | |
| network drive | ネットワークドライブ | remote storage mounted as operating system drive | |
| no-code | ノーコード | automation without writing source code | |
| bug bounty program | バグ報奨金プログラム | security researcher reporting and reward program | |
| reach (API key) | アクセス範囲 | workspace/folder area an API key can access, distinct from action scope | |
| reset link | リセットリンク | password reset link sent by email | |
| grid | グリッド | file browser grid view; same as desktop German | |
| large tiles | 大きいタイル | file browser view; same as desktop German | |
| small tiles | 小さいタイル | file browser view; same as desktop German | |
| revoke (share link) | 無効化 | invalidate share link immediately while retaining access history | |
| open (share analytics event) | 開封 | recorded open of a share link, distinct from repeat visit | |
| visit (share analytics) | 訪問 | a visit including return visits, distinct from unique opens | |
| access log | アクセスログ | share-link access event history retained after revocation | |
| edge server | エッジサーバー | edge service attributing event geography | |
| request link | リクエストリンク | link to upload to a file request | |
| reminder | リマインダー | file request email reminder to pending recipients | |
| grant (Vault key) | 鍵の付与 | encrypted workspace-key grant to a Vault identity, not generic role permission | |
| chunk | チャンク | encrypted file chunk upload/download | |
| membership log | メンバーシップログ | signed Vault workspace member history | |
| root manifest | ルートマニフェスト | signed root metadata of encrypted workspace | |
| root index | ルートインデックス | encrypted workspace root index holding Space names | |
| commit | コミット | technical E2EE metadata commit, established German programming term | |
| rebase | リベース | technical retry of encrypted metadata operations on updated head | |
| key rotation | 鍵のローテーション | renewing encrypted workspace key and grants | |
| delivery channel | 配信チャンネル | notification delivery channel such as email or browser push | |
| web push | Webプッシュ | browser push delivery technology; messages Web-Push-Nachrichten | |
| data access (privacy right) | データへのアクセス | data subject access right, distinct from workspace permissions | |
| data portability | データポータビリティ | right to receive structured machine-readable personal data | |
| erasure | 消去 | privacy right and account/file erasure | |
| restriction (privacy right) | 処理の制限 | retention without using data during a dispute | |
| objection (privacy right) | 異議申し立て | objection to processing based on legitimate interests | |
| rectification | 訂正 | right to correct personal or billing data | |
| retention | 保持 | duration and reasons for keeping personal data | |
| manifest | マニフェスト | machine-readable data export manifest file | |
| data report | データレポート | readable personal-data request response report, distinct from file archives | |
| deletion countdown | 削除までの猶予 | scheduled account deletion grace period that can be cancelled | |
| guards (API key) | アクセス制限 | API key IP and time restrictions, not permissions | |
| endpoint | エンドポイント | API/S3 endpoint URL label | |
| S3 gateway | S3ゲートウェイ | S3-compatible dosya access protocol | |
| access key ID | アクセスキーID | S3 credential public identifier | |
| secret access key | シークレットアクセスキー | S3 secret credential shown only once | |
| full access | フルアクセス | API key read/upload/move/delete permission | |
| IP range | IP範囲 | API key network origin ranges | |
| prefix | プレフィックス | visible API key prefix used for search and identification | |
| country allowlist | 国の許可リスト | workspace security permitted countries | |
| country blocklist | 国のブロックリスト | workspace security blocked countries | |
| IP blocklist | IPブロックリスト | workspace security blocked IP addresses | |
| upload origin location | アップロード元の位置 | approximate IP-derived geographic position on map, not storage location | |
| workspace icon | ワークスペースのアイコン | workspace image or colored initials in switcher and notifications | |
| handle | ハンドル | unique permanent vanity identifier in branded share URLs, not display name | |
| share handle | 共有ハンドル | workspace public share-link vanity identifier | |
| brand name | ブランド名 | editable text branding name, distinct from permanent URL identifier | |
| brand colour | ブランドカラー | editable six-digit share page hex colour | |
| share page | 共有ページ | public page used by share-link recipients | |
| Save to dosya | dosyaに保存 | save received shared file to own dosya account | |
| invite link | 招待リンク | workspace invitation URL, public reusable or address-bound by context | |
| folder access | フォルダーへのアクセス | member restriction to one folder and its contents | |
| folder restriction | フォルダーの制限 | limit workspace visibility to one selected folder | |
| file extension | 拡張子 | allowed or blocked filename extension in role upload rules | |
| grant (role permission) | 付与 | server assignment of role permission, not encrypted Vault key grant | |
| trial | 無料トライアル | seven-day paid-plan free trial before first charge | |
| cancel subscription | サブスクリプションを解約 | stop subscription renewal; not cancel a dialog | |
| refund | 返金 | money returned to original payment method | |
| family spot | ファミリー枠 | paid capacity for another family account, not storage capacity | |
| add-on | アドオン | additional subscription product, including storage and family places | |
| storage add-on | ストレージの追加 | extra paid storage on top of current plan | |
| billing interval | 請求間隔 | monthly or annual payment schedule | |
| billing period | 請求期間 | current subscription service period | |
| grace period | 猶予期間 | 14 additional days of old storage entitlement after subscription ends | |
| storage ledger | ストレージ台帳 | sum of all storage entitlements and grants | |
| proration | 日割り計算 | billing adjustment for remaining part of a period | |
| receipt | 領収書 | payment confirmation and Stripe receipt details | |
| order receipt | 注文の領収書 | checkout success document heading | |
| money-back guarantee | 返金保証 | 14-day payment refund guarantee | |
| license code | ライセンスコード | Gumroad purchased storage redemption | |
| redemption claim | 引き換え申請 | one-time claim exchanged for secret license code during sign-in | |
| redeem | 引き換え | license or coupon storage redemption | |
| browser extension | ブラウザ拡張機能 | browser save-to-dosya capture extension | |
| access credentials | アクセス認証情報 | API and file protocol authentication | |
| bearer token | Bearerトークン | HTTP Authorization bearer authentication | |
| bucket | バケット | S3 workspace storage bucket | |
| remote (rclone) | リモート | named rclone remote configuration target | |
| backend | バックエンド | native rclone storage backend implementation | |
| Applications (macOS folder) | アプリケーション | macOS native Applications installation folder | |
| callback URL | コールバックURL | OAuth redirect URI validation for browser extension connection | |
| webhook | Webhook | HTTP event notification endpoint | |
| signing secret | 署名シークレット | shared webhook HMAC signing secret | |
| delivery (webhook) | 配信 | webhook HTTP POST event delivery | |
| delivery history | 配信履歴 | webhook delivery attempt history | |
| delivery log | 配信ログ | webhook delivery results log | |
| payload | ペイロード | webhook signed JSON request body | |
| event type | イベントの種類 | webhook subscribed event kinds | |
| trigger | トリガー | Zapier automation trigger | |
| node (n8n) | ノード | n8n dosya workflow node | |
| community nodes (n8n) | コミュニティノード | external n8n community extension installation settings | |
| gallery | ギャラリー | published Lightroom photo collection | |
| catalog (Lightroom) | カタログ | Lightroom Classic connected photo catalog | |
| client (gallery) | クライアント | customer viewing or selecting gallery photos, distinct from an API client | |
| client (API) | クライアント | API software or protocol client, distinct from gallery customer | |
| incremental | 差分 | backup containing changes after a full initial backup | |
| immutability | 変更不可期間 | time-limited locked WordPress backup retention | |
| editing seat | 編集ライセンス | concurrent document-server editing license capacity | |
| document editor | ドキュメントエディタ | embedded document editing interface | |
| document server | ドキュメントサーバー | document editing and retrieval backend server | |
| duplicate group | 重複グループ | group of byte-identical copies in duplicate cleanup | |
| team drive | チームドライブ | onboarding purpose for shared workspace storage | |
| help center | ヘルプセンター | help documentation destination, identical to reviewed desktop profile.label.helpCenter | |
| referral | 紹介 | invite friends to earn storage rewards | |
| ticket ID | チケットID | support ticket identifier copied for follow-up | |
| ciphertext | 暗号文 | Vault encrypted file-layer data and metadata | |
| folder index | フォルダーインデックス | Vault encrypted folder index structure | |
| plaintext | 平文 | decrypted Vault data before structural validation | |
| workspace key | ワークスペース鍵 | Vault shared workspace encryption key | |
| DEK wrap | DEKラップ | file data-encryption key encrypted under the workspace key | |
| workspace fork | ワークスペースの分岐 | Vault conflicting signed workspace history detection | |
| workspace rollback | ワークスペースのロールバック | Vault older workspace head replay detection | |
| passphrase (Vault) | パスフレーズ | the secret that unlocks Vault; distinct from the account password | |
| 2FA (short form) | 2FA | buttons, short labels and titles only | |
| email address | メールアドレス | everywhere | |
| byte (B) | バイト | file and storage size labels | |
| email | メール | compact field labels | |
| Mac App Store | Mac App Store | updates, About and menus | |
| Microsoft Store | Microsoft Store | updates, About and menus | |
| Snap Store | Snap Store | updates, About and menus | |
| sign in (compact button) | サインイン | buttons limited to ten characters | |
| sync (compact label) | 同期 | compact navigation labels | |
| workspace (compact label) | ワークスペース | compact navigation labels where the full term does not fit | |
| move to trash | ゴミ箱に移動 | web copied action shortened naturally under reuseCheckLength | |
| custom role | カスタムロール | web configurable authorization role; natural permitted length shortening | |
| upload queue | アップロードキュー | web queue of pending and active imports | |
| inspector (compact action) | 詳細 | compact action label that opens the file information panel | |
| support | サポート | product support and help requests | |
| set up | 設定 | set up Vault or integration; no feature-specific object added | |
| zoom | ズーム | image or document magnification; established French UI term matching desktop Zoom avant/arrière | |
| favourites (files) | お気に入り | starred personal file collection; distinct from ebook signets; matches reviewed desktop | |
| admin (prose) | 管理者 | workspace administrator in explanatory prose; short copied role label Admin stays unchanged | |
| plugin (WordPress) | プラグイン | WordPress backup plugin; French WordPress terminology | |
| scope (security program) | 対象範囲 | security research program coverage | |
| rules of engagement | テストのルール | authorized security research testing rules | |
| copyright | 著作権 | copyright reporting and formal notices | |
| owner (copyright) | 権利者 | copyright holder, distinct from workspace owner | |
| report (content) | 報告 | content/copyright report submitted by a user, not a technical report artifact | |
| picture in picture | ピクチャインピクチャ | floating video playback window | |
| shared links (navigation) | 共有リンク | shared links navigation heading; matches reviewed desktop search label | |
| scope | スコープ | API key access scope: full, read or upload. Distinct from the security-program périmètre. | |
| surface | アクセス経路 | API key protocol restrictions: WebDAV, SFTP, S3 or API. Technical field name surfaces is retained verbatim. | |
| AI | AI | Intelligence artificielle in French prose and UI. | |
| buffering | バッファリング | Media playback startup and progress. | |
| reach | アクセス範囲 | Account/workspace/folder boundary of API key access, distinct from read/upload permission. | |
| setup | セットアップ | Onboarding progress pill and configuration state; distinct from command verb configurer. | |
| audit trail | 監査証跡 | Tamper-evident security audit record, distinct from general journal d’activité. | |
| CLI | CLI | Command-line interface in prose; CLI identifier itself is not a fixed brand. | |
| shell | シェル | Terminal shell that runs the command-line interface. | |
| encrypted at rest | 保存時に暗号化 | Encryption of stored files, matching desktop au repos terminology. | |
| breadcrumbs | パンくずリスト | Accessible label for hierarchical navigation path. | |
| Business | Business | Visible business-tier plan label in dashboard and demo. Internal business identifier is unchanged. | |
| tile | タイル | File browser large/small tile display modes. | |
| root | ルート | Top-level workspace folder location, matching desktop. | |
| metadata | メタデータ | Photo location/camera/capture-time data. | |
| preview | プレビュー | File preview and view-only sharing, matching desktop. | |
| permanently delete | 完全に削除 | Irreversible deletion distinct from moving to trash; matches reviewed common command. | |
| one-time code | ワンタイムコード | Email confirmation of private-share recipients. | |
| hidden | 非表示 | File/folder visibility restriction. | |
| private share | 招待した人だけに共有 | Recipient-restricted file/folder sharing. | |
| concurrent uploads | 同時アップロード | Upload-concurrency setting, queue and plan limits. | |
| first open | 初回アクセス | First access by a unique visitor/verified recipient, distinct from repeat visits and all log events. | |
| visitor | 訪問者 | Person accessing a share link; public metric uses hashed IP, private uses verified recipient. | |
| hash | ハッシュ | Hashed IP identifier; source claims underlying address is never stored or recoverable. | |
| edge | エッジ | Network-edge server determining country, not Microsoft Edge browser. | |
| public link | 公開リンク | Share URL not restricted to named recipients. | |
| private link | 限定リンク | Share URL restricted to confirmed invited email addresses. | |
| encrypt | 暗号化 | Vault file encryption in browser, matching desktop. | |
| decrypt | 復号 | Vault decryption, matching desktop. | |
| encryption | 暗号化 | Vault/browser security, matching desktop. | |
| end-to-end encrypted | エンドツーエンド暗号化 | Vault E2EE status, matching desktop. | |
| activity log | アクティビティログ | Workspace activity feed/history, matching desktop and reviewed common command; distinct from access/audit logs. | |
| QR code | QRコード | Authenticator setup image, matching desktop. | |
| browser push | ブラウザのプッシュ通知 | Browser delivery channel for remote service notifications. | |
| access (data rights) | アクセス権 | Right to access data held about the user. | |
| portability | ポータビリティ | Data-rights export/handoff to another service. | |
| restriction (data rights) | 処理の制限 | Keep data but stop using it while correction/objection is resolved. | |
| objection (data rights) | 異議申し立て | Object to use based on legitimate interests. | |
| legitimate interests | 正当な利益 | Stated lawful basis for processing, objection scope. | |
| data protection authority | データ保護当局 | User’s own competent authority, no invented jurisdiction/CNIL restriction. | |
| machine-readable | 機械可読 | Structured JSON/CSV/report manifest for data portability. | |
| report (data export) | レポート | Data-rights report, distinct from a content signalement. | |
| countdown | 猶予期間 | Cancellable scheduled account deletion window. | |
| marketing email | マーケティングメール | Marketing opt-out is immediate and needs no justification, distinct from service notifications. | |
| ownership transfer | オーナー権限の譲渡 | Current workspace owner hands ownership to another member | |
| claim (handle) | 取得 | One-time permanent registration of a share identifier | |
| egress | 送信データ量 | Daily outgoing data volume quota, distinct from egress fees | |
| fingerprint (verb) | フィンガープリントを作成 | Read file content to detect duplicates | |
| active hours | 利用可能時間 | Weekly role access time window | |
| redeem (storage package) | 引き換え | Apply a purchased or granted code/storage package to account | |
| free plan | 無料プラン | No-cost5Go storage plan | |
| invoice | 請求書 | Billing invoice PDF | |
| payment method | お支払い方法 | Card or other original payment instrument | |
| reconciliation | 照合 | Direct rechecking of payment/storage entitlements with Stripe | |
| redemption | 引き換え | Accepting a code/package to add its storage entitlement | |
| stack (packages) | 加算 | Storage contributions from distinct grants add together | |
| guard (API key) | アクセス制限 | Key restriction summary: limited permission/reach/origin/expiry | |
| rotate (key) | ローテーション | Revoke and recreate an immutable key to replace secret | |
| receiver | 受信側 | User service receiving HTTP event callbacks | |
| package (installer) | パッケージ | Debian/Ubuntu .deb software package, distinct from storage offer | |
| callback (authorization URL) | コールバック | OAuth browser-extension redirect callback URL | |
| bookmark (browser) | ブックマーク | Browser saved link; distinct from ebook signet | |
| stable channel | 安定版チャンネル | Snap software publication channel | |
| Chrome Web Store | Chrome ウェブストア | Official Chrome extension storefront | |
| Edge Add-ons | Microsoft Edge アドオン | Official Edge extension storefront | |
| Firefox Add-ons | Firefox アドオン | Official Firefox extension storefront | |
| plug-in (Lightroom) | プラグイン | Lightroom Classic gallery publishing plugin; distinct from WordPress extension | |
| publish (gallery) | 公開 | Make Lightroom collection/gallery available online | |
| collection (Lightroom) | コレクション | Lightroom photo grouping published as gallery | |
| incremental backup | 差分バックアップ | Only changed data uploaded after first full backup | |
| full backup | フルバックアップ | First backup containing all data | |
| restore (backup) | 復元 | Recover site from backup; free at every size | |
| node (automation) | ノード | n8n workflow integration node | |
| community node | コミュニティノード | n8n installable community integration | |
| credential (tool configuration) | 認証情報 | n8n saved credential configuration holding API key | |
| self-hosted | セルフホスト | n8n deployed by user, distinct from n8n Cloud | |
| folder structure | フォルダー構造 | Folder tree preserved in provider imports | |
| fork (software) | フォーク | dosya modified rclone distribution | |
| backend (rclone) | バックエンド | Native rclone storage backend | |
| bucket (S3) | バケット | Workspace S3 bucket | |
| headless | ヘッドレス | Scripted CLI setup with no interactive UI | |
| flag (CLI) | フラグ | Command-line switch | |
| anchor folder | 基準フォルダー | Folder root bounding a scoped key | |
| media library | メディアライブラリ | Photo/video/audio onboarding purpose | |
| shared pool | 共有プール | Family storage pool, matches copied family prose | |
| Starter (plan tier) | Starter | Named plan tier retained consistently with reviewed settings/billing references | |
| ticket (compact support UI) | チケット | Short support action/status labels in context | |
| close (support ticket) | 完了 | Mark resolved; reply reopens at any time | |
| grant (E2EE) | 鍵の付与 | Sealed workspace-key access grant to an E2EE identity | |
| head (E2EE) | ヘッド | Signed current workspace head record; head identifier preserved | |
| seal (E2EE) | 封印 | Cryptographic sealing/authentication under specified key | |
| rebase (folder commit) | リベース | Retry applying folder operations against concurrent version | |
| fork (E2EE history) | 分岐 | Conflicting workspace history detected; distinct from software fork | |
| rollback (E2EE history) | ロールバック | Detection of stale signed workspace state | |
| Vault Space | スペース | Espace chiffré dans Vault, distinct d’un espace de travail | |
| A to B loop | A-Bリピート | audio player control for repeating between two points | |
| plan (billing) | プラン | storage plans, pricing | |
| refer friends | 友だちを紹介 | referral menu item | |
| toggle (button) | 切り替え | accessible names of show/hide toggles | |
| browser | ブラウザ | web browser, extension pages | |
| import (cloud import) | インポート | importing files from Dropbox, Google Drive and other clouds | |
| integration | 連携 | Integrations page and sidebar | |
| light mode | ライトモード | appearance switch in the profile menu | |
| dark mode | ダークモード | appearance switch in the profile menu | |
| referrals | 紹介 | referral program page | |
| allowlist | 許可リスト | IP allowlist in workspace security | |
| group (files sidebar) | グループ | user-made groups of folders in the files sidebar | |
| revoke | 無効化 | revoking keys and share links; past form ανακλήθηκε | |
| decoder | デコーダ | HEIC and media decoding errors | |
| cloud import (in progress label) | クラウドインポート | indicator for imports from Dropbox, Google Drive and other clouds; cloud stays English as Greek users say it | |
| comment marker | コメントマーカー | marks on the audio waveform where comments are pinned | |
| color mode | 外観モード | light/dark appearance switch in the profile menu | |
| client gallery | クライアント向けギャラリー | Lightroom Classic galleries published for photographers' clients | |
| workflow (n8n) | ワークフロー | n8n integration | |
| sign-in method | サインイン方法 | password or identity provider on the sign-in page | |
| demo | デモ | welcome tour demos of the web, desktop and mobile apps | |
| transfer | 転送 | mobile transfers sheet; matches desktop transfer settings | |
| region (storage) | リージョン | storage region picker; matches existing Region strings | |
| top level | 最上位 | root of a workspace or group, matches common.action.rootWorkspaceTopLevel | |
| tile (view size) | タイル | small and large tiles in the files grid view; matches desktop | |
| workspace root | ワークスペースの最上位 | top level of a workspace where restored items land | |
| permanent delete | 完全に削除 | deleting from trash, purge; past form διαγράφηκε οριστικά | |
| grid (view) | グリッド | files grid layout button | |
| loose file | 単体のファイル | Vault drop: a file dropped on its own, outside a folder; matches desktop | |
| URL | URL | share link address in sentences and labels; feminine, so τη διεύθυνση URL | |
| open (share event) | 開封 | share analytics: one person opening a share link; plural ανοίγματα | |
| inbox | 受信トレイ | email inbox, plural neuter | |
| script | スクリプト | automation script using an API key | |
| guards | アクセス制限 | API key restrictions rail (permission, reach, IP or hours, expiry) | |
| countdown (account deletion) | 削除までの猶予 | grace period before a scheduled account deletion | |
| blocklist | ブロックリスト | IP and country blocklists in workspace security; pairs with λίστα επιτρεπόμενων | |
| hard limit | 上限 | workspace hard limits section; matches Hard limits = Αυστηρά όρια | |
| email domain | メールドメイン | allowed email domains in workspace security | |
| switcher (workspace) | 切り替え | workspace switcher in the sidebar | |
| unallocated (storage) | 未割り当て | plan storage not yet assigned to a workspace limit; verb κατανέμω | |
| handle (share handle) | ハンドル | the claimed name in dosya.dev/s/@name/ share links; share handle = αναγνωριστικό κοινοποίησης | |
| masthead (email) | ヘッダーバナー | top banner of branded emails | |
| entry (list) | 項目 | items in allowlists and blocklists | |
| grant (permission) | 付与 | granting a permission to a role; verb εκχωρώ | |
| assign (role) | 割り当て | assigning a role to a member; verb αναθέτω | |
| pending invite | 保留中の招待 | team page invites not yet accepted; matches team.label.pendingInvites | |
| access conditions | アクセス条件 | role editor section for IP and hours restrictions | |
| usage limits | 利用制限 | role editor rate and egress limits | |
| web app | Webアプリ | the dosya web app; matches common.label.theWebApp and desktop | |
| duplicate finder | 重複ファイルの検出 | duplicate scanning feature; matches integrations.heading.duplicateFinder | |
| workspace switcher | ワークスペースの切り替え | menu that switches between workspaces | |
| mount | マウント | mounting a workspace as a drive over WebDAV | |
| data request (privacy) | データリクエスト | GDPR requests on the profile privacy section | |
| objection (GDPR right) | 異議申し立て | privacy rights; verb αντιτάσσομαι | |
| restriction (GDPR right) | 処理の制限 | privacy rights | |
| S3 credentials | S3認証情報 | API key S3 access | |
| unrestricted (API key) | 制限なし | API key with full access, no guards | |
| machine-readable manifest | 機械可読マニフェスト | data copy summary manifest | |
| add-on (billing) | アドオン | storage add-ons on the billing page; plural πρόσθετα; same word as plugin, context separates them | |
| spot (family) | ファミリー枠 | family plan places and spots; matches family.description strings | |
| promo code | プロモーションコード | plan chooser coupon field | |
| referral bonus | 紹介ボーナス | storage line earned from referrals | |
| Stripe portal | Stripeポータル | Stripe customer portal button | |
| held (code in tab) | 保持中 | redeem code kept in the open tab until finished | |
| desktop app | デスクトップアプリ | the dosya desktop app; matches web The desktop app | |
| mobile app | モバイルアプリ | the dosya mobile app; matches web The mobile app | |
| client (API analytics column) | クライアント | Column naming the software that sent an API request; πρόγραμμα is taken by plan | |
| immutability (backup) | 変更不可期間 | WordPress backup plan caps: hours a backup cannot be changed or deleted | |
| retention (backup) | 保持期間 | How many days backups are kept | |
| site (WordPress) | サイト | A connected WordPress site; plural ιστότοποι | |
| stable channel (Snap) | 安定版チャンネル | Snap Store release channel | |
| Space (end-to-end encrypted) | スペース | End-to-end encrypted Space, written as χώροι με κρυπτογράφηση από άκρο σε άκρο | |
| client (protocol app) | クライアント | Connect a client onboarding step: CLI, rclone, WebDAV or S3 software; matches the API analytics client term | |
| webhook endpoint | Webhookエンドポイント | webhooks page: the receiving URL of a webhook; New endpoint = Νέα διεύθυνση; same word as the API endpoint term | |
| event (webhook) | イベント | webhook event types and test events | |
| trigger (Zapier) | トリガー | Zapier triggers, actions and searches | |
| smart view | スマートビュー | Documents, Videos, Images, Shared, Deleted views in the files sidebar | |
| credential (n8n) | 認証情報 | An n8n credential entry that holds the API key | |
| gallery (Lightroom) | ギャラリー | Client gallery published from Lightroom Classic; indeclinable | |
| token (API) | トークン | REST API bearer token; matches desktop wording διακριτικά τύπου Bearer | |
| store listing | ストア掲載ページ | An extension listing in a browser store | |
| direct file link | ファイルへの直接リンク | Remote download: a URL that points to the file itself | |
| source (remote download) | ダウンロード元 | The server a remote download fetches from | |
| rights owner | 権利者 | copyright report forms: the owner of the rights in a work; distinct from workspace owner κάτοχος | |
| surfaces (API key) | アクセス経路 | API key access surfaces WebDAV, SFTP, S3, API in validation errors | |
| decode error | デコードエラー | video player diagnostics | |
| reclaimable | 解放可能 | duplicates page space that can be freed; matches desktop duplicates | |
| ID (ticket) | ID | ticket identifier on the support ticket page; Greek UI keeps ID | |
| key rotation (E2EE) | 鍵のローテーション | e2ee-client errors: rotating the workspace key; rotated = άλλαξε | |
| re-seal (E2EE) | 再封印 | e2ee-client errors: sealing ciphertext again under a new key; verb σφραγίζω ξανά | |
| caller (E2EE) | 呼び出し元 | e2ee-client developer errors: the identity that made the call; genitive του καλούντος | |
| commit (E2EE) | コミット | e2ee-client errors: a pending folder commit | |
| fully locked | 完全にロック中 | Share link badge | |
| only invited people | 招待した人のみ | Share link badge | |
| diagnostics | 診断情報 | Problem report | |
| track | トラック | Audio player and queue | |
| shuffle | シャッフル | Audio playback controls | |
| bitrate | ビットレート | Audio metadata | |
| sample rate | サンプルレート | Audio metadata | |
| original | オリジナル | Device originals and backup cleanup | |
| public key | 公開鍵 | Vault encryption | |
| full lock mode | 完全ロックモード | Share link password validation | |
| Activity | アクティビティ | Workspace audit feed and backup activity heading | |
| notification | 通知 | Notification inbox and device delivery | |
| device | デバイス | Playback, activity and diagnostics | |
| comic book | コミック | File type metadata | |
| queue (media) | 再生キュー | Audio player | |
| mute | ミュート | Media controls | |
| unmute | ミュート解除 | Media controls | |
| seek | シーク | Media controls | |
| cover art | カバーアート | Audio player | |
| queue | 再生キュー | Audio player | |
| source (Markdown) | ソース | Markdown viewer | |
| rendered (Markdown) | レンダリング | Markdown viewer | |
| screenshot | スクリーンショット | Problem report attachments | |
| copyright claim | 著作権の申し立て | Content report heading | |
| repeat | リピート | Audio playback controls | |
| album | アルバム | Audio track metadata | |
| artist | アーティスト | Audio track metadata | |
| full sync | 完全同期 | Sync modes | |
| local folder | ローカルフォルダー | Sync folder selection | |
| conflict resolution | 競合の解決 | Sync conflicts | |
| origin | 元 | File viewer | |
| queued | 待機中 | Upload and remote download status | |
| recurring | 継続 | Billing interval | |
| auto-backup | 自動バックアップ | Onboarding and backup settings | |
| comment | コメント | File comments | |
| properties | プロパティ | File details | |
| editor | エディター | Open in editor | |
| close (file request) | 終了 | File request actions and status | |
| Vault identity | Vaultの識別情報 | Vault setup, unlock and destruction | |
| place (family plan) | 枠 | Family plan member capacity | |
| protocol | プロトコル | API key protocol selection | |
| Deleted view | 削除済み | Files view for deleted items | |
| access list | アクセスリスト | Workspace settings | |
| security check | セキュリティチェック | Request security errors | |
| Forgot password | パスワードをお忘れですか？ | Sign-in form | |
| find (in a document) | 検索 | editor find bar (text editor find and replace, 2026-10-22) | |
| replace (find and replace) | 置換 | editor find bar (text editor find and replace, 2026-10-22) | |
| match (search result in text) | 一致箇所 | editor find bar (text editor find and replace, 2026-10-22) | |
| match case | 大文字と小文字を区別 | editor find bar checkbox (text editor find and replace, 2026-10-22) | |
| regular expression | 正規表現 | editor find bar checkbox (text editor find and replace, 2026-10-22) | |
| whole word | 単語単位で検索 | editor find bar checkbox (text editor find and replace, 2026-10-22) | |
| quit (the app) | 終了 | desktop quit dialog (text editor find and replace, 2026-10-22) | |
| source-available | ソースコードを公開 | About dosya card: apps whose source is public but not open source | |
| trackpad | トラックパッド | Profile > Appearance zoom hint (desktop) | |
| pinch (gesture) | 二本の指でピンチ | Profile > Appearance zoom hint (desktop) | |
| live chat | ライブチャット | Support live chat menu row, panel and support page card | |
| dosya support | dosyaサポート | Live chat panel title and system lines | |
| conversation (live chat) | 会話 | Live chat thread, system lines and history list | |
| end conversation | 会話を終了 | Live chat menu item and confirmation | |
| mute sounds | 通知音をミュート | Live chat header sound toggle; unmute = 通知音のミュート解除 | |
| service (remote import) | サービス | remote import wizard: the cloud or server files are copied from | |
| import allowance | インポート容量 | remote import monthly transfer quota meter and errors | |
| connection (remote import) | 接続 | remote import connection form, test connection = 接続をテスト | |
| destination (remote import) | インポート先 | remote import wizard step and Import into label | |
| source (remote import) | インポート元 | remote import wizard step and imports table column; matches ダウンロード元 pattern | |
| object storage | オブジェクトストレージ | remote import service category | |
| cloud drive | クラウドドライブ | remote import service category | |
| copying (import status) | コピー中 | remote import status badge while files are copied | |
| AI search | AI検索 | web Settings section and search results for content search (2026-10-26) | |
| processing units | 処理ユニット | AI search: the owner's allowance that indexing spends | |
| AI processing | AI処理 | Billing card heading for AI search processing units (2026-10-26) | |
| persona (one person found in photos) | 人物 | Personas pages: hide, merge, rename a persona. The feature name Personas itself stays English (ruling R59). | |
| Biometric data policy | 生体データポリシー | Personas consent checkbox, Personas page privacy note, Settings | |
| part (Takeout export) | パート | Google Takeout import: one numbered zip of a split export | |
| Google Takeout | Google Takeout | Google export service; Takeout alone stays Latin too | |
| date taken | 撮影日 | photo capture date in Takeout import and file details | |
| zip file | zipファイル | Takeout import list and errors; .zip only when quoting Google's file-type option | |
| Smart Search | スマート検索 | Feature name for content search of photos and documents; billing chooser, plan comparison. AI search stays AI検索. | |
| branded share link | ブランド共有リンク | Share links carrying the workspace's logo, name and colour; billing included-features | |
| size (plan size) | 容量 | Plan size rail label on the billing chooser (100 GB to 2 TB); file size stays サイズ | |
| family place | ファミリー枠 | billing add-on block; one unit = 1人分 | |
| add-on block (one unit of an add-on) | ブロック | billing chooser bottom line, same word as perMonthEach ブロックごとの月額 | |
| event (calendar) | イベント | calendar (.ics) viewer, as Apple Calendar ja; matches common.label.events = イベント | |
| reminder (calendar alarm) | 通知 | calendar event alarm: #分前に通知, as Google Calendar ja; リマインダー stays for file-request nudges | |
| calendar | カレンダー | calendar viewer | |
| Google Calendar | Google カレンダー | Google's own Japanese product name, with Google's space | |
| agenda | スケジュール | calendar viewer list tab (Google Calendar ja schedule view) | |
| guest (calendar) | ゲスト | people invited to a calendar event | |
| organizer | 主催者 | person who sent a meeting invite | |
| time zone | タイムゾーン | calendar viewer | |
| all day | 終日 | all-day calendar event | |
| RSVP going (accepted) | 参加 | guest reply; declined 不参加, maybe 未定, no reply 未回答 | |
| reserve (family storage) | 確保 | family storage reservations | |
| reservation (family storage) | 確保分 | family storage reservations | |
| offline files | オフラインファイル | mobile offline files | |
| make available offline | オフラインで使用可能にする | mobile offline files | |
| available offline | オフラインで使用可能 | mobile offline files | |
| remove from offline | オフライン保存を解除 | mobile offline files | |
| storage budget (offline files) | ストレージ上限 | mobile offline files | |
| PIN (app lock) | PIN | mobile app lock 6-digit PIN | |
| cast (to a TV) | キャスト | mobile file viewer casting (Chromecast/AirPlay) | |
| casting (status) | キャスト中 | mobile file viewer casting (Chromecast/AirPlay) | |
| stop casting | キャストを停止 | mobile file viewer casting (Chromecast/AirPlay) | |
| TV | テレビ | mobile file viewer casting (Chromecast/AirPlay) | |
| TV controls | テレビ操作 | mobile file viewer casting (Chromecast/AirPlay) | |
| Control Center (Apple) | コントロールセンター | mobile file viewer casting (Chromecast/AirPlay) | |
| slideshow | スライドショー | TV app: slideshow panel, buttons, remote hints | |
| Continue watching | 続きを見る | TV app Home row of resumable videos | |
| Shared with me (TV page) | 共有アイテム | TV app left menu and page heading for files shared with the viewer | |
| Home (TV section) | ホーム | TV app left menu and page heading | |
| code (TV sign-in) | コード | 8-character code on the TV sign-in screen, distinct from QRコード | |
| Select button (remote) | 決定ボタン | TV remote centre/click button | |
| Back button (remote) | 戻るボタン | TV remote Back/Menu button | |
| transition (slideshow) | 切り替え効果 | TV slideshow options | |
| index (Smart Search) | インデックス作成 | photos processed so Smart Search can find them | |
| size (file, info panel) | 容量 | TV photo info panel; file size (ファイル容量) | |

## 2. Strings

| Key | Where it appears | English | Translation | Your version |
|---|---|---|---|---|
| title | HELP MODE: Plain-text title metadata of the account guide; no Markdown formatting. Article flow: Creating an account and verifying your email. Preserve every limit, condition, permission and consequence. | Creating an account and verifying your email | アカウントの作成とメールアドレスの確認 | |
| summary | HELP MODE: Plain-text summary metadata of the account guide; no Markdown formatting. Article flow: Creating an account and verifying your email. Preserve every limit, condition, permission and consequence. | Create a Dosya account with an identity provider or email and password, enter the six-digit verification code and recover when the message does not arrive. | 認証プロバイダーまたはメールアドレスとパスワードでdosyaアカウントを作成し、6桁の確認コードを入力する方法と、メールが届かない場合の対処方法を説明します。 | |
| verification | HELP MODE: Plain-text verification metadata of the account guide; no Markdown formatting. Internal factual verification provenance; paths, test names and dates must stay exact. | Verified the current English signup and email-verification screens on 2026-10-12 with an isolated sample account. The capture confirmed Google, GitHub and Apple choices; name, email, password and terms controls; a six-digit code field; resend, support, different-email and login paths. Current-source API integration tests cover signup validation, duplicate accounts, consent persistence, verification success, invalid or expired codes, attempt limits and resend cooldowns. Production email delivery and third-party OAuth consent screens were not exercised. | 2026-10-12に独立したサンプルアカウントを使い、現在の英語版の登録画面とメール確認画面を検証しました。画面キャプチャからGoogle、GitHub、Appleの選択肢、名前、メール、パスワード、利用規約の項目、6桁のコード欄、再送やサポートの操作、別のメールアドレスを使う操作、サインインへのリンクを確認しました。現在のコードに対するAPI統合テストでは、登録時の入力検証、重複アカウント、同意の保存、確認成功、無効または期限切れのコード、試行回数の制限、再送の待機時間をカバーしています。本番環境でのメール配信と外部OAuthの同意画面は検証していません。 | |
| keyword0 | HELP MODE: Search keyword for this same guide, not a visible application label. Flow: Creating an account and verifying your email. | create account | アカウント作成 | |
| keyword1 | HELP MODE: Search keyword for this same guide, not a visible application label. Flow: Creating an account and verifying your email. | sign up | 新規登録 | |
| keyword2 | HELP MODE: Search keyword for this same guide, not a visible application label. Flow: Creating an account and verifying your email. | verify email | メールアドレスの確認 | |
| keyword3 | HELP MODE: Search keyword for this same guide, not a visible application label. Flow: Creating an account and verifying your email. | verification code | 確認コード | |
| keyword4 | HELP MODE: Search keyword for this same guide, not a visible application label. Flow: Creating an account and verifying your email. | resend code | コードの再送 | |
| keyword5 | HELP MODE: Search keyword for this same guide, not a visible application label. Flow: Creating an account and verifying your email. | registration | 登録 | |
| keyword6 | HELP MODE: Search keyword for this same guide, not a visible application label. Flow: Creating an account and verifying your email. | new account | 新しいアカウント | |
| alt10 | HELP MODE: Screenshot alternative text for Creating an account and verifying your email. Describe the shown English screen in Japanese; do not claim its controls are localized. | Dosya account signup card with Google, GitHub and Apple choices plus completed name, email, password and terms fields. | Google、GitHub、Appleの選択肢があり、名前、メール、パスワードが入力され、利用規約への同意が選択済みのdosyaの英語版アカウント登録画面。 | |
| alt11 | HELP MODE: Screenshot alternative text for Creating an account and verifying your email. Describe the shown English screen in Japanese; do not claim its controls are localized. | Dosya Verify your email card showing a six-digit code field, Verify email button and recovery links. | 6桁のコード欄、メール確認ボタン、各種リンクがあるdosyaの英語版メール確認画面。 | |
| body0 | HELP MODE: Complete Markdown paragraph or numbered instruction block in account. Flow: Creating an account and verifying your email. Keep Markdown structure and every {keepNNNNN} token exact. Imperative instructions use です/ます. Bold application labels must match supplied catalog labels; labels missing from catalogs stay English. | Create a Dosya account at [app.dosya.dev/sign-up](https://app.dosya.dev/sign-up). You can continue with Google, GitHub or Apple, or register with an email address and password. Email-and-password registration requires a six-digit code before you can use the account. | [app.dosya.dev/sign-up](https://app.dosya.dev/sign-up)でdosyaアカウントを作成します。Google、GitHub、Appleで続行するか、メールアドレスとパスワードで登録できます。メールアドレスとパスワードで登録した場合は、アカウントを使う前に6桁のコードが必要です。 | |
| body2 | HELP MODE: Complete Markdown paragraph or numbered instruction block in account. Flow: Creating an account and verifying your email. Keep Markdown structure and every {keepNNNNN} token exact. Imperative instructions use です/ます. Bold application labels must match supplied catalog labels; labels missing from catalogs stay English. | You do not enter payment-card details on the signup form. Your first personal workspace is created automatically after registration, so a successful verification takes you into the welcome flow rather than asking you to build a workspace first. | 登録フォームに決済カードの情報を入力する必要はありません。登録後に最初の個人用ワークスペースが自動的に作成されます。確認が完了すると、ワークスペースの作成画面ではなく、ウェルカム画面に進みます。 | |
| body4 | HELP MODE: Section heading in account. Flow: Creating an account and verifying your email. Keep Markdown structure and every {keepNNNNN} token exact. Imperative instructions use です/ます. Bold application labels must match supplied catalog labels; labels missing from catalogs stay English. | ## Before you start | ## はじめる前に | |
| body6 | HELP MODE: Complete Markdown paragraph or numbered instruction block in account. Flow: Creating an account and verifying your email. Keep Markdown structure and every {keepNNNNN} token exact. Imperative instructions use です/ます. Bold application labels must match supplied catalog labels; labels missing from catalogs stay English. | - Use an email address that you can open now. Check the spelling before creating the account; the verification screen shows the address receiving the code. - If you choose email and password, use at least 8 characters. A longer unique passphrase is easier to remember and safer than reusing a password from another service. - Keep the signup tab open while checking your inbox. You can return to the verification screen without starting another account. - If you were invited to a workspace, open the original invitation after signing in if the app does not return you to it automatically. | - 今すぐ受信メールを確認できるメールアドレスを使ってください。アカウント作成前に綴りを確認してください。確認画面にはコードの送信先が表示されます。 - メールアドレスとパスワードを使う場合は、パスワードを8文字以上にしてください。長く、そのサービス専用のパスフレーズは、ほかのサービスのパスワードを使い回すより覚えやすく安全です。 - 受信メールの確認中も登録タブを開いたままにしてください。別のアカウントを作らずに確認画面へ戻れます。 - ワークスペースに招待された場合、サインイン後に招待画面へ自動的に戻らなければ、元の招待を開いてください。 | |
| body8 | HELP MODE: Section heading in account. Flow: Creating an account and verifying your email. Keep Markdown structure and every {keepNNNNN} token exact. Imperative instructions use です/ます. Bold application labels must match supplied catalog labels; labels missing from catalogs stay English. | ## Steps: create the account | ## アカウントを作成する | |
| body10 | HELP MODE: Complete Markdown paragraph or numbered instruction block in account. Flow: Creating an account and verifying your email. Keep Markdown structure and every {keepNNNNN} token exact. Imperative instructions use です/ます. Bold application labels must match supplied catalog labels; labels missing from catalogs stay English. | 1. Open [Dosya signup](https://app.dosya.dev/sign-up). 2. Choose one registration method:    - Select **Continue with Google**, **Continue with GitHub** or **Continue with Apple**, then complete that provider's own consent flow.    - To use email and password, enter your **Name**, **Email** and **Password**. 3. Review the linked Terms of Service and Privacy Policy. For email-and-password registration, select the agreement checkbox. 4. Select **Create Account**. If the form reports a weak password, invalid address or existing account, correct that item before trying again. | 1. [dosyaの登録画面](https://app.dosya.dev/sign-up)を開きます。 2. 登録方法を選びます。    - **Googleで続ける**、**GitHubで続ける**、**Appleで続ける**のいずれかを選び、各プロバイダーの同意手続きを完了します。    - メールアドレスとパスワードを使う場合は、**名前**、**メール**、**パスワード**を入力します。 3. リンク先の利用規約とプライバシーポリシーを確認します。メールアドレスとパスワードで登録する場合は、同意のチェックボックスを選択します。 4. **アカウントを作成**を選択します。パスワードが弱い、アドレスが無効、またはアカウントが既に存在すると表示された場合は、該当箇所を修正してからやり直してください。 | |
| body12 | HELP MODE: Complete Markdown paragraph or numbered instruction block in account. Flow: Creating an account and verifying your email. Keep Markdown structure and every {keepNNNNN} token exact. Imperative instructions use です/ます. Bold application labels must match supplied catalog labels; labels missing from catalogs stay English. | <figure class="help-screenshot">   <a href="/screenshots/account-sign-up-2026-10-12.webp"><img src="/screenshots/account-sign-up-2026-10-12.webp" alt="Dosya account signup card with Google, GitHub and Apple choices plus completed name, email, password and terms fields." width="448" height="900" loading="lazy" decoding="async" /></a>   <figcaption>Choose an identity provider or complete the email form. The sample address and name shown here belong to an isolated help fixture. <a href="/screenshots/account-sign-up-2026-10-12.webp">Open full-size screenshot</a>.</figcaption> </figure> | <figure class="help-screenshot">   <a href="/screenshots/account-sign-up-2026-10-12.webp"><img src="/screenshots/account-sign-up-2026-10-12.webp" alt="Google、GitHub、Appleの選択肢があり、名前、メール、パスワードが入力され、利用規約への同意が選択済みのdosyaの英語版アカウント登録画面。" width="448" height="900" loading="lazy" decoding="async" /></a>   <figcaption>認証プロバイダーを選ぶか、メール登録フォームに入力します。画面のアドレスと名前は、ヘルプ用に用意した独立したサンプルです。<a href="/screenshots/account-sign-up-2026-10-12.webp">スクリーンショットを原寸で開く</a>。</figcaption> </figure> | |
| body14 | HELP MODE: Complete Markdown paragraph or numbered instruction block in account. Flow: Creating an account and verifying your email. Keep Markdown structure and every {keepNNNNN} token exact. Imperative instructions use です/ます. Bold application labels must match supplied catalog labels; labels missing from catalogs stay English. | The provider buttons can create an account without using the email form. Follow the provider's prompts and check that it returns you to `app.dosya.dev` before entering any Dosya information. If you intended to use an existing account, use **Log in** at the bottom instead of creating another one. | プロバイダーのボタンを使うと、メール登録フォームを使わずにアカウントを作成できます。プロバイダーの案内に従い、dosyaの情報を入力する前に`app.dosya.dev`へ戻ったことを確認してください。既存のアカウントを使う場合は、新しく作成せず、下部の**Log in**を使ってください。 | |
| body16 | HELP MODE: Section heading in account. Flow: Creating an account and verifying your email. Keep Markdown structure and every {keepNNNNN} token exact. Imperative instructions use です/ます. Bold application labels must match supplied catalog labels; labels missing from catalogs stay English. | ## Verify an email-and-password account | ## メールアドレスとパスワードで登録したアカウントを確認する | |
| body18 | HELP MODE: Complete Markdown paragraph or numbered instruction block in account. Flow: Creating an account and verifying your email. Keep Markdown structure and every {keepNNNNN} token exact. Imperative instructions use です/ます. Bold application labels must match supplied catalog labels; labels missing from catalogs stay English. | 1. Open the newest Dosya verification message in the inbox for the address shown on screen. Check Spam, Junk, Promotions and mail rules if it is not in the main inbox. 2. Enter the complete six-digit code. The field accepts digits and stops at six characters. 3. Select **Verify email**. A valid current code signs you in and opens the welcome flow. 4. Complete or skip the welcome tour. Your automatically created personal workspace is ready for your first upload. | 1. 画面に表示されたアドレスの受信トレイで、最新のdosyaの確認メールを開きます。受信トレイにない場合は、迷惑メール、プロモーション、メールの振り分けルールを確認してください。 2. 6桁のコードをすべて入力します。入力欄には数字のみ入力でき、6桁まで入力できます。 3. **メールアドレスを確認**を選択します。現在有効なコードであれば、サインインした状態でウェルカム画面が開きます。 4. ウェルカムツアーを完了するかスキップします。自動作成された個人用ワークスペースに、最初のファイルをアップロードできます。 | |
| body20 | HELP MODE: Complete Markdown paragraph or numbered instruction block in account. Flow: Creating an account and verifying your email. Keep Markdown structure and every {keepNNNNN} token exact. Imperative instructions use です/ます. Bold application labels must match supplied catalog labels; labels missing from catalogs stay English. | <figure class="help-screenshot">   <a href="/screenshots/account-email-verification-2026-10-12.webp"><img src="/screenshots/account-email-verification-2026-10-12.webp" alt="Dosya Verify your email card showing a six-digit code field, Verify email button and recovery links." width="448" height="468" loading="lazy" decoding="async" /></a>   <figcaption>Use the code sent to the address displayed above the field. <strong>Resend code</strong> requests a new message; <strong>Use a different email</strong> returns to signup. <a href="/screenshots/account-email-verification-2026-10-12.webp">Open full-size screenshot</a>.</figcaption> </figure> | <figure class="help-screenshot">   <a href="/screenshots/account-email-verification-2026-10-12.webp"><img src="/screenshots/account-email-verification-2026-10-12.webp" alt="6桁のコード欄、メール確認ボタン、各種リンクがあるdosyaの英語版メール確認画面。" width="448" height="468" loading="lazy" decoding="async" /></a>   <figcaption>入力欄の上に表示されたアドレスに送信されたコードを使います。<strong>Resend code</strong>でメールを再送でき、<strong>Use a different email</strong>で登録画面に戻れます。<a href="/screenshots/account-email-verification-2026-10-12.webp">スクリーンショットを原寸で開く</a>。</figcaption> </figure> | |
| body22 | HELP MODE: Complete Markdown paragraph or numbered instruction block in account. Flow: Creating an account and verifying your email. Keep Markdown structure and every {keepNNNNN} token exact. Imperative instructions use です/ます. Bold application labels must match supplied catalog labels; labels missing from catalogs stay English. | Use the newest code after requesting a resend. Verification codes expire and have an attempt limit, so do not keep guessing after a code is rejected. Wait for the latest message and copy its six digits carefully. | 再送を依頼した後は最新のコードを使ってください。確認コードには有効期限と試行回数の制限があります。コードが受け付けられない場合は、推測して何度も入力しないでください。最新のメールを待ち、6桁を慎重にコピーしてください。 | |
| body24 | HELP MODE: Section heading in account. Flow: Creating an account and verifying your email. Keep Markdown structure and every {keepNNNNN} token exact. Imperative instructions use です/ます. Bold application labels must match supplied catalog labels; labels missing from catalogs stay English. | ## Expected result | ## 完了後の状態 | |
| body26 | HELP MODE: Complete Markdown paragraph or numbered instruction block in account. Flow: Creating an account and verifying your email. Keep Markdown structure and every {keepNNNNN} token exact. Imperative instructions use です/ます. Bold application labels must match supplied catalog labels; labels missing from catalogs stay English. | The account email is verified, the browser is signed in and the welcome flow opens the automatically created personal workspace. Finishing or skipping the welcome flow takes you to the workspace's first-run dashboard. | アカウントのメールアドレスが確認され、ブラウザでサインインした状態になり、自動作成された個人用ワークスペースのウェルカム画面が開きます。ウェルカムツアーを完了またはスキップすると、ワークスペースの初回ダッシュボードに移動します。 | |
| body28 | HELP MODE: Section heading in account. Flow: Creating an account and verifying your email. Keep Markdown structure and every {keepNNNNN} token exact. Imperative instructions use です/ます. Bold application labels must match supplied catalog labels; labels missing from catalogs stay English. | ## If the verification email does not arrive | ## 確認メールが届かない場合 | |
| body30 | HELP MODE: Complete Markdown paragraph or numbered instruction block in account. Flow: Creating an account and verifying your email. Keep Markdown structure and every {keepNNNNN} token exact. Imperative instructions use です/ます. Bold application labels must match supplied catalog labels; labels missing from catalogs stay English. | Work through these checks in order: | 次の項目を順に確認してください。 | |
| body32 | HELP MODE: Complete Markdown paragraph or numbered instruction block in account. Flow: Creating an account and verifying your email. Keep Markdown structure and every {keepNNNNN} token exact. Imperative instructions use です/ます. Bold application labels must match supplied catalog labels; labels missing from catalogs stay English. | 1. Confirm the address shown on the verification screen. A typo means the message went to the wrong address; choose **Use a different email** and register with the correct one. 2. Search the mailbox for `dosya` and inspect Spam, Junk, Promotions, quarantine and blocked-sender rules. 3. Allow a few minutes for the mail provider to process the first message. Repeated clicks do not make the provider deliver faster. 4. Select **Resend code** once. The app can temporarily refuse another resend when one was requested recently; wait for the displayed cooldown rather than repeatedly clicking. 5. If neither message arrives, select **Contact support** from the verification screen. Include the address, approximate request time and the error text. Do not send your password or a verification code. | 1. 確認画面に表示されたアドレスを確認します。入力を間違えると別のアドレスにメールが送信されます。**別のメールを使用**を選択し、正しいアドレスで登録してください。 2. メールボックスで`dosya`を検索し、迷惑メール、プロモーション、隔離済みメール、送信者のブロックルールを確認します。 3. メール事業者が最初のメールを処理するまで数分待ちます。繰り返しクリックしても配信は早まりません。 4. **コードを再送信**を1回選択します。直前に再送を依頼した場合、アプリが一時的に次の再送を受け付けないことがあります。繰り返しクリックせず、表示された時間が過ぎるまで待ってください。 5. どちらのメールも届かない場合は、確認画面で**サポートに連絡**を選択します。アドレス、おおよその依頼時刻、エラー文を伝えてください。パスワードや確認コードは送らないでください。 | |
| body34 | HELP MODE: Section heading in account. Flow: Creating an account and verifying your email. Keep Markdown structure and every {keepNNNNN} token exact. Imperative instructions use です/ます. Bold application labels must match supplied catalog labels; labels missing from catalogs stay English. | ## Limits and security checks | ## 制限とセキュリティチェック | |
| body36 | HELP MODE: Complete Markdown paragraph or numbered instruction block in account. Flow: Creating an account and verifying your email. Keep Markdown structure and every {keepNNNNN} token exact. Imperative instructions use です/ます. Bold application labels must match supplied catalog labels; labels missing from catalogs stay English. | Verification codes expire, accept only a limited number of attempts and can be resent only after a short cooldown. These checks mean an older email may contain a code that no longer works. Use the newest message and follow any retry time shown by the app. | 確認コードには有効期限と試行回数の制限があり、再送には短い待機時間が必要です。そのため、古いメールのコードは使えない場合があります。最新のメールを使い、アプリに再試行までの時間が表示された場合はそれに従ってください。 | |
| body38 | HELP MODE: Complete Markdown paragraph or numbered instruction block in account. Flow: Creating an account and verifying your email. Keep Markdown structure and every {keepNNNNN} token exact. Imperative instructions use です/ます. Bold application labels must match supplied catalog labels; labels missing from catalogs stay English. | Account creation can also be rate-limited when many requests come from one address. Wait for the stated period instead of changing details or repeatedly submitting the form. | 同じアドレスから多数のリクエストがある場合、アカウント作成の回数も制限されることがあります。入力内容を変えたり、フォームを繰り返し送信したりせず、表示された時間を待ってください。 | |
| body40 | HELP MODE: Section heading in account. Flow: Creating an account and verifying your email. Keep Markdown structure and every {keepNNNNN} token exact. Imperative instructions use です/ます. Bold application labels must match supplied catalog labels; labels missing from catalogs stay English. | ## Troubleshooting | ## トラブルシューティング | |
| body42 | HELP MODE: Complete Markdown paragraph or numbered instruction block in account. Flow: Creating an account and verifying your email. Keep Markdown structure and every {keepNNNNN} token exact. Imperative instructions use です/ます. Bold application labels must match supplied catalog labels; labels missing from catalogs stay English. | **The form says an account already exists.** Open [Log in](https://app.dosya.dev/login) with that address. Use the password-reset route if you no longer know its password. Creating another account with spelling or alias changes can separate files and workspace memberships. | **アカウントが既に存在すると表示される。** [サインイン画面](https://app.dosya.dev/login)を開き、そのアドレスでサインインしてください。パスワードが分からなくなった場合は、パスワードのリセットを使ってください。綴りやエイリアスを変えて別のアカウントを作ると、ファイルやワークスペースのメンバーシップが分かれてしまうことがあります。 | |
| body44 | HELP MODE: Complete Markdown paragraph or numbered instruction block in account. Flow: Creating an account and verifying your email. Keep Markdown structure and every {keepNNNNN} token exact. Imperative instructions use です/ます. Bold application labels must match supplied catalog labels; labels missing from catalogs stay English. | **The code is invalid.** Make sure all six digits came from the newest Dosya message. Request a new code when the old one expired. A code is tied to the account address and cannot verify another signup. | **コードが無効と表示される。** 最新のdosyaメールに記載された6桁をすべて入力したか確認してください。古いコードの期限が切れた場合は、新しいコードをリクエストしてください。コードはアカウントのアドレスにひも付いており、別の登録には使えません。 | |
| body46 | HELP MODE: Complete Markdown paragraph or numbered instruction block in account. Flow: Creating an account and verifying your email. Keep Markdown structure and every {keepNNNNN} token exact. Imperative instructions use です/ます. Bold application labels must match supplied catalog labels; labels missing from catalogs stay English. | **Too many attempts.** Stop trying codes and wait for the stated retry period. Request a new code when the screen permits it. This limit protects the account from repeated guesses. | **試行回数が多すぎると表示される。** コードの入力をやめ、表示された再試行までの時間を待ってください。画面で操作できるようになったら新しいコードをリクエストしてください。この制限は、繰り返しの推測からアカウントを守ります。 | |
| body48 | HELP MODE: Complete Markdown paragraph or numbered instruction block in account. Flow: Creating an account and verifying your email. Keep Markdown structure and every {keepNNNNN} token exact. Imperative instructions use です/ます. Bold application labels must match supplied catalog labels; labels missing from catalogs stay English. | **The verification screen shows the wrong address.** Choose **Use a different email**. Do not verify an address you do not control. | **確認画面に間違ったアドレスが表示される。** **別のメールを使用**を選択してください。自分で管理していないアドレスを確認しないでください。 | |
| body50 | HELP MODE: Complete Markdown paragraph or numbered instruction block in account. Flow: Creating an account and verifying your email. Keep Markdown structure and every {keepNNNNN} token exact. Imperative instructions use です/ます. Bold application labels must match supplied catalog labels; labels missing from catalogs stay English. | **The page cannot reach the server.** Check [Dosya status](https://status.dosya.dev/), confirm your connection, then retry. A privacy extension, corporate filter or blocked browser challenge can also prevent an authentication request from completing. | **ページがサーバーに接続できない。** [dosyaの稼働状況](https://status.dosya.dev/)と接続を確認し、もう一度お試しください。プライバシー保護の拡張機能、企業のフィルター、ブロックされたブラウザの認証チェックによって、認証リクエストが完了しないこともあります。 | |
| body52 | HELP MODE: Complete Markdown paragraph or numbered instruction block in account. Flow: Creating an account and verifying your email. Keep Markdown structure and every {keepNNNNN} token exact. Imperative instructions use です/ます. Bold application labels must match supplied catalog labels; labels missing from catalogs stay English. | **An identity-provider button returns an error.** Confirm you selected the intended Google, GitHub or Apple account and that the provider returned to `app.dosya.dev`. If you previously used email and password with the same address, try logging in with that original method. | **認証プロバイダーのボタンでエラーが表示される。** 使用するGoogle、GitHub、Appleのアカウントを選択したことと、プロバイダーから`app.dosya.dev`に戻ったことを確認してください。同じアドレスで以前メールとパスワードを使っていた場合は、元の方法でサインインを試してください。 | |
| body54 | HELP MODE: Section heading in account. Flow: Creating an account and verifying your email. Keep Markdown structure and every {keepNNNNN} token exact. Imperative instructions use です/ます. Bold application labels must match supplied catalog labels; labels missing from catalogs stay English. | ## Frequently asked questions | ## よくある質問 | |
| body56 | HELP MODE: Section heading in account. Flow: Creating an account and verifying your email. Keep Markdown structure and every {keepNNNNN} token exact. Imperative instructions use です/ます. Bold application labels must match supplied catalog labels; labels missing from catalogs stay English. | ### Do I need a payment card to create an account? | ### アカウントの作成に決済カードは必要ですか？ | |
| body58 | HELP MODE: Complete Markdown paragraph or numbered instruction block in account. Flow: Creating an account and verifying your email. Keep Markdown structure and every {keepNNNNN} token exact. Imperative instructions use です/ます. Bold application labels must match supplied catalog labels; labels missing from catalogs stay English. | No card field appears in the signup flow. Plan choices and billing changes are handled separately after account creation. | 登録画面にカードの入力欄はありません。プランの選択や請求の変更は、アカウント作成後に別途行います。 | |
| body60 | HELP MODE: Section heading in account. Flow: Creating an account and verifying your email. Keep Markdown structure and every {keepNNNNN} token exact. Imperative instructions use です/ます. Bold application labels must match supplied catalog labels; labels missing from catalogs stay English. | ### Can I change the email before verification? | ### 確認前にメールアドレスを変更できますか？ | |
| body62 | HELP MODE: Complete Markdown paragraph or numbered instruction block in account. Flow: Creating an account and verifying your email. Keep Markdown structure and every {keepNNNNN} token exact. Imperative instructions use です/ます. Bold application labels must match supplied catalog labels; labels missing from catalogs stay English. | Use **Use a different email** on the verification screen and complete signup with the correct address. | 確認画面で**別のメールを使用**を選択し、正しいアドレスで登録を完了してください。 | |
| body64 | HELP MODE: Section heading in account. Flow: Creating an account and verifying your email. Keep Markdown structure and every {keepNNNNN} token exact. Imperative instructions use です/ます. Bold application labels must match supplied catalog labels; labels missing from catalogs stay English. | ### Why did verification open a welcome screen instead of workspace creation? | ### 確認後にワークスペースの作成画面ではなくウェルカム画面が開いたのはなぜですか？ | |
| body66 | HELP MODE: Complete Markdown paragraph or numbered instruction block in account. Flow: Creating an account and verifying your email. Keep Markdown structure and every {keepNNNNN} token exact. Imperative instructions use です/ます. Bold application labels must match supplied catalog labels; labels missing from catalogs stay English. | New accounts receive a personal workspace automatically. The welcome screen introduces the first upload and other common tasks. | 新しいアカウントには個人用ワークスペースが自動的に作成されます。ウェルカム画面では最初のアップロードなど、よく使う操作を紹介します。 | |
| body68 | HELP MODE: Section heading in account. Flow: Creating an account and verifying your email. Keep Markdown structure and every {keepNNNNN} token exact. Imperative instructions use です/ます. Bold application labels must match supplied catalog labels; labels missing from catalogs stay English. | ### Should I share my verification code with support? | ### 確認コードをサポートに伝える必要はありますか？ | |
| body70 | HELP MODE: Complete Markdown paragraph or numbered instruction block in account. Flow: Creating an account and verifying your email. Keep Markdown structure and every {keepNNNNN} token exact. Imperative instructions use です/ます. Bold application labels must match supplied catalog labels; labels missing from catalogs stay English. | No. Support does not need your password or six-digit verification code. Share only the address, time and visible error through a private support route. | いいえ。サポートにパスワードや6桁の確認コードを伝える必要はありません。非公開のサポート窓口から、アドレス、時刻、表示されたエラーだけを伝えてください。 | |
| body72 | HELP MODE: Section heading in account. Flow: Creating an account and verifying your email. Keep Markdown structure and every {keepNNNNN} token exact. Imperative instructions use です/ます. Bold application labels must match supplied catalog labels; labels missing from catalogs stay English. | ## Related guides | ## 関連ガイド | |
| body74 | HELP MODE: Complete Markdown paragraph or numbered instruction block in account. Flow: Creating an account and verifying your email. Keep Markdown structure and every {keepNNNNN} token exact. Imperative instructions use です/ます. Bold application labels must match supplied catalog labels; labels missing from catalogs stay English. | - [Turning on two-factor authentication](/account/two-factor) - [Reviewing active sessions](/account/sessions) - [Uploading files and folders](/uploading/files-and-folders) | - [2段階認証を有効にする](/account/two-factor) - [有効なセッションを確認する](/account/sessions) - [ファイルとフォルダーをアップロードする](/uploading/files-and-folders) | |

## 3. Questions

- **verification** [term]: Integration tests are 統合テスト; the glossary entry concerns product integrations. Is this the right call?
- **body6** [term]: 開封 and オリジナル refer to other senses; 受信メール and 元の招待 fit this context. Is this the right call?
- **body10** [term]: 開く refers to a web page, not opening a package. Is this the right call?
- **body12** [term]: 開く and 原寸 describe viewing the screenshot, not opening a package or storage capacity. Is this the right call?
- **body18** [term]: 開く refers to a message, not opening a package. Is this the right call?
- **body20** [term]: 開く and 原寸 describe viewing the screenshot, not opening a package or storage capacity. Is this the right call?
- **body42** [term]: 開く refers to a web page, not opening a package. Is this the right call?
- **body50** [term]: 接続できない describes reaching a server, not access scope. Is this the right call?
- **body52** [term]: 元の refers to the previous sign-in method, not an original file. Is this the right call?
- **body64** [term]: 開く describes a screen appearing, not opening a package. Is this the right call?
