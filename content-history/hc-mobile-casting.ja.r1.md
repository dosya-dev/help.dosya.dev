---
{
  "articleId": "hc-mobile-casting",
  "locale": "ja",
  "revision": 1,
  "title": "ChromecastやAirPlayでモバイルのファイルをキャスト",
  "summary": "モバイルアプリから対応する写真、動画、音声をテレビに送信し、Chromecastの操作やテレビまたはAirPlayの項目が見つからない場合の対処を確認します。",
  "category": "files",
  "articleSlug": "mobile-casting",
  "status": "published",
  "lastReviewed": "2026-11-08",
  "verification": "2026-11-08にapps/mobile/app/(tabs)/(files)/file/[id].tsx、apps/mobile/src/cast/CastSheet.tsx、apps/mobile/src/cast/castSupport.ts、apps/mobile/src/cast/castController.ts、apps/mobile/modules/dosya-media-extras/index.ts、apps/mobile/src/i18n/messages/en.jsonをもとにローカルで実装を確認しました。実機テストは実施していません。Chromecastの検出、テレビでの再生と操作、AirPlayの実機テストは未実施です。",
  "related": [
    "hc-mobile-offline-files",
    "hc-mobile-save-device"
  ],
  "keywords": [
    "Chromecast キャスト",
    "AirPlay 再生",
    "テレビにキャスト",
    "テレビの操作",
    "テレビが見つからない"
  ],
  "sourceRevision": 1,
  "sourceHash": "0b69600f02f80652a65eca5e838b7c5016b20979c1dbf0c0accd7ad3f7b2f985"
}
---
モバイルアプリで対応ファイルを開き、Chromecastデバイスに送信します。iPhoneでは対応する動画と音声について、同じメニューに**AirPlay**が表示されます。スマートフォンをオンラインに保ち、受信デバイスと同じWi-Fiに接続してください。

## 手順：Chromecastにキャスト

1. テレビまたはChromecastデバイスの電源を入れます。
2. dosyaで写真、動画、音声ファイルを開きます。
3. ファイルビューアーの**その他**メニューを開き、**テレビにキャスト**を選択します。
4. **キャスト先**でデバイス名を選択します。スマートフォンに求められた場合はローカルネットワークへのアクセスを許可します。
5. 接続を待ち、選択したファイルがテレビに表示または再生されることを確認します。

Chromecastはクラウドファイルを直接取得します。スマートフォンにコピーを保存しても、インターネット接続なしではChromecastで再生できません。

対応する拡張子には、動画のMP4、M4V、MOV、WebM、MKV、音声のMP3、M4A、AAC、WAV、FLAC、OGG、OGA、Opus、画像のJPG、JPEG、PNG、GIF、WebP、BMPがあります。拡張子が含まれていても、すべてのテレビが内部のメディアをデコードできるとは限りません。

## Chromecastの再生を操作または停止

**その他**を開き直し、**Casting to**とデバイス名を選択します。**テレビ操作**を選択すると、再生、シーク、音量の操作が開きます。**キャストを停止**を選択するとテレビでの再生が停止します。必要に応じてスマートフォンでファイルを再生してください。

接続中にビューアーで別の対応ファイルを開くと、そのファイルがテレビに送信されます。他の人が画面を見ている場合は、開くファイルを確認してください。

## iPhoneでAirPlayを使う

1. 対応する動画または音声ファイルを開きます。音声の場合は、先にスマートフォンで再生を開始します。
2. **その他 → テレビにキャスト → AirPlay**を選択します。
3. システムのAirPlay選択画面で受信デバイスを選択します。
4. システムのAirPlay操作で出力先を変更するか、スマートフォンでの再生に戻します。

AirPlayはiPhoneの通常のプレーヤーで再生できる音声と動画に利用できます。ここでは写真にAirPlayの操作はありません。dosyaが選択画面を開けない場合は、**Control Center**でAirPlayを開くようメッセージが表示されます。

## テレビや操作が見つからない場合

**No TVs found.** テレビの電源が入っており、両方のデバイスが同じWi-Fiを使っていることを確認してください。iPhoneでは、スマートフォンの設定でdosyaにローカルネットワークの権限があるか確認します。**テレビにキャスト**を閉じて開き直し、再検索します。

**Cast to TVが表示されない。** スマートフォンがオンラインで、ファイル形式が対応していることを確認してください。閲覧のみのファイルはキャストできません。パスワードで保護されたファイルはロックを解除してから試します。Chromecastには対応するアプリバージョンが必要で、AndroidではGoogle Play servicesも必要です。AirPlayはiPhoneの対応する音声または動画でのみ表示されます。

**Couldn't connect to the TV.** テレビの電源が入っていることを確認し、もう一度選択してください。**Couldn't send this file to the TV**はファイルを読み込めなかったことを意味します。もう一度試し、受信デバイスがそのメディア形式に対応しているか確認してください。

## 期待される結果

選択したファイルが選択した受信デバイスに表示されます。Chromecastの再生はテレビの操作に応答し、Stop castingで停止します。

## 関連ガイド

- [スマートフォンでファイルとフォルダーをオフラインに保つ](/files/mobile-offline-files)
- [ファイルをデバイスに保存する](/files/mobile-save-device)
