---
{
  "articleId": "hc-large-folder-download",
  "locale": "ja",
  "revision": 1,
  "title": "大きなクラウドフォルダーのダウンロードを分割する",
  "summary": "dosyaの大きなフォルダーを10,000ファイルと5 GiBのアーカイブ上限と比較し、安全に分割して、一部のZIPだけが開始した場合に対処します。",
  "category": "uploading",
  "articleSlug": "large-folder-download",
  "status": "published",
  "lastReviewed": "2026-11-09",
  "verification": "apps/web/src/lib/archive-download.ts、apps/api/src/pages/api/files/download-archive.ts、apps/api/src/lib/archive-stream.tsでストリーミング、アーカイブごとの上限、複数パートのタイミング、正確な復旧メッセージを確認しました。ローカルリポジトリのみを根拠とし、本番リクエストは行っていません。",
  "related": [
    "hc-download-folder-archive",
    "hc-slow-transfer"
  ],
  "keywords": [
    "大きなフォルダー ダウンロード",
    "ZIP 分割 ダウンロード",
    "5 GiB アーカイブ上限",
    "クラウドストレージ エクスポート"
  ],
  "sourceRevision": 6,
  "sourceHash": "fcf238ac655988e0f588c7d77912518dc3d0d1cfcefa99b74ccaa53a657fa5b3"
}
---
dosyaはフォルダーのZIPをブラウザに直接ストリーミングするため、保存開始前にアーカイブのバイトデータがファイルページに蓄積されることはありません。大きなツリーでもアーカイブごとに**含まれるファイル10,000件**と**5 GiB**の元データという2つの厳格な上限があります。

5 GiBの境界はストリーミング前に確認されます。ZIPと展開後のコピーの両方の空きが必要なため、ブラウザ側のディスク要件はさらに大きくなる場合があります。大きなエクスポートの前に端末の空き容量を確認してください。

<figure class="help-screenshot"><a class="workflow-map-link" href="/screenshots/large-folder-download-workflow-map-2026-10-14.webp" data-light-href="/screenshots/large-folder-download-workflow-map-2026-10-14.webp" data-dark-href="/screenshots/large-folder-download-workflow-map-2026-10-14-dark.webp"><picture class="workflow-map"><source data-theme-source="dark" media="not all" srcset="/screenshots/large-folder-download-workflow-map-2026-10-14-dark.webp" type="image/webp" /><img src="/screenshots/large-folder-download-workflow-map-2026-10-14.webp" alt="10,000ファイルと5 GiBをそれぞれ下回る小さなサブツリーに分割された大きなdosyaフォルダー。" width="1200" height="675" loading="lazy" decoding="async" /></picture></a><figcaption>親フォルダー全体が1つのアーカイブに収まらない場合は、子フォルダーを区切りの分かりやすいバッチとして使用します。<a class="workflow-map-full" href="/screenshots/large-folder-download-workflow-map-2026-10-14.webp" data-light-href="/screenshots/large-folder-download-workflow-map-2026-10-14.webp" data-dark-href="/screenshots/large-folder-download-workflow-map-2026-10-14-dark.webp">スクリーンショットを原寸大で開く</a>。</figcaption></figure>

## 手順

1. **ファイル**を開いて親フォルダーを探し、表示される容量や項目数が必要なら**情報を表示**を確認します。
2. そのフォルダーのメニューから**ダウンロード**を選択します。
3. ブラウザのダウンロード表示を確認します。応答は`dosya-download.zip`としてストリーミングされ、そこでの進捗が完了を確認する確実な指標です。
4. ZIPが完了したら、別のコピーを作る前に開いてツリーを確認します。

<figure class="help-screenshot"><a href="/screenshots/download-multi-select-2026-10-12.webp"><img src="/screenshots/download-multi-select-2026-10-12.webp" alt="大きな子フォルダーを別々のZIPアーカイブとしてダウンロードするために選択したdosyaファイル画面。" width="1160" height="900" loading="lazy" decoding="async" /></a><figcaption>子フォルダーを別々に選ぶと、それぞれのZIPに独立した容量と項目数の上限が適用されます。<a href="/screenshots/download-multi-select-2026-10-12.webp">スクリーンショットを原寸大で開く</a>。</figcaption></figure>

## 上限を超えるフォルダーを分割する

一時的な応答タブに**Archive too large (max 5 GiB)**と表示された場合は親フォルダーに戻り、子フォルダーを別々にダウンロードします。**Too many files to archive at once (max 10000)**の場合は、要求する各ツリーにダウンロード可能なファイルが最大10,000件になるまでサブフォルダーごとに分けます。

1つのフォルダー内に多数の個別ファイルがある場合は、扱いやすい数ずつ選んで**ZIPをダウンロード**を選択します。ブラウザクライアントは1リクエストに最大**300件の選択ID**を入れます。1回の一括操作で開始できるのは最大**20個のZIP**で、さらに多いパートが必要なリクエストはダウンロード開始前に拒否されます。

子フォルダー名や選択範囲のチェックリストを作成してください。アーカイブにはすべてサーバーの名前`dosya-download.zip`が付くため、ブラウザで各ダウンロードが完了したと確認してから、元のバッチが分かる名前をローカルのコピーに付けます。

## 複数パートの進捗

複数のZIPが必要な一括選択では、dosyaは開始時刻をずらし、予定数を直ちに**単一のファイルに収めるには項目が多すぎます。N件のZIPに分けます。**と報告します。成功通知はリクエストが開始されたことを意味し、ZIPの保存完了を意味しません。

パートが添付ファイルではなくエラーページを返すと、**ダウンロード中に問題が発生しました。**は最終的に予定したダウンロードのうち開始できた数と準備できなかった数を報告します。失敗したIDは示しません。記録したチェックリストを小さなグループに分けて実行し、完了したZIPのパスを比較してローカルの重複を識別できるようにしてください。

## その他の問題への対処

- **No items found**：フォルダーを更新してください。削除済み、アクセス不可、非表示、ロック中の内容はいずれもこの共通の応答になる場合があります。
- **空のフォルダーのメッセージ**：要求したツリーの下にファイルデータがありません。同じものを再試行せず、別の子フォルダーをダウンロードしてください。

## 期待される結果

チェックリストの各バッチに、両方の上限を下回る完了済みのZIPがあります。ローカルに親フォルダーを1つ作成し、その下に各バッチを展開します。ダウンロードした子フォルダーのパスをdosyaと比較し、番号付きの重複名や`MISSING - <original filename>.txt`の通知を確認します。各バッチが開き、展開された各範囲からサンプルを読めるまでクラウドの元データを保持してください。

## 関連ガイド

- [フォルダーをZIPでダウンロードする](/uploading/download-folder-archive)
- [遅い転送を調べる](/troubleshooting/slow-transfer)
