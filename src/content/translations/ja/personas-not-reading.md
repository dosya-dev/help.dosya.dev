---
{
  "articleId": "hc-personas-not-reading",
  "locale": "ja",
  "revision": 2,
  "title": "Personasで写真が読み取られないときの対処法",
  "summary": "写真の件数が止まったとき、ブラウザで読み取れないとき、Vaultがロックされているとき、想定した人物や写真がグループにないときに、Personasの読み取りを再開する方法を説明します。",
  "category": "files",
  "articleSlug": "personas-not-reading",
  "status": "published",
  "lastReviewed": "2026-11-27",
  "verification": "2026-11-27にapps/web/src/pages/personas/index.tsx、apps/web/src/components/personas/progress-card.tsx、apps/web/src/lib/personas-device/engine-host.ts、apps/web/src/lib/personas-device/reader.ts、apps/web/src/lib/personas-device/ports.ts、apps/mobile/src/personas/ProgressCard.tsx、apps/mobile/src/personas/progress.ts、apps/mobile/src/personas/PersonasSettings.tsx、apps/mobile/src/personas/device/gate.ts、apps/desktop/src/renderer/lib/personas-device/engine-host.ts、packages/personas-engine/src/engine.ts、packages/personas-engine/src/group.ts、およびWebとモバイルのen.jsonカタログと照合してローカルで確認しました。止まったデバイス、ロックされたVault、スキップしたフォルダー、デバイス間の同期は再現していません。",
  "related": [
    "hc-personas",
    "hc-personas-read-on-phone",
    "hc-personas-read-on-computer",
    "hc-vault-overview"
  ],
  "keywords": [
    "Personasが動かない",
    "Personasが止まった",
    "このブラウザでは写真を読み取れません",
    "Personas 一時停止中",
    "Personasに写真がない",
    "Personas 新しいデバイス"
  ],
  "sourceRevision": 2,
  "sourceHash": "b808e4b3dd5dd6cab8adf5c2f5f589c0b1b439a067814f0f2257dde16fb39f2e"
}
---
Personasは自分のデバイスで写真を読み取るため、何も起きていないように見えるときは、ほぼ必ず目の前のデバイスに原因があります。まずはPersonasページ上部の進捗カードを確認してください。このデバイスで読み取った件数のほか、スマートフォンでは読み取りが何を待っているかも表示されます。

<figure class="help-screenshot"><a class="workflow-map-link" href="/screenshots/personas-not-reading-help-workflow-2026-11-27.webp" data-light-href="/screenshots/personas-not-reading-help-workflow-2026-11-27.webp" data-dark-href="/screenshots/personas-not-reading-help-workflow-2026-11-27-dark.webp"><picture class="workflow-map"><source data-theme-source="dark" media="not all" srcset="/screenshots/personas-not-reading-help-workflow-2026-11-27-dark.webp" type="image/webp" /><img src="/screenshots/personas-not-reading-help-workflow-2026-11-27.webp" alt="一時停止したカードを再開する、ブラウザのタブを前面に出す、スマートフォンの待機理由を確認する、Vaultとスキップするフォルダーを確認する、の4つのパネルで構成された手順図です。" width="1200" height="675" loading="lazy" decoding="async" /></picture></a><figcaption>止まる原因の多くは、一時停止したカード、非表示のタブ、充電器またはWi-Fiを待っているスマートフォンのいずれかです。<a class="workflow-map-full" href="/screenshots/personas-not-reading-help-workflow-2026-11-27.webp" data-light-href="/screenshots/personas-not-reading-help-workflow-2026-11-27.webp" data-dark-href="/screenshots/personas-not-reading-help-workflow-2026-11-27-dark.webp">スクリーンショットを原寸で開く</a>。</figcaption></figure>

## このブラウザやデバイスでは写真を読み取れないとカードに表示される

ブラウザでは**このブラウザでは写真を読み取れません。ほかのデバイスでは読み取れます。**、アプリでは**このデバイスでは写真を読み取れません。ほかのデバイスでは読み取れます。**と表示されます。

1. ブラウザの場合は、最新バージョンにアップデートするか、別のブラウザを試してください。古いブラウザや、一部の機能をオフにしたブラウザでは、顔の読み取り機能を実行できません。
2. 代わりに別のデバイスで読み取ってください。最も速いのはデスクトップアプリです。[コンピューターでPersonas用に写真を読み取る](/files/personas-read-on-computer)を参照してください。

このデバイスでも、他のデバイスが見つけた人物の表示や名前付けはできます。

## 手順：止まった読み取りを再開させる

次の順に確認してください。

1. **一時停止中。** カードに**再開**と表示されている場合は、選択します。**Personasの設定**を開いて、**このデバイスで読み取り**がオンになっていることも確認してください。
2. **ブラウザのタブが非表示。** ブラウザは、dosyaのタブが表示されている間しか読み取りません。タブを前面に出してそのままにするか、開いている間は読み取りを続けるデスクトップアプリに切り替えてください。
3. **スマートフォンが待機中。** スマートフォンでは、進捗バーの下に理由が表示されます。下の表を参照してください。
4. **まだ数えている。** **写真を探しています**は、デバイスがワークスペースの写真の一覧を作っていることを示します。ライブラリが大きいと、件数が表示されるまで少し時間がかかります。

| スマートフォンのメッセージ | 対処法 |
| --- | --- |
| **Wi-Fi待ち** | Wi-Fiに接続するか、**Personasの設定**で**モバイルデータ通信を使う**をオンにします。 |
| **充電器待ち** | スマートフォンを充電器につなぐか、**Personasが読み取るタイミング**で**いつでも**を選びます。**dosyaを開いている間のみ**を選んでいる場合も充電器が必要です。 |
| **待機中：バッテリー残量20%未満** | スマートフォンを充電します。**いつでも**を選んでいても、バッテリー駆動中で残量が20%未満のときは読み取りません。 |
| **待機中：低電力モードがオン** | 低電力モードをオフにするか、電源につないで**充電中**に切り替えます。 |
| **本体が冷えるのを待っています** | スマートフォンが冷えるのを待ちます。読み取りは自動的に再開されます。 |

アプリを開いている間は読み取るのに、バックグラウンドではまったく読み取らない場合は、[スマートフォンでPersonas用に写真を読み取る](/files/personas-read-on-phone)のiPhoneとAndroidのセクションに従ってください。

## PersonasがVaultのパスフレーズを求める

Personasは、人物データをVaultの鍵でロックしています。**Vaultのパスフレーズでロックを解除すると、このデバイスで人物を表示できます。**（ブラウザでは**このブラウザで人物を表示できます。**）と表示された場合は、パスフレーズまたはリカバリーコードでVaultのロックを解除します。解除するまで、そのデバイスでは何も読み取られず、何も表示されません。パスフレーズとリカバリーコードについては、[dosya Vaultを理解する](/files/vault-overview)で説明しています。

**PersonasはVaultのパスフレーズで人物データを保護します。続けるにはパスフレーズを設定してください。**と表示された場合、アカウントにはまだVaultがありません。その画面から設定してください。

## 新しいデバイスに誰も表示されない

1. 新しいデバイスで**Personas**を開き、求められたらVaultのロックを解除します。
2. 少し待ちます。名前、グループ、修正は暗号化された人物インデックスから届くため、他のデバイスで見つかった人物は、読み取り直さなくても表示されます。
3. Personasをオンにしたばかりで、まだどのデバイスも読み取っていない場合は、このデバイスか別のデバイスで読み取りを開始します。

## 想定した人物や写真が見つからない

- **写真が3枚未満。** 人物は、その顔が3枚以上の写真で見つかってから表示されます。それまでは、ページに**まだ人物が見つかりません**と表示されることがあります。
- **まだ読み取られていない。** 新しい写真から順に読み取られるため、古い写真は後になります。進捗カードを確認してください。
- **意図的に対象外。** 動画、Vaultのファイル、非表示またはロックされた写真とフォルダー、ゴミ箱は読み取られません。
- **スキップするフォルダー。** **Personasの設定**を開き、**スキップするフォルダー**を確認します。一覧からフォルダーを外すと、その写真が読み取られます。
- **後から移動または非表示にした。** ゴミ箱、スキップするフォルダー、非表示またはロックされたフォルダーに移った写真は、含まれていたすべての人物から外れます。
- **グループが違う。** [Personasで人物を見つけて名前を付ける](/files/personas)の説明に従って、**この人物ではない**または**統合**を使います。

## 期待される結果

少なくとも1台のデバイスで進捗カードの件数が再び増えるか、何を待っているかがカードに正確に表示されます。想定した人物は、その写真が十分に読み取られた時点で表示されます。

## 関連ガイド

- [Personasで人物を見つけて名前を付ける](/files/personas)
- [スマートフォンでPersonas用に写真を読み取る](/files/personas-read-on-phone)
- [コンピューターでPersonas用に写真を読み取る](/files/personas-read-on-computer)
- [dosya Vaultを理解する](/files/vault-overview)