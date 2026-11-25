---
{
  "articleId": "hc-lightroom-resume-archive-upload",
  "locale": "ja",
  "revision": 1,
  "title": "中断したLightroomアーカイブのアップロードを再開する",
  "summary": "中断したLightroomのオリジナルのアーカイブをセッション期間の23時間以内に再開し、完了済みのパートを安全にスキップして、保存容量と集計件数を確認します。",
  "category": "integrations",
  "articleSlug": "lightroom-resume-archive-upload",
  "status": "published",
  "lastReviewed": "2026-11-08",
  "verification": "2026-10-14にapps/lightroom/dosya.lrdevplugin/DosyaArchive.lua、apps/lightroom/dosya.lrdevplugin/DosyaUploader.lua、apps/lightroom/tests/archive_test.lua、apps/lightroom/tests/upload_test.luaを用いてローカルでコードを確認しました。「中断したLightroomアーカイブのアップロードを再開する」の本番環境での動作は検証していません。この改訂版は公開待ちです。2026-10-23の限定的なコード確認では、apps/lightroom/dosya.lrdevplugin/Info.luaが書き出しサービスをdosya Archive (originals)、apps/lightroom/dosya.lrdevplugin/DosyaArchiveServiceProvider.luaがルートフィールドをFolder in dosyaと表記していることを確認しました。引用したこれらのコントロールのみ修正しました。セッションの動作は変わっていません。本番環境でのアップロードは行っていません。",
  "related": [
    "hc-lightroom-configure-publish-service",
    "hc-upload-states"
  ],
  "keywords": [
    "Lightroom アーカイブ アップロード 再開",
    "Lightroom 書き出し アーカイブ",
    "dosyaヘルプ",
    "クラウドストレージ連携"
  ],
  "sourceRevision": 6,
  "sourceHash": "fe86fac8e362a6705bcc11c6f2d4ec93dcc05ddbcca4ee1f4acf88ee4a696135"
}
---
**dosya Archive (originals)**の書き出しは、オリジナルファイルをレンダリングせずに直接読み取ります。単一アップロードの上限を超えるオリジナルには、元のパス、バイト容量、変更時刻で識別されるマルチパートセッションを使います。後で同じ内容を書き出すと、欠けているパートから続行できます。


<figure class="help-screenshot"><a class="workflow-map-link" href="/screenshots/lightroom-resume-archive-upload-help-workflow-2026-10-14.webp" data-light-href="/screenshots/lightroom-resume-archive-upload-help-workflow-2026-10-14.webp" data-dark-href="/screenshots/lightroom-resume-archive-upload-help-workflow-2026-10-14-dark.webp"><picture class="workflow-map"><source data-theme-source="dark" media="not all" srcset="/screenshots/lightroom-resume-archive-upload-help-workflow-2026-10-14-dark.webp" type="image/webp" /><img src="/screenshots/lightroom-resume-archive-upload-help-workflow-2026-10-14.webp" alt="中断した元ファイルの保持、23時間以内の再開、アーカイブの集計の確認、ファイル名と容量の確認を示す4段階の手順図。" width="1200" height="675" loading="lazy" decoding="async" /></picture></a><figcaption>中断した元ファイルの保持、23時間以内の再開、アーカイブの集計の確認、ファイル名と容量の確認を示す4段階の手順図。 <a class="workflow-map-full" href="/screenshots/lightroom-resume-archive-upload-help-workflow-2026-10-14.webp" data-light-href="/screenshots/lightroom-resume-archive-upload-help-workflow-2026-10-14.webp" data-dark-href="/screenshots/lightroom-resume-archive-upload-help-workflow-2026-10-14-dark.webp">原寸のスクリーンショットを開く</a>。</figcaption></figure>

## 手順

1. 中断したオリジナルのパス、容量、変更時刻を変えずに保持してください。いずれかを変更すると、意図的に別のアップロードとして識別されます。
2. Lightroom Classicの**Export**を再度開き、**dosya Archive (originals)**サービスを選択してください。**Folder in dosya**とXMPサイドカーファイルの選択を前回と同じにしてください。
3. 保存されたセッションが23時間操作されないままになる前に、書き出しを再開してください。プラグインはdosyaにセッションの状態を問い合わせ、受け入れ済みのパートをスキップします。
4. 各オリジナルについて成功または具体的な失敗が報告されるまで、Lightroomを実行したままにしてください。ローカルのデータを読み取れない場合、空のファイルはアップロードされず、**Could not read the local file (…)**と表示されます。
5. **dosya archive**の集計にある**Archived _ files, skipped _ already in dosya, failed _.**を確認してください。仮想コピーと処理を試みなかった写真は別に報告されます。
6. dosyaでオリジナルの正確なファイル名と保存されたバイト容量を確認してください。サーバーとローカルの容量が異なる場合、完了処理は**Size check failed**として結果を拒否します。

50 MiB以下のファイルは通常、単一アップロードを使います。バッファリングされたLightroomセッションでは、この上限が8 MiBに下がることがあります。それより大きいファイルはマルチパートを使います。同じ名前と容量のオリジナルがすでにある場合はスキップされます。XMPサイドカーファイルは、編集後も容量が変わらないことがあるため、保存済みのSHA-256も一致する場合にのみスキップされます。


<figure class="help-screenshot"><a href="/screenshots/lightroom-integration-overview-2026-10-13.webp"><img src="/screenshots/lightroom-integration-overview-2026-10-13.webp" alt="「中断したLightroomアーカイブのアップロードを再開する」の参照画像。カメラの絞りのイラストがあるLightroom Classic連携のタイトルカード。" width="1200" height="630" loading="lazy" decoding="async" /></a><figcaption>「中断したLightroomアーカイブのアップロードを再開する」の参照画像。カメラの絞りのイラストがあるLightroom Classic連携のタイトルカード。 <a href="/screenshots/lightroom-integration-overview-2026-10-13.webp">原寸のスクリーンショットを開く</a>。</figcaption></figure>

## 結果

互換性のある中断済みマルチパートアップロードは、受け入れ済みのパートを再送せずに続行され、完了後に保存済みセッションが消去されます。変更のない完了済みオリジナルはスキップされ、ローカルの元ファイルは変更されません。集計には選択したすべての写真が反映されます。

期限切れ、失敗、欠落、または一致しないセッションでは、新しいアップロードが始まります。容量制限、認証、バッチを停止する失敗は再実行しても回避できません。再度書き出す前に報告された原因を解消してください。

## 関連ガイド

- [Lightroomの公開を設定する](/integrations/lightroom-configure-publish-service)
- [中断したアップロードを再開する](/uploading/progress-and-states)
