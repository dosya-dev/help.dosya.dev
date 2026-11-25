---
{
  "articleId": "hc-duplicates-review-group",
  "locale": "ja",
  "revision": 1,
  "title": "整理する前に重複グループを確認する",
  "summary": "完全に一致するグループのファイル名、フォルダー、容量、経過時間、アップロード者を確認してから、残すファイルを選ぶか、コピーをゴミ箱に移動します。",
  "category": "files",
  "articleSlug": "duplicates-review-group",
  "status": "published",
  "lastReviewed": "2026-11-08",
  "verification": "2026-10-14にapps/web/src/pages/duplicates.tsx、apps/web/src/lib/duplicates.ts、apps/api/src/lib/duplicates/group.tsと照合しました。本番環境のファイルはゴミ箱に移動していません。",
  "related": [
    "hc-review-duplicates",
    "hc-restore-deleted"
  ],
  "keywords": [
    "重複 グループを確認",
    "重複ファイルの整理",
    "dosyaヘルプ",
    "クラウドストレージ"
  ],
  "sourceRevision": 5,
  "sourceHash": "b217efaed738a192fe20a57238e3b79677cfcf602701a50305e581062bfa82c7"
}
---
dosyaの重複グループには、内容のハッシュとバイト数が同じファイルが含まれます。残すファイルを選ぶ前に保存場所と業務での用途を確認してください。**最新**バッジは作成順を示し、品質や重要性を示すものではありません。

<figure class="help-screenshot"><a href="/screenshots/duplicates-review-group-help-workflow-2026-10-14.webp"><img src="/screenshots/duplicates-review-group-help-workflow-2026-10-14.webp" alt="重複画面を開き、各コピーの名前とフォルダーを比較して残すファイルを選び、グループを再確認する4段階の手順図。" width="1200" height="675" loading="lazy" decoding="async" /></a><figcaption>この手順図は、重複ファイルを削除する操作の前に確認する情報を示しています。<a href="/screenshots/duplicates-review-group-help-workflow-2026-10-14.webp">スクリーンショットを原寸で開く</a>。</figcaption></figure>

**画面の集計** 各グループには完全一致するファイルが2件以上あります。dosyaは`created_at`の新しい順にコピーを並べ、時刻が同じ場合はファイルIDで順序を決めます。解放可能な容量は、1件の容量に、1件を除いたコピー数を掛けた値です。画面には解放可能な容量が大きい順に最大100グループが表示され、合計にはすべてのグループが含まれます。

## 手順

1. 該当するワークスペースで**重複**を開きます。メンバーであることと`access_files`が必要です。フォルダーへのアクセスが限定されたメンバーには許可されたサブツリーだけが表示され、非表示ファイルはグループ化の前に除外されます。
2. **同一コピー3件**などのグループ見出しと解放可能な容量を確認してください。これはストレージの推定値であり、削除の推奨ではありません。
3. 各行のファイル名、フォルダーパス、容量、経過時間、アップロード者のツールチップ、**最新**バッジを比較してください。**保存先フォルダーを開く**を使い、各コピーが現在の業務でどのように参照されているか確認してください。
4. ゴミ箱の外に残すファイルIDを決めてください。名前を変更したファイルや古いファイルが、チームで使用中のコピーである場合もあります。
5. フォルダーから移動してよいと確認できた項目だけを選択してください。グループ内のコピーをすべて選択すると、そのグループのファイルがゴミ箱の外に残らないことをdosyaが警告します。

<figure class="help-screenshot"><a href="/screenshots/duplicate-groups-2026-10-12.webp"><img src="/screenshots/duplicate-groups-2026-10-12.webp" alt="完全一致する2グループ、解放可能な53 MB、ファイルごとのチェックボックス、名前、フォルダーパス、容量、時刻を示す重複画面。" width="1440" height="1000" loading="lazy" decoding="async" /></a><figcaption>この画面には、候補のコピーを比較するためのグループ合計と各行の情報が表示されています。<a href="/screenshots/duplicate-groups-2026-10-12.webp">スクリーンショットを原寸で開く</a>。</figcaption></figure>

**確認時の操作** フォルダーを開いたりチェックボックスを選択したりしてもファイルは移動しません。**Nをゴミ箱に移動**を選ぶと、別途**N件のファイルをゴミ箱に移動しますか？**という確認が表示され、ファイルを復元できることが説明されます。**選択を解除**で選択を解除してもファイルは移動しません。

**結果が多い場合** 100グループを超えると、dosyaに**{total}グループのうち、容量の大きい{shown}グループを表示しています。整理すると、残りのグループが表示されます。**と表示されます。表示されなかったグループが消えたと考えず、整理後に画面を再確認してください。

## 期待される結果

ゴミ箱への移動をリクエストする前に、残すファイルを選び、選択した各コピーのフォルダーへの影響を確認できます。**Nをゴミ箱に移動**を確認するまで内容は変更されません。

## 関連ガイド

- [完全一致する重複の整理画面を使う](/files/review-duplicates)
- [誤ってゴミ箱に移動した重複ファイルを復元する](/files/restore-deleted)
