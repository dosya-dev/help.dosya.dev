---
{
  "articleId": "hc-desktop-sync-invalid-name",
  "locale": "ja",
  "revision": 1,
  "title": "デスクトップ同期の無効な名前のエラーを解決する",
  "summary": "デスクトップ同期の正確なエラーから名前の変更が必要か判断し、対象項目を再試行して、修正したパスがクラウドに反映されたことを確認します。",
  "category": "desktop",
  "articleSlug": "desktop-sync-invalid-name",
  "status": "published",
  "lastReviewed": "2026-11-08",
  "verification": "2026-10-15にapps/desktop/src/main/sync/index.ts、apps/desktop/src/renderer/pages/SyncPage.tsx、apps/api/src/pages/api/upload/init.ts、apps/api/src/pages/api/sync/commit.ts、apps/api/src/lib/entity-name.ts、apps/api/src/lib/validation-policy.generated.tsと照合してローカルでコードを確認しました。本番環境で無効な名前の処理は再実行していません。",
  "related": [
    "hc-desktop-sync-issues",
    "hc-desktop-sync-conflicts"
  ],
  "keywords": [
    "デスクトップ同期 無効な名前",
    "デスクトップ同期 失敗の詳細",
    "dosyaヘルプ",
    "デスクトップのクラウドストレージ"
  ],
  "sourceRevision": 6,
  "sourceHash": "1593ca1d3e90265e18e0c668f2da80557da33bda9f6b934a147ec7747f23be81"
}
---
珍しい名前が必ずしも無効とは限りません。アップロードサービスは一部の文字を変換し、OSごとにローカルのルールも異なるため、名前を変更する前に**問題**の正確なメッセージを確認してください。

<figure class="help-screenshot"><a class="workflow-map-link" href="/screenshots/desktop-sync-invalid-name-help-workflow-2026-10-14.webp" data-light-href="/screenshots/desktop-sync-invalid-name-help-workflow-2026-10-14.webp" data-dark-href="/screenshots/desktop-sync-invalid-name-help-workflow-2026-10-14-dark.webp"><picture class="workflow-map"><source data-theme-source="dark" media="not all" srcset="/screenshots/desktop-sync-invalid-name-help-workflow-2026-10-14-dark.webp" type="image/webp" /><img src="/screenshots/desktop-sync-invalid-name-help-workflow-2026-10-14.webp" alt="無効な名前の問題を解決する4段階の手順図。失敗した項目を探し、255文字を超える名前を短くし、ペア単位のRetryを使って、クラウドの結果を確認します。" width="1200" height="675" loading="lazy" decoding="async" /></picture></a><figcaption>記録された名前のエラーを修正し、一覧の失敗項目をすべて再試行できる状態にしてから、ペア単位のRetryを使ってこのパスを確認してください。<a class="workflow-map-full" href="/screenshots/desktop-sync-invalid-name-help-workflow-2026-10-14.webp" data-light-href="/screenshots/desktop-sync-invalid-name-help-workflow-2026-10-14.webp" data-dark-href="/screenshots/desktop-sync-invalid-name-help-workflow-2026-10-14-dark.webp">スクリーンショットを原寸大で開く</a>。</figcaption></figure>

## 始める前に

**同期**を開き、**N files not synced**の表示を展開してください。展開された一覧のタイトルは**N files could not be synced**で、パス、サーバーまたはOSのエラー、**再試行します**または**再試行しません**の状態が表示されます。別のアプリが使用するパスの名前を変更する前にコピーを保管してください。

dosyaの直接アップロード用エンドポイントは、前後の空白を取り除き、`/`と`\`を`_`に置き換え、制御文字を取り除きます。名前全体が`.`または`..`の場合は`_`に変更します。変換後に名前が空になると**file_name is required**が返されます。255文字を超える名前には**Name too long (max 255)**が返されます。`<`、`>`、二重引用符、アポストロフィなどの文字は、このサーバーのルールですべて拒否されるわけではありません。

## 手順

1. ペアの失敗ファイル一覧を展開し、同期されなかった項目を探してください。**再試行**はそのペアの一覧にあるすべてのエラーに作用します。
2. 名前の変更が必要か判断する前に、完全なパスと正確なエラー文をコピーしてください。
3. メッセージが**Name too long (max 255)**の場合は、必要な拡張子を残して最後の名前を255文字以下に短くしてください。
4. ローカルファイルシステムに拒否された場合は、OSのエラーが示す文字またはパス形式だけを取り除き、修正後の名前がフォルダー内で重複しないようにしてください。
5. 一覧のすべてのエラーを再試行できる状態にしてからペアに戻り、**再試行**を1回選択してください。**クリア**は記録された問題を消すだけなので使用しないでください。
6. 転送後に行が消えたことを確認し、修正後のクラウドパスとファイルサイズを確認し、内容が読めることを確認してください。

失敗した項目は通常最大5回再試行された後、記録上**再試行しません**と表示されます。一般的な互換性リストを基に多くのファイル名を変更すると、不要な変更や名前の競合が生じる可能性があります。まず代表的なパスを1つ修正してください。

## 期待される結果

修正した項目が意図した重複のない名前でアップロードされ、失敗ファイル一覧に表示されなくなります。ローカルの元ファイルは新しい名前で引き続き利用でき、無関係なファイルは変更されません。

名前を変更しても失敗する場合は、新しい正確なエラーを記録してください。区切り文字はすでに変換されている可能性があります。一方、権限、名前の競合、パスの長さ、ファイルのロックによる失敗には別の対処が必要です。

## 関連ガイド

- [同期の問題を診断する](/desktop/sync-issues)
- [競合を解決する](/desktop/sync-conflicts)
