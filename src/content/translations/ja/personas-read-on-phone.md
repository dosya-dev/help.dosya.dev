---
{
  "articleId": "hc-personas-read-on-phone",
  "locale": "ja",
  "revision": 2,
  "title": "スマートフォンでPersonas用に写真を読み取る",
  "summary": "dosyaアプリがPersonas用に写真を読み取るタイミングを選び、iPhoneやAndroidでバックグラウンドでも読み取りが続くようにし、進捗と待機の理由を確認します。",
  "category": "files",
  "articleSlug": "personas-read-on-phone",
  "status": "published",
  "lastReviewed": "2026-11-27",
  "verification": "2026-11-27にapps/mobile/app/personas/index.tsx、apps/mobile/src/personas/PersonasSettings.tsx、apps/mobile/src/personas/ProgressCard.tsx、apps/mobile/src/personas/FirstRun.tsx、apps/mobile/src/personas/device/gate.ts、apps/mobile/src/personas/device/settings.ts、apps/mobile/src/personas/device/background.ts、apps/mobile/src/personas/device/background-strings.ts、apps/mobile/src/personas/device/models.ts、apps/mobile/src/personas/device/engine-host.ts、apps/mobile/modules/dosya-personas-background/index.ts、apps/mobile/src/files/menu/MenuSections.tsx、apps/mobile/src/i18n/messages/en.jsonと照合してローカルで確認しました。実機のiPhoneやAndroidスマートフォンでのバックグラウンド読み取り、iOS 26での読み取りの継続、Androidの通知、バッテリー消費、これらの設定を含むストア版のリリースはテストしていません。",
  "related": [
    "hc-personas",
    "hc-personas-not-reading",
    "hc-personas-read-on-computer",
    "hc-mobile-vault-unlock"
  ],
  "keywords": [
    "Personas スマートフォン",
    "Personas バックグラウンド読み取り",
    "Personasが読み取るタイミング",
    "充電中に写真を読み取る",
    "Personas バッテリー",
    "Personas モバイルデータ通信"
  ],
  "sourceRevision": 2,
  "sourceHash": "89394a052a80ddfddc57d36db499cb0e5bed4b7a0c7c310af8c9ca226fadce59"
}
---
スマートフォンでは、dosyaアプリ自体がPersonas用に写真を読み取ります。読み取るタイミングは、「アプリが画面に表示されている間だけ」「充電中」「いつでも」から選べます。スマートフォンはWi-Fi、バッテリー、温度も確認するため、読み取りでデータ通信量を使いすぎたり、バッテリーが切れたりすることはありません。

これらの設定は、このスマートフォンだけのものです。コンピューターや他のスマートフォンでは、それぞれ個別に設定します。

<figure class="help-screenshot"><a class="workflow-map-link" href="/screenshots/personas-read-on-phone-help-workflow-2026-11-27.webp" data-light-href="/screenshots/personas-read-on-phone-help-workflow-2026-11-27.webp" data-dark-href="/screenshots/personas-read-on-phone-help-workflow-2026-11-27-dark.webp"><picture class="workflow-map"><source data-theme-source="dark" media="not all" srcset="/screenshots/personas-read-on-phone-help-workflow-2026-11-27-dark.webp" type="image/webp" /><img src="/screenshots/personas-read-on-phone-help-workflow-2026-11-27.webp" alt="スマートフォンでPersonasを開く、その設定を開く、読み取るタイミングを選ぶ、モバイルデータ通信を使うかどうかを決める、の4つのパネルで構成された手順図です。" width="1200" height="675" loading="lazy" decoding="async" /></picture></a><figcaption>既定は<strong>充電中</strong>です。Wi-Fiのない場所でも読み取るには、<strong>モバイルデータ通信を使う</strong>をオンにしてください。<a class="workflow-map-full" href="/screenshots/personas-read-on-phone-help-workflow-2026-11-27.webp" data-light-href="/screenshots/personas-read-on-phone-help-workflow-2026-11-27.webp" data-dark-href="/screenshots/personas-read-on-phone-help-workflow-2026-11-27-dark.webp">スクリーンショットを原寸で開く</a>。</figcaption></figure>

## 始める前に

- dosyaアプリにサインインし、写真をまとめたいワークスペースを選びます。
- そのワークスペースで、自分用にPersonasをオンにします。最初の手順は[Personasで人物を見つけて名前を付ける](/files/personas)にあります。
- Vaultのパスフレーズまたはリカバリーコードを用意しておきます。Personasはこれを使って人物データを保護します。[モバイルでVaultのロックを解除する](/files/mobile-vault-unlock)を参照してください。
- インターネットに接続した状態で、アプリを前面に表示してPersonasを一度開きます。初回は、顔の読み取りに必要な約40 MBのファイルをアプリがダウンロードします。このダウンロードはアプリを開いている間にしか行われません。

## 手順：Personasとその設定を開く

1. **ファイル**タブでサイドメニューを開き、**Personas**をタップします。
2. **写真に写っている人を見つける**と表示されたら、**このデバイスで読み取りを開始**をタップします。アプリに求められたら、Vaultを設定するかロックを解除します。
3. 画面上部の隅にある歯車アイコンをタップします。スクリーンリーダーでは**Personasの設定**と読み上げられます。

## 手順：スマートフォンが読み取るタイミングを選ぶ

1. **Personasの設定**で**Personasが読み取るタイミング**を探します。
2. スマートフォンが写真を読み取ってよいタイミングを選びます。
   - **dosyaを開いている間のみ**：アプリが画面に表示されている間だけ読み取ります。この場合も、スマートフォンを充電器につないでおく必要があります。
   - **充電中**：既定の設定です。スマートフォンが充電中であれば、アプリを開いているときもバックグラウンドでも読み取ります。
   - **いつでも**：バッテリー駆動中も読み取ります。電源につながっておらずバッテリー残量が20%未満のとき、または低電力モードがオンのときは待機します。
3. **モバイルデータ通信を使う**のオンとオフを決めます。初期設定はオフで、写真はWi-Fi接続時にだけ読み取られます。モバイル回線での読み取りを許可するにはオンにします。

どの設定を選んでも、スマートフォンが熱くなっている間は読み取りを待機します。バックグラウンドでの読み取りは、dosyaが音楽や音声を再生している間も待機します。

## iPhone：バックグラウンドでの読み取り

**充電中**または**いつでも**を選んだ場合、dosyaがバックグラウンドで動作できる時間はiPhoneが決めます。実際には充電中の夜間が中心になるため、進捗が一度にまとめて進むことがあります。

- オプションの下に**dosyaの「Appのバックグラウンド更新」がオフ**と表示された場合は、**設定を開く**をタップし、dosyaの「Appのバックグラウンド更新」をオンにします。
- iOS 26以降で**いつでも**を選んでいる場合、Personas画面の進捗カードに**バックグラウンドで読み取りを続ける**が表示されます。アプリを離れる前にタップしてください。読み取りが続いている間、iPhoneは件数付きで**Personas用に写真を読み取り中**と表示します。
- Appスイッチャーでdosyaを上にスワイプして閉じないでください。閉じると、iPhoneがバックグラウンドでの動作時間を割り当てなくなる場合があります。

## Android：バックグラウンドでの読み取り

- 初めて**充電中**または**いつでも**を選ぶと、dosyaから通知の許可を一度だけ求められます。許可してください。Androidでは、アプリがバックグラウンドで読み取りを続けるには通知を表示しておく必要があります。
- 読み取り中は、件数付きで**Personas用に写真を読み取り中**という通知が表示されます。通知の**一時停止**ボタンで、このスマートフォンでのPersonasを一時停止できます。
- **タップしてPersonas用の写真の読み取りを続ける**と表示されたら、タップします。アプリが開き、読み取りが続きます。
- オプションの下に**dosyaの通知がオフです**またはバッテリーに関する警告が表示された場合は、**設定を開く**をタップし、dosyaのバックグラウンド実行を許可します。これらの設定の名前は、スマートフォンのメーカーによって異なります。

スマートフォンの同じようなバッテリー制限によって、バックアップが止まることもあります。詳しくは[バックアップを一時停止させるバッテリー制限を確認する](/files/mobile-backup-battery-restrictions)で説明しています。

## 進捗を確認する

- Personas画面の上部にあるカードには、**このデバイスで…枚中…枚の写真を読み取り済み**、進捗バー、**一時停止**または**再開**が表示されます。
- バーの下に**充電中はバックグラウンドで読み取りを続けます**または**バックグラウンドで読み取りを続けます**と表示されていれば、バックグラウンドでの読み取りは設定済みです。
- 件数が止まった場合は、**Wi-Fi待ち**や**充電器待ち**など、何を待っているかがカードに表示されます。
- **Personasの設定**の**前回のバックグラウンド読み取り**の行には、スマートフォンが最後にバックグラウンドで読み取った日時と、読み取った写真の枚数が表示されます。
- すべての写真を読み取ると、カードは消えます。

新しい写真から順に読み取られます。人物は、その顔が3枚以上の写真で見つかった時点で表示されます。

## 期待される結果

スマートフォンは選んだ条件で写真を読み取り、Personasのカードの件数は時間とともに増え、新しい人物がグリッドに表示されます。このスマートフォンが読み取った写真は暗号化された人物インデックスに追加されるため、他のデバイスでも同じ人物が表示されます。

## 関連ガイド

- [Personasで人物を見つけて名前を付ける](/files/personas)
- [Personasで写真が読み取られないときの対処法](/files/personas-not-reading)
- [コンピューターでPersonas用に写真を読み取る](/files/personas-read-on-computer)
- [モバイルでVaultのロックを解除する](/files/mobile-vault-unlock)
- [バックアップを一時停止させるバッテリー制限を確認する](/files/mobile-backup-battery-restrictions)