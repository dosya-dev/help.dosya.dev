---
{
  "articleId": "hc-archive-download-one-entry",
  "locale": "ja",
  "revision": 1,
  "title": "アーカイブからダウンロードした項目を確認する",
  "summary": "対象の項目をインデックス付きの行からダウンロードし、アクセスや圧縮方式による拒否を確認して、アーカイブを変更せずにローカルのコピーを検証します。",
  "category": "files",
  "articleSlug": "archive-download-one-entry",
  "status": "published",
  "lastReviewed": "2026-11-08",
  "verification": "apps/web/src/components/archive-viewer/archive-viewer.tsx、apps/api/src/pages/api/files/[id]/archive/entry.ts、apps/api/src/lib/container/refusals.ts、apps/web/src/lib/archive-tree.tsを用いてローカルで検証しました。本番環境でダウンロードの動作は再検証していません。",
  "related": [
    "hc-archive-preview",
    "hc-archive-save-entry"
  ],
  "keywords": [
    "アーカイブ 項目 ダウンロード",
    "アーカイブの確認と展開の詳細",
    "dosyaヘルプ",
    "クラウドストレージ"
  ],
  "sourceRevision": 6,
  "sourceHash": "154896b648de79d140a55e14b0dae7a66cb6ac5363cf9466dcffa575771c1fe8"
}
---
項目を1件ダウンロードすると、その項目のローカルコピーが作成されます。すべての項目が展開されることや、dosyaに保存されたZIP、ISO、IMGが変更されることはありません。

<figure class="help-screenshot"><a class="workflow-map-link" href="/screenshots/archive-download-one-entry-help-workflow-2026-10-14.webp" data-light-href="/screenshots/archive-download-one-entry-help-workflow-2026-10-14.webp" data-dark-href="/screenshots/archive-download-one-entry-help-workflow-2026-10-14-dark.webp"><picture class="workflow-map"><source data-theme-source="dark" media="not all" srcset="/screenshots/archive-download-one-entry-help-workflow-2026-10-14-dark.webp" type="image/webp" /><img src="/screenshots/archive-download-one-entry-help-workflow-2026-10-14.webp" alt="アーカイブの内容を開き、インデックス付きのファイル行を選んでダウンロードし、ローカルのファイル名が整形される可能性を考慮して保存されたバイト列を確認する流れ。" width="1200" height="675" loading="lazy" decoding="async" /></picture></a><figcaption>アーカイブの内容を開き、インデックス付きのファイル行を選んでダウンロードします。ローカルのファイル名が整形される可能性を考慮し、保存されたバイト列を確認してください。 <a class="workflow-map-full" href="/screenshots/archive-download-one-entry-help-workflow-2026-10-14.webp" data-light-href="/screenshots/archive-download-one-entry-help-workflow-2026-10-14.webp" data-dark-href="/screenshots/archive-download-one-entry-help-workflow-2026-10-14-dark.webp">スクリーンショットを原寸で開く</a>。</figcaption></figure>

### 始める前に

- フォルダーパスを通じてアーカイブを閲覧できる必要があります。`view_only`のファイルや、ロックまたは非表示の親によって項目へのリクエストが拒否される場合があります。
- ZIP内のStore（方式0）またはDeflate（方式8）の項目が対象です。パスワード保護された項目や非対応の圧縮方式の項目は、このビューアーからダウンロードできません。
- 異なるフォルダーに同じ名前のファイルがある場合は、項目のパスと非圧縮時のサイズで区別してください。

## 手順

1. **ファイル**でアーカイブを開き、**アーカイブの内容**が表示されるまで待ちます。
2. 該当するフォルダーを展開するか、**項目を絞り込み**に名前の一部を入力します。フォルダー行ではなく、目的のファイル行を選択します。
3. 表示されたパス、整形済みの表示名、サイズを確認します。利用できない行には**この項目はパスワードで保護されています。**または**Compressed with a method this viewer cannot open (method N)**と理由が表示されます。
4. 項目の表示画面で**ダウンロード**を選択します。画面内表示に対応していない形式の場合は、代替カードの**このファイルをダウンロード**を使用します。
5. ブラウザで応答を保存します。ダウンロードヘッダーには元のパスの最後の部分がUTF-8ファイル名として使用されるため、ブラウザやOSではファイル名が整形され、dosyaの表示名と異なる場合があります。バイトサイズと内容を選択した項目と比較します。


### ダウンロードが拒否された場合

**That entry is a folder, not a file.**は数値の行が現在フォルダーを指していることを示します。アーカイブを開き直し、ファイルを選択してください。409応答は暗号化された項目を示し、415応答は非対応の圧縮方式を示します。一覧表示での413拒否は、アーカイブのフォルダーデータが処理上限を超えたことを示します。代わりにアーカイブ全体をダウンロードしてローカルで確認してください。

アーカイブへのリクエストはURLからパス名を受け取らず、アーカイブのディレクトリ内の数値インデックスで項目を指定します。表示名からは制御文字、双方向制御文字、`.`や`..`のパス部分も除去されます。数値インデックスにより、細工されたパスでサーバー上の別の項目が選ばれることを防ぎます。ローカルの保存先にはブラウザとOSのファイル名規則が適用されます。分離したフォルダーを選び、バイト列は引き続き信頼できないものとして扱ってください。

## 期待される結果

ブラウザはアーカイブの元のパスの最後の部分から生成された応答ファイル名で、選択した項目を保存します。ローカルでファイル名が整形されると、ディスク上の名前が変わる場合があります。dosyaにフォルダーやファイルは追加されず、保存されたアーカイブとそのバージョンは変更されません。ローカルコピーが不要になったらOSから削除してください。

## 関連ガイド

- [ファイルを展開する前にアーカイブを確認する](/files/archive-preview)
- [アーカイブ内の項目をdosyaに保存する](/files/archive-save-entry)
