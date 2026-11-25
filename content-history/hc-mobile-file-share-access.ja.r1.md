---
{
  "articleId": "hc-mobile-file-share-access",
  "locale": "ja",
  "revision": 1,
  "title": "アクセス権を設定してモバイルでファイルを共有",
  "summary": "有効期限、受信者、パスワード、閲覧のみ、メタデータ、ダウンロード回数の制限を適切に設定してモバイルから共有し、有効なリンクを確認します。",
  "category": "files",
  "articleSlug": "mobile-file-share-access",
  "status": "published",
  "lastReviewed": "2026-11-08",
  "verification": "2026-10-14にapps/mobile/src/share/CreateShareSheet.tsx、apps/mobile/src/share/expiry.ts、apps/mobile/src/share/payload.ts、apps/mobile/src/share/api.ts、apps/mobile/src/lib/validationPolicy.generated.ts、apps/mobile/app/(tabs)/(files)/file/[id]/share.tsx、apps/mobile/app/shares/index.tsx、apps/mobile/app/shares/[id].tsxのコードをローカルで確認しました。本番環境での動作は検証していません。この改訂は公開待ちです。",
  "related": [
    "hc-mobile-browse",
    "hc-mobile-download-file"
  ],
  "keywords": [
    "モバイル ファイル 共有 アクセス",
    "モバイルファイルの操作の詳細",
    "dosyaヘルプ",
    "クラウドストレージ"
  ],
  "sourceRevision": 5,
  "sourceHash": "be1314cc1ad1678949e27fef69ca0709ebd3f638efb80c89917c6c35909b6f31"
}
---
モバイルでの共有には2つの送信方法があります。**リンクを取得**では、コピーしたり別のアプリに渡したりできるURLを作成します。**メールで送信**では、ワンタイムコードで確認する指定の受信者にアクセスを制限できます。

<figure class="help-screenshot"><a class="workflow-map-link" href="/screenshots/mobile-file-share-access-help-workflow-2026-10-14.webp" data-light-href="/screenshots/mobile-file-share-access-help-workflow-2026-10-14.webp" data-dark-href="/screenshots/mobile-file-share-access-help-workflow-2026-10-14-dark.webp"><picture class="workflow-map"><source data-theme-source="dark" media="not all" srcset="/screenshots/mobile-file-share-access-help-workflow-2026-10-14-dark.webp" type="image/webp" /><img src="/screenshots/mobile-file-share-access-help-workflow-2026-10-14.webp" alt="リンクまたはメールでの送信、アクセス制御、リンクの作成、Sharesでのサーバー記録の確認、サインアウトした受信者によるテストを示すモバイル共有の手順図。" width="1200" height="675" loading="lazy" decoding="async" /></picture></a><figcaption>モバイル共有の手順：リンクまたはメールでの送信を選び、アクセス制御を設定して共有を作成します。**Shares**でサーバーの記録を確認し、受信者の操作をテストします。<a class="workflow-map-full" href="/screenshots/mobile-file-share-access-help-workflow-2026-10-14.webp" data-light-href="/screenshots/mobile-file-share-access-help-workflow-2026-10-14.webp" data-dark-href="/screenshots/mobile-file-share-access-help-workflow-2026-10-14-dark.webp">スクリーンショットを原寸で開く</a>。</figcaption></figure>

標準の有効期限は、ワークスペースで設定されていればその値になります。設定されていない場合、シートの初期値は7日です。プリセットは**1時間**、**24時間**、**7日**、**30日**、**90日**、**日付を選択**、**無期限**です。

## 手順

1. ファイルを開き、**共有リンク**を選んで、**リンクを取得**または**メールで送信**を選択してください。
2. **有効期限**を設定してください。カスタム日付は送信前に選ぶ必要があり、有効期限は3,650日を超えられません。
3. メールで送る場合は受信者を全員追加してください。転送先にアクセスを許可しない場合は**招待した人のみ開けます**を有効にしてください。
4. 必要に応じて**パスワードで保護**、**閲覧のみ、ダウンロード不可**、**写真のメタデータを外す**、整数の**ダウンロード回数の制限**を設定してください。
5. 共有を作成または送信してください。意図した制御を弱めず、表示された検証メッセージに従って修正してください。
6. **リンクは有効です**からURLをコピーしてください。**設定** → **共有**を開いて新しいリンクを選び、サーバーの設定を確認してからサインアウトした状態でテストしてください。

### 各設定で保証されること

パスワードは8文字以上必要です。**閲覧のみ、ダウンロード不可**ではダウンロードボタンが削除され、画像は縮小プレビューで表示されます。ただし、表示された内容のスクリーンショットは撮影できます。閲覧のみが有効な場合、ダウンロードは許可されないため、ダウンロード回数の制限欄は非表示になります。

**写真のメタデータを外す**は共有を通じて提供される写真から、位置、カメラ、撮影時刻などのEXIF、XMP、IPTC情報を取り除きます。保存されたオリジナルは変更されません。ダウンロード回数の制限は1以上の整数で指定し、その回数に達するとリンクは使えなくなります。

受信者の制限はメールで送る場合のみ利用できます。制限しない場合、URLを入手した人は誰でも開けます。フォルダー共有では、リンクに含まれない非表示またはロックされた項目の数も警告されます。

### 表示される検証メッセージ

シートには**リンクの有効期限の日付を選ぶか、プリセットから選択してください。**、**ダウンロード回数の上限は1以上の整数で指定してください。**、**パスワードを入力するか、パスワード保護をオフにしてください。**、**メールアドレスを追加してください。**が表示されるか、無効なメールアドレスが示されることがあります。ワークスペースのポリシーによってパスワードが必須になったり、有効期限が制限されたりすることもあります。**リンクは有効です**の下の文はローカルの選択画面のラベルから作られます。作成時の応答にはURLが含まれますが、正式な`expires_at`は含まれません。そのため、カスタム日付は**有効期限**とだけ表示されることがあり、ポリシーで制限されたプリセットにも指定時のラベルが表示されることがあります。実際のサーバー結果は**共有**のリンク詳細で確認してください。

## 期待される結果

新しいリンクが**共有**に表示され、サーバーから返された有効期限とアクセスルールが示されます。サインアウトした受信者によるテストでもその設定どおりに動作します。クラウド上のオリジナルファイルは変更されません。

## 関連ガイド

- [モバイルでファイルを閲覧](/files/mobile-browse-files)
- [モバイルでファイルをダウンロード](/files/mobile-download-file)
