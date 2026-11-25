---
{
  "articleId": "hc-mobile-enable-notifications-deliberately",
  "locale": "ja",
  "revision": 1,
  "title": "モバイル通知を設定して有効にする",
  "summary": "意図したアカウントと実機でモバイルのプッシュ通知を有効にし、dosyaとOSの設定を合わせて、他の配信方法を変更せずに配信をテストします。",
  "category": "account",
  "articleSlug": "mobile-enable-notifications-deliberately",
  "status": "published",
  "lastReviewed": "2026-11-08",
  "verification": "2026-10-14にapps/mobile/app/notification-settings.tsx、apps/mobile/src/notifications/push.ts、apps/mobile/src/notifications/remote.ts、apps/mobile/app/_layout.tsxとプッシュ通知のテストを使ってローカルのコードを確認しました。OSの許可画面や本番環境のプッシュ通知は発生させていません。",
  "related": [
    "hc-mobile-install",
    "hc-mobile-permissions"
  ],
  "keywords": [
    "モバイル通知を有効にする",
    "モバイルのセットアップと権限の詳細",
    "dosyaヘルプ",
    "安全なクラウドストレージ"
  ],
  "sourceRevision": 5,
  "sourceHash": "31753e553f3c0853ec8c3ea2d22829b356ec3c8f7604abb5a00b4de051eb6ef1"
}
---
モバイル通知には2つの独立した設定が必要です。アカウントのdosyaの**プッシュ通知**配信と、インストールしたアプリに対するiOSまたはAndroidの通知権限です。

<figure class="help-screenshot"><a href="/screenshots/mobile-enable-notifications-deliberately-help-workflow-2026-10-14.webp"><img src="/screenshots/mobile-enable-notifications-deliberately-help-workflow-2026-10-14.webp" alt="アカウントの配信方法からOSの権限、管理された配信テストまでのモバイル通知設定。" width="1200" height="675" loading="lazy" decoding="async" /></a><figcaption>プッシュ通知が届くには、アカウント設定、端末登録、OSの通知表示設定がすべて整っている必要があります。<a href="/screenshots/mobile-enable-notifications-deliberately-help-workflow-2026-10-14.webp">スクリーンショットを原寸で開く</a>。</figcaption></figure>

## 手順

1. **設定**でアカウントのメールアドレスを確認し、**環境設定**の**通知**を選択してください。
2. **通知設定**の読み込みを待ってください。**配信**に表示される現在の警告を確認してください。**アプリ内通知をオフにすると、メールやプッシュ通知を含め、通知は一切配信されません。**実際にはサーバーはメールとプッシュ通知を別々に判定します。このスイッチは受信トレイの行を非表示にし、アプリ内配信のみを無効にします。
3. **プッシュ通知**をオンにしてください。dosyaはまずアカウントの配信設定を保存し、OSの権限を要求して、この実機のExpoトークンを現在のアカウントに登録します。
4. システムの確認画面で通知を許可してください。バナー、サウンド、ロック画面、集中モードの動作はOSの設定で変更してください。dosyaはこれらの設定を上書きできません。
5. **通知の種類**では必要なイベントグループだけを有効にしてください。可能であれば別のテスト用メンバーによる影響のないイベントを使い、ベルと端末の通知を確認してください。

この設定はプランやワークスペースのロールによる制限を受けません。アカウント全体に適用されますが、通知にリンクされたファイルやチームページには引き続きワークスペースのメンバーシップが必要です。シミュレーターはプッシュ通知を受信できず、**プッシュ通知には実機が必要です。**を返します。EASプロジェクトIDのないビルドは**このビルドではプッシュ通知が設定されていません（EASプロジェクトIDがありません）。**を返します。

<figure class="help-screenshot"><a href="/screenshots/mobile-app-overview-2026-10-13.webp"><img src="/screenshots/mobile-app-overview-2026-10-13.webp" alt="端末単位のプッシュ通知の権限と登録に関するdosyaモバイルの対応状況。" width="1200" height="630" loading="lazy" decoding="async" /></a><figcaption>リモートのモバイルプッシュ通知には、対応するアプリをインストールした実機が必要です。<a href="/screenshots/mobile-app-overview-2026-10-13.webp">スクリーンショットを原寸で開く</a>。</figcaption></figure>

dosyaがフォアグラウンドにあるとき、サーバーのプッシュ通知はOSにバナーと通知一覧への表示、サウンドの再生を要求しますが、アプリのバッジは設定しません。Androidでは**通知**チャンネルを高い重要度で使います。システムの集中モード、アプリごとのサウンド設定、バッテリー制御、OSの権限拒否によって表示が抑制されることがあります。

## 期待される結果

設定を再読み込みしてもプッシュ通知のスイッチが有効のままで、実機が現在のアカウントに登録されます。対象のイベントは受信トレイの行とOSの通知の両方に表示されることがあります。

## トラブルシューティング

**アプリに『設定で「dosya.dev（dosya）」の通知を有効にしてください。』と表示される。** アカウント設定は保存済みでも、OSの権限が拒否された可能性があります。端末の設定を開いてdosyaの通知を許可し、アプリに戻って**プッシュ通知**をオフにしてからオンにし、再登録してください。

**確認画面が表示されない。** 確認画面はインストールごとに表示されます。OSが再度の確認を許可しない場合は、端末の設定で権限を変更してください。サインイン時の自動登録では確認を1回だけ行い、繰り返し操作を中断しません。

**この端末のプッシュ通知が別のアカウントに届く。** サインインすると既存のトークンが現在のアカウントに付け替えられます。明示的なサインアウト時にはトークンを消去する前に登録解除が試行されます。配信先が古いようならサインアウトして再接続し、アカウントカードを確認してください。

## 関連ガイド

- [対応するアプリの配布方法を選ぶ](/account/mobile-install)
- [端末の通知権限を管理する](/account/mobile-permissions)
