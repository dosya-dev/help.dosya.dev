---
{
  "articleId": "hc-carplay-browse-library",
  "locale": "ja",
  "revision": 1,
  "title": "車内でdosyaの音声ライブラリを閲覧する",
  "summary": "Apple CarPlayでアクティブなワークスペースのフォルダーや最大20件の履歴を閲覧します。フォルダーの各ページには最大100件が表示されます。階層の上限とiPhoneでの復旧方法も説明します。",
  "category": "files",
  "articleSlug": "carplay-browse-library",
  "status": "published",
  "lastReviewed": "2026-11-08",
  "verification": "apps/mobile/src/incar/browseScreen.ts、apps/mobile/src/incar/browse.ts、apps/mobile/src/incar/recents.ts、apps/mobile/src/incar/nowPlayingScreen.ts、apps/mobile/src/incar/carplayNative.ts、apps/mobile/app.config.tsに照らしてローカルで検証しました。本番環境のCarPlayで走行テストは行っていません。ルート履歴に限定した修正を2026-10-23にapps/mobile/src/incar/browseScreen.ts、apps/mobile/src/incar/recents.ts、apps/mobile/src/incar/browseScreen.test.tsで確認しました。現在の項目と履歴はルート一覧の行であり、独立したRecentコントロールは作成されません。履歴の行は先頭から再生され、Continue Listeningの行は保存位置を渡します。既存の記事全体のレビュー日とキャプチャの対象範囲は変わりません。CarPlayハードウェアや本番サービスは使用していません。",
  "related": [
    "hc-media-preview",
    "hc-mobile-browse"
  ],
  "keywords": [
    "CarPlay ライブラリ 閲覧",
    "車内オーディオ",
    "dosyaヘルプ",
    "クラウドストレージ"
  ],
  "sourceRevision": 7,
  "sourceHash": "9c71d6a6f2a1e38f1748c9280bd402f667133169499f4d8d6434d46b9424020d"
}
---
CarPlayのコードを使用するには、iOS 15.1以降と`DOSYA_CARPLAY=1`を使って作成したdosyaのiOSビルドが必要です。Appleの制限付きCarPlay Audio権限が利用できない間、通常の本番ビルドには連携が含まれません。そのため、権限付きビルドがなければdosyaは車載ディスプレイに表示されません。

<figure class="help-screenshot"><a class="workflow-map-link" href="/screenshots/carplay-browse-library-workflow-map-2026-10-14.webp" data-light-href="/screenshots/carplay-browse-library-workflow-map-2026-10-14.webp" data-dark-href="/screenshots/carplay-browse-library-workflow-map-2026-10-14-dark.webp"><picture class="workflow-map"><source data-theme-source="dark" media="not all" srcset="/screenshots/carplay-browse-library-workflow-map-2026-10-14-dark.webp" type="image/webp" /><img src="/screenshots/carplay-browse-library-workflow-map-2026-10-14.webp" alt="権限付きビルドでのCarPlayの流れ。dosyaの表示を確認し、アクティブなワークスペースのライブラリを開き、ロックされていない音声を選んで標準のNow Playingを確認します。" width="1200" height="675" loading="lazy" decoding="async" /></picture></a><figcaption>権限付きビルドでCarPlayにdosyaが表示されることを確認し、アクティブなワークスペースのライブラリを開いて、ロックされていない音声を選び、標準のNow Playingを確認します。<a class="workflow-map-full" href="/screenshots/carplay-browse-library-workflow-map-2026-10-14.webp" data-light-href="/screenshots/carplay-browse-library-workflow-map-2026-10-14.webp" data-dark-href="/screenshots/carplay-browse-library-workflow-map-2026-10-14-dark.webp">スクリーンショットを原寸で開く</a>。</figcaption></figure>

### 始める前に

- インストール済みのdosyaビルドがCarPlayに表示されることを確認してください。表示される場合は、iPhoneでサインインして目的のワークスペースを選び、停車中に接続してください。
- 車内のライブラリは読み取り専用です。ファイルのアップロード、移動、名前変更、共有、削除はできません。
- `lock_mode`が`none`に設定された音声ファイルのみが再生可能な行になります。対象の音声が含まれていなくてもフォルダーは表示されます。

## 手順

1. CarPlayの画面にdosyaが表示されていれば開いてください。サインアウト中はルートに**iPhoneで「dosya」を開いてサインイン**と表示されます。
2. **再生を続ける**が表示されたら選択すると、そのワークスペースの現在のファイルを保存位置から再開できます。
3. ルート一覧の上部にある履歴の行を閲覧してください。独立したRecent画面やボタンはありません。端末にはワークスペースをまたいで最大20件の履歴が保存され、アクティブなワークスペースの項目だけが表示されます。履歴の行を選ぶと`0:00`から再生されます。現在の項目を保存位置から再開するには**再生を続ける**を使ってください。
4. フォルダーを開くと直下の項目が読み込まれます。リクエストで取得するのは最大100件の1ページです。音声の行を選ぶと、取得した同じ階層の対象音声が再生キューに追加され、選んだ曲が再生されます。
5. 再生には標準の**再生中**を使ってください。選択した項目の再生中またはバッファリング中にdosyaが開きます。
6. 対応する階層の上限で止めてください。ルートからフォルダーを3階層開いた後、次の画面には**フォルダーの階層が深すぎます。iPhoneで閲覧してください。**と表示されます。


### 復旧

401応答では**iPhoneで再接続すると閲覧を続けられます。**と表示されます。その他の一覧取得エラーでは**ファイルを読み込めませんでした。接続を確認してください。**と表示されます。停車中に再認証するかiPhoneの接続を復旧し、CarPlayの画面を開き直してください。

削除済みまたはアクセスできない履歴項目は、開けないことがあり、その場合は何も表示されず、アプリのログにのみ記録されます。iPhoneの**ファイル**で確認し、別の項目を選んでください。サインアウトすると端末内の履歴は消去されます。

## 結果

権限付きビルドでは、選択したロックされていない音声ファイルが、読み込まれた同じフォルダー階層の対象音声とともに標準のNow Playingに入ります。閲覧や再生によってクラウドライブラリは変更されません。

## 関連ガイド

- [モバイルでバックアップしたファイルを閲覧する](/files/mobile-browse-files)
- [メディアファイルをプレビューする](/files/media-preview-controls)
