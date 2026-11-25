---
{
  "articleId": "hc-share-revoke-after-delivery",
  "locale": "ja",
  "revision": 1,
  "title": "送付後に共有リンクを無効化する",
  "summary": "送付したリンクのアクセス履歴を確認して共有画面から無効化し、受信者のアクセスが恒久的に停止することと監査記録が残ることを確認します。",
  "category": "sharing",
  "articleSlug": "share-revoke-after-delivery",
  "status": "published",
  "lastReviewed": "2026-11-09",
  "verification": "2026-10-14にapps/web/src/pages/shared.tsx、apps/web/src/pages/share-analytics.tsx、apps/mobile/app/shares/[id].tsx、apps/api/src/pages/api/shares/[id]/revoke.tsの実装をローカルで確認しました。本番環境ではURLを無効化していません。2026-10-23にapps/api/src/pages/api/shares/[id]/revoke.tsとapps/web/src/pages/share-analytics.tsxを限定的に確認しました。リポジトリでの無効化は成功応答前に確定しますが、クライアントのリクエスト失敗は書き込みがなかった証拠にはなりません。明示的な拒否と結果不明の応答を区別し、正確なURLと状態を新しいセッションで確認するよう修正しました。記事全体の元のレビュー日は維持し、本番URLは無効化していません。",
  "related": [
    "hc-create-link",
    "hc-password-link"
  ],
  "keywords": [
    "共有リンク 無効化",
    "ファイル共有を停止",
    "送付済みリンクを無効化",
    "ファイル共有"
  ],
  "sourceRevision": 6,
  "sourceHash": "4aeec7ecc6e714ddce83cdb60713c92af152190612be784bab1d7afaabcce7c3"
}
---
送付が終わった場合、誤った対象者に届いた場合、有効期限前にアクセスを停止する必要がある場合はリンクを無効化してください。無効化は取り消せず、同じURLを復元することはできません。アクセス履歴は権限のあるワークスペースメンバーに引き続き表示されます。

<figure class="help-screenshot"><a href="/screenshots/share-revoke-after-delivery-help-workflow-2026-10-14.webp"><img src="/screenshots/share-revoke-after-delivery-help-workflow-2026-10-14.webp" alt="アクセスを確認し、Revokeの確認画面を経て、以前のURLがGoneを返すまでの送付済みリンクの終了手順。" width="1200" height="675" loading="lazy" decoding="async" /></a><figcaption>先にアクティビティ記録を確認し、送付を終了する対象のリンクに限って取り消せない操作を実行してください。<a href="/screenshots/share-revoke-after-delivery-help-workflow-2026-10-14.webp">スクリーンショットを原寸で開く</a>。</figcaption></figure>

## 権限と範囲のルール

作成者はロールに**自分の共有リンクを表示**があれば自分のリンクを無効化できます。**すべての共有リンクを表示**を持つロールは同僚のリンクを停止できます。ワークスペースのメンバーであるだけでは不十分で、フォルダーの階層に範囲を制限されたメンバーは範囲外の対象を管理できません。非表示の対象は存在を明かさないよう**Share link not found**と表示される場合があります。

無効化はWebの**共有**一覧、Webのリンク分析ページ、モバイルのリンク詳細画面で実行できます。Webの2つの確認画面では**招待を取り消す**または**リンクを無効化**、モバイルでは**このリンクを無効化しますか？**が表示されます。

## 手順

1. **共有**を開き、**自分が作成**、状態フィルター、ファイル名で送付済みのURLを探してください。
2. 送付が完了したか判断するために行を選択して分析を確認してください。**アクセスログ**、**開封**、**ダウンロード**を確認します。ログは新しい順です。
3. 表示されたファイル名とリンクの状態を確認してください。似た名前の別の有効な送付を無効化しないでください。
4. Webの一覧では行の**共有リンクを無効化**、分析画面では**招待を取り消す**（共有リンクを無効化する操作）を使用してください。モバイルの詳細画面では**無効化**をタップしてください。
5. リンクを持つ全員が直ちにアクセスできなくなり、操作は取り消せないという警告を読んでください。
6. Webの一覧では**招待を取り消す**、分析画面では**リンクを無効化**、モバイルでは**無効化**で確定し、Webでは**共有リンクを無効化しました。 — 共有リンクは使用できなくなりました。**、モバイルでは**無効化済み**を待ってください。
7. 古いURLをサインアウトしたウィンドウで開いてください。受信者向けのエンドポイントは`410 Gone`を返します。後から別のリンクを作成すると異なるアドレスになります。

<figure class="help-screenshot"><a href="/screenshots/share-links-overview-2026-10-13.webp"><img src="/screenshots/share-links-overview-2026-10-13.webp" alt="有効と無効化済みの状態、および送付済みリンクの行ごとの無効化操作を示すdosyaの共有一覧。" width="1200" height="630" loading="lazy" decoding="async" /></a><figcaption>取り消せない行の操作を実行する前に、状態と対象名を併せて確認してください。<a href="/screenshots/share-links-overview-2026-10-13.webp">スクリーンショットを原寸で開く</a>。</figcaption></figure>

## 無効化後

リンクに残り時間やダウンロード回数があっても、受信者は直ちにプレビューとダウンロードができなくなります。分析記録は引き続き表示され、グラフに無効化日を示す場合があり、アクセスログも残ります。この記録が残るため、送付後は証拠を削除せず無効化を使用してください。

ステータス409の**Already revoked**は別のセッションが先に操作を完了したことを示します。**You don't have permission to revoke this share link**はロールに自分のリンクまたはすべてのリンクに必要なアクセス権がないことを示します。**Associated resource not found**は認可に必要な対象が削除されたことを示します。サーバーが明示的に拒否した場合、そのリクエストによってリンクは変更されません。応答が失われた場合や結果が不明な場合は、無効化がすでに成功している可能性があります。再試行前に正確なURLを新しいサインアウト済みウィンドウで開き、共有画面の状態を更新してください。

## 確認できること

共有画面の記録には**無効化済み**が表示され、以前のURLは`410 Gone`を返します。それ以前の閲覧とダウンロードは、そのリンクの分析を見る権限を持つメンバーが引き続き確認できます。

## 関連ガイド

- [共有リンクを作成する](/sharing/create-link)
- [パスワードを追加する](/sharing/password-link)
