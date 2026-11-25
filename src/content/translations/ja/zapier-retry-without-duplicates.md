---
{
  "articleId": "hc-zapier-retry-without-duplicates",
  "locale": "ja",
  "revision": 1,
  "title": "副作用を重複させずにZapを再試行する",
  "summary": "成否が不明なZapierの失敗後にdosyaを確認し、冪等なアップロードの再試行を特定して、重複リンクを作り得る操作の再実行を避けます。",
  "category": "integrations",
  "articleSlug": "zapier-retry-without-duplicates",
  "status": "published",
  "lastReviewed": "2026-11-09",
  "verification": "2026-10-23に50 MiB（52,428,800バイト）の直接アップロード上限を含め、apps/zapier/src/lib/files.js、apps/zapier/src/creates/upload-file.js、apps/zapier/src/creates/create-share-link.js、apps/api/src/pages/api/upload/file.ts、apps/zapier/test/acceptance.dedupe.test.jsでローカルの実装を確認しました。このZapierの再試行の本番動作は試しておらず、この改訂版は公開待ちです。",
  "related": [
    "hc-zapier-connect",
    "hc-zapier-troubleshoot"
  ],
  "keywords": [
    "Zapier 重複させずに再試行",
    "Zapier ワークフローの信頼性",
    "dosyaヘルプ",
    "クラウドストレージ連携"
  ],
  "sourceRevision": 6,
  "sourceHash": "7389457efea6e524489fc92d3ca74412a09edc37ec5a86d98c8b388f00fc3f71"
}
---
Zapierのタスクが失敗しても、dosyaが書き込みを拒否したとは限りません。受け付け後にネットワークが失敗した場合、再実行で冪等でない操作が重複することがあります。安全な判断は個々のdosya操作によって異なります。

<figure class="help-screenshot"><a class="workflow-map-link" href="/screenshots/zapier-retry-without-duplicates-help-workflow-2026-10-14.webp" data-light-href="/screenshots/zapier-retry-without-duplicates-help-workflow-2026-10-14.webp" data-dark-href="/screenshots/zapier-retry-without-duplicates-help-workflow-2026-10-14-dark.webp"><picture class="workflow-map"><source data-theme-source="dark" media="not all" srcset="/screenshots/zapier-retry-without-duplicates-help-workflow-2026-10-14-dark.webp" type="image/webp" /><img src="/screenshots/zapier-retry-without-duplicates-help-workflow-2026-10-14.webp" alt="失敗した実行の記録、既存結果の検索、同一の冪等なアップロード実行の再実行、共有リンクの重複防止を示す4つのパネル。" width="1200" height="675" loading="lazy" decoding="async" /></picture></a><figcaption>失敗した実行の記録、既存結果の検索、同一の冪等なアップロード実行の再実行、共有リンクの重複防止を示す4つのパネル。<a class="workflow-map-full" href="/screenshots/zapier-retry-without-duplicates-help-workflow-2026-10-14.webp" data-light-href="/screenshots/zapier-retry-without-duplicates-help-workflow-2026-10-14.webp" data-dark-href="/screenshots/zapier-retry-without-duplicates-help-workflow-2026-10-14-dark.webp">スクリーンショットを原寸で開く</a>。</figcaption></figure>

## 手順

1. 失敗した実行を開き、実行ID、dosyaのステップ、入力ファイルまたは対象ID、時刻、ステータス、機密情報を除いたエラーを記録してください。まだZap全体を再試行しないでください。
2. 送信先ワークスペースで期待した結果を確認してください。失敗した実行の時間帯において、名前だけでなく安定したファイルID、名前、対象フォルダー、または返された共有URLを照合してください。
3. **Upload File**では同じZap実行の再実行は決定的なUUIDの`Idempotency-Key`によって保護されます。ワンショットアップロードルートは別のバージョンを作らず同じ結果を再取得します。
4. この保証を新しいZap実行や**Create Share Link**に適用しないでください。共有の作成には同等のZap実行の冪等性保護がないため、成否が不明な最初のリクエストですでに有効なリンクが作成されている可能性があります。
5. 結果がすでにある場合は作成を再実行せず、記録したIDまたはURLで後続に進んでください。結果がなく、エラーで拒否が証明できる場合は失敗したステップだけを再試行してください。
6. 復旧後は意図した成果物が1つであることを確認し、余分なものがないか調べてください。意図しない共有リンクは失効させてください。重複ファイルは、後続ステップがそのIDを参照していないことを確認するまで削除しないでください。

直接の**Upload File**操作は50 MiB（52,428,800バイト）までです。大きい入力は**Upload File From URL**の使用を案内して失敗します。容量による拒否は確定しているため安全に修正できますが、書き込み後のタイムアウトでは成否が不明なままです。

<figure class="help-screenshot"><a href="/screenshots/zapier-integration-overview-2026-10-13.webp"><img src="/screenshots/zapier-integration-overview-2026-10-13.webp" alt="副作用を重複させないZapの再試行に関する参考画面。dosyaのZapier連携の概要。" width="1200" height="630" loading="lazy" decoding="async" /></a><figcaption>副作用を重複させないZapの再試行に関する参考画面。dosyaのZapier連携の概要。<a href="/screenshots/zapier-integration-overview-2026-10-13.webp">スクリーンショットを原寸で開く</a>。</figcaption></figure>

## 期待される結果

復旧したワークフローは意図した副作用を1つ生成します。同じ実行のUpload File再試行は冪等性キーを再利用し、成否が不明な共有の作成や新しい実行の書き込みは手動再実行前にdosyaで確認します。

## 関連ガイド

- [dosyaをZapierに接続する](/integrations/zapier)
- [Zapierの問題を解決する](/troubleshooting/zapier)
