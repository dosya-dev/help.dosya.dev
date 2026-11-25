---
{
  "articleId": "hc-mobile-save-device",
  "locale": "ja",
  "revision": 1,
  "title": "dosyaのファイルを端末に保存",
  "summary": "dosyaのクラウドファイルを写真、ファイル、ダウンロード、Androidのフォルダー、または別のプロバイダーに保存します。クラウドの元ファイルとバージョンは保持されます。",
  "category": "files",
  "articleSlug": "mobile-save-device",
  "status": "published",
  "lastReviewed": "2026-11-08",
  "verification": "apps/mobile/src/files/saveToDevice.ts、apps/mobile/src/files/download.ts、apps/mobile/src/files/cachePolicy.ts、apps/mobile/app/(tabs)/(files)/file/[id].tsx、apps/mobile/src/files/lock.ts、apps/api/src/lib/files/download-grant-core.tsをもとにローカルで確認しました。このドキュメントの更新時に本番環境の動作はテストしていません。",
  "related": [
    "hc-mobile-browse",
    "hc-mobile-permissions"
  ],
  "keywords": [
    "モバイルで端末に保存",
    "モバイルのファイル操作",
    "dosyaヘルプ",
    "クラウドストレージ",
    "ファイルバックアップ"
  ],
  "sourceRevision": 6,
  "sourceHash": "083fd2a3dadc9603da0e7e6351be562478d3e48cc9530440cbd3c0cff499addf"
}
---
保存すると、dosyaのクラウドファイルの平文コピーが端末に作成されます。モバイルアプリはファイルの種類、OS、サイズに応じて保存先のフローを選びます。すべてのプラットフォームに共通するダウンロードフォルダーはありません。

<figure class="help-screenshot"><a class="workflow-map-link" href="/screenshots/mobile-save-device-workflow-map-2026-10-14.webp" data-light-href="/screenshots/mobile-save-device-workflow-map-2026-10-14.webp" data-dark-href="/screenshots/mobile-save-device-workflow-map-2026-10-14-dark.webp"><picture class="workflow-map"><source data-theme-source="dark" media="not all" srcset="/screenshots/mobile-save-device-workflow-map-2026-10-14-dark.webp" type="image/webp" /><img src="/screenshots/mobile-save-device-workflow-map-2026-10-14.webp" alt="dosyaファイルをギャラリー、Androidフォルダー、iOSの共有シートに保存する際のプラットフォーム別の手順図。" width="1200" height="675" loading="lazy" decoding="async" /></picture></a><figcaption>保存先は、メディア、Androidのドキュメント、iOSのドキュメント、64 MiBを超えるAndroidファイルで異なります。<a class="workflow-map-full" href="/screenshots/mobile-save-device-workflow-map-2026-10-14.webp" data-light-href="/screenshots/mobile-save-device-workflow-map-2026-10-14.webp" data-dark-href="/screenshots/mobile-save-device-workflow-map-2026-10-14-dark.webp">スクリーンショットを原寸で開く</a>。</figcaption></figure>

## 始める前に

- モバイルビューアーでファイルとワークスペースを確認します。ビューアーではキャッシュされたロールの判断ではなくロック状態に基づいて保存が有効になります。**閲覧のみ**では保存できず、フルロックのファイルには有効なロック解除トークンが必要です。
- ボタンを押した後も、サーバーはファイルへのアクセス、メンバーシップ、アクセス範囲に加え、ロールの`download_files`権限を確認します。ロールによる拒否は、操作が表示されていても**You don't have download permission**として表示されます。
- アプリの一時キャッシュまたは保持されるキャッシュと、書き出したコピーの両方に必要な空き容量を確認します。
- 保存先はdosyaの保護の対象外として扱ってください。保存先の設定によっては、他のアプリ、端末のバックアップ、ギャラリー同期、または選択したクラウドプロバイダーがアクセスできる場合があります。

## 手順

1. ファイルを開き、操作行の**ダウンロード**をタップします。ビューアーの主な操作が保存であるファイル形式では、塗りつぶされた操作ボタンからも同じフローが始まります。
2. 操作の表示が**準備中**、**ダウンロード中**から**保存中**に変わるまで待ちます。
3. **保存中**と表示されている間に現れるOSの操作を完了します。
   - 画像または動画の場合は、写真ライブラリへのアクセスを許可します。dosyaが端末の写真またはギャラリーのライブラリに項目を書き込みます。
   - Androidで64 MiB以下のその他のファイルは、システムのピッカーでフォルダーを選びます。dosyaは元の名前とMIMEタイプでファイルを作成します。
   - iOSのメディア以外のファイルは、共有シートで**Save to Files**または別の保存先を選びます。
   - Androidで64 MiBを超えるメディア以外のファイルは、共有シートでストリーミング先を選びます。Androidフォルダーへの直接書き込みではメモリ内でbase64を使うため、このしきい値を超える場合は使用しません。
4. **ギャラリーに保存済み**、**スマートフォンに保存済み**、または保存先の確認画面を読み、選んだアプリまたはフォルダーから外部コピーを開きます。
5. 内容が機密情報の場合、不要になったら保存先から端末のコピーを削除してください。後からクラウドの項目を削除しても、書き出したコピーは回収されません。

<figure class="help-screenshot"><a href="/screenshots/app-choice-mobile-availability-2026-10-12.webp"><img src="/screenshots/app-choice-mobile-availability-2026-10-12.webp" alt="2種類のネイティブ保存先フローを示すiPhoneとAndroidのdosyaクライアントカード。" width="900" height="766" loading="lazy" decoding="async" /></a><figcaption>iOSとAndroidで同じ操作が表示されるとは限りません。プラットフォームの確認画面に表示される保存先を使ってください。<a href="/screenshots/app-choice-mobile-availability-2026-10-12.webp">スクリーンショットを原寸で開く</a>。</figcaption></figure>

## 実行後の状態

**ギャラリーに保存済み**は写真または動画がメディアライブラリに追加されたことを示します。**スマートフォンに保存済み**はAndroidのフォルダーへの書き込み完了を示します。**保存先を選択してください。**と**サイズが大きすぎて直接保存できません。保存場所を選択してください。**は、システムのシートで保存先を選ぶ必要があることを示します。いずれの場合もdosyaのクラウド上の元ファイルは変わりません。

## トラブルシューティング

**保存操作を利用できない。** ファイルが**閲覧のみ**であるか、現在のビューアーで**Full lock**が解除されていません。このボタンの表示はロールの権限によって制御されません。ボタンを押して**You don't have download permission**が返された場合は、ワークスペースのオーナーまたはロール管理者に`download_files`の付与を依頼してください。端末の権限ではサーバーの判断を変更できません。

**ギャラリーの権限確認を拒否した。** dosyaには「dosya needs permission to add photos to your gallery.」と表示されます。端末の設定でライブラリへの追加を許可し、ファイルを開き直して再試行してください。

**Androidで「No folder chosen」と表示される。** フォルダーピッカーが閉じられたか、アクセスが許可されていません。保存をやり直し、ダウンロード、SDカード、対応プロバイダーなどの書き込み可能なフォルダーを選択してください。

**「Sharing is not available on this device.」と表示される。** iOSのメディア以外のファイル、またはAndroidの大きなファイルを保存する代替フローで、システムの共有先を開けません。OSまたはクライアントを更新するか、別の対応端末から保存してください。

**書き出したファイルが後から更新されない。** 書き出したファイルはその時点の独立したコピーです。dosyaの新しいバージョンを保存すると別の端末コピーが作成されます。既存の外部ファイルは同期されません。

## 関連ガイド

- [モバイルでファイルを閲覧](/files/mobile-browse-files)
- [モバイルの権限](/account/mobile-permissions)
