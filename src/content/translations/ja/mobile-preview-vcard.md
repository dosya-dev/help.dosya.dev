---
{
  "articleId": "hc-mobile-preview-vcard",
  "locale": "ja",
  "revision": 1,
  "title": "モバイルでvCardを開く",
  "summary": "テキストの上限である200 KiB以内のvCardをモバイルでプレビューし、連絡先リーダーを開きます。リーダーに別途設けられた5 MiBの解析上限も説明します。",
  "category": "files",
  "articleSlug": "mobile-preview-vcard",
  "status": "published",
  "lastReviewed": "2026-11-08",
  "verification": "2026-10-14にapps/mobile/src/viewer/useFilePreview.ts、apps/mobile/src/viewer/viewerModel.ts、apps/mobile/src/viewer/stages/ContactsStage.tsx、apps/mobile/src/contacts/vcardFile.ts、apps/mobile/app/(tabs)/(files)/file/[id]/contacts.tsxの実装をローカルで確認しました。本番環境での動作は検証しておらず、この改訂は公開待ちです。",
  "related": [
    "hc-mobile-browse",
    "hc-mobile-download-file"
  ],
  "keywords": [
    "モバイル vCard プレビュー",
    "モバイルのドキュメントプレビュー",
    "dosyaヘルプ",
    "クラウドストレージ"
  ],
  "sourceRevision": 5,
  "sourceHash": "9c488b6e21a1f4bc233dda9245e41a15742b141a95cee494a827e00e9f918a67"
}
---
`.vcf`ファイルは、200 KiB以下の場合に限り、連絡先のインラインプレビューで表示できます。最初の画面には、`BEGIN:VCARD`の生テキストの代わりに最大4件のカードが表示されます。**連絡先を表示**または**連絡先を表示**から検索可能な連絡先リーダーを開きます。

<figure class="help-screenshot"><a class="workflow-map-link" href="/screenshots/mobile-preview-vcard-help-workflow-2026-10-14.webp" data-light-href="/screenshots/mobile-preview-vcard-help-workflow-2026-10-14.webp" data-dark-href="/screenshots/mobile-preview-vcard-help-workflow-2026-10-14-dark.webp"><picture class="workflow-map"><source data-theme-source="dark" media="not all" srcset="/screenshots/mobile-preview-vcard-help-workflow-2026-10-14-dark.webp" type="image/webp" /><img src="/screenshots/mobile-preview-vcard-help-workflow-2026-10-14.webp" alt="200 KiBのインライン表示上限を確認し、連絡先の表示を開いて連絡先の操作を使い、ロックのないファイルを新しいバージョンとして保存するモバイルのvCardの手順。" width="1200" height="675" loading="lazy" decoding="async" /></picture></a><figcaption>この手順では、ビューアーの取得上限200 KiBと、その後の連絡先リーダーの防御的な解析上限5 MiBを区別します。<a class="workflow-map-full" href="/screenshots/mobile-preview-vcard-help-workflow-2026-10-14.webp" data-light-href="/screenshots/mobile-preview-vcard-help-workflow-2026-10-14.webp" data-dark-href="/screenshots/mobile-preview-vcard-help-workflow-2026-10-14-dark.webp">スクリーンショットを原寸で開く</a>。</figcaption></figure>

プレビューには各連絡先の表示名と、最初の電話番号、メールアドレス、組織、または**電話番号なし**が表示されます。カードが4件を超える場合は、**ほか_N_件**が追加されます。専用の連絡先画面も5 MiBを超えるデータを受け付けませんが、その後の解析上限によってビューアーの取得上限200 KiBが引き上げられることはありません。

## 手順

1. **ファイル**で`.vcf`ファイルを開き、連絡先をインラインでプレビューするために、ファイル容量が200 KiB以下であることを確認してください。
2. 一覧全体を開く前に、vCardプレビューの最大4件の連絡先と残りの件数を確認してください。
3. **1件の連絡先を表示**または**_N_件の連絡先を表示**をタップし、連絡先リーダーを開いてください。
4. vCardの連絡先リーダーの検索欄を使い、端末のアドレス帳にインポートせずに名前、電話番号、メールアドレス、組織を探してください。
5. vCardの連絡先リーダーで電話番号やメールアドレスをタップするときは、端末の電話アプリやメールアプリに引き渡す意図がある場合に限ってください。VCFを開くだけではインポートされません。
6. ファイルにロックがない場合、クラウドに新しいバージョンを作成する意図があるときに限り**変更を保存**を選択してください。変更していない非表示フィールドは保持されます。

パスワードがまだ必要な完全ロックのファイルと200 KiBを超えるファイルはファイルビューアーに留まり、大きなテキスト用の代替画面で解析の代わりにダウンロードが案内されます。連絡先画面自体には、直接開いた場合やすでに開いている場合に適用される別の5 MiBの上限があります。閲覧のみのファイルは読み取り専用で開きます。ロックのないファイルはdosyaで編集できますが、保存すると新しいVCFバージョンがアップロードされます。端末の連絡先データベースにカードが自動で追加されることはありません。

## 期待される結果

ビューアーの200 KiB上限内のVCFには、解析された連絡先の名前と使用可能なフィールドが表示され、端末へのインポートは行われません。より大きいファイルはダウンロード用の代替画面に留まり、編集して保存するとdosyaに新しいバージョンが作成されます。

## 関連ガイド

- [モバイルでファイルを閲覧](/files/mobile-browse-files)
- [モバイルでダウンロード](/files/mobile-download-file)
