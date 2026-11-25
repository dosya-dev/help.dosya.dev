---
{
  "articleId": "hc-api-key-last-used",
  "locale": "ja",
  "revision": 3,
  "title": "dosya APIキーの最終使用を確認する",
  "summary": "APIキー一覧の最終使用を使用状況を把握するための大まかな手がかりとして使い、使用元のクライアントと照合して、未使用と確認できてから取り消します。",
  "category": "developers",
  "articleSlug": "api-key-last-used",
  "status": "published",
  "lastReviewed": "2026-11-08",
  "verification": "2026-10-15にapps/web/src/components/api-keys/api-keys-section.tsx、apps/web/src/lib/api-keys.ts、apps/api/src/middleware.ts、apps/api/src/pages/webdav/[...path].ts、apps/api/src/pages/s3/[...path].ts、apps/api/src/lib/usage-throttle.ts、apps/api/src/lib/usage-throttle.unit.test.tsを照合してローカルで確認しました。この改訂版では最終使用の表示タイミングを本番環境ではまだ確認していません。",
  "related": [
    "hc-api-key",
    "hc-api-key-scopes"
  ],
  "keywords": [
    "APIキー 最終使用",
    "APIキーの操作",
    "dosyaヘルプ",
    "クラウドストレージAPI"
  ],
  "sourceRevision": 5,
  "sourceHash": "7c97946f6aeb8e9c69e6097af6f57aaeffb802807d6c82ac915f5128ce3ba9a7"
}
---
**最終使用**列は認証情報の管理に役立ちます。使用状況を把握する手がかりですが、反映には時間がかかり、個々のリクエストの監査記録でも、クライアントが廃止された証拠でもありません。

<figure class="help-screenshot"><a class="workflow-map-link" href="/screenshots/api-key-last-used-help-workflow-2026-10-14.webp" data-light-href="/screenshots/api-key-last-used-help-workflow-2026-10-14.webp" data-dark-href="/screenshots/api-key-last-used-help-workflow-2026-10-14-dark.webp"><picture class="workflow-map"><source data-theme-source="dark" media="not all" srcset="/screenshots/api-key-last-used-help-workflow-2026-10-14-dark.webp" type="image/webp" /><img src="/screenshots/api-key-last-used-help-workflow-2026-10-14.webp" alt="4つのパネルに、該当するキーの行の特定、設定の展開、大まかなLast usedの値とクライアントの記録の照合、一定期間使用がないことを確認した後の取り消しが表示されています。" width="1200" height="675" loading="lazy" decoding="async" /></picture></a><figcaption>4つのパネルに、該当するキーの行の特定、設定の展開、大まかなLast usedの値とクライアントの記録の照合、一定期間使用がないことを確認した後の取り消しが表示されています。 <a class="workflow-map-full" href="/screenshots/api-key-last-used-help-workflow-2026-10-14.webp" data-light-href="/screenshots/api-key-last-used-help-workflow-2026-10-14.webp" data-dark-href="/screenshots/api-key-last-used-help-workflow-2026-10-14-dark.webp">スクリーンショットを原寸で開く</a>。</figcaption></figure>

## 一覧に表示される情報

**プロフィール → API（APIキー）**を開いてください。各行に名前、権限、プロトコル、アクセス範囲、最終使用が表示されます。行を展開すると、作成日、有効期限、IP許可リスト、使用可能な時間帯、マスクされたキーのフィンガープリントも表示されます。

`Never`はサーバーに`last_used_at`の値がないことを意味します。最後に記録された使用から90日を超えると、概要にはキーが**90日以上未使用**と表示されます。一度も使われていない認証情報は、代わりに`created_at`を基準に判定されます。

## 手順

1. キーの名前またはマスクされたプレフィックスで検索し、似た名前の認証情報と取り違えないよう、該当する行を展開してください。
2. 権限、プロトコル、アクセス範囲、作成日、有効期限、制限の詳細を、担当者が管理するクライアントの一覧と照合してください。
3. **最終使用**をおおよその日時として確認し、90日間使用されていないことを示す表示があるか確認してください。
4. シークレットを診断情報にコピーせずに、連携側のログとdosya APIキーの分析で、想定される最近の呼び出しを確認してください。
5. まずクライアント側で認証情報を無効化または置き換え、定期実行や使用頻度の低いジョブに合わせた期間、使用がないことを確認してください。
6. 担当者を特定してから**無効化**を選択してください。この操作により、選択したAPIキーが無効になります。元に戻せないことを示す警告を確認し、クライアントで予期しない拒否が起きないか監視してください。

## 値の反映が遅れる理由

REST、SFTP、WebDAV、S3は`last_used_at`をバックグラウンドで可能な範囲で更新します。SFTPは分類済みのゲートウェイリクエストを通じてRESTミドルウェアに到達するため、受け入れられた通信は同じキーフィールドを更新します。書き込みは稼働中の各isolateでキーごとに15分間に最大1回に制限されます。そのため、リクエストが成功しても表示値がすぐに変わるとは限らず、別のisolateはそれぞれの時間枠で書き込みます。

正確なリクエスト履歴が必要な場合は、分析またはアプリケーション側の記録を使用してください。最終使用は確認する候補を探すための情報であり、使用がなかったことの証明にはなりません。

## 期待される結果

長期間使用されていないキーや想定外のキーごとに担当者が特定され、クライアント側の記録を確認できます。取り消した行は、停止が確認された連携または代替の認証情報への移行が完了した連携のものだけになります。

<figure class="help-screenshot"><a href="/screenshots/developer-api-overview-2026-10-13.webp"><img src="/screenshots/developer-api-overview-2026-10-13.webp" alt="「dosya APIキーの最終使用を確認する」の参考画面。Get API KeyとView SDKsのリンクがあるdosya REST APIの概要ページ。" width="1200" height="630" loading="lazy" decoding="async" /></a><figcaption>「dosya APIキーの最終使用を確認する」の参考画面。Get API KeyとView SDKsのリンクがあるdosya REST APIの概要ページ。 <a href="/screenshots/developer-api-overview-2026-10-13.webp">スクリーンショットを原寸で開く</a>。</figcaption></figure>

## 関連ガイド

- [APIキーを作成する](/developers/api-key)
- [キーのスコープを選ぶ](/developers/api-key-scopes)
