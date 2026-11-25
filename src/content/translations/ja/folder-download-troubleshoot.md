---
{
  "articleId": "hc-folder-download-troubleshoot",
  "locale": "ja",
  "revision": 1,
  "title": "フォルダーのアーカイブをダウンロードできないとき",
  "summary": "アーカイブのタブと拒否メッセージの正確な文言を手がかりに、空のフォルダー、ロック、容量超過、権限、選択サイズに関する失敗やその他のブラウザ転送の問題を切り分けます。",
  "category": "uploading",
  "articleSlug": "folder-download-troubleshoot",
  "status": "published",
  "lastReviewed": "2026-11-08",
  "verification": "2026-10-15にローカルでコードを確認しました。この改訂では本番環境の動作を試していません。確認先: apps/web/src/pages/files.tsx、apps/web/src/lib/archive-download.ts、apps/api/src/pages/api/files/download-archive.ts、apps/api/src/lib/archive-entries.ts。2026-10-23に限定的なコード確認: apps/api/src/pages/api/files/download-archive.ts、apps/api/src/lib/archive-entries.ts、apps/api/src/lib/workspace-do/repo/gates.tsを確認しました。ZIPは上位フォルダーへの個人のアクセス権を考慮しますが、ファイル自体のモードがview_onlyまたはfull_lockの場合は常に除外します。ファイルのプレビューのロックを解除しても保存されたモードは変わりません。記事全体の元の確認日を維持しています。本番環境でのダウンロードは行っていません。",
  "related": [
    "hc-download-files",
    "hc-slow-transfer"
  ],
  "keywords": [
    "フォルダー ダウンロード トラブル",
    "ブラウザ ダウンロード アーカイブ",
    "dosyaヘルプ",
    "ファイル転送"
  ],
  "sourceRevision": 7,
  "sourceHash": "d05af71353724acdd648725f263f7e2af94c348bb3b8cfc93e1c3f59b31ce9e1"
}
---
フォルダーのダウンロードでは、フォルダー行の**ダウンロード**または選択項目の**ZIPをダウンロード**を使い、`dosya-download.zip`をブラウザに直接ストリーミングします。サーバーはバックグラウンドのアーカイブジョブを作成しません。新しいタブ、ブラウザのダウンロード一覧、APIの正確な拒否メッセージを手がかりに診断してください。

配下の項目数にかかわらず、1つのフォルダーは1件のアーカイブリクエストになります。サーバーは含めることができるファイルに対し、10,000項目と5 GiBの上限を適用します。非表示のファイルやファイル自体または上位フォルダーのロックでブロックされたコンテンツは除外されます。すべてがブロックされると、詳細を明かさない応答として**No items found**が返ることがあります。

<figure class="help-screenshot"><a class="workflow-map-link" href="/screenshots/folder-download-troubleshoot-workflow-map-2026-10-14.webp" data-light-href="/screenshots/folder-download-troubleshoot-workflow-map-2026-10-14.webp" data-dark-href="/screenshots/folder-download-troubleshoot-workflow-map-2026-10-14-dark.webp"><picture class="workflow-map"><source data-theme-source="dark" media="not all" srcset="/screenshots/folder-download-troubleshoot-workflow-map-2026-10-14-dark.webp" type="image/webp" /><img src="/screenshots/folder-download-troubleshoot-workflow-map-2026-10-14.webp" alt="ダウンロード権限、空または非表示のコンテンツ、10,000件のファイルの上限、元データの5 GiBの上限を確認する4段階のフォルダーアーカイブ診断。" width="1200" height="675" loading="lazy" decoding="async" /></picture></a><figcaption>小さいフォルダーを選ぶ前に、正確な拒否メッセージから、権限、表示設定、10,000件のファイルの上限、元データの合計5 GiBのいずれが原因か確認してください。<a class="workflow-map-full" href="/screenshots/folder-download-troubleshoot-workflow-map-2026-10-14.webp" data-light-href="/screenshots/folder-download-troubleshoot-workflow-map-2026-10-14.webp" data-dark-href="/screenshots/folder-download-troubleshoot-workflow-map-2026-10-14-dark.webp">画像を原寸大で開く</a>。</figcaption></figure>

## 手順

1. **ファイル**を再度開いてフォルダーを探し、現在のロールで**ダウンロード**操作が表示されることを確認してください。操作が表示されない場合、アーカイブの容量ではなくダウンロード権限が原因です。
2. フォルダーのダウンロードを一度開始し、新しいタブを表示したままにしてください。ストリーミングが始まっている可能性があるため、繰り返しクリックせず、応答の全文を記録してください。
3. **This folder is empty - there's nothing to download**の場合は、ファイルを追加するか、内容のあるフォルダーを選択してください。**No items found**の場合は、表示設定を確認し、解除可能なパスワード保護された上位フォルダーのロックを解除してください。ファイル自体が**パスワード**または**閲覧のみ**モードの場合、プレビューのロック解除後もZIPから除外されます。権限のある管理者が意図的にロックを解除した場合のみ変わります。
4. **Too many files to archive at once (max 10000)**の場合は、問題のフォルダーの下の階層を分け、小さい子フォルダーをダウンロードしてください。
5. **Archive too large (max 5 GiB)**の場合は、元データの合計バイト数を基準に分割してください。ブラウザのローカルコピーを削除してもサーバー側のアーカイブ容量は減りません。
6. 代わりにダウンロードした`dosya-download.zip`が完成したことを確認し、パスと名前を調べてください。一部がブロックされた階層では、ダウンロードできないファイルが正当に省略されることがあります。

<figure class="help-screenshot"><a href="/screenshots/download-multi-select-2026-10-12.webp"><img src="/screenshots/download-multi-select-2026-10-12.webp" alt="フォルダーと個別のファイルを選択した行の上に、Download ZIPを表示するdosyaのFilesの選択ツールバー。" width="1160" height="900" loading="lazy" decoding="async" /></a><figcaption>フォルダーがアーカイブの上限を超える場合は、同じ選択ツールバーで診断用に少数の項目を選んでください。<a href="/screenshots/download-multi-select-2026-10-12.webp">画像を原寸大で開く</a>。</figcaption></figure>

## 期待される結果

権限があり、空ではなく、両方の上限内にあるテストフォルダーでは、ブラウザでダウンロードが1件始まります。完成したアーカイブには含まれるコンテンツの内部フォルダーパスが保持され、ワークスペースは変更されません。

**You don't have download permission**の場合は、ワークスペースのオーナーまたは管理者にロールを変更してもらう必要があります。**Nothing to download - the selection contains no files**は、選択された現在の行からアーカイブに含める項目が得られなかったことを意味します。ストリーミング開始後にブラウザのネットワークが切断されると、dosyaで再試行できないまま不完全なローカルファイルが残ることがあります。そのコピーを破棄し、接続が安定してからFilesでもう一度実行してください。

## 関連ガイド

- [ファイルから小さいフォルダーをダウンロードしてテストする](/uploading/download-files)
- [遅いアップロードやダウンロードを改善する](/troubleshooting/slow-transfer)
