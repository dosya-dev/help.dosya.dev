---
{
  "articleId": "hc-desktop-vcard-preview",
  "locale": "ja",
  "revision": 1,
  "title": "デスクトップアプリでvCardをプレビューする",
  "summary": "VCFのプレビューで1件または複数の連絡先を確認し、解析された項目を検索して値を正確にコピーします。外部リンクからデータが共有される場合についても説明します。",
  "category": "desktop",
  "articleSlug": "desktop-vcard-preview",
  "status": "published",
  "lastReviewed": "2026-11-09",
  "verification": "2026-10-14にapps/desktop/src/renderer/components/files/VCardView.tsx、apps/desktop/src/renderer/lib/vcard.ts、apps/desktop/src/renderer/lib/file-type.ts、apps/desktop/src/main/index.tsをもとにローカルでソースを確認しました。VCF/VCardの振り分け、レンダラー側での解析、複数の連絡先の検索項目、コピー後1.2秒間の表示、HTTP/HTTPSの外部リンク方針、読み込み中とエラーの正確な状態を確認しました。デスクトップ版vCard専用のテストは見つからず、本番環境の動作は再テストしていません。",
  "related": [
    "hc-desktop-install",
    "hc-preview-files"
  ],
  "keywords": [
    "デスクトップ vCard プレビュー",
    "デスクトップのファイルビューアー",
    "dosyaヘルプ",
    "デスクトップのクラウドストレージ"
  ],
  "sourceRevision": 5,
  "sourceHash": "6610e81e88e776fa395a2e560a39c00bb9f81c76d8e951521705bd6bf80de754"
}
---
vCardビューアーは`.vcf`または`.vcard`ファイルを取得し、デスクトップのレンダラー内で連絡先を解析します。確認や検索は読み取り専用で、連絡先がアドレス帳にインポートされることはありません。

<figure class="help-screenshot"><a href="/screenshots/desktop-vcard-preview-help-workflow-2026-10-14.webp"><img src="/screenshots/desktop-vcard-preview-help-workflow-2026-10-14.webp" alt="複数の連絡先の検索、解析された詳細、コピー操作、外部リンクを備えたvCardプレビュー。" width="1200" height="675" loading="lazy" decoding="async" /></a><figcaption>解析された連絡先カードは読み取り専用です。クリップボードへのコピーと外部リンクを開く操作は、それぞれプライバシーに影響します。<a href="/screenshots/desktop-vcard-preview-help-workflow-2026-10-14.webp">スクリーンショットを原寸で開く</a>。</figcaption></figure>

## 始める前に

閲覧する権限のある連絡先ファイルを開いてください。連絡先の詳細は機密情報として扱ってください。コピーすると正確な値がシステムのクリップボードに置かれ、地図やウェブサイトを開くと、その値が外部サービスに開示される場合があります。

## 手順

1. ファイルを開き、**連絡先を読み込み中…**と表示されている間は待ってください。
2. 選択したカードに名前、役職、組織、電話番号、メールアドレス、住所、ウェブサイト、誕生日、メモ、埋め込み写真がある場合は確認してください。
3. ファイルに複数の連絡先が含まれる場合は、**連絡先を検索**を使用してください。氏名、メールアドレス、電話番号、組織が照合されます。該当する結果がない場合は**一致する項目はありません。**と表示されます。
4. 住所を選択するとHTTP/HTTPSのGoogle Mapsのリンクが開き、ウェブサイトを選択するとシステムのブラウザで開きます。デスクトップのナビゲーション方針では`tel:`と`mailto:`への移動がブロックされるため、電話やメールのアプリは起動しないため、各項目のコピーボタンを使用してください。
5. 値をそのまま使用するには、項目のコピーボタンを押してください。成功を示すチェックは約**1.2秒**間表示されます。

<figure class="help-screenshot"><a href="/screenshots/desktop-app-overview-2026-10-13.webp"><img src="/screenshots/desktop-app-overview-2026-10-13.webp" alt="連絡先としてインポートせずにVCFファイルを選択するためのdosyaデスクトップのファイルブラウザ。" width="1200" height="630" loading="lazy" decoding="async" /></a><figcaption>このファイルを確認しても、アドレス帳のレコードやdosyaの新しいバージョンは作成されません。<a href="/screenshots/desktop-app-overview-2026-10-13.webp">スクリーンショットを原寸で開く</a>。</figcaption></figure>

Google MapsにはURLに含まれる住所が送られ、ウェブサイトには通常のブラウザからのアクセスが届きます。コピーした連絡先データを他のローカルアプリから利用できる状態にしておきたくない場合は、使用後にクリップボードを消去してください。

## 操作後の状態

ビューアーは解析した連絡先を個別に表示し、ファイルに存在する項目だけを表示します。プレビューによってdosyaのファイル、連絡先レコード、バージョンが作成されることはありません。

## トラブルシューティング

**この連絡先ファイルを読み込めませんでした。**と表示された場合は、元のファイルの取得またはvCardの解析ができませんでした。保存されたファイルが有効なvCardテキストで、セッションからアクセスできることを確認し、プレビューを開き直してください。

必要な詳細が表示されない場合は、別のvCardツールで元のファイルを確認してください。アップロードされたカードに項目がない場合や形式が不正な場合、ビューアーには表示できません。

電話番号やメールアドレスを選択しても何も起きない場合は、デスクトップアプリの外部ナビゲーションの制限によるものです。行にポインターを合わせて**コピー**を選択し、別のアプリで値を使用してください。

## 関連ガイド

- [デスクトップアプリをインストールする](/desktop/install-and-sign-in)
- [ファイルをプレビューする](/files/preview-files)
