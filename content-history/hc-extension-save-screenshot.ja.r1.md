---
{
  "articleId": "hc-extension-save-screenshot",
  "locale": "ja",
  "revision": 1,
  "title": "表示領域のスクリーンショットをdosyaに保存する",
  "summary": "現在のタブの表示領域を日時付きPNGとして保存し、Recent savesでアップロード状況を確認してから、クラウドに保存されたファイルを確認します。",
  "category": "extension",
  "articleSlug": "extension-save-screenshot",
  "status": "published",
  "lastReviewed": "2026-11-09",
  "verification": "apps/extension/src/lib/capture/capture.ts、capture/filename.ts、lib/background/handlers.ts、lib/queue/runner.ts、popup/components/RecentSaves.tsxのローカル実装で、表示タブのPNGキャプチャー、ファイル名、50 MiBの制限、2件同時のアップロードキュー、完了状態を確認しました。本番環境へのリクエストは行っていません。",
  "related": [
    "hc-extension-save",
    "hc-extension-save-folder",
    "hc-extension-save-confirmation-missing"
  ],
  "keywords": [
    "ブラウザ 保存 スクリーンショット",
    "スクリーンショット",
    "スクリーンショット アップロード クラウドストレージ",
    "保存 スクリーンショット",
    "ブラウザ スクリーンショット"
  ],
  "sourceRevision": 6,
  "sourceHash": "e033607ece55aa4b0ccf0853473490eced89672cfe02840e89ef5139278379e1"
}
---
**Save visible screenshot**は、ブラウザで開いているタブの表示領域をPNGとして保存し、アップロードします。操作はすぐに始まり、拡張機能内でトリミングやプレビューはできません。選択する前にページの表示を整えてください。

<figure class="help-screenshot"><a class="workflow-map-link" href="/screenshots/extension-save-screenshot-workflow-map-2026-10-14.webp" data-light-href="/screenshots/extension-save-screenshot-workflow-map-2026-10-14.webp" data-dark-href="/screenshots/extension-save-screenshot-workflow-map-2026-10-14-dark.webp"><picture class="workflow-map"><source data-theme-source="dark" media="not all" srcset="/screenshots/extension-save-screenshot-workflow-map-2026-10-14-dark.webp" type="image/webp" /><img src="/screenshots/extension-save-screenshot-workflow-map-2026-10-14.webp" alt="ブラウザの表示領域を整え、Recent savesのアップロード行とdosyaで完了したPNGを確認する手順。" width="1200" height="675" loading="lazy" decoding="async" /></picture></a><figcaption>先に表示領域を整えて<strong>Save visible screenshot</strong>を選択し、キューの行と開いたdosyaのファイルで確認します。<a class="workflow-map-full" href="/screenshots/extension-save-screenshot-workflow-map-2026-10-14.webp" data-light-href="/screenshots/extension-save-screenshot-workflow-map-2026-10-14.webp" data-dark-href="/screenshots/extension-save-screenshot-workflow-map-2026-10-14-dark.webp">スクリーンショットを原寸で開く</a>。</figcaption></figure>

## ページを準備する

1. 保存したい領域が表示されている通常のWebページを開きます。ブラウザ内部のページ、拡張機能ストア、一部の保護されたドキュメントではキャプチャーできない場合があります。
2. 必要な部分が画面に表示されるまでスクロールします。長いページでは、表示領域外の部分を別々にキャプチャーしてください。
3. 記録したくないメニュー、Cookieの確認画面、アカウントのポップオーバー、通知を閉じます。その時点で表示されている個人情報もPNGに含まれます。
4. **Save to dosya**を開き、**Saving to**の横にあるワークスペースとフォルダーを確認します。保存先を変更すると、選択後の新しいキャプチャーに適用されます。

## 表示領域をキャプチャーしてアップロードする

1. **Save visible screenshot**を選択します。macOSでは**Command + Shift + S**、その他のシステムでは**Ctrl + Shift + S**も使えます。
2. ページでテキストを選択している場合、ショートカットは選択範囲をテキストファイルとして保存します。画像が必要な場合は選択を解除するか、スクリーンショットのボタンを使ってください。
3. ポップアップの**Recent saves**を開きます。キャプチャーしたデータとキューの記録はクラウドへの転送前にブラウザに保存されるため、ポップアップを閉じてもアップロードは中止されません。
4. 緑色のチェックが表示されるまで待ちます。拡張機能は同時に2件までアップロードでき、実行時刻になったキューを1分ごとに確認します。一時的なネットワーク障害の場合、再試行までの間隔を2秒から最大5分まで自動的に延ばします。
5. 完了した行を選んでdosyaでファイルを開き、共有する前に画像を確認します。

<figure class="help-screenshot"><a href="/screenshots/extension-save-controls-2026-10-10-r2.webp"><img src="/screenshots/extension-save-controls-2026-10-10-r2.webp" alt="Save to dosyaの保存先の下にSave visible screenshotボタンがあるポップアップ。" width="360" height="560" loading="lazy" decoding="async" /></a><figcaption>上に表示された保存先を確認してから、<strong>Save visible screenshot</strong>を選択します。<a href="/screenshots/extension-save-controls-2026-10-10-r2.webp">スクリーンショットを原寸で開く</a>。</figcaption></figure>

## 保存されたファイルを確認する

ファイル名はページのタイトルにローカルのキャプチャー日時を付けたもので、例は`Studio 2026-10-07 09.05.png`です。ファイルシステムで使えない文字は置き換えられ、拡張子を除くタイトルは200文字までです。使える文字や数字がタイトルにない場合は`untitled`になります。

完了したRecent savesの行には、ファイル名、保存先、緑色のチェックが表示されます。ファイル名のリンクは`app.dosya.dev`でそのファイルを選択して開きます。一覧の上にある**Open dosya**はファイル一覧の画面を開きます。

拡張機能のキャプチャーは50 MiB（52,428,800バイト）までです。画面上では上限を50 MBと表示します。ワークスペースにも、これより低いファイルごとのサイズ制限、ファイル形式のポリシー、ストレージ容量、メンバーの割り当てが設定されている場合があります。保存される`.png`ファイル名がそのワークスペースで許可されている必要があります。

## 完了後の状態

Recent savesに、日時が付いたPNGが1件、選択したフォルダー名と緑色の完了チェックとともに表示されます。行を開くと、キャプチャー開始時に画面に表示されていた領域を確認できます。

## スクリーンショットを保存できない場合

**This page cannot be captured.** 通常のWebページに切り替え、もう一度操作してください。ブラウザは保護されたタブを拡張機能に公開しません。

**画像に画面下の内容が含まれていない場合** 表示領域だけが記録され、ページは自動でスクロールされません。必要な部分まで移動し、別のPNGを作成してください。

**行にWaiting for networkまたはUpload interruptedと表示される場合** ブラウザを起動したままにして自動再試行を待つか、接続が戻ってから**Retry now**を選択します。再起動後の復旧では、中断したアップロードがキューに戻されます。意図的に新しいキャプチャーは作成しません。

**Rate limitedと表示される場合** 既存の行を残してください。サーバーが指定した待機時間を使って再試行します。指定がない場合は30秒です。

**Recent savesにSigned outと表示される場合** 拡張機能を再接続し、メールアドレスと保存先を確認してから、保持されたキャプチャーの**Retry now**を選択します。

**サーバーがファイルを受け付けない場合** 行のメッセージを確認してください。ストレージの割り当て、ワークスペースのアップロード権限、保存先の利用可否、`.png`のポリシー、ワークスペースのサイズ制限はそれぞれ別の条件です。表示された条件を修正してから再試行してください。

**スクリーンショットに個人情報が含まれている場合** dosyaで保存したファイルを削除し、機密情報を含む表示を閉じてから撮り直してください。PNGの作成後にキャプチャーの内容を墨消しすることはできません。

## 関連ガイド

- [ブラウザから画像、テキスト、スクリーンショットを保存する](/extension/save-from-browser)
- [ブラウザ拡張機能の保存先を選ぶ](/extension/extension-save-folder)
- [保存の確認が表示されない場合](/extension/extension-save-confirmation-missing)