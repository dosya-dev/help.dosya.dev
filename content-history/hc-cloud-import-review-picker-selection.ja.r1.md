---
{
  "articleId": "hc-cloud-import-review-picker-selection",
  "locale": "ja",
  "revision": 1,
  "title": "クラウドインポートの選択内容を確認する",
  "summary": "送信前に選択した各ルートを確認します。ページ送りとエクスポートに注意し、チェックしたフォルダー内のすべての項目が表示されるとは限らないことを確認します。",
  "category": "integrations",
  "articleSlug": "cloud-import-review-picker-selection",
  "status": "published",
  "lastReviewed": "2026-11-08",
  "verification": "2026-10-14にapps/web/src/components/cloud-import/provider-picker-dialog.tsx, apps/web/src/components/cloud-import/use-cloud-browser.ts, apps/api/src/pages/api/cloud/imports/index.ts, apps/api/src/lib/cloud-import/discover.tsを参照してローカルでコードを確認しました。本番環境の動作は検証していません。この改訂版は公開待ちです。",
  "related": [
    "hc-cloud-import-connect",
    "hc-cloud-import-browse-provider"
  ],
  "keywords": [
    "クラウドインポート 選択内容 確認",
    "クラウドインポートのサービス操作",
    "dosyaヘルプ",
    "クラウドストレージ連携"
  ],
  "sourceRevision": 5,
  "sourceHash": "de9fb5924b335e604f63d49c7aa3abd53956eb25bd4e766b19a356bdfd985269"
}
---
同じアカウント内を移動している間、選択したルートは保持されます。ただし、チェックしたフォルダーは事前確認用の一覧に展開されません。フォルダー内の項目の再帰的な検出はインポート開始後に行われるため、範囲が重要な場合はフォルダーの内容を手動で確認してください。

<figure class="help-screenshot"><a class="workflow-map-link" href="/screenshots/cloud-import-review-picker-selection-help-workflow-2026-10-14.webp" data-light-href="/screenshots/cloud-import-review-picker-selection-help-workflow-2026-10-14.webp" data-dark-href="/screenshots/cloud-import-review-picker-selection-help-workflow-2026-10-14-dark.webp"><picture class="workflow-map"><source data-theme-source="dark" media="not all" srcset="/screenshots/cloud-import-review-picker-selection-help-workflow-2026-10-14-dark.webp" type="image/webp" /><img src="/screenshots/cloud-import-review-picker-selection-help-workflow-2026-10-14.webp" alt="クラウドインポートの選択内容を確認する4段階の手順図。サービスのメールアドレスを確認し、Homeのパンくずから始めます。すべてのページを読み込み、非対応の項目と変換される項目を確認します。誤った選択を外し、選択数がすぐに変わることを確認します。メールアドレス、ルート、ワークスペースのルートへのインポート先が一致してからインポートします。" width="1200" height="675" loading="lazy" decoding="async" /></picture></a><figcaption>手順図は「サービスのメールアドレスを確認し、Homeのパンくずから始める」から「メールアドレス、ルート、ワークスペースのルートへのインポート先が一致してからインポートする」までを示します。<a class="workflow-map-full" href="/screenshots/cloud-import-review-picker-selection-help-workflow-2026-10-14.webp" data-light-href="/screenshots/cloud-import-review-picker-selection-help-workflow-2026-10-14.webp" data-dark-href="/screenshots/cloud-import-review-picker-selection-help-workflow-2026-10-14-dark.webp">スクリーンショットを原寸で開く</a>。</figcaption></figure>

## 手順

1. 確実に確認できるよう、ブラウザの上に表示されるサービスのメールアドレスを確認し、**ホーム**のパンくずから始めてください。
2. 選択する可能性のある各フォルダーを開き、**さらに読み込む**ですべてのページを確認して、非対応の項目やサービス固有のファイルのエクスポート拡張子を記録してください。
3. クラウドインポートのパンくずで戻り、目的のフォルダールートをチェックしてください。その1回の選択にフォルダー内のツリーが含まれます。
4. 誤って選択したクラウドインポートのファイルやフォルダーのチェックを外し、フッターの選択数がすぐに変わることを確認してください。
5. ルート単位のチェックリストと件数を比較し、フッターに**ワークスペースの最上位にインポート中**と表示されていることを確認してください。
6. インポート元のメールアドレス、選択したルート、インポート先の表示がすべて一致してから**インポート**を選択してください。一致しない場合は**キャンセル**でやり直してください。

1回のリクエストで選択できるルートは最大500件です。0件の場合は**Select at least one file or folder**と表示され、受け付けられません。この上限は、チェックしたフォルダー内の項目数には適用されません。ダイアログを開き直すかサービスのアカウントを切り替えると、移動履歴と選択内容の両方がクリアされます。

## 期待される結果

送信したルートがチェックリストと完全に一致し、サービス固有のファイルの変換を把握できています。再帰的にインポートされるフォルダーに、確認時に見落とした領域がありません。開始時の通知には使用したアカウントが表示されます。

## 関連ガイド

- [クラウドアカウントを接続する](/integrations/connect-cloud-account)
- [サービスのファイルを閲覧する](/integrations/cloud-import-browse-provider)
