---
{
  "articleId": "hc-share-email-message",
  "locale": "ja",
  "revision": 1,
  "title": "メッセージを添えて共有リンクをメールで送る",
  "summary": "1つのdosya共有URLと500文字以内のメモを最大50人にメールで送り、Webの送信結果の詳細とモバイルの簡潔な結果表示を確認します。",
  "category": "sharing",
  "articleSlug": "share-email-message",
  "status": "published",
  "lastReviewed": "2026-11-09",
  "verification": "2026-10-14にapps/web/src/components/share-modal.tsx、apps/mobile/src/share/CreateShareSheet.tsx、apps/mobile/src/share/hooks.ts、apps/api/src/lib/share/email.ts、apps/api/src/pages/api/files/[id]/share-email.ts、apps/api/src/pages/api/files/share-message-cap.unit.test.tsの実装をローカルで確認しました。本番環境ではメールを送信していません。",
  "related": [
    "hc-create-link",
    "hc-link-activity"
  ],
  "keywords": [
    "共有リンク メール メッセージ",
    "クラウドファイルをメールで送る",
    "ファイル共有の受信者",
    "dosya メール共有"
  ],
  "sourceRevision": 6,
  "sourceHash": "874a252ad81f323f577bf9272123dddf4765654a136a06f9adaa54ac3b2e1f01"
}
---
dosyaは1つの共有URLを作成して受信者リストにメールで送り、同じブランドのメッセージに任意のメモを添えることができます。メモは受信者向けの補足情報です。アクセスは有効期限、パスワード、閲覧のみ、ダウンロード制限、指定受信者の確認によって制御されます。

<figure class="help-screenshot"><a class="workflow-map-link" href="/screenshots/share-email-message-workflow-map-2026-10-14.webp" data-light-href="/screenshots/share-email-message-workflow-map-2026-10-14.webp" data-dark-href="/screenshots/share-email-message-workflow-map-2026-10-14-dark.webp"><picture class="workflow-map"><source data-theme-source="dark" media="not all" srcset="/screenshots/share-email-message-workflow-map-2026-10-14-dark.webp" type="image/webp" /><img src="/screenshots/share-email-message-workflow-map-2026-10-14.webp" alt="受信者の入力、文字数制限のあるメモ、リンクポリシーの確認、送信結果の表示を示すメール共有の手順。" width="1200" height="675" loading="lazy" decoding="async" /></picture></a><figcaption>受信者への補足をメモ欄に記入し、機密性のあるシークレットは別の経路で送り、アクセスはリンク設定で制御してください。<a class="workflow-map-full" href="/screenshots/share-email-message-workflow-map-2026-10-14.webp" data-light-href="/screenshots/share-email-message-workflow-map-2026-10-14.webp" data-dark-href="/screenshots/share-email-message-workflow-map-2026-10-14-dark.webp">スクリーンショットを原寸で開く</a>。</figcaption></figure>

## 上限と送信の動作

1つのリンクに指定できるのは、正規化して重複を除いたメールアドレス最大50件です。任意のメッセージは前後の空白を除いて最大500文字です。長すぎるメモには、共有を作成する前にAPIから**Message is too long (max 500 characters)**が返されます。メモは選択した受信者全員に送られるため、リンクのパスワード、確認コード、機密情報は記入しないでください。

送信には**共有リンクを作成**と対象へのアクセスが必要です。ワークスペースの共有ルールと無料プランの制限も適用されます。登録済みの受信者にはメールのほかにアプリ内の受信項目とプッシュ通知が届く場合があります。外部の受信者にはURLを含むメールが届きます。

## 手順

1. ファイルまたはフォルダーの**共有**を開いてください。Webでは複数のファイルを先に選択して、1つのバンドルリンクをメールで送ることもできます。
2. Webダイアログでは**メールで共有**、モバイルのシートでは**メールで送信**を選択してください。
3. Webでは**宛先**、モバイルでは**宛先**に対象のアドレスを追加してください。最終的な送付先に含めないアドレスのチップは外してください。
4. **メッセージ**に依頼する操作や期限などの簡潔なメモを500文字以内で入力してください。
5. **これらの人だけが開けます。**を有効にするか決めてください。有効にすると各受信者は招待先アドレスを確認する必要があります。無効にすると転送されたURLを受け取った人もリンクを使えます。
6. Webでは**有効期限**、モバイルでは**有効期限**を確認し、必要なパスワードとダウンロード制限を設定してください。
7. Webでは**送信**、モバイルでは**N人に送信**を押してください。
8. 閉じる前に完了メッセージを確認してください。Webでは全件成功すると**N人の宛先と共有しました。**と表示され、一部失敗した場合は送信できなかったアドレスが示されます。モバイルではHTTPレスポンスが成功すると**メールを送信しました。**が表示されます。

<figure class="help-screenshot"><a href="/screenshots/share-activity-overview-2026-10-12.webp"><img src="/screenshots/share-activity-overview-2026-10-12.webp" alt="メールの配送ではなく、メール共有後の受信者確認、閲覧、ダウンロードを確認するリンク分析画面。" width="1440" height="1000" loading="lazy" decoding="async" /></a><figcaption>分析情報が記録するのは受信者の確認とリンクへのアクセスからであり、メモを含むメールの配送確認ではありません。<a href="/screenshots/share-activity-overview-2026-10-12.webp">スクリーンショットを原寸で開く</a>。</figcaption></figure>

## 送信結果の読み方

Webクライアントは制限付き送付では**招待した人だけに共有しました。**、公開送付では**共有しました。**を表示します。一部のメッセージだけが失敗した場合は**N件中X件に送信しました。届かなかった宛先：address...。**と表示されます。失敗によって送信済みのメールが取り消されたり、作成済みのリンクが削除されたりすることはありません。

モバイルクライアントはレスポンスの送信数と失敗アドレスのリストを使用しません。一部の受信者にしか届かなかった場合でも、HTTPレスポンスが成功すると**メールを送信しました。**が表示されます。失敗したアドレスを把握する必要がある場合はWebを使用してください。すべての送信が失敗すると、どちらのクライアントにもサーバーから**Could not send email**が返されます。送信前にリンクが作成されるため、再送信する前に**共有**を確認してください。

管理側の**アクセスログ**は閲覧とダウンロードを記録し、SMTPによるメール配送は記録しません。制限付きリンクでは受信者がコードの確認を完了すると、**招待された人**パネルの受信者の状態は**未開封**から**確認済み**に変わります。公開リンクのメール共有では、転送されたアドレスをどの受信箱の利用者が使ったか証明できません。

## 確認できること

送信に成功した各アドレスに、同じ設定が適用された共有URLと記入したメモが届きます。Webでは全件または一部の送信結果が表示され、モバイルではリクエストの成功だけが確認されます。後の分析は受信者の確認、閲覧、ダウンロードから始まります。

## 関連ガイド

- [リンクを作成する](/sharing/create-link)
- [リンクのアクティビティを確認する](/sharing/link-activity)
