---
{
  "articleId": "hc-trash-retention",
  "locale": "ja",
  "revision": 1,
  "title": "ゴミ箱の自動保持期間を理解する",
  "summary": "無料プランと有料プランのクラウド上のゴミ箱が毎日の完全消去の対象となる時期、プラン変更とストレージへの影響、復元可能な期間を確認します。",
  "category": "files",
  "articleSlug": "trash-retention",
  "status": "published",
  "lastReviewed": "2026-11-08",
  "verification": "2026-10-14にapps/api/src/pages/api/internal/files/purge-trash.ts、apps/api/src/pages/api/internal/files/purge-trash.unit.test.ts、apps/api/src/lib/plans.ts、apps/api/src/lib/files/purge.ts、apps/cron/src/index.ts、apps/cron/wrangler.jsonc、apps/web/src/pages/files.tsx、apps/api/src/pages/api/files/[id]/index.ts、apps/api/src/pages/api/folders/[id]/index.tsの実装を確認しました。オーナーの実効プランに基づく7日と30日の期間、毎日の件数を制限したクリーンアップ、復元との競合の確認、空フォルダーの末端からの削除、容量枠の動作、手動の取り消せない消去、復元の制限を確認しました。ローカルの実装とテストのみを確認し、本番環境の定期処理は観測していません。",
  "related": [
    "hc-restore-deleted",
    "hc-permanent-delete"
  ],
  "keywords": [
    "ゴミ箱の保持期間",
    "ゴミ箱と復元",
    "dosyaヘルプ",
    "クラウドストレージ"
  ],
  "sourceRevision": 6,
  "sourceHash": "16a481ec0ee6894eda964c30d30bc98b50d622af3e8cdc8bac3526d10b8c726e"
}
---
dosyaはワークスペースのオーナーの実効プランに応じて古いゴミ箱の項目を自動的に消去します。無料プランでは7日、有料プランでは30日です。期間は各項目の`deleted_at`の時刻から始まります。完全消去後は復元できなくなり、アーカイブとして保持されるわけではありません。

<figure class="help-screenshot"><a class="workflow-map-link" href="/screenshots/trash-retention-workflow-map-2026-10-14.webp" data-light-href="/screenshots/trash-retention-workflow-map-2026-10-14.webp" data-dark-href="/screenshots/trash-retention-workflow-map-2026-10-14-dark.webp"><picture class="workflow-map"><source data-theme-source="dark" media="not all" srcset="/screenshots/trash-retention-workflow-map-2026-10-14-dark.webp" type="image/webp" /><img src="/screenshots/trash-retention-workflow-map-2026-10-14.webp" alt="無料プランの7日と有料プランの30日での対象化、毎日の消去処理、復元可能期間の終了を示すゴミ箱の保持期間の図。" width="1200" height="675" loading="lazy" decoding="async" /></picture></a><figcaption>オーナーの実効プランと記録された削除時刻から対象となる時期を見積もり、毎日のクリーンアップによって完全に削除される前に復元してください。<a class="workflow-map-full" href="/screenshots/trash-retention-workflow-map-2026-10-14.webp" data-light-href="/screenshots/trash-retention-workflow-map-2026-10-14.webp" data-dark-href="/screenshots/trash-retention-workflow-map-2026-10-14-dark.webp">スクリーンショットを原寸で開く</a>。</figcaption></figure>

## 手順

1. 正しいワークスペースで**ファイル → 削除済み**を開いてください。サイドバーの項目には**自分のファイルを削除**または**任意のファイルを削除**が必要です。
2. リスト表示にして**削除済み**の日付を探してください。相対的な表示では十分な精度が得られない場合は、**列**で**正確な日付**を有効にしてください。
3. サブスクリプションの状態と猶予期間を含め、ワークスペースのオーナーの実効プランを確認してください。有料の利用資格が現在有効なら30日、無料プランと判定されるオーナーなら7日です。
4. 記録された削除時刻から数えてください。サーバーは該当する期限より古い行を選択するため、暦日の始まりではなく7日または30日の全期間が過ぎてから項目が対象になります。
5. 必要なものは対象になる前に復元してください。ファイルまたはゴミ箱のルートフォルダーの**復元**を選択してください。ゴミ箱でもバイトデータは使用量に含まれ続けるため、復元してもストレージ使用量は変わりません。
6. すぐに容量を解放する必要があり、データが不要な場合は**完全に削除**を選び、確認内容を読み、独立したコピーがある場合にのみ進んでください。手動消去によって自動処理の期間より早く復元できなくなる場合があります。

<figure class="help-screenshot"><a href="/screenshots/deleted-items-2026-10-12.webp"><img src="/screenshots/deleted-items-2026-10-12.webp" alt="プランに基づく消去の対象になる前に、ゴミ箱の項目の削除時刻を確認するdosyaの削除済み画面。" width="1440" height="1000" loading="lazy" decoding="async" /></a><figcaption>保持期間は削除時刻から数えます。ファイルの更新、アップロード、最後の閲覧時刻は消去期限を決めません。<a href="/screenshots/deleted-items-2026-10-12.webp">スクリーンショットを原寸で開く</a>。</figcaption></figure>

本番環境のスケジューラーは毎日ゴミ箱のクリーンアップを実行します。対象となっても正確な時刻での削除は保証されません。処理は件数を制限したバッチで行われ、失敗した作業は後の実行で再試行され、処理待ちが残る場合があります。プランの期間を安全に復元できる最終期限として扱い、それ以降の猶予が保証されるとは考えないでください。

プランはクリーンアップの実行時に判定されます。キャンセル後も認められた猶予期間内なら実効プランは有料のままです。オーナーが実効上無料プランになると、有料契約中に削除された項目でも、すでに7日を超えていれば次の実行で対象となる場合があります。アップグレードするとまだ消去されていない行には30日の期間が適用されることがありますが、すでに削除されたオブジェクトは復旧できません。

ファイルは消去の直前に再確認されます。復元が先に完了して行がゴミ箱になくなった場合、クリーンアップはその行をスキップします。完全消去は共通の消去処理を通じてファイルデータ、保持されたバージョン、関連メタデータを削除し、ワークスペースのストレージ使用量を減らします。復元可能な削除時に無効化された共有リンクを再作成することはできません。

フォルダーは中身がなくなってから削除されます。自動処理は対象の空の末端から先に削除するため、深いゴミ箱の階層は連続する日次処理で消える場合があります。メンバーの割り当てルートとして使用されるフォルダーは、アクセス範囲を通知なく変更しないよう意図的に保持されます。対象のフォルダーが最終的に消去されると、そのフォルダーに制限されたAPIキーも削除されます。

現在の削除済みページのバナーには、ゴミ箱の項目がストレージを使い続けると表示されます。ワークスペースがいっぱいの場合、保持期間を待っても消去が実際に成功するまで容量枠は使われたままです。より早く容量を解放するには、ユーザー自身で完全削除できます。

## 期待される結果

無料プランのオーナーのゴミ箱は7日後、有料プランのオーナーのゴミ箱は30日後に対象となり、毎日の件数を制限した処理が期限を過ぎたコンテンツを完全に削除します。消去前は権限のあるメンバーが容量を二重に消費せずに項目を復元できます。

## 関連ガイド

- [削除済み項目を復元する](/files/restore-deleted)
- [ファイルを完全に削除する](/files/permanently-delete-files)
