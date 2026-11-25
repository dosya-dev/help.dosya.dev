---
{
  "articleId": "hc-version-restore-test",
  "locale": "ja",
  "revision": 1,
  "title": "安全に確認しながら以前のバージョンを復元する",
  "summary": "以前のバイトデータを追加専用の新しいバージョンとして復元し、権限とロックを確認して最新の内容を検証し、保持期間内に必要な作業を保護します。",
  "category": "files",
  "articleSlug": "version-restore-test",
  "status": "published",
  "lastReviewed": "2026-11-08",
  "verification": "2026-10-14にapps/web/src/components/file-viewer.tsx、apps/web/src/pages/files.tsx、apps/api/src/pages/api/files/[id]/versions.ts、apps/api/src/pages/api/files/[id]/versions/restore.tsを確認しました。本番環境の動作は照会しておらず、この改訂版は公開待ちです。2026-10-23の限定的な実装確認では、apps/api/src/pages/api/files/[id]/versions/restore.tsで追加専用の復元、apps/api/src/pages/api/internal/files/trim-versions.tsで継続的な保持期間と件数による削除を確認し、復旧の条件を実際の保持状況に合わせました。元の記事全体の確認日は維持し、本番環境での操作は行っていません。",
  "related": [
    "hc-version-history",
    "hc-file-details"
  ],
  "keywords": [
    "バージョン復元の確認",
    "バージョン履歴の操作",
    "dosyaヘルプ",
    "クラウドストレージ"
  ],
  "sourceRevision": 6,
  "sourceHash": "285e9e48b1edcfc594b203ea0cd86019fa808fa6348cfaa45e41323398126ef9"
}
---
復元しても履歴は巻き戻されたり消去されたりしません。dosyaは古いオブジェクトがまだ存在することを確認し、そのバイトデータを参照する新しいバージョンを作成して、その行を最新として扱います。

<figure class="help-screenshot"><a class="workflow-map-link" href="/screenshots/version-restore-test-workflow-map-2026-10-14.webp" data-light-href="/screenshots/version-restore-test-workflow-map-2026-10-14.webp" data-dark-href="/screenshots/version-restore-test-workflow-map-2026-10-14-dark.webp"><picture class="workflow-map"><source data-theme-source="dark" media="not all" srcset="/screenshots/version-restore-test-workflow-map-2026-10-14-dark.webp" type="image/webp" /><img src="/screenshots/version-restore-test-workflow-map-2026-10-14.webp" alt="以前の行をプレビューし、Restoreを選び、通知を待って新しいLatestを確認する4段階のテーマ対応図。" width="1200" height="675" loading="lazy" decoding="async" /></picture></a><figcaption>破壊的に巻き戻すのではなく、追加専用の復元を行う手順を示しています。<a class="workflow-map-full" href="/screenshots/version-restore-test-workflow-map-2026-10-14.webp" data-light-href="/screenshots/version-restore-test-workflow-map-2026-10-14.webp" data-dark-href="/screenshots/version-restore-test-workflow-map-2026-10-14-dark.webp">スクリーンショットを原寸で開く</a>。</figcaption></figure>

## 手順

1. **バージョン**を開き、候補の版をプレビューしてください。現在のバージョンにする前に番号、容量、日時、内容を記録してください。
2. 復元前に現在の最新バージョンから必要な作業を保存してください。復元が成功すると現在の内容が変わります。以前のバイトデータはプランの保持期間とワークスペースのバージョン数の上限内で保持されている間だけ復旧できます。
3. 条件を確認してください。`upload_files`が必要です。また、ファイル自体にいかなるロックモードもなく、自分に対して非表示でなく、フォルダーのアクセス範囲内にあり、ロックされたWordPressバックアップに属していない必要があります。
4. 以前の行で**復元**を選択してください。リクエスト中はボタンが無効になり、成功すると**元に戻しました。 — バージョンNに復元しました。**と表示されます。
5. バージョン一覧の再読み込みを待ってください。復元されたバイトデータが新しい番号の先頭行に表示され、**最新**が付きます。必要な古い行がまだ利用できることを確認してください。保持期間とバージョン数の制限は引き続き適用されます。
6. プレビューを開き直すか更新してファイルをテストしてください。復元元の版と容量と内容を比較し、検証に失敗した場合は必要な内容を保持するか、別のバージョンをもう一度復元してください。

<figure class="help-screenshot"><a href="/screenshots/file-versions-2026-10-10.webp"><img src="/screenshots/file-versions-2026-10-10.webp" alt="v3 Latestの下にあるv2とv1のRestore操作を示すバージョンのインスペクタ。" width="400" height="560" loading="lazy" decoding="async" /></a><figcaption>以前の行の復元操作によって新しい先頭バージョンが作成されます。古い行がその場で最新に変わるわけではありません。<a href="/screenshots/file-versions-2026-10-10.webp">スクリーンショットを原寸で開く</a>。</figcaption></figure>

**実際のエラー。** APIは`Cannot restore versions on a locked file`、`You don't have permission to modify files`、`Version not found`、`Version data no longer exists in storage`を返す場合があります。復元は現在の容量と更新メタデータも変更し、バージョン復元のアクティビティと通知を発行します。

## 期待される結果

新しい最大のバージョン番号が最新となり、選択した以前のバイトデータが提供されます。復元は履歴を巻き戻さず新しい行を作成します。以前のバージョンに戻れるのは、そのバージョンが保持されている間だけです。

## 関連ガイド

- [バージョンのインスペクタを理解する](/files/version-history)
- [復元後のファイルの詳細を確認する](/files/file-details)
