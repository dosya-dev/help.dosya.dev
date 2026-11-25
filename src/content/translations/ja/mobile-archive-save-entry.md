---
{
  "articleId": "hc-mobile-archive-save-entry",
  "locale": "ja",
  "revision": 1,
  "title": "モバイルでアーカイブ内の項目を1件保存する",
  "summary": "dosyaモバイルで対応するアーカイブ内の項目を1件保存します。保存が許可された場所を選び、4 GiBの上限、名前の競合、権限、容量制限を確認します。",
  "category": "files",
  "articleSlug": "mobile-archive-save-entry",
  "status": "published",
  "lastReviewed": "2026-11-08",
  "verification": "2026-10-14にapps/mobile/app/file/[id]/archive.tsx、apps/mobile/app/pick-archive-destination.tsx、apps/mobile/src/archive/archiveSave.ts、apps/api/src/pages/api/files/[id]/archive/save.tsのコードをローカルで確認しました。本番環境での動作は確認していません。この改訂版は公開待ちです。",
  "related": [
    "hc-mobile-browse",
    "hc-review-duplicates"
  ],
  "keywords": [
    "モバイル アーカイブ 項目 保存",
    "モバイルのファイルツール",
    "dosyaヘルプ",
    "クラウドストレージ"
  ],
  "sourceRevision": 5,
  "sourceHash": "8fc48fc96e9663d44e2eda6ef4880ee257f007520a5c62a603fe8a0481488523"
}
---
dosyaモバイルでは、保存済みのZIP、ISO、IMGから項目を1件取り出し、新しいクラウドファイルとして保存できます。アーカイブは変更されず、展開したファイルは保存先のワークスペースのストレージを消費します。

<figure class="help-screenshot"><a href="/screenshots/mobile-archive-save-entry-help-workflow-2026-10-14.webp"><img src="/screenshots/mobile-archive-save-entry-help-workflow-2026-10-14.webp" alt="アーカイブ内の項目、保存の選択、保存先の選択、結果の確認と更新を示す暗い背景の4段階の手順図。" width="1200" height="675" loading="lazy" decoding="async" /></a><figcaption>この手順図では、モバイルでアーカイブを開き、項目を1件選び、保存先を選択して保存した後、結果を開き直します。<a href="/screenshots/mobile-archive-save-entry-help-workflow-2026-10-14.webp">スクリーンショットを原寸大で開く</a>。</figcaption></figure>

**対象とアクセス権**

項目はSTOREまたはDEFLATE圧縮を使用し、暗号化されていない必要があります。展開後の容量は4 GiB以下です。保存する場所へのアップロード権限が必要です。また、プレビューのアクセス制御を通じてアーカイブの元データを取得できる必要があります。エンドポイントは別途ダウンロード権限を要求しませんが、元データへのアクセスがブロックされている場合や閲覧のみの場合は展開できないことがあります。

## 手順

1. dosyaモバイルでアーカイブを開き、保存するファイル項目まで移動してください。パスワード保護された行には**この項目はパスワードで保護されているため、開けません。**、未対応の圧縮方式には**この項目には、このアプリでは開けない圧縮方式が使われています。**と表示されます。
2. 行の操作から**「_filename_」を「dosya」に保存**を開いてください。保存先画面のタイトルは**保存先…**で、**「archive」から「_filename_」を保存中**と表示されます。
3. アップロードが許可されたフォルダーを選択してください。保存先が完全にロックされている場合、割り当てられたルートの範囲外の場合、アップロード権限がない場合、ファイル容量のポリシーやストレージの空き不足によって、保存が拒否されることがあります。
4. **ここに保存**を選択し、成功メッセージ**「_name_」を「dosya」に保存しました。**が表示されるまで待ってください。名前が競合した場合は既存ファイルを上書きせず、安全な数字の接尾辞が付きます。
5. 保存先から新しいファイルを開き、名前とバイト単位の容量をアーカイブ内の項目と照合してください。


**失敗時の対処**

APIは**This entry is larger than 4 GiB. Download the archive to extract it.**、**No such entry in this archive.**、**This entry's data does not match its declared size; the archive is malformed.**、**Could not write the extracted file to storage**を返すことがあります。表示された保存先、アクセス権、容量制限、アーカイブの問題を解決してから再試行してください。

フォルダーの保存は複数の項目を扱う別の操作で、対応ファイルは500件までです。キャンセルした場合や途中で失敗した場合、それ以前のファイルが保存されたままになることがあります。1件の項目の保存が失敗した場合は、保存先に使用可能なレコードは作成されないはずです。展開したファイルを後で削除しても、アーカイブ内の元の項目は削除されません。

## 期待される結果

対応する項目が1件、別のdosyaファイルとして選択したフォルダーにストリーミングで保存されます。必要に応じて名前の競合を避ける名前が付けられ、元のアーカイブは変更されません。

## 関連ガイド

- [モバイルでファイルを閲覧する](/files/mobile-browse-files)
- [重複を確認する](/files/review-duplicates)
