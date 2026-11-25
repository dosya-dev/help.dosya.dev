---
{
  "articleId": "hc-share-send-updated-settings",
  "locale": "ja",
  "revision": 1,
  "title": "設定変更後の共有リンクを送る",
  "summary": "dosyaのモバイルアプリで有効なリンクを編集し、URLを維持したまま変更したアクセスルールを再テストして、既存の受信者に現在の設定を伝えます。",
  "category": "sharing",
  "articleSlug": "share-send-updated-settings",
  "status": "published",
  "lastReviewed": "2026-11-09",
  "verification": "2026-10-14に現在の実装の動作をローカルで確認しました。本番環境へのデプロイは確認していません。確認先：apps/mobile/src/share/EditShareSheet.tsx、apps/mobile/src/share/api.ts、apps/mobile/src/share/payload.ts、apps/api/src/pages/api/shares/[id].ts、apps/api/src/lib/share/apply-update.ts、apps/api/src/lib/share/update.ts、apps/api/src/lib/share/access.ts、apps/api/src/lib/auth.ts、apps/web/src/pages/shared.tsx。",
  "related": [
    "hc-create-link",
    "hc-share-delivery-audit"
  ],
  "keywords": [
    "共有 設定変更後に送信",
    "共有リンクの送付から終了まで",
    "dosyaヘルプ",
    "ファイル共有"
  ],
  "sourceRevision": 5,
  "sourceHash": "1d67df3b7480a7774353743a499ffd0df80afcec24190b74099a26041e790ed7"
}
---
現在のモバイルアプリでは有効な共有をその場で編集できますが、Webの共有ページではできません。保存してもURLは変わらず、選択した設定が更新されます。

<figure class="help-screenshot"><a class="workflow-map-link" href="/screenshots/share-send-updated-settings-help-workflow-2026-10-14.webp" data-light-href="/screenshots/share-send-updated-settings-help-workflow-2026-10-14.webp" data-dark-href="/screenshots/share-send-updated-settings-help-workflow-2026-10-14-dark.webp"><picture class="workflow-map"><source data-theme-source="dark" media="not all" srcset="/screenshots/share-send-updated-settings-help-workflow-2026-10-14-dark.webp" type="image/webp" /><img src="/screenshots/share-send-updated-settings-help-workflow-2026-10-14.webp" alt="Edit this linkを開いてモバイルで対応する設定を変更し、受信者リストの消去を理解して、変わらないURLを新しいセッションでテストする4段階の手順。" width="1200" height="675" loading="lazy" decoding="async" /></picture></a><figcaption>既存のトークンに対応する変更を保存し、モバイルの受信者リストの制限と30分間のアクセス許可を考慮してから、新しいブラウザで現在のルールをテストしてください。<a class="workflow-map-full" href="/screenshots/share-send-updated-settings-help-workflow-2026-10-14.webp" data-light-href="/screenshots/share-send-updated-settings-help-workflow-2026-10-14.webp" data-dark-href="/screenshots/share-send-updated-settings-help-workflow-2026-10-14-dark.webp">スクリーンショットを原寸で開く</a>。</figcaption></figure>

## 手順

1. dosyaのモバイルアプリで**共有** → **自分が共有**を開き、有効なリンクを選択して**編集**を選び、**このリンクを編集**を開いてください。シートには**アドレスは変わりません。保存すると変更が適用されます。**と表示されます。
2. 変更する設定だけを選んでください。**有効期限**、**パスワード**、**閲覧のみ、ダウンロード不可**、**開封できる人**、**ダウンロード回数の制限**を変更できます。この編集画面では招待先アドレスの追加や削除はできません。
3. 新しいパスワードは8文字以上を入力してください。既存のパスワードを維持する場合は空欄にします。ワークスペースのポリシーでパスワードが必須の場合や完全ロックが適用されている場合、パスワードの無効化は拒否されます。
4. アクセスを制限するには既存の招待リストに1件以上のアドレスが必要です。制限付きリンクを公開に切り替えるとリストが消去されるため、モバイルでは再び制限できません。その制限が再度必要な場合は新しいメール制限付きリンクを作成してください。ダウンロード上限はすでに消費された回数以上、10,000以下にする必要があります。
5. **変更を保存**を選択してください。同じ共有トークンが有効なまま維持されます。パスワードの変更はロック解除の失敗回数制限をリセットし、公開への切り替えは以前の受信者リストを消去します。
6. 既存のURLを新しいプライベートウィンドウで開き、新しい認証とダウンロードの動作をテストしてから、変更内容を受信者に伝えてください。以前の受信者またはパスワードのアクセス許可を持つブラウザは、トークンが変わらないため最大30分間アクセスを維持できる場合があります。現在のルールのテストには新しいセッションを使用してください。

<figure class="help-screenshot"><a href="/screenshots/share-created-2026-10-10.webp"><img src="/screenshots/share-created-2026-10-10.webp" alt="後でモバイルの有効な設定を編集しても変わらないURLを示す共有作成の確認画面。" width="454" height="331" loading="lazy" decoding="async" /></a><figcaption>**Save changes**後も作成済みの同じURLを使用できます。適用されるアクセス設定だけが変わります。<a href="/screenshots/share-created-2026-10-10.webp">スクリーンショットを原寸で開く</a>。</figcaption></figure>

## 確認できること

既存のURLは新しいセッションに保存済みの設定を適用し、分析情報も維持します。以前に許可されたブラウザは、トークンに紐付く受信者またはパスワードのアクセスを最大30分間保持する場合があります。

**現在のWebアプリにはコピー、分析、無効化の操作がありますが、共有設定の編集画面はありません。**
**無効化されたリンクは取り消せず、編集して再び有効にはできません。**

## 関連ガイド

- [リンクを作成する](/sharing/create-link)
- [送付を監査する](/sharing/audit-delivery)
