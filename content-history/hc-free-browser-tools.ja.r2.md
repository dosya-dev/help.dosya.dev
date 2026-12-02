---
{
  "articleId": "hc-free-browser-tools",
  "locale": "ja",
  "revision": 2,
  "title": "dosyaの無料ブラウザツールを使う",
  "summary": "dosya.dev/toolsにある6つの無料ツールで、写真のメタデータの削除、チェックサムの確認、RAIDアレイ・ダウンロード時間・動画のファイルサイズの計算ができます。アカウントもアップロードも不要です。",
  "category": "files",
  "articleSlug": "free-browser-tools",
  "status": "published",
  "lastReviewed": "2026-11-27",
  "verification": "2026-11-27にsrc/lib/tools/registry.ts、src/pages/tools/index.astro、src/pages/tools/exif-remover.astro、src/pages/tools/checksum-calculator.astro、src/pages/tools/raid-calculator.astro、src/pages/tools/download-time-calculator.astro、src/pages/tools/file-size-converter.astro、src/pages/tools/video-file-size-calculator.astro、src/components/tools/ToolInvite.astroと照合してローカルで確認しました。このガイドのためにブラウザでツールを実行しておらず、オフラインでの動作も確認していません。",
  "related": [
    "hc-create-link",
    "hc-large-upload",
    "hc-nas-backup"
  ],
  "keywords": [
    "無料のファイルツール",
    "EXIF削除ツール",
    "チェックサム計算ツール",
    "RAID計算ツール",
    "ファイルサイズ変換ツール"
  ],
  "sourceRevision": 2,
  "sourceHash": "b8b4f88823012de60087a39692245f1f1afd8678e167170a7ba7161e0f6db081"
}
---
[dosya.dev/tools](https://dosya.dev/tools/)では、いくつかの無料ツールを公開しています。ファイル、写真、ストレージについてのちょっとした疑問に答えるツールです。サインインせずに使え、日ごとの利用上限もありません。

<figure class="help-screenshot"><a class="workflow-map-link" href="/screenshots/free-browser-tools-help-workflow-2026-11-27.webp" data-light-href="/screenshots/free-browser-tools-help-workflow-2026-11-27.webp" data-dark-href="/screenshots/free-browser-tools-help-workflow-2026-11-27-dark.webp"><picture class="workflow-map"><source data-theme-source="dark" media="not all" srcset="/screenshots/free-browser-tools-help-workflow-2026-11-27-dark.webp" type="image/webp" /><img src="/screenshots/free-browser-tools-help-workflow-2026-11-27.webp" alt="dosya.dev/toolsを開く、同じページでツールを使う、ファイルがブラウザ内にとどまる、結果をダウンロードする、の4つのパネルで構成された手順図です。" width="1200" height="675" loading="lazy" decoding="async" /></picture></a><figcaption>ツールにアカウントは不要で、ドロップしたファイルがブラウザの外に出ることはありません。<a class="workflow-map-full" href="/screenshots/free-browser-tools-help-workflow-2026-11-27.webp" data-light-href="/screenshots/free-browser-tools-help-workflow-2026-11-27.webp" data-dark-href="/screenshots/free-browser-tools-help-workflow-2026-11-27-dark.webp">スクリーンショットを原寸で開く</a>。</figcaption></figure>

## ファイルはデバイスの外に送信されません

ファイルを扱うツールは、EXIF削除ツールとチェックサム計算ツールの2つです。どちらもブラウザのタブ内でファイルを読み取ります。ファイルがdosyaやほかの誰かに送信されることはありません。

残りの4つは計算ツールです。数値を入力するだけで、何もアップロードされません。各計算ツールのページには使用している計算式も表示されるため、結果を確かめられます。

## 6つのツール

### EXIF削除ツール

[EXIF削除ツール](https://dosya.dev/tools/exif-remover/)は、写真に含まれる個人情報を表示し、その情報を取り除いたコピーを作成します。

- JPEG、PNG、WebPの写真を1枚以上ページにドロップします。iPhoneのHEIC写真にはまだ対応していないため、先にJPEGで書き出してください。
- 写真ごとに、カメラ、日時、GPSの位置など、見つかった情報が一覧表示されます。位置情報がある場合は、**See the location on a map**で公開の地図サイトにその場所が表示されます。
- **Download clean copy**を選択します。新しいファイルは、元のファイル名に**-clean**が付いた名前になります。複数の写真がある場合は、**Download all clean copies**でまとめて保存できます。
- 画像は再エンコードされないため、画質は変わりません。カラープロファイルと向きの情報は残ります。埋め込まれたサムネイル、メーカーノート、モーションフォトの動画など、画像データの後ろに付いた追加データは削除されます。
- 1枚の写真は最大200 MBまでです。

道路標識など、画像そのものに写っているものは隠せません。

### チェックサム計算ツール

[チェックサム計算ツール](https://dosya.dev/tools/checksum-calculator/)では、ダウンロードしたファイルが完全で、変更されていないことを確認できます。

- 任意のファイルをドロップします。MD5、SHA-1、SHA-256、SHA-512が計算されます。
- 受け取った値を**Compare with a checksum you were given**に貼り付けます。大文字と小文字の違いや空白は区別されません。
- 2 GBを超えるファイルではMD5だけが計算されます。SHAの値の計算にはファイル全体をメモリに読み込む必要があるためです。
- 選べる場合はSHA-256を使ってください。MD5とSHA-1は壊れたダウンロードを検出できますが、意図的に偽装される可能性があります。

### RAID計算ツール

[RAID計算ツール](https://dosya.dev/tools/raid-calculator/)では、アレイで使える容量を計算できます。RAID 0、1、5、6、10、JBODのいずれかと、ドライブの台数、各ドライブの容量を選びます。使用可能な容量、保護に使われる容量、故障しても耐えられるドライブの台数が表示されます。結果はTBとTiBの両方で表示されます。

RAIDは、ドライブが故障してもNASを動かし続けるためのものです。別の場所に保管するバックアップの代わりにはなりません。

### ダウンロード時間計算ツール

[ダウンロード時間計算ツール](https://dosya.dev/tools/download-time-calculator/)では、転送にかかる時間を見積もれます。ファイルサイズと回線速度をkbps、Mbps、Gbps、MB/sのいずれかで入力します。ダウンロードだけでなくアップロードにも使え、一般的な回線速度での比較も表示されます。

### ファイルサイズ変換ツール

[ファイルサイズ変換ツール](https://dosya.dev/tools/file-size-converter/)では、バイト、KB、MB、GB、TB、PBと、KiBからPiBまでの二進法の単位を相互に変換できます。入力するとすべての単位が更新されます。新品の1 TBドライブが約931 GBと表示される理由も説明しています。

### 動画ファイルサイズ計算ツール

[動画ファイルサイズ計算ツール](https://dosya.dev/tools/video-file-size-calculator/)では、動画のファイルサイズを見積もれます。解像度、フレームレート、コーデック、長さを選びます。コーデックにはH.264、H.265、AV1、ProResがあります。映像と音声のビットレートを自分で入力して、より近い値を出すこともできます。

## 手順：ツールを使う

1. [dosya.dev/tools](https://dosya.dev/tools/)にアクセスし、使いたいツールのカードで**Open tool**を選択します。
2. ファイルをドロップするか、各欄に入力します。結果は同じページに表示されます。
3. EXIF削除ツールでは、ページを離れる前に削除済みのコピーをダウンロードしてください。タブを閉じると何も残りません。

## 結果

計算結果や、情報を削除したファイルは、ブラウザ内で受け取れます。ツールはdosyaアカウントとは別のものなので、アカウントには何も追加されません。

## 結果をdosyaで活用する

- **情報を削除した写真を保存する。**削除済みのコピーは、ほかのファイルと同じようにアップロードできます。リンクで写真を共有する場合は、**Remove photo metadata.**オプションで受信者向けにも写真のメタデータを取り除けます。[共有リンクの作成方法](/sharing/create-link)を参照してください。
- **大きなアップロードを計画する。**ダウンロード時間計算ツールを使い、[大きなファイルのアップロード](/uploading/large-files)で想定される流れを確認してください。
- **NASをバックアップする。**アレイの容量を計算したら、[NASバックアップのガイド](/integrations/nas-backup)に従ってコピーを別の場所に送ってください。

各ツールのページの最後には、無料アカウント作成の案内があります。作成は任意で、アカウントがなくてもツールは同じように使えます。

## 関連ガイド

- [安全なファイル共有リンクを作成する](/sharing/create-link)
- [非常に大きなファイルをアップロードする](/uploading/large-files)
- [Synology、QNAP、ASUSTORのNASをバックアップする](/integrations/nas-backup)