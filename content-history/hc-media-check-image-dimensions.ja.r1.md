---
{
  "articleId": "hc-media-check-image-dimensions",
  "locale": "ja",
  "revision": 1,
  "title": "dosyaで画像の寸法を確認する",
  "summary": "モバイルビューアーで画像の寸法を確認し、デコード後の寸法とサーバーのメタデータを区別します。HEICの派生画像をオリジナルのピクセル数と取り違えないようにします。",
  "category": "files",
  "articleSlug": "media-check-image-dimensions",
  "status": "published",
  "lastReviewed": "2026-11-08",
  "verification": "2026-10-14にapps/mobile/src/viewer/stages/ImageStage.tsx、apps/mobile/src/viewer/viewerModel.ts、apps/mobile/src/viewer/imageSource.tsを照合し、ローカルでコードを確認しました。本番環境での動作は検証していません。この改訂版は公開待ちです。",
  "related": [
    "hc-preview-files",
    "hc-file-details"
  ],
  "keywords": [
    "メディア 画像 寸法 確認",
    "メディアのメタデータと詳細の確認",
    "dosyaヘルプ",
    "クラウドストレージ"
  ],
  "sourceRevision": 5,
  "sourceHash": "85954e39fac94848b819dddf4366e835e330475a5e1e826e74dba6de06b46938"
}
---
dosyaのモバイルビューアーは、画像の読み込み後にネイティブデコーダーから寸法を取得します。files APIはこの表示用の幅と高さを保存または返しません。

<figure class="help-screenshot"><a href="/screenshots/media-check-image-dimensions-help-workflow-2026-10-14.webp"><img src="/screenshots/media-check-image-dimensions-help-workflow-2026-10-14.webp" alt="Files、画像プレビュー、表示された寸法、再読み込みによる確認を示す暗色の4段階の手順図。" width="1200" height="675" loading="lazy" decoding="async" /></a><figcaption>手順図には、メディアファイルを開き、プレビューと詳細を比較し、表示された寸法を確認して画面を開き直す流れが示されています。<a href="/screenshots/media-check-image-dimensions-help-workflow-2026-10-14.webp">スクリーンショットを原寸大で開く</a>。</figcaption></figure>

**信頼できるテストファイルを選ぶ**

オリジナルのピクセル寸法を確認する必要がある場合は、JPEGまたはPNGを使用してください。モバイルビューアーではHEICコンテンツから生成されたサムネイルが表示される場合があり、表示されたHEICの幅と高さは、未加工のオリジナルではなく、デコードされた派生画像の寸法である可能性があります。印刷、デザイン、フォレンジックの作業に値を使う前に、元のファイルと比較してください。

## 手順

1. dosyaのモバイルアプリで**ファイル**を開き、目的の画像を選択してください。名前の似た派生画像をオリジナルと取り違えないよう、先にファイル名とフォルダーを確認してください。
2. 画像の読み込みが完了するまで待ってください。ビューアーは画像全体を収めるレイアウトを使うため、画面を埋めるように切り取らず、写真全体を表示します。
3. ファイル名の下のメタデータ行を確認してください。デコーダーが表示画像の固有寸法を返すと、dosyaは容量、種類、作成日とともに**4032 x 3024**のような値を表示します。
4. 必要に応じて端末を回転したりプレビューを拡大したりできますが、画面上の表示寸法を新しいピクセル数と解釈しないでください。これらの表示操作でファイルは変更されません。
5. 正確な測定が必要な場合は、許可されたクライアントでオリジナルをダウンロードし、ビューアーの結果と寸法を比較してください。

<figure class="help-screenshot"><a href="/screenshots/preview-supported-image-2026-10-12.webp"><img src="/screenshots/preview-supported-image-2026-10-12.webp" alt="ブラウザの画像プレビューでCampaign overview.pngを開き、Detailsパネルを表示した画面。" width="1440" height="1000" loading="lazy" decoding="async" /></a><figcaption>このスクリーンショットには共通のプレビュー画面とDetailsパネルが表示されています。この手順でデコードされた画像の寸法を確認するには、dosyaのモバイルビューアーを使用します。<a href="/screenshots/preview-supported-image-2026-10-12.webp">スクリーンショットを原寸大で開く</a>。</figcaption></figure>

**寸法が表示されない場合**

寸法は動的に取得され、ネイティブ画像ローダーが幅と高さの両方に0以外の値を返すまで表示されません。そのため、ネットワーク、デコード、アクセスの問題や非対応形式により、サーバーから取得したメタデータだけが表示される場合があります。再接続してから再試行し、メンバーに対してファイルが非表示またはロックされていないことを確認して、問題のないJPEGまたはPNGで試してください。

画像のブラウザビューアーには共通のファイルプレビューと**詳細**のレイアウトが表示されていますが、サイドパネルにはファイルの識別情報とストレージ情報が表示され、デコードされた画像寸法は表示されません。この手順ではモバイルビューアーのメタデータ行を使用してください。

## 期待される結果

対応する画像がデコードされると、モバイルビューアーに幅と高さがピクセル単位で表示されます。画像の表示、回転、拡大を行っても、保存されたバイトデータとバージョンは変わりません。

## 関連ガイド

- [ファイルをプレビューする](/files/preview-files)
- [ファイルの詳細を表示する](/files/file-details)
