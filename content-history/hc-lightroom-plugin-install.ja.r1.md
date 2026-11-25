---
{
  "articleId": "hc-lightroom-plugin-install",
  "locale": "ja",
  "revision": 1,
  "title": "dosya Lightroom Classicプラグインをインストールする",
  "summary": "Adobe ExchangeまたはZIPからLightroom Classicにdosyaプラグインをインストールし、ブラウザで接続を承認してワークスペースを確認します。要件、更新、接続解除後の復旧も説明します。",
  "category": "integrations",
  "articleSlug": "lightroom-plugin-install",
  "status": "published",
  "lastReviewed": "2026-11-08",
  "verification": "Adobeに承認されたAdobe Exchangeの掲載情報（https://exchange.adobe.com/apps/cc/206096）を2026-10-22に追加しました。2026-10-14にソースを確認しました。本番アカウントの使用やネイティブクライアントのインストールは行っていません。製品に関する記述をsrc/lib/lightroom-integration.ts、src/pages/integration/lightroom.astro、apps/lightroom/scripts/build.sh、apps/lightroom/dosya.lrdevplugin/Info.lua、apps/lightroom/dosya.lrdevplugin/DosyaUI.lua、apps/lightroom/dosya.lrdevplugin/DosyaAccount.lua、apps/lightroom/dosya.lrdevplugin/DosyaErrors.lua、apps/lightroom/tests/account_test.lua、apps/lightroom/tests/errors_test.lua、apps/api/src/lib/lightroom/connect.ts、apps/api/src/pages/api/lightroom/connect/poll.ts、apps/api/src/pages/api/lightroom/connect/decide.ts、apps/api/src/lib/lightroom/repo.ts、apps/api/src/lib/share/create.ts、apps/lightroom/tests/static_test.lua、apps/lightroom/tests/final_fix_test.lua、apps/api/src/pages/api/lightroom/connect/start.ts、apps/api/src/pages/api/lightroom/connection.tsと照合しました。外部クライアントの手順をhttps://helpx.adobe.com/lightroom-classic/desktop/export-photos/export-presets-settings-plug-ins.htmlと照合しました。ライトとダークの手順図は、文書化された操作と結果を示したもので、UIのキャプチャーではありません。",
  "related": [
    "hc-lightroom-configure-publish-service",
    "hc-choose-app"
  ],
  "keywords": [
    "Lightroom Classicプラグイン インストール",
    "dosya.lrpluginのインストール",
    "Plug-in Manager プラグイン管理",
    "Lightroom接続の期限切れ",
    "Lightroom Classic 10の要件",
    "Adobe Exchangeからインストール"
  ],
  "sourceRevision": 6,
  "sourceHash": "f1c5d04785100f7d8feb7b2cf123b535fb6bc67b3780135e315dccd7de6e8b9c"
}
---
macOSまたはWindowsの**Lightroom Classic 10以降**に無料の**dosya.dev**プラグインをインストールしてください。Adobe Exchangeに掲載されており、同じプラグインをZIPでも提供しています。どちらかの方法でインストールしたら、ブラウザで接続を承認してください。Lightroom（クラウドアプリ）には対応していません。

## Adobe Exchangeからインストール

公式の[Adobe Exchangeにあるdosya for Lightroom Classicの掲載ページ](https://exchange.adobe.com/apps/cc/206096)を開き、無料でインストールしてください。Creative CloudデスクトップアプリがLightroom Classic用のプラグインをインストールするため、フォルダーを手動で展開、追加する必要はありません。Lightroom Classicを開いていた場合は再起動し、以下の手順2に進んでください。

## またはZIPからインストール

dosyaから[dosya-lightroom.zip](https://dosya.dev/downloads/lightroom/dosya-lightroom.zip)をダウンロードしてください。パッケージ化されたリリースは**0.1.0**です。ZIPを展開し、`dosya.lrplugin`をユーザーフォルダー内のLightroomプラグインフォルダーなど、継続して使用できる読み取り可能なローカルフォルダーに移動してください。Lightroomはその場所からプラグインを実行するため、後で移動または削除するとインストール済みの項目が使えなくなります。ZIPやLuaファイルではなく、展開したフォルダーを選択してください。リポジトリの開発用フォルダー名は`.lrdevplugin`、リリースインストーラーでは`.lrplugin`です。

dosyaアカウントと、メンバー権限で**ファイルをアップロード**、**フォルダーを作成**、**共有リンクを作成**が許可されたワークスペースが必要です。フォルダーに限定されたメンバー権限では、ワークスペース全体への接続を承認できません。プラグインは既存のストレージプランを使用し、Adobeのストレージは追加しません。Freeでは**有効な共有リンクは最大5件**で、ギャラリーリンクの有効期間は最大**7日**です。有料プランではこれらの共有リンクの制限がなくなります。写真とオリジナルには引き続きストレージとワークスペースのアップロードポリシーが適用されます。

<figure class="help-screenshot"><a class="workflow-map-link" href="/screenshots/lightroom-plugin-install-process-2026-10-14.webp" data-light-href="/screenshots/lightroom-plugin-install-process-2026-10-14.webp" data-dark-href="/screenshots/lightroom-plugin-install-process-2026-10-14-dark.webp"><picture class="workflow-map"><source data-theme-source="dark" media="not all" srcset="/screenshots/lightroom-plugin-install-process-2026-10-14-dark.webp" type="image/webp" /><img src="/screenshots/lightroom-plugin-install-process-2026-10-14.webp" alt="Lightroomのインストール手順。dosya.lrpluginを展開し、Plug-in Managerで追加して、ブラウザのコードを承認し、ワークスペースを確認します。" width="1200" height="675" loading="lazy" decoding="async" /></picture></a><figcaption>Connect...を使う前にリリースされたフォルダーを追加します。Check connectionでアカウントと接続先ワークスペースを確認します。<a class="workflow-map-full" href="/screenshots/lightroom-plugin-install-process-2026-10-14.webp" data-light-href="/screenshots/lightroom-plugin-install-process-2026-10-14.webp" data-dark-href="/screenshots/lightroom-plugin-install-process-2026-10-14-dark.webp">スクリーンショットを実物大で開く</a>。</figcaption></figure>

## 手順：プラグインを追加して接続する

1. ZIPからインストールした場合は、Lightroom Classicで**File → Plug-in Manager**を選択し、**追加**をクリックして`dosya.lrplugin`を参照し、選択してください。Adobe Exchangeからインストールした場合は、**File → Plug-in Manager**を開いてください。
2. マネージャーのインストール済みプラグイン一覧で**dosya.dev**を選択してください。Status欄を確認し、Lightroomで無効になっている場合は有効にしてください。dosyaパネルに**dosya account**が表示され、初期状態は**Not connected**で、**Connect...**、**Check connection**、**接続を解除**の操作項目が表示されます。
3. **Connect...**をクリックしてください。Lightroomに**Connect to dosya**と**Waiting for approval in your browser, code …**が表示されます。ブラウザでdosyaの承認ページが開きます。サインインし、開始したばかりのリクエストであることを確認し、コードを照合してギャラリー用のワークスペースを選択してください。そのリクエストだけを承認してください。dosyaのパスワードはブラウザに入力し、プラグインには入力しません。
4. 待機中はLightroomを開いたままにしてください。リクエストは**10分**後に期限切れになり、通常は**3秒**ごとに状態を確認します。キャンセルまたは拒否すると、その試行は停止します。成功するとダイアログに**Connected to dosya**と**Connected as …, workspace …**が表示されます。
5. **Check connection**をクリックしてください。確認に成功すると**dosya connection works**と表示され、アカウント、ワークスペース、ストレージ使用量の表示が更新されます。ワークスペースが違う場合は公開前に解決してください。

承認すると、承認済みワークスペースに固定され、フルアクセス権限を持ち、APIが有効な専用キーが作成されます。このキーはアカウントのAPIキーの上限に数えられ、有効期限は設定されません。Lightroomはパスワードサービスに秘密情報を保存します。秘密情報以外の接続情報はプラグインの環境設定に残ります。このキーでロールの権限を拡大することはできません。この接続手順に別のAPIキーを手動で貼り付けないでください。

## 結果を確認する

Plug-in Managerを閉じて再度開き、**dosya.dev**を選択して、**Check connection**をもう一度実行してください。アカウントとワークスペースが正しいままであることを確認してください。インストールと承認だけでは写真ギャラリーは作成されません。

公開を別途確認するには、**Publish Services**で**dosya.dev**サービスを設定し、テスト用の公開コレクションを作成して、機密ではない写真を1枚追加し、**Publish**をクリックしてください。そのワークスペースで作成されたファイルとギャラリーを確認してください。もう1つのサービス**dosya Archive (originals)**は、オリジナルとXMPサイドカーファイルをアーカイブします。Lightroomカタログや編集履歴はバックアップしないため、通常のカタログバックアップを続けてください。

## インストールまたは接続の問題を解決する

| 状況 | 対処方法 |
| --- | --- |
| Plug-in Managerにdosyaが表示されない | Classicを使用していることを確認してください。Adobe Exchangeからインストールした場合は、Creative Cloudデスクトップアプリでインストールが完了したことを確認し、Classicを再起動してください。ZIPからの場合は、ZIPを展開して実際の`dosya.lrplugin`フォルダーを追加してください。移動した場合は、新しい恒久的な場所を追加してください。 |
| **The connection request expired. Start again.** | Connect...をクリックして新しいコードを取得し、10分以内に承認してください。期限切れのブラウザタブを再利用しないでください。 |
| **The connection was declined in the browser.** | このワークスペース接続を許可する意図がある場合にのみ、もう一度開始してください。 |
| **This connection request was already used. Start again.** | Lightroomに戻り、新しいリクエストを開始してください。承認は1回限り有効です。 |
| APIキーの上限による拒否 | **プロフィール → API（APIキー）**で未使用のキーを取り消すか、プランの上限を確認してから接続を再試行してください。ブラウザとプラグインに上限の説明が表示されます。 |
| **dosya connection expired or was revoked. Reconnect in File &gt; Plug-in Manager.** | 取り消しが意図的だったか確認してから再接続してください。認証された接続確認に失敗すると、古いローカルの秘密情報は消去されます。 |
| **Could not reach dosya securely (…)** | システム時計、証明書の信頼設定、URLやネットワークのフィルタリング、HTTPS接続を確認してください。証明書の確認を回避しないでください。 |
| **Network problem talking to dosya (…)** | 接続を復旧して再試行してください。一時的な状態確認エラーはリクエストの期限切れまで再試行されます。証明書の問題は修正が必要です。 |

**dosya troubleshooting**の**Write a debug log (keys and passwords are never written)**で診断ログを有効にできます。報告する際は正確な失敗内容とプラグインおよびClassicのバージョンを含めてください。APIキーの秘密情報は共有しないでください。

## 更新、無効化、削除

プラグイン内に更新機能はありません。Adobe Exchangeからインストールした場合は、Creative Cloudデスクトップアプリから更新または削除してください。ZIPからインストールした場合は、公式の新しいZIPをダウンロードし、実行中の公開またはアーカイブ処理を終えてClassicを終了してから、インストール済みフォルダーを同じ場所で新しく展開したパッケージに置き換えてください。Lightroomを開き直し、表示されたバージョンとCheck connectionを確認してください。ツールキットの識別子は変わらないため、コードを再インストールする際に、接続を取り消したりオンラインファイルを削除したりする必要はありません。新しいバージョンが動作するまで以前のパッケージのコピーを保管してください。

項目を無効化または削除するとLightroomはプラグインを実行しなくなりますが、サーバーのキーは取り消されません。完全に接続を解除するには、先に**接続を解除**をクリックしてください。確認画面には**The key Lightroom uses is deleted in dosya. Galleries and files stay online.**と表示されます。オフラインの場合、サーバーでの削除に失敗してもプラグインはローカルキーを消去します。接続が戻ったらdosyaで専用キーを取り消してください。既存のギャラリーとリンクをオフラインにするには、別途管理する必要があります。ローカルのプラグインフォルダーを削除しても、それらのファイルは削除されません。

## 期待される結果

Classicがリリース版プラグインを読み込み、Check connectionで目的のdosyaワークスペースが確認されます。公開とオリジナルのアーカイブは別の操作であり、このインストール確認後に開始します。

## 関連ガイド

- [Lightroom公開サービスを設定する](/integrations/lightroom-configure-publish-service)
- [dosyaアプリを選ぶ](/account/choose-app)
