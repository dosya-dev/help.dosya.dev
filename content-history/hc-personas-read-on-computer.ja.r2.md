---
{
  "articleId": "hc-personas-read-on-computer",
  "locale": "ja",
  "revision": 2,
  "title": "コンピューターでPersonas用に写真を読み取る",
  "summary": "Personasの読み取りについてデスクトップアプリとブラウザの違いを比べ、読み取りを続ける方法、1台のデバイスだけを一時停止する方法、読み取り済みの写真がデバイス間でどう共有されるかを説明します。",
  "category": "files",
  "articleSlug": "personas-read-on-computer",
  "status": "published",
  "lastReviewed": "2026-11-27",
  "verification": "2026-11-27にapps/web/src/pages/personas/index.tsx、apps/web/src/components/personas/progress-card.tsx、apps/web/src/lib/personas-device/engine-host.ts、apps/web/src/lib/personas-device/reader.ts、apps/web/src/lib/personas-device/reader-pool.ts、apps/desktop/src/renderer/pages/PersonasPage.tsx、apps/desktop/src/renderer/components/settings/PersonasSection.tsx、apps/desktop/src/renderer/components/layout/Sidebar.tsx、apps/desktop/src/renderer/lib/personas-device/engine-host.ts、packages/personas-engine/src/engine.ts、apps/web/src/i18n/messages/en.json、apps/mobile/src/i18n/messages/en.jsonと照合してローカルで確認しました。読み取りの速度、デスクトップのウィンドウを最小化したときやトレイに閉じたときの動作、実際のデバイス間での読み取り済み写真の共有はテストしていません。",
  "related": [
    "hc-personas",
    "hc-personas-read-on-phone",
    "hc-personas-not-reading",
    "hc-desktop-install"
  ],
  "keywords": [
    "Personas デスクトップアプリ",
    "Personas ブラウザ",
    "Personas 読み取り速度",
    "Personasを一時停止",
    "Personas 複数のデバイス",
    "コンピューターで写真を読み取る"
  ],
  "sourceRevision": 2,
  "sourceHash": "623a150785fbc2ce24b9a24eb91faa63a32639997d811731fd059dd101a980d7"
}
---
Personasは、dosyaのデスクトップアプリでも、app.dosya.devを開いたブラウザでも写真を読み取れます。どちらも目の前のコンピューター上で読み取ります。違いは、読み取りの速さと、読み取りが止まるタイミングです。

<figure class="help-screenshot"><a class="workflow-map-link" href="/screenshots/personas-read-on-computer-help-workflow-2026-11-27.webp" data-light-href="/screenshots/personas-read-on-computer-help-workflow-2026-11-27.webp" data-dark-href="/screenshots/personas-read-on-computer-help-workflow-2026-11-27-dark.webp"><picture class="workflow-map"><source data-theme-source="dark" media="not all" srcset="/screenshots/personas-read-on-computer-help-workflow-2026-11-27-dark.webp" type="image/webp" /><img src="/screenshots/personas-read-on-computer-help-workflow-2026-11-27.webp" alt="コンピューターでPersonasを開く、読み取りを開始する、アプリやタブを開いたままにする、進捗を確認する、の4つのパネルで構成された手順図です。" width="1200" height="675" loading="lazy" decoding="async" /></picture></a><figcaption>デスクトップアプリは開いている間ずっと読み取りを続けます。ブラウザでは、dosyaのタブが表示されている間だけ読み取ります。<a class="workflow-map-full" href="/screenshots/personas-read-on-computer-help-workflow-2026-11-27.webp" data-light-href="/screenshots/personas-read-on-computer-help-workflow-2026-11-27.webp" data-dark-href="/screenshots/personas-read-on-computer-help-workflow-2026-11-27-dark.webp">スクリーンショットを原寸で開く</a>。</figcaption></figure>

## 読み取る場所を選ぶ

**デスクトップアプリ。** 最も速く読み取れる方法です。プロセッサーのコアに余裕があるコンピューターでは、アプリは複数の写真を並行して処理します。アプリを開いている間は、ウィンドウが表示されていなくても読み取りを続けます。スマートフォンのアプリの最初の画面にも、**デスクトップアプリのほうが速く読み取れます。**と表示されます。

**ブラウザ。** 読み取りはdosyaのタブが表示されている間だけ行われます。別のタブに切り替えたりウィンドウを最小化したりすると止まり、戻ると再び始まります。スマートフォンやタブレットのブラウザでは、メモリを節約するために写真を1枚ずつ読み取ります。

**スマートフォンのアプリ。** スマートフォンでも、バックグラウンドを含めて読み取れます。[スマートフォンでPersonas用に写真を読み取る](/files/personas-read-on-phone)を参照してください。

どれか1つに決める必要はありません。いずれかのデバイスが読み取った写真は暗号化された人物インデックスに記録されるため、他のデバイスがその写真をもう一度読み取ることはありません。

## 手順：デスクトップアプリで読み取る

1. アプリをインストールしてサインインします。[デスクトップアプリのインストールとサインイン](/desktop/install-and-sign-in)を参照してください。
2. ワークスペースを選び、サイドバーの「ファイル」の下にある**Personas**を開きます。見つからない場合は、アプリをアップデートしてください。
3. **このデバイスで読み取りを開始**を選択し、求められたらVaultを設定するかロックを解除します。
4. アプリを開いたままにします。進捗カードに、このデバイスで読み取った写真の枚数が表示されます。

## 手順：ブラウザで読み取る

1. 最新のブラウザでapp.dosya.devを開き、ワークスペースを選びます。
2. ファイルのサイドバーで**Personas**を開き、**このデバイスで読み取りを開始**を選択します。
3. 読み取り中は、dosyaのタブを前面に表示しておきます。初回は、顔の読み取りに必要な約35 MBのファイルをブラウザがダウンロードします。

カードに**このブラウザでは写真を読み取れません。ほかのデバイスでは読み取れます。**と表示された場合、このブラウザには読み取りに必要な機能がありません。ブラウザをアップデートするか、別のブラウザを試すか、代わりにデスクトップアプリで読み取ってください。

## 1台のデバイスを一時停止する

- 進捗カードで**一時停止**を選択します。再開したいときは**再開**を選択します。
- または、**Personasの設定**を開いて**このデバイスで読み取り**をオフまたはオンにします。

一時停止は、そのコンピューターにだけ適用されます。スマートフォンや他のコンピューターは、それぞれの設定で読み取りを続けます。

## 期待される結果

デスクトップアプリを開いている間、またはブラウザのタブが表示されている間、進捗カードの件数が増えていきます。新しい写真から順に読み取られます。人物は、その顔が3枚以上の写真で見つかると、サインインしているすべてのデバイスに表示されます。

## 関連ガイド

- [Personasで人物を見つけて名前を付ける](/files/personas)
- [スマートフォンでPersonas用に写真を読み取る](/files/personas-read-on-phone)
- [Personasで写真が読み取られないときの対処法](/files/personas-not-reading)
- [デスクトップアプリのインストールとサインイン](/desktop/install-and-sign-in)