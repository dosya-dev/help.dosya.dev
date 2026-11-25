---
{
  "articleId": "hc-mobile-move-file",
  "locale": "ja",
  "revision": 1,
  "title": "モバイルでファイルを移動",
  "summary": "クラウドファイルをワークスペース内の表示可能なフォルダーへ移動し、アクセス範囲、ロック、名前の競合によるエラーに対処して、メタデータだけが変更された結果を確認します。",
  "category": "files",
  "articleSlug": "mobile-move-file",
  "status": "published",
  "lastReviewed": "2026-11-08",
  "verification": "apps/mobile/app/pick-destination.tsx、src/files/FileActionsSheet.tsx、mutations.ts、mutationHooks.ts、apps/api/src/pages/api/files/[id]/move.tsおよび条件付きテストを使ってローカルで確認しました。改訂版ガイドは本番公開待ちです。",
  "related": [
    "hc-mobile-browse",
    "hc-mobile-permissions"
  ],
  "keywords": [
    "モバイルでファイルを移動",
    "モバイルのファイル操作",
    "クラウドファイルの移動",
    "クラウドストレージ",
    "ファイルバックアップ"
  ],
  "sourceRevision": 6,
  "sourceHash": "f20737d1b506147608771fee977aec1bd3b829ed443a8eb264d079b0ab65befe"
}
---
移動すると、保存済みファイル1件が現在のワークスペース内の別のフォルダーに移ります。変更されるのはクラウドのメタデータであり、データのダウンロードや複製は行われません。モバイルのピッカーでは別のワークスペースにオブジェクトを移せません。

<figure class="help-screenshot"><a class="workflow-map-link" href="/screenshots/mobile-move-file-workflow-map-2026-10-14.webp" data-light-href="/screenshots/mobile-move-file-workflow-map-2026-10-14.webp" data-dark-href="/screenshots/mobile-move-file-workflow-map-2026-10-14-dark.webp"><picture class="workflow-map"><source data-theme-source="dark" media="not all" srcset="/screenshots/mobile-move-file-workflow-map-2026-10-14-dark.webp" type="image/webp" /><img src="/screenshots/mobile-move-file-workflow-map-2026-10-14.webp" alt="元のファイルの操作シートからフォルダーのみを表示する移動先の選択、サーバー側の確認までのモバイル移動フロー。" width="1200" height="675" loading="lazy" decoding="async" /></picture></a><figcaption>現在のワークスペースのフォルダー階層を移動し、表示中のフォルダーを選択します。APIが移動元と移動先の両方を検証します。<a class="workflow-map-full" href="/screenshots/mobile-move-file-workflow-map-2026-10-14.webp" data-light-href="/screenshots/mobile-move-file-workflow-map-2026-10-14.webp" data-dark-href="/screenshots/mobile-move-file-workflow-map-2026-10-14-dark.webp">スクリーンショットを原寸で開く</a>。</figcaption></figure>

## 手順

1. **ファイル**を開き、正しいワークスペースを選んで、移動するオブジェクトを探します。
2. 操作メニューを開き、**移動**を押します。読み込まれた権限セットに`upload_files`が含まれるロールにこの操作が表示されます。送信時にAPIが権限を再確認します。
3. **移動先…**でフォルダーをタップして下の階層に進みます。ピッカーにはサブフォルダーのみが名前順に表示されます。**サブフォルダーなし**は表示中のフォルダーに表示できる子フォルダーがないことを示しますが、そのフォルダー自体は選択できます。
4. **ここに移動**を押して表示中のフォルダーを選びます。最上位ではワークスペースのルートが選択されます。
5. **移動済み**を待ちます。その後ピッカーが閉じ、ファイルの表示が更新されます。移動先を開き、以前のフォルダーに項目がないことを確認します。

ピッカーは現在のワークスペースを使い、別のワークスペースを移動先に選ぶことはできません。フォルダーにアクセス範囲を制限されたメンバーは、割り当てられたフォルダーアンカー内でのみ閲覧と移動ができます。制限中にワークスペースのルートを選ぶと**You cannot move a file outside the folder you're confined to**が表示され、範囲外の移動元を選ぶと**This file is outside the folder you're confined to**が返されます。

次のメッセージは、どの確認で操作が拒否されたかを示します。

- **You don't have permission to move files**はロールに`upload_files`がないことを示します。
- **This file is locked and cannot be moved**はロックされた移動元を保護します。
- **This file is inside a locked folder. Unlock the folder to move it.**は上位フォルダーがロックされている場合に表示されます。
- **Target folder not found**は移動先が存在しないか非表示の場合に表示されます。
- **Target folder is locked**は移動先への書き込みを防ぎます。
- **File is already in this folder**は変更のない移動を拒否します。
- **A file with this name already exists in the target folder**は名前の競合を防ぎます。モバイルでは移動するファイルの名前は自動変更されません。

実行中のWordPressバックアップによるロックでも移動元または移動先が拒否される場合があり、エラーにはバックアップが保護される期限のUTC時刻が含まれます。サーバーからのエラー通知が表示され、ピッカーは開いたままで、移動が途中まで確定されることはありません。

成功すると、APIはファイルのフォルダー参照を変更し、移動元と移動先の一覧および同期スナップショットを無効化して、`file_moved`のアクティビティを記録します。ファイルID、保存データ、バージョン履歴は変わりません。これはすぐに共有されるクラウド上の変更で、専用の元に戻すボタンはありません。移動先を間違えた場合は手動で戻してください。

<figure class="help-screenshot"><a href="/screenshots/app-choice-mobile-availability-2026-10-12.webp"><img src="/screenshots/app-choice-mobile-availability-2026-10-12.webp" alt="クラウドファイルのネイティブ移動先ピッカーを利用するiPhoneとAndroidのアプリダウンロードカード。" width="900" height="766" loading="lazy" decoding="async" /></a><figcaption>現在のモバイルクライアントから、上記のフォルダー専用**Move to…**ピッカーを利用できます。<a href="/screenshots/app-choice-mobile-availability-2026-10-12.webp">スクリーンショットを原寸で開く</a>。</figcaption></figure>

## 実行後の状態

更新後、既存のクラウドオブジェクトが選んだフォルダーに1件表示され、移動元の一覧には表示されなくなります。端末にコピーは作成されず、移動だけでワークスペースのストレージ使用量が増えることはありません。

エラーが続く場合は、表示されたロール、アクセス範囲、ロック、移動先、名前の競合に関する問題を解決してから再試行してください。ワークスペースヘッダーを切り替えるとファイル画面の表示は変わりますが、移動操作でワークスペース間の転送はできません。

## 関連ガイド

- [モバイルで保存済みファイルを探す](/files/mobile-browse-files)
- [モバイルのアクセス制御を理解する](/account/mobile-permissions)
