---
{
  "articleId": "hc-contacts-permission-troubleshoot",
  "locale": "ja",
  "revision": 1,
  "title": "モバイルの連絡先へのアクセス権限に関する問題を解決",
  "summary": "dosyaによる連絡先へのアクセスを回復し、許可を求める画面が表示されるタイミングを確認して、意図せずアドレス帳を公開することなくバックアップや復元を再開します。",
  "category": "files",
  "articleSlug": "contacts-permission-troubleshoot",
  "status": "published",
  "lastReviewed": "2026-11-08",
  "verification": "2026-10-14にapps/mobile/app/contacts.tsx、apps/mobile/app/(tabs)/(files)/file/[id].tsx、apps/mobile/src/contacts/contactsSource.ts、restoreContacts.tsとそのテストを使ってローカルで検証しました。本番デバイスで権限の確認画面は試していません。",
  "related": [
    "hc-mobile-permissions",
    "hc-mobile-backup-settings"
  ],
  "keywords": [
    "連絡先 権限 問題",
    "モバイル 連絡先 バックアップ",
    "dosyaヘルプ",
    "クラウドストレージ",
    "ファイル管理"
  ],
  "sourceRevision": 6,
  "sourceHash": "5fde51e8320955319727c5ed9d93b06e55ae2bce3b4b9c7970da6a081b0def15"
}
---
dosyaはモバイルの**連絡先**画面、または開いたvCardをスマートフォンに復元する際にアドレス帳へのアクセスを求めることがあります。スマートフォンの権限とワークスペースのクラウドルールは別々に確認されます。

<figure class="help-screenshot"><a class="workflow-map-link" href="/screenshots/contacts-permission-troubleshoot-workflow-map-2026-10-14.webp" data-light-href="/screenshots/contacts-permission-troubleshoot-workflow-map-2026-10-14.webp" data-dark-href="/screenshots/contacts-permission-troubleshoot-workflow-map-2026-10-14-dark.webp"><picture class="workflow-map"><source data-theme-source="dark" media="not all" srcset="/screenshots/contacts-permission-troubleshoot-workflow-map-2026-10-14-dark.webp" type="image/webp" /><img src="/screenshots/contacts-permission-troubleshoot-workflow-map-2026-10-14.webp" alt="dosyaの説明からデバイスの設定を経てバックアップ操作が有効になるまでの連絡先アクセス権限の回復。" width="1200" height="675" loading="lazy" decoding="async" /></picture></a><figcaption>dosyaからOSでの許可まで権限の状態を確認し、戻って連絡先の両方の操作が有効になったことを確認します。<a class="workflow-map-full" href="/screenshots/contacts-permission-troubleshoot-workflow-map-2026-10-14.webp" data-light-href="/screenshots/contacts-permission-troubleshoot-workflow-map-2026-10-14.webp" data-dark-href="/screenshots/contacts-permission-troubleshoot-workflow-map-2026-10-14-dark.webp">スクリーンショットを原寸で開く</a>。</figcaption></figure>

## 権限の動作

アクセスを許可する前に、**連絡先**画面にはアドレス帳がワークスペース内の1件の.vcfになるという説明と、**「許可」をタップした場合にのみアクセスします。**というメッセージが表示されます。この画面を開くと、許可を求めずに状態を確認します。連絡先へのアクセスが許可され、アクティブなワークスペースが存在するまで、**連絡先を今すぐバックアップ**と**最新のバックアップから復元**は無効です。

**連絡先**画面で両方の操作が有効になる前に権限の確認画面を開けるのは、**連絡先へのアクセスを許可**だけです。ラベルは**リクエスト中…**に変わり、処理中の2回目のタップは無視されます。拒否するとボタンが消え、dosyaに**連絡先へのアクセスが拒否されました。デバイスの設定で許可してから、この画面に戻ってください。**と表示されます。

この画面以外にも権限を求める経路があります。**ファイル**で`.vcf`ファイルを開き、操作メニューから**スマートフォンに復元**を選択してください。復元では追加前に連絡先へのアクセスを求めます。拒否すると**連絡先へのアクセス権限が拒否されました。**という通知が表示され、連絡先は追加されません。

## 手順

1. モバイルで**設定** → **連絡先**を開いてください。
2. **連絡先へのアクセスを許可**を1回選択し、OSの要求を許可してください。
3. 以前に拒否した場合は、デバイスの設定でdosyaの連絡先へのアクセスを有効にしてください。
4. dosyaに戻ってください。画面にフォーカスが戻るたびに権限が再確認されます。
5. アクティブなワークスペースを確認し、バックアップまたは復元を開始してください。**連絡先**画面の両操作には、そのワークスペースと連絡先へのアクセス許可が必要です。下位レベルで拒否された場合は**連絡先へのアクセス権限が拒否されました。**と表示されます。

<figure class="help-screenshot"><a href="/screenshots/app-choice-mobile-availability-2026-10-12.webp"><img src="/screenshots/app-choice-mobile-availability-2026-10-12.webp" alt="連絡先の権限がインストール済みのスマートフォンアプリに属することを示すdosyaモバイルのカード。" width="900" height="766" loading="lazy" decoding="async" /></a><figcaption>連絡先へのアクセスは、ブラウザのヘルプサイトではなく、インストール済みアプリとスマートフォンのプライバシー設定で管理されます。<a href="/screenshots/app-choice-mobile-availability-2026-10-12.webp">スクリーンショットを原寸で開く</a>。</figcaption></figure>

## 結果

OSがアクセスを許可済みと報告すると、事前説明が消えます。アクティブなワークスペースがあれば、**連絡先**画面の両操作が有効になります。ロール、ロック、フォルダー、容量制限、ネットワークの確認によってクラウド操作が拒否される場合はあります。

後から権限を取り消すと、新たな読み取りと復元ができなくなります。既存のクラウド上のvCard、スマートフォンに追加済みの連絡先、ファイル画面から共有したコピーは削除されません。

## トラブルシューティング

- **確認画面が再表示されない場合：** デバイスの設定でアクセスを有効にしてから、連絡先画面を開き直してください。
- **ボタンが無効のままの場合：** アクティブなワークスペースを選び、画面を離れてから再度開いて権限の確認を完了させてください。
- **バックアップできない場合：** フォルダーの作成権限、アップロード権限、ストレージを確認してください。
- **最新のバックアップを復元できない場合：** バックアップにアクセスできるかどうかとダウンロード権限を確認してください。

## 関連ガイド

- [モバイルの権限](/account/mobile-permissions)
- [モバイルのバックアップ設定](/files/mobile-backup-settings)
