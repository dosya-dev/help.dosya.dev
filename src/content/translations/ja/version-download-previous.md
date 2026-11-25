---
{
  "articleId": "hc-version-download-previous",
  "locale": "ja",
  "revision": 1,
  "title": "以前のバージョンをダウンロードする",
  "summary": "ファイルの詳細パネルから以前の版をダウンロードし、メタデータとローカルのバイトデータを確認します。最新を取得するビューアーのヘッダーリンクは使用しません。",
  "category": "files",
  "articleSlug": "version-download-previous",
  "status": "published",
  "lastReviewed": "2026-11-08",
  "verification": "2026-10-14にapps/web/src/components/file-detail-panel.tsx、apps/web/src/components/file-viewer.tsx、apps/api/src/pages/api/files/[id]/download.tsを確認しました。本番環境の動作は照会しておらず、この改訂版は公開待ちです。",
  "related": [
    "hc-version-history",
    "hc-file-details"
  ],
  "keywords": [
    "以前のバージョンをダウンロード",
    "バージョン履歴の操作",
    "dosyaヘルプ",
    "クラウドストレージ"
  ],
  "sourceRevision": 5,
  "sourceHash": "cf8a4a231540ff0e79ad7e16b2b68af389b9be9e63d7844e143462630a5650d1"
}
---
ファイルの行を選択すると詳細パネルが開き、その**バージョン**セクションには各版のダウンロードアイコンがあります。過去のバイトデータを取得するための画面上の対応手順です。

<figure class="help-screenshot"><a class="workflow-map-link" href="/screenshots/version-download-previous-workflow-map-2026-10-14.webp" data-light-href="/screenshots/version-download-previous-workflow-map-2026-10-14.webp" data-dark-href="/screenshots/version-download-previous-workflow-map-2026-10-14-dark.webp"><picture class="workflow-map"><source data-theme-source="dark" media="not all" srcset="/screenshots/version-download-previous-workflow-map-2026-10-14-dark.webp" type="image/webp" /><img src="/screenshots/version-download-previous-workflow-map-2026-10-14.webp" alt="ファイルを選択し、必要なVersions行を探し、対象の過去の版をダウンロードしてローカルのコピーを確認する4段階のテーマ対応図。" width="1200" height="675" loading="lazy" decoding="async" /></picture></a><figcaption>完全ロックで保護されていないファイルの過去のバージョンをダウンロードする手順を示しています。<a class="workflow-map-full" href="/screenshots/version-download-previous-workflow-map-2026-10-14.webp" data-light-href="/screenshots/version-download-previous-workflow-map-2026-10-14.webp" data-dark-href="/screenshots/version-download-previous-workflow-map-2026-10-14-dark.webp">スクリーンショットを原寸で開く</a>。</figcaption></figure>

## 手順

1. **ファイル**で目的の行を1回クリックし、詳細パネルを開いてください。ダウンロードする前にファイル名、現在のバージョンのバッジ、フォルダー、プレビューを確認してください。
2. パネルの**バージョン**を探してください。各行には`vN`、容量、アップロードした人または**不明なユーザー**、相対時刻、ダウンロードアイコンが表示されます。現在の行は緑色で表示されます。
3. `full_lock`がないファイルでは、必要な過去の行のダウンロードアイコンを選択してください。リンクには`?version=N`が含まれ、現在のファイルではなくその行を要求します。
4. dosyaがメンバーシップ、ファイルへのアクセス、フォルダーの範囲、ダウンロード権限、非表示状態や祖先のロック、ファイル自体のロックモードを確認する間、タブを開いたままにしてください。行ごとのリンクにはロック解除トークン`ut`が含まれないため、プレビューのロックを解除した後でも`full_lock`の過去のバージョンのダウンロードは失敗します。
5. 別のローカル名で保存してください。サーバーはクラウド上のファイル名を使うため、別のダウンロードを上書きしないようローカルで`-v2`などの接尾辞を追加してください。
6. ローカルのバイト容量を選択した行と比較し、信頼できるアプリで開いてください。APIが`Version not found`を返した場合はパネルを更新し、その版がまだ存在することを確認してください。

<figure class="help-screenshot"><a href="/screenshots/file-versions-2026-10-10.webp"><img src="/screenshots/file-versions-2026-10-10.webp" alt="v3 Latestと選択可能な過去のv2、v1の行を示すファイルのVersionsパネル。" width="400" height="560" loading="lazy" decoding="async" /></a><figcaption>目的の以前の版を選択するための番号付き履歴行を示しています。<a href="/screenshots/file-versions-2026-10-10.webp">スクリーンショットを原寸で開く</a>。</figcaption></figure>

**ビューアーのヘッダーに関する注意。** ファイルビューアーでも以前の行を選択して生のバイトデータを確認できますが、ヘッダーの**ダウンロード**リンクにはバージョンパラメーターが付かず、最新のバージョンを取得します。過去のバージョンのダウンロードにはファイルの詳細パネルの行ごとのアイコンを使用してください。

**完全ロックの制限。** 保護を管理する権限がある場合は、ファイルの完全ロックを解除または変更し、必要な過去の行をダウンロードしてから、目的の保護を再設定してください。その権限がない場合、現在のブラウザUIにはロック解除トークンを付けて過去のバージョンをダウンロードできる対応リンクはありません。

**変更される内容。** ダウンロードした版のバイト数は、適用される送信量の許容量に計上されます。版の復元やバージョンの作成は行われず、クラウド上のファイルは変更されません。

## 期待される結果

対象のファイルでは、ローカルに保存したコピーの内容と容量が選択した過去の行と一致し、クラウドの記録は既存の最新バージョンのままで履歴も変わりません。完全ロックされたファイルは権限を持つユーザーが保護を変更するまでブロックされたままです。

## 関連ガイド

- [ダウンロード前にバージョン履歴を確認する](/files/version-history)
- [確認に必要なファイルのメタデータを探す](/files/file-details)
