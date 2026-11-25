---
{
  "articleId": "hc-archive-save-one-entry",
  "locale": "ja",
  "revision": 1,
  "title": "アーカイブ内の項目を1件dosyaに保存する",
  "summary": "対象のアーカイブ内の項目を1件、独立したdosyaファイルとして保存します。保存先、容量、4 GiB、権限、一部のみ処理された場合の確認事項を説明します。",
  "category": "files",
  "articleSlug": "archive-save-one-entry",
  "status": "published",
  "lastReviewed": "2026-11-08",
  "verification": "apps/web/src/components/archive-viewer/archive-viewer.tsx、apps/api/src/pages/api/files/[id]/archive/save.ts、apps/api/src/lib/container/refusals.ts、apps/web/src/components/folder-picker-dialog.tsx、apps/api/src/lib/ingest/register.tsを使用してローカルで検証しました。本番環境での保存は再検証していません。",
  "related": [
    "hc-archive-preview",
    "hc-archive-save-entry"
  ],
  "keywords": [
    "アーカイブ内の項目を1件保存",
    "アーカイブの確認と展開の詳細",
    "dosyaヘルプ",
    "クラウドストレージ"
  ],
  "sourceRevision": 5,
  "sourceHash": "290bd67fc61144cc4853e4366ea831c1f5b1f3da98a55992c6b50c11aa42e129"
}
---
**「dosya」に保存**はアーカイブ内の項目を1件、新しい独立したクラウドファイルにコピーします。元のアーカイブは変更されず、新しいオブジェクトの分だけストレージ容量を消費します。

<figure class="help-screenshot"><a class="workflow-map-link" href="/screenshots/archive-save-one-entry-help-workflow-2026-10-14.webp" data-light-href="/screenshots/archive-save-one-entry-help-workflow-2026-10-14.webp" data-dark-href="/screenshots/archive-save-one-entry-help-workflow-2026-10-14-dark.webp"><picture class="workflow-map"><source data-theme-source="dark" media="not all" srcset="/screenshots/archive-save-one-entry-help-workflow-2026-10-14-dark.webp" type="image/webp" /><img src="/screenshots/archive-save-one-entry-help-workflow-2026-10-14.webp" alt="アーカイブの保存の流れ。対象項目を1件選び、保存先を選択してSave hereを確定し、独立したファイルと重複時の接尾辞を確認します。" width="1200" height="675" loading="lazy" decoding="async" /></picture></a><figcaption>アーカイブの保存の流れです。対象項目を1件選び、保存先を選択してSave hereを確定し、独立したファイルと重複時の接尾辞を確認します。<a class="workflow-map-full" href="/screenshots/archive-save-one-entry-help-workflow-2026-10-14.webp" data-light-href="/screenshots/archive-save-one-entry-help-workflow-2026-10-14.webp" data-dark-href="/screenshots/archive-save-one-entry-help-workflow-2026-10-14-dark.webp">スクリーンショットを原寸大で開く</a>。</figcaption></figure>

### 始める前に

- 元のアーカイブの表示権限と保存先フォルダーへのアップロード権限が必要です。
- 項目はフォルダーではなくファイルである必要があります。暗号化されたZIP項目や、StoreとDeflate以外の圧縮方式は拒否されます。
- 保存する項目は1件あたり4 GiB以下です。ワークスペースには十分な残容量が必要で、ファイル名とファイルサイズのポリシーにも適合する必要があります。

## 手順

1. **ファイル**でアーカイブを開き、**アーカイブの内容**の下で目的の行を選択します。
2. 処理済みの名前、フォルダー内の完全な位置、展開後のサイズを確認します。表示機能が利用できる場合は先にプレビューします。
3. **「dosya」に保存**を選択します。**フォルダーに保存**でアクセス可能な目的の保存先に移動します。
4. フォルダーを選択し、**ここに保存**を押します。選択しただけではコピーは始まりません。
5. 作成の応答を待ち、**ファイル**で保存先を開いて、返されたファイル名、バイトサイズ、プレビューを元の項目と比較します。同名ファイルがある場合、既存ファイルの新しいバージョンにはならず、`name (2).ext`、次に`name (3).ext`という名前になります。


### 拒否された場合の対処

**This entry is password-protected.**は409での拒否です。非対応の圧縮方式では415、不正な形式のアーカイブでは422が返される場合があります。4 GiBを超える項目には413が返されます。保存先での失敗は、アップロード権限、ロックまたは非表示のパス、ファイル名の規則、ファイルサイズの制限、ワークスペースの容量不足によっても起こります。

登録前にリクエストが失敗した場合、新しいファイルは表示されないはずです。登録時には選択した保存先フォルダーが保持されますが、使用中の名前と重複すると拡張子の前に数字の接尾辞が付きます。50回重複した後は短いファイルIDが付けられます。接続が中断されて応答を確認できない場合は、再試行する前に選択した保存先を更新して目的の名前を検索してください。完了したリクエストを繰り返すと、別の独立したファイルが作成される場合があります。保存に成功したコピーを後で削除する場合は、別途ゴミ箱への操作が必要です。

**すべて「dosya」に保存**とは異なり、1件の保存では数値のインデックスを1つ処理するため、フォルダーの500件の上限はありません。保存されたコピーは、通常のアクセスに元のアーカイブを必要としません。

## 結果

選択した保存先に、内容とサイズが元の項目に一致する独立したファイルが1件保存されます。名前に重複を避ける接尾辞が付く場合があります。元のZIP、ISO、IMGはその場所に残り、短縮や名前変更はされず、展開済みの印も付きません。

## 関連ガイド

- [アーカイブからファイルを保存する](/files/archive-save-entry)
- [ファイルを展開する前にアーカイブを確認する](/files/archive-preview)
