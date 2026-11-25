---
{
  "articleId": "hc-mobile-backup-live-media",
  "locale": "ja",
  "revision": 1,
  "title": "Live Photosとモーションフォトをバックアップ",
  "summary": "Live Photosとモーションフォトをバックアップし、ペアの検出と関連ファイルのアップロード失敗を区別します。現在、過去分の補完で確認できるのは各実行で最大25件です。",
  "category": "files",
  "articleSlug": "mobile-backup-live-media",
  "status": "published",
  "lastReviewed": "2026-11-08",
  "verification": "2026-10-14にapps/mobile/src/backup/livePhoto.ts、apps/mobile/src/backup/motionPhoto.ts、apps/mobile/src/backup/orchestrator.ts、apps/mobile/src/backup/ledger.ts、apps/mobile/src/backup/transport/backgroundTransport.tsを基にローカルでコードを確認しました。本番環境での動作は検証しておらず、この改訂版は公開待ちです。",
  "related": [
    "hc-mobile-backup-setup",
    "hc-mobile-backup-settings"
  ],
  "keywords": [
    "モバイルバックアップ ライブメディア",
    "モバイルバックアップの操作",
    "dosyaヘルプ",
    "ファイル転送"
  ],
  "sourceRevision": 6,
  "sourceHash": "39c70667f3816e475c61d31507e9e83800b1d6a52fa72a1aebdcb943fdf60789"
}
---
dosyaはモバイルバックアップ中に対応するペアメディアを自動検出します。Live Photosやモーションフォト専用の切り替えはありません。通常の写真バックアップを有効にし、ペアが検出されなかった場合と、検出された関連ファイルのアップロードができなかった場合を区別してください。

<figure class="help-screenshot"><a class="workflow-map-link" href="/screenshots/mobile-backup-live-media-workflow-map-2026-10-14.webp" data-light-href="/screenshots/mobile-backup-live-media-workflow-map-2026-10-14.webp" data-dark-href="/screenshots/mobile-backup-live-media-workflow-map-2026-10-14-dark.webp"><picture class="workflow-map"><source data-theme-source="dark" media="not all" srcset="/screenshots/mobile-backup-live-media-workflow-map-2026-10-14-dark.webp" type="image/webp" /><img src="/screenshots/mobile-backup-live-media-workflow-map-2026-10-14.webp" alt="ライブメディアのバックアップ手順。ペア用の切り替えは使わず写真のバックアップを有効にし、動く部分をdosyaが自動検出した後、静止画と関連ファイルを確認して、その行の状態に応じて復旧します。" width="1200" height="675" loading="lazy" decoding="async" /></picture></a><figcaption>ライブメディアのバックアップ手順：ペア用の切り替えは使わず写真のバックアップを有効にし、動く部分をdosyaが自動検出した後、静止画と関連ファイルを確認して、その行の状態に応じて復旧します。<a class="workflow-map-full" href="/screenshots/mobile-backup-live-media-workflow-map-2026-10-14.webp" data-light-href="/screenshots/mobile-backup-live-media-workflow-map-2026-10-14.webp" data-dark-href="/screenshots/mobile-backup-live-media-workflow-map-2026-10-14-dark.webp">スクリーンショットを原寸大で開く</a>。</figcaption></figure>

**ペアの仕組み**

iOSでは、ネイティブメディアヘルパーが写真のアセット識別子を使ってペアの動画を取得します。Androidでは、dosyaがモーションフォトの先頭256 KiBから対応するXMPオフセットまたはコンテナー項目のメタデータを読み取り、末尾の動画部分をコピーします。ペアが検出されない場合、形式が非対応の場合、または抽出できない場合も静止画の処理は続きます。静止画はペア確認済みと記録され、再試行できる`#video`の台帳行は作成されません。一方、バックグラウンドの一時保存に設けられた処理上限や空き容量不足による停止は判定保留となり、静止画は後で再確認できます。

## 手順

1. **バックアップ設定**で写真を有効にし、対象のデバイスフォルダーと保存先を選択します。OSに元のメディアへのアクセスを許可し、アップロードと保存先フォルダーの権限を維持してください。
2. 対応するLive Photosまたはモーションフォトを1件含めてバックアップを開始します。ペアメディア用の別のオプションは表示されません。
3. クラウドの**ファイル**で静止画を探します。検出と一時保存が成功した場合は、同じフォルダーに関連する動画ファイルもあります。両者の基本名は同じです。iOSのアプリ内処理では`.MOV`という名前になり、iOSのネイティブなバックグラウンド一時保存では書き出された関連ファイル名が維持され、Androidでは`.MP4`が作成されます。
4. 関連ファイルがある場合は両方を開きます。検出と一時保存に成功した動画部分には、静止画のアセットIDに`#video`を加えた専用の台帳行が作られます。この行だけが独立して重複排除、アップロード失敗、再試行の対象になります。
5. ペアの確認前に古い静止画をアップロードしていた場合は、再度バックアップを実行します。過去分の補完では、アップロード済みでペアのない静止画を1回につき最大25件確認します。残りの候補は次回以降に確認されます。


**件数と復旧**

ダッシュボードの保護済みライブラリの対象範囲には元のメディアアセットがカウントされ、関連ファイルは別のライブラリ項目として数えられません。一時保存が成功すると関連ファイルに`#video`の台帳行が作られますが、その後の失敗による行の状態は一律ではありません。

- ネイティブのバックグラウンドジョブまたは登録ができなかった場合、通常は行が`pending`に戻り、試行回数が増えます。バックグラウンドのプランナーは試行回数が5回未満の間に再試行できます。保留中は**失敗した項目**に表示されません。
- アプリ内のアップロードができなかった場合、試行回数が増え、行は`error`として記録されます。後のアプリ内スキャンでは5回未満なら再試行でき、**失敗した項目**にも表示される場合があります。
- 直接アップロードの初期化が拒否された場合は、直ちに`error`が記録されます。拒否の原因を解消してから一括操作の**_N_をすべて再試行**を使ってください。行ごとの再試行はありません。

既存の`#video`行は、静止画とは独立して処理が計画されます。ネイティブで再度一時保存した結果を読み取れない場合、試行回数が増え、行は保留のままです。一時保存の処理上限やデバイスの空き容量不足で停止した場合は判定保留となり、試行回数は増えません。

行の作成前に検出や抽出で関連ファイルが得られなかった場合、dosyaは静止画をペア確認済みと記録し、リセットする失敗項目を作成しません。保存先には静止画だけが残ります。必要な両方のファイルが正しく開くまで、デバイスの元ファイルを削除しないでください。静止画と関連動画は別々のクラウドファイルなので、一方を削除または移動しても、もう一方は自動的に変更されません。

## 実行結果

検出され、アップロードに成功したペアは、読み取れる静止画と関連するMOVまたはMP4ファイルになります。関連ファイルの行が作られる前にペアが対象外になった場合は、静止画だけが残り、再試行用の行はありません。`#video`行の作成後は、ネイティブのバックグラウンド処理ができなかった場合に`pending`として再試行可能になることがあり、アプリ内処理の失敗や直接アップロードの初期化拒否では`error`になることがあります。

## 関連ガイド

- [モバイルバックアップを設定する](/files/mobile-photo-backup)
- [バックアップ設定を変更する](/files/mobile-backup-settings)
