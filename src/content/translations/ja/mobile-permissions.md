---
{
  "articleId": "hc-mobile-permissions",
  "locale": "ja",
  "revision": 1,
  "title": "モバイルの写真と通知の権限を管理",
  "summary": "iPhoneまたはAndroidで写真へのフルアクセス、限定アクセス、拒否を設定し、通知の配信を管理します。dosyaに保存済みのファイルは変更されません。",
  "category": "account",
  "articleSlug": "mobile-permissions",
  "status": "published",
  "lastReviewed": "2026-11-08",
  "verification": "2026-10-14にapps/mobile/src/onboarding/permissions.ts、apps/mobile/src/onboarding/steps/PhotoAccessStep.tsx、apps/mobile/src/onboarding/steps/PermissionDeniedStep.tsx、apps/mobile/src/backup/scanner.ts、apps/mobile/app/(tabs)/backup.tsx、apps/mobile/app/notification-settings.tsx、apps/mobile/src/notifications/push.tsを確認しました。実機や本番プッシュサービスで権限の確認画面を試していません。2026-10-23に配信チャネルのラベルを限定的に確認しました。apps/mobile/src/notifications/groups.ts:7では受信トレイの配信スイッチにcommon.label.inApp（In-app）を使っています。配信動作についての記述に変更はありません。",
  "related": [
    "hc-mobile-backup-setup",
    "hc-mobile-backup-limited-photo-access",
    "hc-notification-preferences"
  ],
  "keywords": [
    "dosyaモバイルの権限",
    "iPhone写真アクセス",
    "Androidで選択した写真",
    "クラウド写真バックアップの権限",
    "プッシュ通知設定"
  ],
  "sourceRevision": 7,
  "sourceHash": "a9c0d64a2851e57aa8cc76be8b2f62427466565ab4cced8e35d17bc70c0fc67a"
}
---
端末のOSが、dosyaによる写真の読み取りと通知の表示を許可するかどうかを決めます。dosyaは許可された範囲内で、アプリ独自のバックアップフィルターと通知設定を適用します。どちらの権限もワークスペースのロールや有料プランによって付与されるものではありません。

写真へのアクセスには3つの状態があります。フルアクセスではライブラリ全体、限定アクセスでは選択した項目のみが対象となり、拒否するとスキャンできません。iOSでは限定アクセスを**制限あり**と呼びます。Android 14では**Select photos**が表示され、dosyaには同じ限定状態が伝えられます。

<figure class="help-screenshot"><a class="workflow-map-link" href="/screenshots/mobile-permissions-workflow-map-2026-10-14.webp" data-light-href="/screenshots/mobile-permissions-workflow-map-2026-10-14.webp" data-dark-href="/screenshots/mobile-permissions-workflow-map-2026-10-14-dark.webp"><picture class="workflow-map"><source data-theme-source="dark" media="not all" srcset="/screenshots/mobile-permissions-workflow-map-2026-10-14-dark.webp" type="image/webp" /><img src="/screenshots/mobile-permissions-workflow-map-2026-10-14.webp" alt="写真のアクセス範囲、通知登録、確認のためdosyaに戻る手順を示す権限設定の手順図。" width="1200" height="675" loading="lazy" decoding="async" /></picture></a><figcaption>OSでアクセス範囲を選び、dosyaの該当画面に戻って安全な操作を1つ試します。<a class="workflow-map-full" href="/screenshots/mobile-permissions-workflow-map-2026-10-14.webp" data-light-href="/screenshots/mobile-permissions-workflow-map-2026-10-14.webp" data-dark-href="/screenshots/mobile-permissions-workflow-map-2026-10-14-dark.webp">スクリーンショットを原寸で開く</a>。</figcaption></figure>

## 手順

### 写真へのアクセスを設定

1. dosyaを開き、**バックアップ**を選択します。
2. アクセスをまだ決めていない場合は、バックアップの設定操作をタップして**写真のバックアップをオンにする**を読みます。**続行**をタップすると、初期設定で使うOSの権限確認画面が開きます。
3. 広い範囲をバックアップするにはライブラリへのフルアクセスを選びます。OSが管理する狭い範囲にするには選択済みまたは限定アクセスを選び、dosyaにライブラリを読み取らせない場合は拒否します。
4. アクセスを拒否した場合は、**写真へのアクセスはオフです。**画面の**設定を開く**を使います。iPhoneでは**設定 → dosya.dev → 写真 → フルアクセス**、Androidでは**設定 → アプリ → dosya.dev → 権限 → 写真と動画**の順に開きます。
5. **バックアップ**に戻ります。このタブがフォーカスされるたびに、dosyaが権限を再確認します。
6. 注意事項の一覧に**写真へのアクセスが制限されています**と**選択した写真のみバックアップされます。タップして設定でフルアクセスを許可します。**が表示されたら、それをタップしてOSのアクセス範囲を変更します。
7. **バックアップ設定 → バックアップ対象**を確認します。写真の権限によって候補を読み取れるようになりますが、dosyaがキューに追加する対象は引き続き**写真**、**動画**、**デバイスのフォルダー**、**開始日**、**大きいファイルをスキップ**によって決まります。

### 通知へのアクセスを設定

1. dosyaで**設定 → 通知**を開きます。
2. **配信**で**プッシュ通知**をオンにします。実機では、OSの確認画面をまだ表示できる場合にdosyaが許可を求め、その端末のプッシュトークンを現在のアカウントに登録します。
3. **設定で「dosya.dev（dosya）」の通知を有効にしてください。**と表示された場合は、OSの設定を開いて通知を許可します。OSが再確認できない状態と判断した後は、dosyaのスイッチを切り替えてもシステムの確認画面は再表示されません。
4. dosyaのベルと通知の受信トレイ用に**アプリ内**を設定します。メールとプッシュにはそれぞれ配信スイッチとイベントグループのルールがあるため、**アプリ内**がオフでも各チャネルの配信は続く場合があります。
5. **通知の種類**で受け取りたいdosyaのイベントグループを有効にします。親の通知グループをオフにすると、子のスイッチも無効になります。

<figure class="help-screenshot"><a href="/screenshots/app-choice-mobile-availability-2026-10-12.webp"><img src="/screenshots/app-choice-mobile-availability-2026-10-12.webp" alt="各OSで権限を管理するiPhoneとAndroidのアプリを示すモバイルプラットフォームカード。" width="900" height="766" loading="lazy" decoding="async" /></a><figcaption>権限の文言はプラットフォームによって異なりますが、dosyaは結果の許可、限定、拒否の状態を読み取ります。<a href="/screenshots/app-choice-mobile-availability-2026-10-12.webp">スクリーンショットを原寸で開く</a>。</figcaption></figure>

## 実行後の状態

**バックアップ**タブでは、OSのアクセス範囲内で見えるメディアだけを数え、さらにdosyaのフィルターで絞り込みます。プッシュが許可されている場合、**プッシュ通知**は有効のままで、この実機がサインイン中のアカウントに登録されます。どちらの権限を拒否しても既存のクラウドファイルは変わりません。

## 変わることと変わらないこと

- 写真へのアクセスを取り消すと、新しいスキャンでライブラリを読み取れなくなります。ワークスペースにアップロード済みのコピーは削除されません。
- バックアップ設定で**写真**と端末のフォルダーを有効にしていても、限定アクセスでは一部の写真が見つからない場合があります。
- 最初のサインインセッションでは通知の権限を1回求める場合があります。その後のセッションでは毎回確認せず、既存の判断を使います。
- シミュレーターではプッシュ登録に対応しておらず、**プッシュ通知には実機が必要です。**と表示されます。EASプロジェクトIDのないビルドでは**このビルドではプッシュ通知が設定されていません（EASプロジェクトIDがありません）。**と表示されます。
- **プッシュ通知**をオフにすると、その端末のトークンはサーバー配信から登録解除されます。通知グループ自体はオフになりません。
- 連絡先の権限は連絡先画面で別途求められます。初回の写真の設定では求められません。

## トラブルシューティング

**バックアップ画面で写真へのアクセスがオフのままになっている。** システムの設定でdosyaのアプリ項目を開き直し、変更が保存されたことを確認してください。その後**バックアップ**からいったん離れて戻ると、フォーカス時の確認が再実行されます。

**一部の画像しかカウントされない。** dosyaのフィルターを変更する前に、**写真へのアクセスが制限されています**またはAndroidの選択した写真のモードを確認してください。OSがアクセスを許可していない項目をアプリは列挙できません。

**プッシュスイッチはオンだが通知が届かない。** 該当するイベントグループが有効で、端末が登録されたままであり、システム通知が許可されていることを確認してください。プッシュ登録には実機とインターネット接続が必要です。**アプリ内**スイッチはベルと受信トレイに適用され、プッシュ配信には影響しません。

**OSの確認画面が表示されなくなった。** 設定画面から手動で変更してください。プラットフォームが利用不可と判断した権限の確認をdosyaが繰り返すことはありません。

## 関連ガイド

- [モバイルの写真バックアップを設定](/files/mobile-photo-backup)
- [限定された写真アクセスの範囲を広げる](/files/mobile-backup-limited-photo-access)
- [通知設定を選択](/account/notification-preferences)
