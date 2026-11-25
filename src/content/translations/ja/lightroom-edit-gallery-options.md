---
{
  "articleId": "hc-lightroom-edit-gallery-options",
  "locale": "ja",
  "revision": 1,
  "title": "Lightroomのクライアント向けギャラリーのオプションを編集する",
  "summary": "既存のLightroomギャラリーのタイトル、お気に入り、ダウンロード、有効期限、メタデータ、パスワードを変更し、保存直後に公開中のリンクを確認します。",
  "category": "integrations",
  "articleSlug": "lightroom-edit-gallery-options",
  "status": "published",
  "lastReviewed": "2026-11-08",
  "verification": "2026-10-14にapps/lightroom/dosya.lrdevplugin/DosyaPublishServiceProvider.lua、apps/lightroom/dosya.lrdevplugin/DosyaGallery.lua、apps/api/src/lib/share/update.tsを参照して確認しました。本番環境の動作は確認していません。この改訂版は公開待ちです。",
  "related": [
    "hc-lightroom-publish-gallery",
    "hc-password-link"
  ],
  "keywords": [
    "Lightroom ギャラリー オプション 編集",
    "Lightroom ギャラリー オプション",
    "dosyaヘルプ",
    "クラウドストレージ連携"
  ],
  "sourceRevision": 5,
  "sourceHash": "bac00c1d022e38f5b69e87c5da23e24df477094af037a327332a2e30aff5ff90"
}
---
**Edit Gallery**では、写真を再公開せずに公開済みギャラリーを更新できます。既存のコレクションを保存すると、ギャラリーの更新が直ちに実行されます。未公開のコレクションの設定は初回公開時に適用されます。

<figure class="help-screenshot"><a class="workflow-map-link" href="/screenshots/lightroom-edit-gallery-options-help-workflow-2026-10-14.webp" data-light-href="/screenshots/lightroom-edit-gallery-options-help-workflow-2026-10-14.webp" data-dark-href="/screenshots/lightroom-edit-gallery-options-help-workflow-2026-10-14-dark.webp"><picture class="workflow-map"><source data-theme-source="dark" media="not all" srcset="/screenshots/lightroom-edit-gallery-options-help-workflow-2026-10-14-dark.webp" type="image/webp" /><img src="/screenshots/lightroom-edit-gallery-options-help-workflow-2026-10-14.webp" alt="Lightroomのクライアント向けギャラリーのオプションを編集する4段階の手順図。対象のコレクションでEdit Galleryを開き、公開中のリンクを確認します。元の大きさのダウンロードか閲覧のみを選び、メタデータを削除するか決めます。パスワードを設定または削除し、前後の空白を除いて8文字以上にします。保存してクライアントリンクを確認し、設定更新のエラーがあれば読みます。" width="1200" height="675" loading="lazy" decoding="async" /></picture></a><figcaption>手順図は「対象のコレクションでEdit Galleryを開き、公開中のリンクを確認」から始まり、「保存してクライアントリンクを確認し、設定更新のエラーがあれば読む」で終わります。<a class="workflow-map-full" href="/screenshots/lightroom-edit-gallery-options-help-workflow-2026-10-14.webp" data-light-href="/screenshots/lightroom-edit-gallery-options-help-workflow-2026-10-14.webp" data-dark-href="/screenshots/lightroom-edit-gallery-options-help-workflow-2026-10-14-dark.webp">スクリーンショットを原寸大で開く</a>。</figcaption></figure>

## 手順

1. Publish Servicesで対象のDosyaコレクションを右クリックし、**Edit Gallery**を選択してください。変更するクライアントリンクがそのコレクションに既に設定されていることを確認してください。
2. **Gallery title**を編集するか、**Let clients pick favourites**のオン・オフを切り替えてください。タイトルが空欄の場合はLightroomのコレクション名が使われます。お気に入りを有効にすると、クライアントが写真を選択できるようになります。
3. **Clients can download full size**または**View only, no downloads**を選び、**Remove photo metadata from downloads**を有効にするか決めてください。
4. **Link expires after**に0〜365の整数を入力してください。0は有効期限なしを指定します。ワークスペースまたはプランの有効期限の上限により、指定より短くなることがあります。
5. **Set password...**で前後の空白を除いて8文字以上のパスワードを設定するか、**Remove password**を選択してください。保存前に両方のパスワード欄を確認してください。
6. ダイアログを保存し、クライアントリンクをプライベートブラウザで開いてください。Lightroomに`Gallery settings were not updated: ...`と表示された場合、写真の公開は続くことがありますが、オプションの変更はすべてDosyaに反映されたわけではありません。

**リンクの継続性。** 通常のオプション編集では、新しいURLを作成せず、既存の共有レコードを更新します。そのレコードが取り消されたか期限切れの場合、次回の公開時にギャラリーを再リンクし、新しく作成されたURLが表示されることがあります。

**ワークスペースのルールが優先されます。** ワークスペースではパスワードの必須化や有効期限の上限設定ができます。Dosyaがより早い有効期限に変更した場合はLightroomに通知されます。設定変更が拒否された場合は警告が表示されます。以前のアクセスルールが変更されたと思い込まないでください。

## 操作後の状態

通常の更新では、公開中のギャラリーのURLは変わりません。保存したタイトル、選択、ダウンロード、メタデータ、有効期限、パスワードの動作がワークスペースのルールで許可された範囲で反映されます。

## 関連ガイド

- [Lightroomギャラリーを公開する](/integrations/lightroom-publish-gallery)
- [共有をパスワードで保護する](/sharing/password-link)
