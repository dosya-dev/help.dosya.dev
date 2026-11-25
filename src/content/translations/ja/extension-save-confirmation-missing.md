---
{
  "articleId": "hc-extension-save-confirmation-missing",
  "locale": "ja",
  "revision": 1,
  "title": "拡張機能の保存確認が表示されない場合",
  "summary": "通知が届かない場合はRecent savesでキューの状態を確認し、新たにキャプチャーせずに既存の保存行を再試行します。",
  "category": "extension",
  "articleSlug": "extension-save-confirmation-missing",
  "status": "published",
  "lastReviewed": "2026-11-08",
  "verification": "2026-10-14にapps/extension/src/entrypoints/popup/components/RecentSaves.tsx、apps/extension/src/entrypoints/popup/state.ts、apps/extension/src/lib/upload/one-shot.ts、apps/extension/src/lib/queue/runner.ts、apps/extension/src/lib/background/handlers.ts、apps/extension/src/entrypoints/background.tsを基にローカルでソースを確認しました。このガイドの本番環境での動作は確認しておらず、この改訂版は公開待ちです。",
  "related": [
    "hc-extension-reconnect",
    "hc-extension-permissions"
  ],
  "keywords": [
    "拡張機能 保存確認 表示されない",
    "ブラウザ拡張機能 トラブルシューティング",
    "dosya ヘルプ",
    "ブラウザ ファイル アップロード"
  ],
  "sourceRevision": 5,
  "sourceHash": "ebbb33fb36f9995721a42a8a20a3aebc65b8e1add16e0c727d6ddc7b3b14b86d"
}
---
システム通知が表示されなくても、保存が失敗したとは限りません。Safariには拡張機能の通知APIがなく、ほかのブラウザでも通知が抑制されることがあります。その場合もアップロードの記録は**Recent saves**に残ります。

<figure class="help-screenshot"><a class="workflow-map-link" href="/screenshots/extension-save-confirmation-missing-help-workflow-2026-10-14.webp" data-light-href="/screenshots/extension-save-confirmation-missing-help-workflow-2026-10-14.webp" data-dark-href="/screenshots/extension-save-confirmation-missing-help-workflow-2026-10-14-dark.webp"><picture class="workflow-map"><source data-theme-source="dark" media="not all" srcset="/screenshots/extension-save-confirmation-missing-help-workflow-2026-10-14-dark.webp" type="image/webp" /><img src="/screenshots/extension-save-confirmation-missing-help-workflow-2026-10-14.webp" alt="生成された名前を探し、キューの状態を確認し、既存の行を再試行して完了したファイルをIDから開く4つの画面。" width="1200" height="675" loading="lazy" decoding="async" /></picture></a><figcaption>通知がない場合はRecent savesを保存の記録として確認し、ページを再キャプチャーせずに記録済みのアップロードを再試行してください。<a class="workflow-map-full" href="/screenshots/extension-save-confirmation-missing-help-workflow-2026-10-14.webp" data-light-href="/screenshots/extension-save-confirmation-missing-help-workflow-2026-10-14.webp" data-dark-href="/screenshots/extension-save-confirmation-missing-help-workflow-2026-10-14-dark.webp">スクリーンショットを原寸で開く</a>。</figcaption></figure>

## 手順

1. ポップアップを開き、**Recent saves**で自動生成されたファイル名を探します。拡張機能では保存前に名前を指定できません。
2. **Waiting for network**、**Rate limited**、**Finishing an earlier attempt**のいずれかが表示されている間は待ちます。ポップアップのキューの状態は約2秒ごとに更新されます。
3. 行に**Signed out**と表示された場合は、再度サインインしてその行に戻ります。**Capture is gone**と表示された場合、保存されていたデータは利用できず、処理を完了できません。
4. 再試行できるアップロード失敗の行では、**Retry now**を1回選択します。キューの項目は同じ冪等性の識別情報を保ちます。画像のブロックに対する権限の再試行では、元画像を再キャプチャーして失敗した行を置き換えます。ページ上の操作を自分で繰り返すと、常に別の項目が作成されます。
5. 行に完了のチェックが付いたら、行の本体を開きます。`app.dosya.dev/files?view=<fileId>`に直接リンクしています。
6. dosyaでファイルと保存先が正しいことを確認します。OSの**Saved to dosya**通知が表示されない場合は、ポップアップの行を正しい情報源として扱ってください。

<figure class="help-screenshot"><a href="/screenshots/extension-consent-2026-10-10.webp"><img src="/screenshots/extension-consent-2026-10-10.webp" alt="キューがSigned outになり再サインインが必要な場合に使うdosya拡張機能の認可ページ。" width="448" height="554" loading="lazy" decoding="async" /></a><figcaption>サインイン後、失敗した既存の行に戻り、再キャプチャーせずにRetry nowを選択してください。<a href="/screenshots/extension-consent-2026-10-10.webp">スクリーンショットを原寸で開く</a>。</figcaption></figure>

## 完了時の状態

元のキューの行から完了した1件のファイルが開くか、処理を完了できない具体的な理由が表示されます。特にSafariなどで通知が抑制された場合も、不要な2回目のキャプチャーを避けられます。

ポップアップにはローカルの最新10件のみが表示されます。古い記録はこの一覧から消えても、dosyaに残っている場合があります。

## 関連ガイド

- [ブラウザ拡張機能を再接続する](/extension/extension-reconnect)
- [拡張機能の権限を確認する](/extension/extension-permissions)