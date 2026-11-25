---
{
  "articleId": "hc-lightroom-publish-network-failure",
  "locale": "ja",
  "revision": 1,
  "title": "Lightroom公開時のネットワーク障害を解決する",
  "summary": "Lightroomの公開がネットワーク障害が3回連続して発生したために停止した後、完了したアップロードを保持し、キュー内の写真だけを安全に再試行します。",
  "category": "integrations",
  "articleSlug": "lightroom-publish-network-failure",
  "status": "published",
  "lastReviewed": "2026-11-08",
  "verification": "2026-10-14にapps/lightroom/dosya.lrdevplugin/DosyaGallery.lua、apps/lightroom/dosya.lrdevplugin/DosyaErrors.lua、apps/lightroom/dosya.lrdevplugin/DosyaUploader.luaと照合しました。本番環境の動作は確認していません。この改訂は公開待ちです。",
  "related": [
    "hc-lightroom-connect-catalog",
    "hc-lightroom-publish-gallery"
  ],
  "keywords": [
    "Lightroom公開 ネットワーク障害",
    "Lightroom接続と公開のトラブルシューティング",
    "dosyaヘルプ",
    "クラウドストレージ連携"
  ],
  "sourceRevision": 5,
  "sourceHash": "9282ff9b5d4aef1bf67d4e0010647f193be3c8ecb82c614ddbfdfbee0bf76478"
}
---
公開処理はネットワークエラーに分類された失敗の連続回数を数えます。アップロードが成功すると回数はリセットされます。ネットワーク障害が3回連続すると、残りの写真すべてで同じ再試行を繰り返さないよう、バッチが停止します。

<figure class="help-screenshot"><a class="workflow-map-link" href="/screenshots/lightroom-publish-network-failure-help-workflow-2026-10-14.webp" data-light-href="/screenshots/lightroom-publish-network-failure-help-workflow-2026-10-14.webp" data-dark-href="/screenshots/lightroom-publish-network-failure-help-workflow-2026-10-14-dark.webp"><picture class="workflow-map"><source data-theme-source="dark" media="not all" srcset="/screenshots/lightroom-publish-network-failure-help-workflow-2026-10-14-dark.webp" type="image/webp" /><img src="/screenshots/lightroom-publish-network-failure-help-workflow-2026-10-14.webp" alt="Lightroom公開時のネットワーク障害を解決する4段階の手順図。公開済み、失敗、未処理の件数と正確な理由を記録します。完了した写真は公開済みのままにし、削除して再追加しないでください。両方の再試行キューで失敗と未処理の写真を確認します。復旧後に再公開し、不安定な場合は並行数を減らします。" width="1200" height="675" loading="lazy" decoding="async" /></picture></a><figcaption>手順図は「公開済み、失敗、未処理の件数と正確な理由を記録します」から始まり、「復旧後に再公開し、不安定な場合は並行数を減らします」で終わります。<a class="workflow-map-full" href="/screenshots/lightroom-publish-network-failure-help-workflow-2026-10-14.webp" data-light-href="/screenshots/lightroom-publish-network-failure-help-workflow-2026-10-14.webp" data-dark-href="/screenshots/lightroom-publish-network-failure-help-workflow-2026-10-14-dark.webp">スクリーンショットを実物大で開く</a>。</figcaption></figure>

## 手順

1. 最終ダイアログを閉じる前に、`Published N, failed N, not attempted N.`と分類された各失敗理由を確認して記録してください。
2. `dosya could not be reached for 3 photos in a row, so the rest were not attempted. Check your connection, then publish again.`を探してください。これはバッチが意図的に停止したことを示します。
3. 完了した写真は公開コレクションに残してください。削除して再追加しないでください。正常に公開されたレンディションにはリモートファイルIDが付いており、公開済みのままです。
4. インターネット、DNS、TLS、またはプロキシへの接続を復旧し、**File → Plug-in Manager → dosya.dev → Check connection**で保存済みのキーが引き続き使えることを確認してください。
5. コレクションを開き直し、**Modified Photos to Re-Publish**と**New Photos to Publish**を確認してください。途中で停止した処理で失敗した写真と未処理の写真は、このキューに残っています。
6. **Publish**をもう一度クリックし、新しい件数を照合してください。不安定な状態が続く場合は、次の試行前に公開サービスの設定で**Uploads at once**の値を1に近づけてください。

**停止の種類。**認証、接続、容量制限、一部のレート制限やサーバーの状態によっては、ネットワーク障害が3回発生するのを待たずにバッチが直ちに停止します。分類されたメッセージを正確に確認してください。容量制限による拒否は再接続しても解決しません。

**冪等性の仕組み。**アップローダーは変わらないリモートIDと冪等性キーを使用します。公開の関連付けにより正しいファイルのバージョンを更新し、ギャラリー登録を復元できるため、レンダリング済みファイルを手動でアップロードするより、Lightroomのキュー内の項目を再試行する方が安全です。

## 期待される結果

完了済みの写真は公開されたままになり、接続が正常になった後はキュー内の処理だけが再開されます。最終処理では、理由が分からないままの失敗項目や未処理項目は残りません。

## 関連ガイド

- [Lightroomを接続する](/integrations/lightroom-connect-catalog)
- [Lightroomギャラリーを公開する](/integrations/lightroom-publish-gallery)
