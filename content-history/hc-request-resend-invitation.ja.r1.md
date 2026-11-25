---
{
  "articleId": "hc-request-resend-invitation",
  "locale": "ja",
  "revision": 1,
  "title": "届かなかったファイルリクエストの招待に対処する",
  "summary": "保留中のファイルリクエストの招待を再送し、送信時刻を確認します。リマインダーの配信と、メールボックスやアドレスの問題を切り分けます。",
  "category": "sharing",
  "articleSlug": "request-resend-invitation",
  "status": "published",
  "lastReviewed": "2026-11-08",
  "verification": "2026-10-14に現在のコードの動作をローカルで確認しました。本番環境へのデプロイは未確認です。参照：apps/web/src/pages/file-requests.tsx、apps/api/src/pages/api/file-requests/[id]/resend.ts、apps/api/src/pages/api/file-requests/[id]/recipients.ts。リマインダーのタイムスタンプと例外の動作は、2026-10-22にapps/api/src/lib/email/send.ts、apps/api/src/pages/api/file-requests/[id]/resend.ts、apps/api/src/pages/api/file-requests/[id]/resend.repo.unit.test.ts、apps/api/src/lib/email/send.unit.test.ts、apps/api/src/lib/email/send.retry.unit.test.tsのコードで確認しました。送信が抑止された場合や送信失敗が処理された場合も、送信処理が完了してからsent_atが記録されることがあります。この記録はプロバイダーによる受け付けや受信トレイへの配信を証明しません。",
  "related": [
    "hc-file-request",
    "hc-request-manage"
  ],
  "keywords": [
    "リクエスト 招待 再送",
    "ファイルリクエストのオーナー操作",
    "dosyaヘルプ",
    "ファイル共有"
  ],
  "sourceRevision": 7,
  "sourceHash": "beb70c9be9206cca1491426ff62482b792efd5d24e31eec64f6f808d07812286"
}
---
**再送信**は、ステータスが**保留中**の宛先にのみ使ってください。リマインダーが正常に送信されても、リクエストと宛先固有のURLは同じままで、重複するリクエストは作成されません。

<figure class="help-screenshot"><a class="workflow-map-link" href="/screenshots/request-resend-invitation-help-workflow-2026-10-14.webp" data-light-href="/screenshots/request-resend-invitation-help-workflow-2026-10-14.webp" data-dark-href="/screenshots/request-resend-invitation-help-workflow-2026-10-14-dark.webp"><picture class="workflow-map"><source data-theme-source="dark" media="not all" srcset="/screenshots/request-resend-invitation-help-workflow-2026-10-14-dark.webp" type="image/webp" /><img src="/screenshots/request-resend-invitation-help-workflow-2026-10-14.webp" alt="宛先を開き、保留中のアドレスを探し、既存の招待を再送して、送信時刻とメールボックスへの配信を確認する4段階の手順図。" width="1200" height="675" loading="lazy" decoding="async" /></picture></a><figcaption>保留中の招待だけを再送し、更新されたdosyaの送信記録と宛先の最新メッセージの両方を確認します。<a class="workflow-map-full" href="/screenshots/request-resend-invitation-help-workflow-2026-10-14.webp" data-light-href="/screenshots/request-resend-invitation-help-workflow-2026-10-14.webp" data-dark-href="/screenshots/request-resend-invitation-help-workflow-2026-10-14-dark.webp">スクリーンショットを原寸大で開く</a>。</figcaption></figure>

## 手順

1. Webアプリで**ファイルリクエスト**を開き、有効なリクエストを特定して**宛先**を選択してください。宛先の削除に使われる共有管理の権限とフォルダー範囲のルールが同じように適用されます。
2. 対象のメールアドレスの行を探してください。**再送信**が表示されるのは状態が**保留中**の間だけです。**アップロード済み**と表示された行では、この操作はできません。
3. 再送前にアドレスが正しいことを確認してください。間違っている場合は行を削除し、**メールアドレスを追加…**と**追加して送信**を使ってください。重複するアドレスには**This email is already a recipient**が返されます。
4. 1つのアドレスには**再送信**を選択し、保留中のすべてのアドレスに順番に送信を試みるには**すべて再送信**を選択してください。リマインダーには同じ宛先固有のリクエストURLと現在の有効期限が含まれます。
5. **宛先**を開き直し、行に**送信済み**と最近の経過時間が表示されることを確認してください。サーバーはメール送信処理の完了後にタイムスタンプを書き込みます。送信が抑止されたアドレスや、プロバイダーまたはネットワークの失敗が処理された場合も含まれます。この記録はプロバイダーによる受け付けや受信トレイへの配信を証明しません。
6. 宛先の人に迷惑メールを確認し、最新のメッセージを開いてもらってください。**すべて再送信**が成功を報告した場合も、各行と受信トレイを確認してください。現在の一括操作は送信に失敗しても続行し、通知には試行した件数が表示されます。

<figure class="help-screenshot"><a href="/screenshots/file-request-overview-2026-10-13.webp"><img src="/screenshots/file-request-overview-2026-10-13.webp" alt="有効なリクエストの宛先ダイアログが開いているファイルリクエストの一覧画面。" width="1200" height="630" loading="lazy" decoding="async" /></a><figcaption>一覧から**Recipients**を開きます。保留中の行では**Resend**を使え、**Resend all**では保留中のすべての招待に送信を試みます。<a href="/screenshots/file-request-overview-2026-10-13.webp">スクリーンショットを原寸大で開く</a>。</figcaption></figure>

## 確認できる結果

保留中の宛先に既存のリクエストのリマインダーが再度届きます。送信が成功すると、別のリクエストを作成せずにその行の送信時刻が更新されます。

APIは1件の再送に対して**Failed to send email**を返す場合があります。
無効化されたリクエストには**Request not found or revoked**が返され、リマインダーを送信できません。

## 関連ガイド

- [ファイルリクエストを作成する](/sharing/file-request)
- [リクエストを管理する](/sharing/manage-file-request)
