---
{
  "articleId": "hc-carplay-recents",
  "locale": "ja",
  "revision": 1,
  "title": "最近再生したdosyaの音声を開く",
  "summary": "iPhoneのCarPlayのルート履歴を使い、保存位置からの再開と先頭からの再生を区別します。保存済みのクラウド音声にアクセスできない場合の対処法も説明します。",
  "category": "files",
  "articleSlug": "carplay-recents",
  "status": "published",
  "lastReviewed": "2026-11-08",
  "verification": "2026-10-14にapps/mobile/src/incar/browseScreen.ts、apps/mobile/src/incar/recents.ts、apps/mobile/src/incar/historyHooks.ts、apps/mobile/src/incar/browseScreen.test.tsに照らしてローカルで検証しました。本番環境のCarPlayハードウェアは接続していません。",
  "related": [
    "hc-media-preview",
    "hc-mobile-browse"
  ],
  "keywords": [
    "CarPlay 再生履歴",
    "車内オーディオ",
    "dosyaヘルプ",
    "クラウドストレージ"
  ],
  "sourceRevision": 6,
  "sourceHash": "0bfb68d082dacc89681340c55c2e42ab9cfbf88ecbc6dfd41ce4db08af505448"
}
---
dosyaはCarPlayのルート一覧の上部に再生履歴を表示します。独立した**Recents**画面やボタンはありません。

<figure class="help-screenshot"><a class="workflow-map-link" href="/screenshots/carplay-recents-workflow-map-2026-10-14.webp" data-light-href="/screenshots/carplay-recents-workflow-map-2026-10-14.webp" data-dark-href="/screenshots/carplay-recents-workflow-map-2026-10-14-dark.webp"><picture class="workflow-map"><source data-theme-source="dark" media="not all" srcset="/screenshots/carplay-recents-workflow-map-2026-10-14-dark.webp" type="image/webp" /><img src="/screenshots/carplay-recents-workflow-map-2026-10-14.webp" alt="保存位置から再開するContinue Listeningと、先頭から再生される履歴の曲を示すCarPlayの履歴。" width="1200" height="675" loading="lazy" decoding="async" /></picture></a><figcaption>再開できる1つの行と、ワークスペースで絞り込まれた履歴の曲から選びます。通常の履歴項目は先頭から再生されます。<a class="workflow-map-full" href="/screenshots/carplay-recents-workflow-map-2026-10-14.webp" data-light-href="/screenshots/carplay-recents-workflow-map-2026-10-14.webp" data-dark-href="/screenshots/carplay-recents-workflow-map-2026-10-14-dark.webp">スクリーンショットを原寸で開く</a>。</figcaption></figure>

## 履歴の仕組み

CarPlayはiPhone専用で、Appleのオーディオ権限、復元可能なサインイン済みセッション、アクティブなワークスペースが必要です。

音声が再生対象になると、dosyaはその識別情報と元の情報を端末に保存します。再生位置の記録は2秒ごとに更新されます。端末は全ワークスペースを通じて最大20件の最近のファイルIDを保持し、アクティブなワークスペースの項目だけを表示します。

**再生を続ける**は、保存位置が0より大きい現在の項目1件をその位置から再開します。他の履歴の行は0:00から始まります。どちらも選択した1件のファイルを取得して単独で再生し、以前のフォルダーの再生キューは復元しません。

## 手順

1. 停車中にiPhoneを接続し、CarPlayで**dosya**を開いてください。
2. iPhoneのアクティブなワークスペースを確認してください。セッションがない場合は**iPhoneで「dosya」を開いてサインイン**と表示されます。
3. 保存位置から再開するには**再生を続ける**を選択してください。
4. その下の履歴の行を選ぶと、曲を先頭から再生できます。
5. 運転前にNow Playingでタイトルを確認してください。

<figure class="help-screenshot"><a href="/screenshots/preview-supported-image-2026-10-12.webp"><img src="/screenshots/preview-supported-image-2026-10-12.webp" alt="保存済みのCarPlayの行から再生できないクラウド音声を確認するiPhoneのファイルプレビュー。" width="1440" height="1000" loading="lazy" decoding="async" /></a><figcaption>CarPlayの履歴の行を選んでも何も起きない場合は、保存済みファイルにまだアクセスできるかiPhoneで確認してください。<a href="/screenshots/preview-supported-image-2026-10-12.webp">スクリーンショットを原寸で開く</a>。</figcaption></figure>

## 結果

**再生を続ける**はファイルを開いた後に保存位置へ移動し、通常の履歴の行は先頭から再生されます。どちらもクラウドデータを変更しません。サインアウトすると両方の履歴テーブルが消去され、別のアカウントからは見えなくなります。

保存済みの曲が削除済み、アクセス不可、またはオフラインの場合、CarPlayにダイアログは表示されず、タップしても何も起きません。古い行は、再生履歴が上限の20件を超えるか、アカウントデータが消去されるまで残ることがあります。

## トラブルシューティング

- **履歴が表示されない。** iPhoneでロックされていない音声を再生し、ワークスペースを確認して再接続してください。
- **再開位置が少し前に戻る。** 再生位置は2秒間隔で保存されます。
- **行を選んでも何も起きない。** iPhoneの接続とファイルへのアクセスを確認してください。
- **サインインの行が表示される。** iPhoneでセッションを復元してください。

## 関連ガイド

- [メディアプレビューの操作](/files/media-preview-controls)
- [モバイルでファイルを閲覧する](/files/mobile-browse-files)
