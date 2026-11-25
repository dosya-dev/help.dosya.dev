---
{
  "articleId": "hc-map-open-photos",
  "locale": "ja",
  "revision": 1,
  "title": "dosyaのマップで写真を開く",
  "summary": "Web、デスクトップ、モバイルでdosyaのマップを開き、EXIFのGPSピンとおおよそのアップロード元を区別し、場所が表示されない場合に対処します。",
  "category": "files",
  "articleSlug": "map-open-photos",
  "status": "published",
  "lastReviewed": "2026-11-09",
  "verification": "2026-10-14にapps/api/src/pages/api/map/pins.ts、apps/api/src/lib/location/origin.ts、apps/web/src/pages/map.tsx、apps/mobile/app/map.tsxをローカルで確認しました。本番環境のワークスペースは開いていません。",
  "related": [
    "hc-file-map",
    "hc-preview-files"
  ],
  "keywords": [
    "マップ 写真 開く",
    "写真マップの操作",
    "dosyaヘルプ",
    "クラウドストレージ"
  ],
  "sourceRevision": 5,
  "sourceHash": "6f705b8019f0dabe10c2e13865853e12be61302ddbcee0feb9a0018680012a2b"
}
---
dosyaのマップは写真のEXIFメタデータに保存されたGPS座標に写真を表示できます。ワークスペースがアップロード元を記録している場合、EXIF GPSのないアップロード済みファイルにもおおよその場所を表示できます。

<figure class="help-screenshot"><a href="/screenshots/map-open-photos-help-workflow-2026-10-14.webp"><img src="/screenshots/map-open-photos-help-workflow-2026-10-14.webp" alt="EXIF写真ピン、おおよそのアップロード元ピン、スキャン状態、対処方法を示すマップを開く手順。" width="1200" height="675" loading="lazy" decoding="async" /></a><figcaption>マップを開き、位置がEXIFとアップロード時のネットワークのどちらに由来するか確認してから、写真が見つからない原因を調べる前に保留中の位置スキャンを待ちます。<a href="/screenshots/map-open-photos-help-workflow-2026-10-14.webp">スクリーンショットを拡大</a>。</figcaption></figure>

## 手順

1. 正しいワークスペースを選び、**マップ**を開きます。アカウントはワークスペースのメンバーであり、ロールにファイルページへのアクセスが必要です。
2. Webまたはデスクトップでは、マップ横の件数が落ち着くまで待ちます。英語版の`located`はEXIF GPS座標、日本語版の「保存場所あり」に相当します。`approximate`はアップロード元の座標で、日本語版ではおおよその保存場所と表示されます。`scanning…`は位置抽出を待つファイル数で、日本語版ではスキャン中と表示されます。
3. アップロード元を含める場合は**おおよその保存場所を表示**を有効のままにし、EXIF由来の位置だけを表示する場合はオフにします。
4. 写真のサムネイルマーカーを探します。複数の項目が近い場合は番号付きの集まりを選ぶか、個別のマーカーになるまで拡大します。
5. 写真のマーカーを選択します。Webとデスクトップではファイルビューアーが開き、モバイルではその項目のファイル画面が開きます。

<figure class="help-screenshot"><a href="/screenshots/mobile-app-overview-2026-10-13.webp"><img src="/screenshots/mobile-app-overview-2026-10-13.webp" alt="iPhoneまたはAndroidでマップ画面を開き、通常のファイルマーカーを選択するdosyaモバイルの参考画面。" width="1200" height="630" loading="lazy" decoding="async" /></a><figcaption>モバイルではマップに写真のサムネイルではなく通常のマーカーを表示し、選んだファイルを個別の画面で開きます。<a href="/screenshots/mobile-app-overview-2026-10-13.webp">スクリーンショットを拡大</a>。</figcaption></figure>

## 期待される結果

選択したファイルが保存された座標から開きます。Webとデスクトップでは対応するラスター画像をサムネイルで識別できます。モバイルはピンID、座標、種類だけをマップ画面に送ります。モバイルではピンのリクエストを5分間新しいものとして扱うため、新たにスキャンされた位置はその時間が過ぎてから更新が必要な場合があります。

マップの位置はナビゲーション用のデータであり、出来事が起きた場所の証拠ではありません。EXIF座標はアップロード前に編集でき、おおよそのピンにはプロキシやネットワークゲートウェイの位置が反映される場合があります。

## トラブルシューティング

- **新しい写真がありません。** 英語版の`scanning…`（日本語版ではスキャン中）がゼロでない場合は位置スキャンの完了を待ち、マップを再読み込みしてください。抽出はマップをクリックしたときではなくアップロード後に実行されます。
- **おおよそのピンしかありません。** Webまたはデスクトップで**おおよその保存場所を表示**がオンであることを確認してください。ワークスペース設定でアップロード元ピンの作成と表示を無効にできます。
- **モバイルのマップが空です。** 日本語版では「位置情報付きの写真はまだありません」と表示されます。英語版は`No geotagged photos yet`です。現在のワークスペースに読み取り可能な位置付きファイルがあることを確認してください。非表示、削除済み、ロック中のファイルはピンになりません。
- **モバイルでピンを取得できません。** 「マップを読み込めませんでした。もう一度お試しください。」（英語版は`Couldn't load your map.`）と表示されたら、接続を回復して**再試行**を押してください。

## 関連ガイド

- [マップでファイルを探す](/files/file-map)
- [ファイルをプレビューする](/files/preview-files)
