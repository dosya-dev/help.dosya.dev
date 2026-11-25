---
{
  "articleId": "hc-rotate-protocol-key",
  "locale": "ja",
  "revision": 1,
  "title": "プロトコル認証情報を安全にローテーション",
  "summary": "プロトコルキーの制限を複製し、交換用シークレットを使用予定の接続先でテストして、すべてのクライアントを移行し、古いキーを安全に無効化します。",
  "category": "integrations",
  "articleSlug": "rotate-protocol-key",
  "status": "published",
  "lastReviewed": "2026-11-08",
  "verification": "2026-10-14にリリース済みの実装`apps/web/src/components/api-keys/api-keys-section.tsx`、`apps/web/src/components/api-keys/create-key-dialog.tsx`、`apps/web/src/lib/api-keys.ts`、`apps/api/src/pages/api/me/api-keys/[id].ts`と照合し、「プロトコル認証情報を安全にローテーション」をローカルで確認しました。本番画面は引き続き`apps/web/src/router.tsx`と対応するAPIハンドラーを経由します。未リリースの動作は記載していません。無効化キャッシュに関する限定的な修正を2026-10-22にapps/api/src/pages/api/me/api-keys/[id].ts、apps/api/src/lib/api-key-auth.ts、apps/api/src/lib/kv-cache.tsとAPIキーおよびキャッシュの対象テストで実装確認しました。記事全体のlastReviewed日は変わっていません。本番の認証情報は使用していません。",
  "related": [
    "hc-webdav-connect",
    "hc-api-key-protocols"
  ],
  "keywords": [
    "プロトコルキーのローテーション",
    "プロトコルクライアントの手順",
    "dosyaヘルプ",
    "クラウドストレージ"
  ],
  "sourceRevision": 7,
  "sourceHash": "4ad775b6aebc804d87d2796d7d8ade0afc2a386dfd52f26a2890d9063b0efad5"
}
---
dosyaのAPIキーは編集できません。ローテーションでは**重複した設定を作成**で別のキーを作成し、管理されたプロトコルテストとクライアントの移行を行ってから、使用を終了するキーの行で**招待を取り消す**を選択してAPIキーを無効化します。この操作は元に戻せません。

<figure class="help-screenshot"><a class="workflow-map-link" href="/screenshots/rotate-protocol-key-workflow-map-2026-10-14.webp" data-light-href="/screenshots/rotate-protocol-key-workflow-map-2026-10-14.webp" data-dark-href="/screenshots/rotate-protocol-key-workflow-map-2026-10-14-dark.webp"><picture class="workflow-map"><source data-theme-source="dark" media="not all" srcset="/screenshots/rotate-protocol-key-workflow-map-2026-10-14-dark.webp" type="image/webp" /><img src="/screenshots/rotate-protocol-key-workflow-map-2026-10-14.webp" alt="プロトコル認証情報を安全にローテーションする4段階の手順図。制限を確認して古いキーを複製し、必要なプロトコルの境界を保持します。閉じる前に交換用シークレットをコピーし、クライアントの安全な保管場所に保存します。すべてのクライアントを新しい認証情報に移行し、スコープに合った読み取りまたは書き込みを再テストします。移行を確認後に古いキーを無効化し、使用を終了した認証情報が拒否されることを確認します。" width="1200" height="675" loading="lazy" decoding="async" /></picture></a><figcaption>この図は、制限を確認して古いキーを複製し必要なプロトコルの境界を保持するところから、閉じる前に交換用シークレットをコピーしてクライアントの安全な保管場所に保存し、すべてのクライアントを新しい認証情報に移行してスコープに合った読み取りまたは書き込みを再テストし、移行を確認後に古いキーを無効化して使用を終了した認証情報が拒否されることを確認するまでの手順を示しています。<a class="workflow-map-full" href="/screenshots/rotate-protocol-key-workflow-map-2026-10-14.webp" data-light-href="/screenshots/rotate-protocol-key-workflow-map-2026-10-14.webp" data-dark-href="/screenshots/rotate-protocol-key-workflow-map-2026-10-14-dark.webp">スクリーンショットを原寸で開く</a>。</figcaption></figure>

## 始める前に

古いキーを使用するすべてのクライアントを洗い出し、REST、WebDAV、SFTPで`dos_…`シークレットを使って認証するか、別のS3アクセスキーのペアを使うかを確認してください。新しいキーのダイアログでは、スコープ、プロトコル、ワークスペースまたはフォルダーのアクセス範囲、IP範囲、利用可能時間を保持できます。使用量の制限は空欄に戻り、有効期限は**有効期限なし**に戻るため、手動で確認してください。

各APIキーのシークレットは一度だけ表示されます。S3ではさらに、21文字の`DOSYA…`アクセスキーIDと、一度だけ表示される40文字のシークレットが作成されます。

## 手順

1. **プロフィール → API（APIキー）**を開き、古い行を展開して、表示される制限と**最終使用**の値を記録し、**重複した設定を作成**を選択してください。
2. 交換用キーに区別できる名前を付け、**何ができますか？**と**制限と有効期限**の各項目を確認して、**キーを生成**を選択してください。
3. 一度だけ表示されるシークレットをクライアントの保護された認証情報ストアにコピーしてください。S3の場合は新しい行で**有効化**を選び、**S3認証情報**の両方の値を保存してください。
4. 使用予定のワークスペース、フォルダー、プロトコル、アドレス、時間帯で、新しいキーに許可された読み取りまたは書き込みをテストしてください。
5. すべてのスケジュール済みジョブと対話型クライアントを更新し、交換用の認証情報だけを設定した状態でテストを繰り返してください。
6. 古い行を開き、**招待を取り消す**を選択して、**Anything still using it stops working immediately. This can’t be undone.**を読んでください。移行の証拠がすべてそろってから確定してください。

<figure class="help-screenshot"><a href="/screenshots/webdav-cyberduck-connection-2026-10-11.webp"><img src="/screenshots/webdav-cyberduck-connection-2026-10-11.webp" alt="「プロトコル認証情報を安全にローテーション」の参考画面。dosyaのWebDAVエンドポイント用に設定されたCyberduck接続。" width="1040" height="750" loading="lazy" decoding="async" /></a><figcaption>「プロトコル認証情報を安全にローテーション」の参考画面。dosyaのWebDAVエンドポイント用に設定されたCyberduck接続。<a href="/screenshots/webdav-cyberduck-connection-2026-10-11.webp">スクリーンショットを原寸で開く</a>。</figcaption></figure>

## 期待される結果

交換用キーは意図した範囲内で認証され、すべてのクライアントが移行され、古いAPIキーが削除されます。古いキーを削除すると、そのAPIキーのキャッシュと紐付いたS3認証情報のキャッシュの両方の無効化が始まります。別のワーカーアイソレートやエッジキャッシュでは、画面の確認後も認可が短時間残ることがあります。APIキーのキャッシュTTLは5分です。画面の完了表示を証拠とせず、使用を終了した認証情報で無害なリクエストを送り、認証が拒否されるまで確認してください。

**キーを生成**が拒否される場合、アカウントが上限に達している可能性があります。一般的な上限は20件で、無料プランのフェアユースでは3件です。無関係な古いキーを無効化する場合は、使われていないことを確認してから実行してください。

## 関連ガイド

- [WebDAVで接続](/integrations/webdav)
- [プロトコルアクセスの制限](/developers/api-key-protocols)
