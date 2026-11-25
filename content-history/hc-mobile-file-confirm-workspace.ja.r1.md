---
{
  "articleId": "hc-mobile-file-confirm-workspace",
  "locale": "ja",
  "revision": 1,
  "title": "モバイルで使用中のワークスペースを確認する",
  "summary": "ファイルを開く、共有する、移動する、アップロードする前に、モバイルで使用中のワークスペース、ロール、フォルダーのアクセス範囲、ストレージ、バックアップ先を確認します。",
  "category": "files",
  "articleSlug": "mobile-file-confirm-workspace",
  "status": "published",
  "lastReviewed": "2026-11-08",
  "verification": "2026-10-14にapps/mobile/src/files/WorkspaceHeader.tsx、apps/mobile/src/files/WorkspaceSwitcher.tsx、apps/mobile/src/files/WorkspaceGate.tsx、apps/mobile/src/files/workspaceStore.tsのコードをローカルで確認しました。本番環境での動作は検証しておらず、この改訂版は公開待ちです。",
  "related": [
    "hc-mobile-browse",
    "hc-mobile-download-file"
  ],
  "keywords": [
    "モバイル ファイル ワークスペース 確認",
    "モバイル ファイル操作の詳細",
    "dosya ヘルプ",
    "クラウドストレージ"
  ],
  "sourceRevision": 5,
  "sourceHash": "6b4463e36d1d219fd8c301b314f7c989d3561441d2505d4b424227d88ffd8f40"
}
---
ワークスペースの切り替え欄は、**ファイル**、**バックアップ**、**設定**の上部にある名前とロールの操作欄です。モバイルのほとんどの一覧と操作で使用するワークスペースを決定します。

<figure class="help-screenshot"><a class="workflow-map-link" href="/screenshots/mobile-file-confirm-workspace-help-workflow-2026-10-14.webp" data-light-href="/screenshots/mobile-file-confirm-workspace-help-workflow-2026-10-14.webp" data-dark-href="/screenshots/mobile-file-confirm-workspace-help-workflow-2026-10-14-dark.webp"><picture class="workflow-map"><source data-theme-source="dark" media="not all" srcset="/screenshots/mobile-file-confirm-workspace-help-workflow-2026-10-14-dark.webp" type="image/webp" /><img src="/screenshots/mobile-file-confirm-workspace-help-workflow-2026-10-14.webp" alt="ヘッダーの切り替え操作、ワークスペース選択画面の詳細、選択を示すチェックマーク、2秒間の切り替え画面、ファイル画面での確認を示すワークスペース確認の手順。" width="1200" height="675" loading="lazy" decoding="async" /></picture></a><figcaption>ワークスペース確認の手順：ヘッダーの切り替え欄を開き、ロール、フォルダーのアクセス範囲、ストレージとバックアップのバッジを比較し、ワークスペースを選択して切り替えを待ち、ファイルを確認します。<a class="workflow-map-full" href="/screenshots/mobile-file-confirm-workspace-help-workflow-2026-10-14.webp" data-light-href="/screenshots/mobile-file-confirm-workspace-help-workflow-2026-10-14.webp" data-dark-href="/screenshots/mobile-file-confirm-workspace-help-workflow-2026-10-14-dark.webp">スクリーンショットを原寸大で開く</a>。</figcaption></figure>

選択中のワークスペースはデバイスに保存され、再起動後に復元されます。保存されたワークスペースが存在しなくなった場合は、ストアの読み込み完了後にdosyaが利用可能な最初のワークスペースを選択します。

## 手順

1. ファイルを開く、または削除などの操作を行う前に、上部のヘッダーでワークスペース名を確認してください。
2. 2行目でロールを確認してください。アクセスがフォルダーに制限されたメンバーには、許可されたフォルダー名も表示されます。
3. ワークスペース名をタップして**自分のワークスペース**を開いてください。
4. 各ワークスペースの名前、空きストレージ、バックアップの盾、表示されている場合は**バックアップ中…**マークを比較してください。
5. 使用するワークスペースを選択し、クエリが更新される間、2秒間表示される切り替え画面が消えるまで待ってください。
6. **ファイル**に戻り、アップロード、移動、共有、削除の前に、目的のルートフォルダーまたは空の状態が表示されることを確認してください。

### 表示の意味

チェックマークは現在表示中のワークスペースを示します。盾はバックアップ先に設定されたワークスペースを示しますが、現在のすべてのファイル操作がそのワークスペースを対象とすることを意味しません。**バックアップ中…**は実行中のバックアップで使用されるワークスペースを示します。

ロールの行にはオーナー、管理者、または別の設定済みロールが表示されます。アクセスが1つのルートフォルダーに制限されている場合、dosyaはそのフォルダー名を追加します。範囲外のファイルが表示されないのは正常で、アプリ内でフォルダーを変更してもアクセスできません。

### 独自のワークスペース情報を持つ操作

検索やディープリンクから開いたファイルは、現在表示中とは別のワークスペースに属する場合があります。ダウンロードマネージャーは、利用できる場合はファイル自体のワークスペースIDを記録するため、切り替え後も進行中の転送には正しいラベルが表示されます。新たな閲覧、検索、アップロード、連絡先のバックアップ、マップのピン、重複の確認では、ヘッダーのワークスペースを基準にしてください。

この選択画面からワークスペースを作成すると、すぐにそのワークスペースに切り替わります。簡易作成ではストレージのリージョンを選択できず、サーバーが最も近いリージョンを選択します。

## 期待される結果

ヘッダーに目的のワークスペースとロールが表示され、切り替え画面が消えた後のファイル一覧もその内容と一致します。その後のワークスペース単位の操作にはこの選択が使われます。ファイル固有の経路にワークスペースIDがすでに含まれる場合は除きます。

## 関連ガイド

- [モバイルでファイルを閲覧する](/files/mobile-browse-files)
- [モバイルでファイルをダウンロードする](/files/mobile-download-file)
