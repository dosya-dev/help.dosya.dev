---
{
  "articleId": "hc-carplay-now-playing",
  "locale": "ja",
  "revision": 1,
  "title": "車内でNow Playingを操作する",
  "summary": "CarPlayでdosyaの音声を操作し、再生キューとメタデータの動作、ストリーミングやセッションへのアクセスに問題が起きた際の安全な復旧方法を確認します。",
  "category": "files",
  "articleSlug": "carplay-now-playing",
  "status": "published",
  "lastReviewed": "2026-11-08",
  "verification": "2026-10-14にapps/mobile/src/incar/nowPlayingScreen.ts、apps/mobile/src/player/controller.ts、apps/mobile/src/player/service.ts、apps/mobile/src/player/metadata/triggers.tsに照らしてローカルで検証しました。本番環境の車両操作は試していません。",
  "related": [
    "hc-media-preview",
    "hc-mobile-browse"
  ],
  "keywords": [
    "CarPlay 再生中",
    "車内オーディオ",
    "dosyaヘルプ",
    "クラウドストレージ",
    "ファイル管理"
  ],
  "sourceRevision": 6,
  "sourceHash": "4b55be5eeedddc8ce883c4872fbb54ce583b415c08b594ae050f34cffd077c47"
}
---
CarPlayはdosyaの音声再生にApple共通のNow Playing画面を使います。dosyaが再生キューとメタデータを提供し、レイアウトは車両側で決まります。

<figure class="help-screenshot"><a class="workflow-map-link" href="/screenshots/carplay-now-playing-workflow-map-2026-10-14.webp" data-light-href="/screenshots/carplay-now-playing-workflow-map-2026-10-14.webp" data-dark-href="/screenshots/carplay-now-playing-workflow-map-2026-10-14-dark.webp"><picture class="workflow-map"><source data-theme-source="dark" media="not all" srcset="/screenshots/carplay-now-playing-workflow-map-2026-10-14-dark.webp" type="image/webp" /><img src="/screenshots/carplay-now-playing-workflow-map-2026-10-14.webp" alt="有効な音声URL、再生操作、メタデータ、スキップ前の1回の再試行を示すCarPlayのNow Playing。" width="1200" height="675" loading="lazy" decoding="async" /></picture></a><figcaption>クラウドの曲を標準の再生キューに入れ、dosyaがURLとメタデータを解決する間に車両の操作を使います。<a class="workflow-map-full" href="/screenshots/carplay-now-playing-workflow-map-2026-10-14.webp" data-light-href="/screenshots/carplay-now-playing-workflow-map-2026-10-14.webp" data-dark-href="/screenshots/carplay-now-playing-workflow-map-2026-10-14-dark.webp">スクリーンショットを原寸で開く</a>。</figcaption></figure>

## 再生の動作

この機能はiOS専用で、AppleのCarPlayオーディオ権限が必要です。再生中またはバッファリング中に画面が開きます。dosyaはUp Nextとアルバムアーティストのボタンを無効にします。

サービスは再生、一時停止、次、前、シークに対応していることを通知します。リモートで次へ進むと、項目のある再生キューの末尾から先頭に戻ります。現在と次の曲には有効なURLが用意され、それ以降は必要時に解決されます。フォルダーの再生キューにはロックされていない音声のみが入り、上限は500件です。

タイトル、アーティスト、アートワーク、進行状況、状態には標準のメディアセンターを使います。情報がない場合は、最後の拡張子を除いたファイル名と、フォルダー名または元の名前を使います。キャッシュされたID3またはMP4タグでタイトル、アーティスト、アートワークが置き換わることがあります。

## 手順

1. 停車してiPhoneを接続し、**dosya**を開いてください。
2. ロックされていない音声を選び、バッファリングが終わるまで待ってください。
3. Now Playingを開き、タイトルを確認してください。
4. 操作が表示されていれば、一時停止、再生、シークを試してください。
5. 複数の曲がある再生キューで次へ進み、音声とメタデータを確認してください。
6. 運転前にiPhoneをしまってください。

<figure class="help-screenshot"><a href="/screenshots/preview-supported-image-2026-10-12.webp"><img src="/screenshots/preview-supported-image-2026-10-12.webp" alt="CarPlayに予期しない音声メタデータが表示されたときに元のファイルを確認するiPhoneのプレビュー。" width="1440" height="1000" loading="lazy" decoding="async" /></a><figcaption>CarPlayに代替のファイル名が表示される場合や、目的の曲に進めない場合は、iPhoneで元のファイルを確認してください。<a href="/screenshots/preview-supported-image-2026-10-12.webp">スクリーンショットを原寸で開く</a>。</figcaption></figure>

## 結果

車両とiPhoneは1つの標準セッションを操作するため、再生操作は同じ再生キューに反映され、クラウドファイルは変更されません。

再生に問題が起きると、dosyaは新しいURLを取得し、前の位置から1回再試行します。それでも再生できない場合、iPhoneに**「曲名」を再生できませんでした。スキップします。**と表示され、可能なら次に進みます。表示される曲名は対象のトラックによって変わります。キャッシュ済みの音声は接続障害中も残る場合がありますが、未キャッシュの項目にはアクセスが必要です。

## トラブルシューティング

- **Now Playingが開かない。** 先に音声を再生してください。
- **Up Nextが表示されない。** dosyaはこの機能を明示的に無効にしています。
- **ファイル名だけが表示される。** キャッシュとタグの抽出が終わるまで待ってください。
- **車両にdosyaが表示されない。** 権限付きのiOSビルドと対応するCarPlayを確認してください。Android Autoはここでは実装されていません。

## 関連ガイド

- [メディアプレビューの操作](/files/media-preview-controls)
- [モバイルでファイルを閲覧する](/files/mobile-browse-files)
