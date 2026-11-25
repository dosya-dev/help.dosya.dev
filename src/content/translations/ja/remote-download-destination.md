---
{
  "articleId": "hc-remote-download-destination",
  "locale": "ja",
  "revision": 1,
  "title": "リモートダウンロードの保存先フォルダーを選ぶ",
  "summary": "現在のワークスペースでホームまたは許可されたフォルダーを選び、取得前に選択結果を確認して、完了したファイルを保存先で探します。",
  "category": "integrations",
  "articleSlug": "remote-download-destination",
  "status": "published",
  "lastReviewed": "2026-11-08",
  "verification": "「リモートダウンロードの保存先フォルダーを選ぶ」について、2026-10-14にリリース済みの実装と照合してローカルで確認しました：`apps/web/src/pages/integrations/remote-download.tsx`、`apps/api/src/pages/api/remote-downloads/index.ts`、`apps/api/src/lib/ingest/register.ts`。本番画面は引き続き`apps/web/src/router.tsx`と対応するAPIハンドラーでルーティングされています。未リリースの動作は記載していません。",
  "related": [
    "hc-remote-download",
    "hc-storage-usage"
  ],
  "keywords": [
    "リモートダウンロード 保存先",
    "リモートダウンロードの操作",
    "dosyaヘルプ",
    "クラウドストレージ連携"
  ],
  "sourceRevision": 5,
  "sourceHash": "36589b3ee2acbc6108763cd63edecb70cd6b32fbd2f3245ffa28baa8f5367a46"
}
---
リモートダウンロードは現在のワークスペースの**ホーム**または**フォルダーにダウンロード**で選んだ1つの有効なフォルダーに保存されます。**ファイルを取得**が成功すると、ジョブの保存先が確定します。

<figure class="help-screenshot"><a class="workflow-map-link" href="/screenshots/remote-download-destination-help-workflow-2026-10-14.webp" data-light-href="/screenshots/remote-download-destination-help-workflow-2026-10-14.webp" data-dark-href="/screenshots/remote-download-destination-help-workflow-2026-10-14-dark.webp"><picture class="workflow-map"><source data-theme-source="dark" media="not all" srcset="/screenshots/remote-download-destination-help-workflow-2026-10-14-dark.webp" type="image/webp" /><img src="/screenshots/remote-download-destination-help-workflow-2026-10-14.webp" alt="リモートダウンロードの保存先を選ぶ4段階のフロー図。開始前に受け取り先のワークスペースに切り替え、ダウンロードしたデータをそこに保存することを確認します。Choose folderで保存先を選び、URL欄の横に名前が表示されていることを確認します。ワークスペースとフォルダーを照合し、両方が正しい場合のみ送信します。Doneになったら保存先を開き、保存されたバイト数をソースと比べます。" width="1200" height="675" loading="lazy" decoding="async" /></picture></a><figcaption>この図は、開始前に受け取り先のワークスペースに切り替え、ダウンロードしたデータをそこに保存することを確認する流れを示します。Choose folderで保存先を選び、URL欄の横の名前を確認します。ワークスペースとフォルダーが両方正しい場合のみ送信します。Doneになったら保存先を開き、保存されたバイト数をソースと比べます。<a class="workflow-map-full" href="/screenshots/remote-download-destination-help-workflow-2026-10-14.webp" data-light-href="/screenshots/remote-download-destination-help-workflow-2026-10-14.webp" data-dark-href="/screenshots/remote-download-destination-help-workflow-2026-10-14-dark.webp">スクリーンショットを原寸大で開く</a>。</figcaption></figure>

## 始める前に

ワークスペースのロールにファイルのアップロード権限が必要です。フォルダーに制限されたメンバーは自動的にそのフォルダー階層に制限されます。このメンバーがHomeを選ぶと、ワークスペースのルート自体ではなく、メンバーの基点フォルダーが保存先になります。

フォルダーを選択した後にワークスペースを切り替えると、古いフォルダー名がフォームに残ることがあります。APIはこの組み合わせを**Folder not found in this workspace**として拒否します。ワークスペースを切り替えるたびに保存先を選び直してください。

## 手順

1. **連携 → リモートダウンロード**を開く前に、ダウンロードしたデータの保存先となるワークスペースに切り替えます。
2. 初期状態で**ホーム**と表示されるフォルダーボタンを選び、**フォルダーにダウンロード**ダイアログで許可された階層を参照します。
3. 目的のフォルダーを選んで**選択**を押し、URL欄の横の**ホーム**がその名前に変わったことを確認します。
4. 直接HTTPSファイルURLを貼り付け、現在のワークスペースと表示されたフォルダーをもう一度確認してから**ファイルを取得**を選択します。
5. **ダウンロードを開始しました。**を確認し、キューに入った行のファイル名と合計バイト数を控えます。サーバーでの取得はページを閉じても続きます。
6. バッジが**完了**になったら選択したフォルダーを開き、保存されたバイト数を確認します。同名ファイルがすでにあった場合は`report (2).pdf`のような数字の接尾辞を探してください。

<figure class="help-screenshot"><a href="/screenshots/remote-downloads-overview-2026-10-13.webp"><img src="/screenshots/remote-downloads-overview-2026-10-13.webp" alt="保存先フォルダーの選択に関する参考画面：dosyaのRemote Downloads概要ページ。" width="1200" height="630" loading="lazy" decoding="async" /></a><figcaption>保存先フォルダーの選択に関する参考画面：dosyaのRemote Downloads概要ページ。<a href="/screenshots/remote-downloads-overview-2026-10-13.webp">スクリーンショットを原寸大で開く</a>。</figcaption></figure>

## 期待される結果

完了したファイルは送信時に指定したフォルダーに登録されます。同名ファイルは保持され、インポートされたファイルは新しいバージョンにならず、接尾辞が付きます。このサーバー側の取り込みにもアップロードポリシー、ストレージ容量の制限、バックアップのロックが適用されます。

フォルダーが移動されたか、ゴミ箱に移動されたか、別のワークスペースに属している場合は、現在有効な保存先を選んで新しいジョブを作成してください。送信済みのジョブの保存先は変更できません。

## 関連ガイド

- [リモートURLをダウンロードする](/integrations/remote-download)
- [ストレージの制限を確認する](/uploading/storage-usage)
