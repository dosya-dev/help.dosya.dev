---
{
  "articleId": "hc-desktop-sync-exclude-temporary",
  "locale": "ja",
  "revision": 1,
  "title": "デスクトップ同期から一時ファイルを除外する",
  "summary": "デスクトップ同期ペアの作成時にキャッシュ、ビルド、ログ、一時ファイルのパスを除外します。変更できないスキップ項目と既存ペアの再作成時の制限も説明します。",
  "category": "desktop",
  "articleSlug": "desktop-sync-exclude-temporary",
  "status": "published",
  "lastReviewed": "2026-11-08",
  "verification": "apps/desktop/src/renderer/pages/SyncPage.tsx、apps/desktop/src/main/sync/ignore-rules.ts、apps/desktop/src/main/sync/ignore-rules.test.ts、apps/desktop/src/main/sync/ipc-handlers.ts、apps/desktop/src/main/sync/index.tsを使ってローカルで確認しました。本番環境のペア設定は変更していません。",
  "related": [
    "hc-desktop-sync-modes",
    "hc-desktop-sync-folder"
  ],
  "keywords": [
    "デスクトップ同期 一時ファイル 除外",
    "デスクトップ同期の計画",
    "dosyaヘルプ",
    "デスクトップのクラウドストレージ"
  ],
  "sourceRevision": 5,
  "sourceHash": "93595c164dadf0641f9e93d7e7ee119f528ebf07b60ffeab22924c66f346393d"
}
---
現在のデスクトップ画面では、同期ペアの作成時にのみ除外を設定できます。既存ペアには除外項目の編集画面がないため、パターンを変更するにはペアを削除して再作成する必要があります。

<figure class="help-screenshot"><a class="workflow-map-link" href="/screenshots/desktop-sync-exclude-temporary-help-workflow-2026-10-14.webp" data-light-href="/screenshots/desktop-sync-exclude-temporary-help-workflow-2026-10-14.webp" data-dark-href="/screenshots/desktop-sync-exclude-temporary-help-workflow-2026-10-14-dark.webp"><picture class="workflow-map"><source data-theme-source="dark" media="not all" srcset="/screenshots/desktop-sync-exclude-temporary-help-workflow-2026-10-14-dark.webp" type="image/webp" /><img src="/screenshots/desktop-sync-exclude-temporary-help-workflow-2026-10-14.webp" alt="4つのパネルで、Advanced設定を開き、標準の除外項目を確認し、対応形式の中で対象を絞ったパターンを追加して、既存ペアを削除して再作成する手順を示しています。" width="1200" height="675" loading="lazy" decoding="async" /></picture></a><figcaption>Start syncingの前に一時ファイルの正確なルールを決めてください。既存ペアを変更すると、保存済みの設定とインデックスの状態が削除されます。<a class="workflow-map-full" href="/screenshots/desktop-sync-exclude-temporary-help-workflow-2026-10-14.webp" data-light-href="/screenshots/desktop-sync-exclude-temporary-help-workflow-2026-10-14.webp" data-dark-href="/screenshots/desktop-sync-exclude-temporary-help-workflow-2026-10-14-dark.webp">スクリーンショットを原寸大で開く</a>。</figcaption></figure>

**始める前に**

- 除外するキャッシュ、ビルド、ログ、一時項目の正確な名前を決め、クラウドに保存すべき元データが含まれていないことを確認してください。
- 既存ペアを削除すると、ローカルの同期インデックスと競合状態が削除されます。ローカルフォルダーやクラウドファイルは削除されません。

## 手順

1. **同期 → 同期フォルダーを追加**を選択し、クラウドとローカルの場所を指定して、同期モードを選び、**詳細設定**に進んでください。
2. 追加する前に**除外するファイルとフォルダー**を確認してください。表示される標準設定には`node_modules`、`.git`、`.env`、`*.log`、`*.part`や、位置を固定したシステムパスなどが含まれています。
3. 対応形式の中で最も対象を絞ったパターンを入力し、**追加**を選択してください。正確な名前、`*.log`のような接尾辞、`*`で終わる接頭辞、または`/bin`のような位置を固定した絶対パスを使用してください。任意のglobパターンが使えるとは限りません。
4. 同期したい標準項目を削除するか、**標準設定に戻す**を選択して初期リストに戻してください。表示上の選択にかかわらず、`/proc`、`/sys`、`/dev`、`/run`はスキップされます。
5. **同期を開始**を選択してください。内部の`.dosya-sync-`ファイル、Office/LibreOfficeのロックファイル、`~`で終わるエディターのバックアップ、AppleDoubleメタデータは編集可能なリストとは別に技術的な理由でスキップされます。
6. 既存ペアではメニューの**外す**を使い、修正したAdvancedのリストで再作成してください。削除するとペアの設定とインデックス状態が直ちに削除され、再作成後に新たなスキャンが行われます。

<figure class="help-screenshot"><a href="/screenshots/desktop-sync-modes-2026-10-10.webp"><img src="/screenshots/desktop-sync-modes-2026-10-10.webp" alt="Advancedの除外設定で新しいペアに含める一時項目を決める前に使うデスクトップ同期モード画面です。" width="512" height="676" loading="lazy" decoding="async" /></a><figcaption>まず転送方法を選び、正確な除外リストを設定して新しいペアの作成を完了してください。<a href="/screenshots/desktop-sync-modes-2026-10-10.webp">スクリーンショットを原寸大で開く</a>。</figcaption></figure>

## 期待される結果

新しいペアに選択した除外パターンが保存され、スキャンと監視の際に一致する項目が除外されます。作成に成功すると画面に**同期フォルダーを追加しました。**が表示されます。

既存ペアには保存操作やパターンを編集する画面はありません。ペアを削除してもローカルとクラウドのファイルは残りますが、それまでのローカルインデックス、待機状態、競合はそのペアの記録から復元できません。

## 関連ガイド

- [同期モードを選ぶ](/desktop/sync-modes)
- [同期フォルダーを設定する](/desktop/sync-folder)
