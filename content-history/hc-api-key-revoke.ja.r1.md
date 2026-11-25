---
{
  "articleId": "hc-api-key-revoke",
  "locale": "ja",
  "revision": 1,
  "title": "APIキーの無効化と交換",
  "summary": "名前とプレフィックスでAPIキーを特定し、状況に応じた安全な順序で交換してから無効化し、古いシークレットが拒否されることを確認します。",
  "category": "developers",
  "articleSlug": "revoke-api-key",
  "status": "published",
  "lastReviewed": "2026-11-08",
  "verification": "2026-10-14にapps/web/src/components/api-keys/api-keys-section.tsx、apps/web/src/components/api-keys/create-key-dialog.tsx、apps/api/src/pages/api/me/api-keys/[id].ts、apps/api/src/lib/api-key-limits.ts、apps/api/src/lib/api-key-auth.ts、apps/api/src/lib/kv-cache.ts、apps/api/src/lib/kv-defer.tsを照合し、ローカルで実装を確認しました。「APIキーの無効化と交換」の本番環境での動作は検証していません。この改訂版は公開待ちです。",
  "related": [
    "hc-api-key",
    "hc-api-key-scopes",
    "hc-suspicious-activity"
  ],
  "keywords": [
    "APIキーの無効化",
    "キーのローテーション",
    "認証情報の交換",
    "漏えいしたトークン",
    "クラウドストレージ"
  ],
  "sourceRevision": 6,
  "sourceHash": "5a31bf75dcd441e7a00a5ba1a6d47d1884c4c4350cc4dc495d7a4d115b54c2ae"
}
---
APIキーを1つ無効化すると、その認証情報が使えなくなります。アカウントのパスワード、ブラウザのセッション、無関係なキーは変わりません。継続性と即時の被害抑制のどちらを優先するかに応じて、交換の順序を選んでください。

<figure class="help-screenshot"><a class="workflow-map-link" href="/screenshots/revoke-api-key-workflow-map-2026-10-14.webp" data-light-href="/screenshots/revoke-api-key-workflow-map-2026-10-14.webp" data-dark-href="/screenshots/revoke-api-key-workflow-map-2026-10-14-dark.webp"><picture class="workflow-map"><source data-theme-source="dark" media="not all" srcset="/screenshots/revoke-api-key-workflow-map-2026-10-14-dark.webp" type="image/webp" /><img src="/screenshots/revoke-api-key-workflow-map-2026-10-14.webp" alt="4つのパネルに、APIキーの照合、交換用キーの準備、取り消せない無効化の開始、5分待ってからの拒否の確認が示されています。" width="1200" height="675" loading="lazy" decoding="async" /></picture></a><figcaption>4つのパネルに、APIキーの照合、交換用キーの準備、取り消せない無効化の開始、5分待ってからの拒否の確認が示されています。<a class="workflow-map-full" href="/screenshots/revoke-api-key-workflow-map-2026-10-14.webp" data-light-href="/screenshots/revoke-api-key-workflow-map-2026-10-14.webp" data-dark-href="/screenshots/revoke-api-key-workflow-map-2026-10-14-dark.webp">スクリーンショットを原寸で開く</a>。</figcaption></figure>

## 手順

1. **プロフィール → API（APIキー）**を開き、クライアントのわかりやすい名前または表示されている`dos_····`プレフィックスで検索し、行を展開してください。操作する前に**権限**、**プロトコル**、**アクセス範囲**、**作成日時**、**有効期限**、**最終使用**を比較してください。
2. キーを使用しているクライアントまたはスケジュール済みジョブを停止してください。WordPress以外のキーの場合は、**重複した設定を作成**を選び、範囲を絞った交換用キーを作成してください。一度だけ表示されるシークレットをコピーし、クライアントを更新して、許可される操作と拒否される操作の両方を確認してから古いキーを無効化してください。`wp_site`の行には**重複した設定を作成**操作がありません。代わりにWordPressプラグインからそのサイトを再接続してください。
3. 漏えいが疑われる場合は、両方のキーを併用する期間を設けず、公開されたキーを先に無効化してください。一時的な停止が発生します。交換用キーには**読み取り専用**、**アップロードのみ**、**フルアクセス**のいずれかを選び、プロトコル、ワークスペースまたはフォルダーのアクセス範囲、IP範囲、利用可能時間、有効期限を設定できます。
4. 該当する行で**招待を取り消す**を選択してください。このボタンはAPIキーを無効化します。**「_name_」を無効化しますか？**で`Anything still using it stops working immediately. This can't be undone.`を確認し、**招待を取り消す**を選択してください。この操作で行は完全に削除されますが、画面で完了が表示された後も、キャッシュされた認可が短時間残ることがあります。
5. **APIキーを無効化しました。**と`Anything still using them will be refused from now on.`を確認してください。dosyaはAPIキーのキャッシュと紐付いたS3アクセスキーのキャッシュの無効化を開始します。別のワーカーアイソレートまたはエッジキャッシュでは、エントリの期限が切れるまでキャッシュされた認可が使われることがあります。
6. 使用を終了したシークレットで無害なリクエストを送り、認証が拒否されるまで確認してください。APIキーのキャッシュの保持期間は最長5分です。その間は古いクライアントを停止したままにし、テスト済みの交換用キーでのみ再開してください。

Freeアカウントで保持できるAPIキーは3件で、ユーザーあたりの絶対上限は20件です。作成後にキーを編集することはできません。`wp_site`キーを無効化すると、そのキーが唯一の認証情報であるため、該当するWordPressサイトも切断されます。

<figure class="help-screenshot"><a href="/screenshots/api-key-listed-2026-10-10.webp"><img src="/screenshots/api-key-listed-2026-10-10.webp" alt="無効化するキーを特定できるよう、名前付きの認証情報と管理操作を表示したdosyaのAPIキー一覧。" width="1160" height="750" loading="lazy" decoding="async" /></a><figcaption>わかりやすい名前を付けると、漏えいしたクライアントや使用を終了したクライアントのキーを正確に無効化できます。<a href="/screenshots/api-key-listed-2026-10-10.webp">スクリーンショットを原寸で開く</a>。</figcaption></figure>

## 期待される結果

古い行が**API（APIキー）**から消え、キャッシュの無効化が始まり、使用を終了したシークレットは5分以内に拒否されます。通常の交換では、交換用キーにはコピーした制限だけが保持され、境界のテストに合格します。緊急時のローテーションでは、拒否を確認するまで古いクライアントを停止したままにします。

**無効化できませんでした。**の場合、結果は不明です。一覧を再読み込みしてください。行が残っている場合はクライアントを停止して再試行してください。行がない場合は、交換用キーを重複して作成せず、古いシークレットをテストしてください。

**交換用キーを作成できない場合。** dosyaが`The free plan allows 3 API keys. Delete one or upgrade for more.`と表示した場合は、未使用のキーを外すか、アップグレードしてください。全体の上限に達した場合は`Maximum of 20 API keys reached`と表示されます。

## 関連ガイド

- [APIキーの作成と管理](/developers/api-key)
- [キーの権限を選ぶ](/developers/api-key-scopes)
- [不審なアクティビティへの対応](/account/suspicious-activity)
