---
{
  "articleId": "hc-desktop-verify-recovery-restart",
  "locale": "ja",
  "revision": 1,
  "title": "再起動後のデスクトップアプリの復旧を確認する",
  "summary": "dosyaの再起動後、保存されたキューの再開を待ち、アクティビティと問題を確認して、クラウド上の結果か再発したエラーを記録します。",
  "category": "desktop",
  "articleSlug": "desktop-verify-recovery-restart",
  "status": "published",
  "lastReviewed": "2026-11-08",
  "verification": "2026-10-15にapps/desktop/src/main/sync/index.ts、apps/desktop/src/main/sync/index-db.ts、apps/desktop/src/main/sync/ops-queue.test.ts、apps/desktop/src/main/sync/restart-policy.ts、apps/desktop/src/main/sync/remote-client.ts、apps/desktop/src/renderer/pages/SyncPage.tsxのコードをローカルで確認しました。本番環境で復旧を強制していません。",
  "related": [
    "hc-desktop-sync-issues",
    "hc-desktop-problem-report"
  ],
  "keywords": [
    "デスクトップ 再起動 復旧確認",
    "デスクトップの診断と復旧",
    "dosyaヘルプ",
    "デスクトップ クラウドストレージ"
  ],
  "sourceRevision": 5,
  "sourceHash": "6a0665dc1efd8a833f600c23956b87577d2c26d8e94d1866205992db35feb377"
}
---
dosyaは未完了の同期操作をSQLiteに保存します。再起動後、実行中だった操作は保留に戻り、再開できます。ファイルを手動で再試行する前に、キューの処理を待ってください。

<figure class="help-screenshot"><a class="workflow-map-link" href="/screenshots/desktop-verify-recovery-restart-help-workflow-2026-10-14.webp" data-light-href="/screenshots/desktop-verify-recovery-restart-help-workflow-2026-10-14.webp" data-dark-href="/screenshots/desktop-verify-recovery-restart-help-workflow-2026-10-14-dark.webp"><picture class="workflow-map"><source data-theme-source="dark" media="not all" srcset="/screenshots/desktop-verify-recovery-restart-help-workflow-2026-10-14-dark.webp" type="image/webp" /><img src="/screenshots/desktop-verify-recovery-restart-help-workflow-2026-10-14.webp" alt="再起動後の復旧を確認する4つの手順図。保留中の作業を記録し、dosyaを再起動して保存された操作の再開を待ち、結果または再発したエラーを確認します。" width="1200" height="675" loading="lazy" decoding="async" /></picture></a><figcaption>アクティビティ、問題、クラウド上の具体的な結果を確認して、再起動後の復旧成功と繰り返し発生する失敗を区別してください。<a class="workflow-map-full" href="/screenshots/desktop-verify-recovery-restart-help-workflow-2026-10-14.webp" data-light-href="/screenshots/desktop-verify-recovery-restart-help-workflow-2026-10-14.webp" data-dark-href="/screenshots/desktop-verify-recovery-restart-help-workflow-2026-10-14-dark.webp">スクリーンショットを原寸で開く</a>。</figcaption></figure>

## 始める前に

対象のペア、パス、ステータス、タイムスタンプ、秘密情報を含まないエラーを記録してください。再起動中は同じローカルファイルを編集しないでください。手動で重複する変更を加えると、保存された操作が復旧したか分かりにくくなります。

## 手順

1. dosyaを閉じる前に、**同期**で現在の**アクティビティ**の項目と**N件のファイルが未同期です。**に表示された行を記録してください。
2. アプリを1回再起動して同期を開き直し、別の操作をする前に**保留中の操作N件を再開中…**を確認してください。
3. デスクトップの同期キューの処理とマルチパートのステータス確認が実行されるまで待ってください。同じパスへの重複アップロードは作成しないでください。
4. 行が残っている場合は、各行の**再試行します**または**再試行しません**の状態を確認して原因を解消し、ペアの**再試行**で一覧のエラーをすべて再試行してください。
5. 記録された失敗の再試行ではなく、ペアの新しいスキャンが必要な場合は**今すぐ同期**を使用してください。
6. クラウドのパス、バージョン、ファイル容量を確認するか、再発した同じエラーを新しいタイムスタンプとともに記録してください。

<figure class="help-screenshot"><a href="/screenshots/desktop-sync-activity-verified-2026-10-11.webp"><img src="/screenshots/desktop-sync-activity-verified-2026-10-11.webp" alt="「再起動後のデスクトップアプリの復旧を確認する」の参考画面。転送状態を示す確認済みのdosyaデスクトップ同期アクティビティ。" width="1100" height="800" loading="lazy" decoding="async" /></a><figcaption>「再起動後のデスクトップアプリの復旧を確認する」の参考画面。転送状態を示す確認済みのdosyaデスクトップ同期アクティビティ。<a href="/screenshots/desktop-sync-activity-verified-2026-10-11.webp">スクリーンショットを原寸で開く</a>。</figcaption></figure>

完了した操作の記録は7日間保持されます。失敗または保留中の作業は、完了記録の定期削除では削除されません。マルチパートアップロードではリモートの状態を照会し、ファイル全体を最初からやり直さず、未完了のパートを続行できます。

レンダラーがエンジンに接続できない場合、**同期のステータスを読み取れませんでした。**と**「dosya」は同期エンジンにアクセスできませんでした。「dosya」を再起動してみてください。**が表示され、**再試行**を選択できます。エンジンは1回目のクラッシュ後すぐに再起動します。60秒以内に2回目が起きると1秒待ち、3回目で停止します。正常な状態が60秒続くと、この段階はリセットされます。

## 確認できる結果

保存された操作が完了し、クラウド上の受領情報が目的のファイルと一致するか、診断に必要な情報とともに同じエラーが再発します。対応するクラウド上の結果がないまま問題が消えても、成功の証明にはなりません。

クラッシュが繰り返されてエンジンが停止した場合は、再試行を繰り返さず、アプリを再起動して記録した情報を問題レポート用に保存してください。

## 関連ガイド

- [デスクトップ同期の問題を解決する](/desktop/sync-issues)
- [デスクトップの問題レポートを作成する](/desktop/desktop-problem-report)
