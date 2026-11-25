---
{
  "articleId": "hc-share-recipient-verification",
  "locale": "ja",
  "revision": 1,
  "title": "受信者確認コードを使用する",
  "summary": "非公開共有の6桁のメールコードを使用します。メールには10分と記載されていますが、サーバーが実際に受け付ける期間は15分です。",
  "category": "sharing",
  "articleSlug": "share-recipient-verification",
  "status": "published",
  "lastReviewed": "2026-11-09",
  "verification": "2026-10-14にapps/mobile/app/s/[token].tsx、apps/api/src/lib/share/recipients.ts、apps/api/src/lib/share/email.ts、apps/api/src/lib/auth.ts、apps/api/src/pages/api/share/[token]/request-code.ts、apps/api/src/pages/api/share/[token]/verify-code.tsの実装をローカルで確認しました。本番環境ではコードをリクエストしていません。",
  "related": [
    "hc-create-link",
    "hc-link-activity"
  ],
  "keywords": [
    "共有 受信者 確認",
    "ファイル共有 アクセスコード",
    "非公開共有 コード",
    "安全なファイル共有"
  ],
  "sourceRevision": 6,
  "sourceHash": "3713bf8eacac70188d6c0619652d3379e485f96ea9a26dc0f8bfca0149916204"
}
---
非公開のdosya共有は、そのリンクに招待されたアドレスの受信箱にアクセスできることを確認してから開きます。サーバー上で6桁のコードは15分間使用でき、確認に成功するとそのブラウザまたはアプリに30分間のアクセスが許可されます。dosyaアカウントは不要です。

<figure class="help-screenshot"><a class="workflow-map-link" href="/screenshots/share-recipient-verification-workflow-map-2026-10-14.webp" data-light-href="/screenshots/share-recipient-verification-workflow-map-2026-10-14.webp" data-dark-href="/screenshots/share-recipient-verification-workflow-map-2026-10-14-dark.webp"><picture class="workflow-map"><source data-theme-source="dark" media="not all" srcset="/screenshots/share-recipient-verification-workflow-map-2026-10-14-dark.webp" type="image/webp" /><img src="/screenshots/share-recipient-verification-workflow-map-2026-10-14.webp" alt="招待されたメールアドレスの入力から6桁のコードを使い、共有ファイルのロックを解除するまでの非公開リンクの受信者の手順。" width="1200" height="675" loading="lazy" decoding="async" /></picture></a><figcaption>招待先アドレスと最新のコードを速やかに使用してください。メールには10分と記載されていますが、現在サーバーは15分間受け付けます。<a class="workflow-map-full" href="/screenshots/share-recipient-verification-workflow-map-2026-10-14.webp" data-light-href="/screenshots/share-recipient-verification-workflow-map-2026-10-14.webp" data-dark-href="/screenshots/share-recipient-verification-workflow-map-2026-10-14-dark.webp">スクリーンショットを原寸で開く</a>。</figcaption></figure>

## コードを入力する前に

この認証は**招待した人のみ開けます**で作成されたリンクにのみ表示されます。正確な招待先アドレスを入力してください。dosyaは正規化した小文字の値を照合します。アドレスがリストにあるかどうかにかかわらず、応答は常に**If that address was invited, a code is on its way.**となるため、送信者の受信者リストは分かりません。

再度リクエストすると、未使用の以前のコードは置き換えられます。発行された各コードは5回まで誤入力できます。コードのリクエストはリンクと訪問者IPごとに15分間で5回、確認の送信は同じ期間に10回までです。これらのエンドポイントの上限はコードの誤入力5回の上限とは別です。

## 手順

1. 非公開の共有URLを開いてください。モバイルでは**このリンクは指定された宛先の人だけが利用できます。**と表示されます。
2. 送信者が共有を送ったアドレスを入力し、**コードを送信**を選択してください。
3. 件名が**Your dosya.dev access code**のメールを探してください。情報がある場合は送信者または共有項目が記載されます。現在、メールには10分で期限切れと記載されていますが、サーバーは15分間保存して受け付けます。
4. 同じ共有ページに戻り、コード欄に最新の6桁を入力してください。
5. **確認**を選択してください。そのURL専用の受信者アクセス許可を設定した後、共有が更新されます。
6. リンクにパスワードもある場合は、別の**パスワードが必要です**の入力を完了してください。
7. 許可されている範囲でファイルを開くかダウンロードしてください。閲覧のみの共有では確認に成功してもダウンロードは表示されません。

<figure class="help-screenshot"><a href="/screenshots/share-activity-overview-2026-10-12.webp"><img src="/screenshots/share-activity-overview-2026-10-12.webp" alt="メールコード使用後に招待された受信者がVerifiedまたはNot openedと表示される制限付きリンクのアクティビティ画面。" width="1440" height="1000" loading="lazy" decoding="async" /></a><figcaption>コードの確認に成功すると、その招待先アドレスがオーナーに確認済みとして表示されます。一方、個々のアクセスログ行は匿名のままです。<a href="/screenshots/share-activity-overview-2026-10-12.webp">スクリーンショットを原寸で開く</a>。</figcaption></figure>

## 確認の問題を解決する

- **That code is not correct**は5回の試行のうち1回を消費します。最新のメールを確認し、6桁すべてを入力し直してください。
- **That code has expired. Request a new one.**は15分が経過したことを示します。アドレスの入力に戻り、新しいコードを送信してください。
- **Too many incorrect codes. Request a new one.**は5回目の誤入力後に表示され、新しいコードが必要です。
- **Request a new code to continue**はその受信者に有効なコードが保存されていないことを示します。
- **Could not send the code. Try again shortly.**はメール送信の失敗を示します。次のリクエストまで待ってください。
- 回数制限が表示された場合は、指定された待機時間を守ってください。繰り返し押しても古いコードの期限は延びません。

確認に成功するとアドレスが確認済みとして記録され、どの招待先メールが確認を通過したかを示すアプリ内イベントが共有の作成者に送られます。アクセス許可は30分後に期限切れになるため、オーナーの招待リストに引き続き**確認済み**と表示されても、後で訪問すると再びコードが必要になる場合があります。

メールの10分という記載とサーバーの15分の有効期間は現在一致していません。11〜15分の間でも、試行回数が残り、リンク自体が利用可能なら最新のコードは成功する場合があります。別のコードをリクエストすると直ちに置き換えられ、サーバーの15分の有効期間が過ぎると期限切れのエラーが適用されます。

## 確認できること

招待された受信箱に届いた最新のコードで確認に成功して初めて共有項目が読み込まれます。招待されていないアドレスはアクセスできず、試行回数を使い切ったコードや期限切れのコードは拒否されます。転送されたURLだけではアクセスできません。

## 関連ガイド

- [リンクを作成する](/sharing/create-link)
- [リンクのアクティビティを確認する](/sharing/link-activity)
