---
{
  "articleId": "hc-share-require-named-recipients",
  "locale": "ja",
  "revision": 1,
  "title": "機密性の高い共有の受信者を指定する",
  "summary": "指定したメールアドレス向けの非公開共有を作成し、ワンタイムコードの確認を必須にして、転送されたURLだけではアクセスできないことを確認します。",
  "category": "sharing",
  "articleSlug": "share-require-named-recipients",
  "status": "published",
  "lastReviewed": "2026-11-09",
  "verification": "2026-10-14にapps/web/src/components/share-modal.tsx、apps/mobile/src/share/CreateShareSheet.tsx、apps/api/src/lib/share/recipients.tsの実装をローカルで確認しました。本番環境では非公開共有を送信していません。",
  "related": [
    "hc-create-link",
    "hc-password-link"
  ],
  "keywords": [
    "非公開共有 受信者指定",
    "制限付きファイルリンク",
    "受信者のメール確認",
    "安全なファイル共有"
  ],
  "sourceRevision": 5,
  "sourceHash": "3c0c2efb3325844dee5f1ba77223ae970b4dde527a5de29ed17ba6bcff2726bb"
}
---
制限付きのdosyaリンクには、URLと招待先の受信箱にアクセスできることの両方が必要です。アドレスを転送しても別の人にアクセスを許可したくない場合に使用してください。受信者にdosyaアカウントは不要ですが、ファイルのデータが提供される前にメールのコード確認を完了する必要があります。

<figure class="help-screenshot"><a href="/screenshots/share-require-named-recipients-help-workflow-2026-10-14.webp"><img src="/screenshots/share-require-named-recipients-help-workflow-2026-10-14.webp" alt="受信者アドレスの入力からOnly these peopleの設定、受信者のメールコード確認までの非公開共有の設定手順。" width="1200" height="675" loading="lazy" decoding="async" /></a><figcaption>1つの共有URLを招待先アドレスのリストに紐付け、開く人それぞれに受信箱の確認を求めてください。<a href="/screenshots/share-require-named-recipients-help-workflow-2026-10-14.webp">スクリーンショットを原寸で開く</a>。</figcaption></figure>

## 受信者のルール

サインインした送信者には対象のワークスペースの範囲で**共有リンクを作成**が必要です。リンクには重複しない受信者アドレスを最大50件指定できます。dosyaは前後の空白を除いて小文字にし、重複を外し、不正なアドレスを拒否します。外部ユーザーはdosyaが管理する`dosya.dev`のメールボックスを宛先にできず、**You can't send to dosya.dev email addresses**が返されます。自身の確認済みアカウントがそのドメインを使用するスタッフは、内部送付では対象外です。

制限付きの設定はメール共有にあります。Webでは**メールで共有**と**これらの人だけが開けます。**のチェックボックス、モバイルでは**メールで送信**と**招待した人のみ開けます**を使用します。通常のリンクタブから作成したリンクは公開され、招待リストはありません。

## 手順

1. **ファイル**から1件のファイルまたはフォルダーの**共有**を開いてください。Webでは複数のファイルを選択して1つの制限付きバンドルを作成することもできます。
2. Webでは**メールで共有**、モバイルでは**メールで送信**を選択してください。
3. Webでは**宛先**、モバイルでは**宛先**に対象のアドレスをすべて追加してください。Webではカンマ区切りの貼り付けとEnter、モバイルではカンマ、セミコロン、スペースを使用できます。
4. **これらの人だけが開けます。**を有効にしてください。ワンタイムコードで受信者を確認し、転送されたリンクは使えないという説明を確認してください。
5. 必要な有効期限、パスワード、ダウンロードポリシーを選んでください。パスワードを追加した場合、受信者はアドレスとパスワードの両方の確認を完了する必要があります。
6. Webでは**送信**、モバイルでは**N人に送信**を選択してください。
7. リストにあるテスト用の受信者1人に、メールを開き、同じアドレスを入力して最新の6桁コードを入力してもらってください。
8. 別のプライベートウィンドウでリストにないアドレスを試してください。応答は共通で招待の有無を明かさず、ファイルを表示しない必要があります。

<figure class="help-screenshot"><a href="/screenshots/share-links-overview-2026-10-13.webp"><img src="/screenshots/share-links-overview-2026-10-13.webp" alt="制限付きリンクの人物アイコンと招待された受信者数を示す共有リンク一覧。" width="1200" height="630" loading="lazy" decoding="async" /></a><figcaption>共有画面では人物アイコンと数値によって、受信者を指定したリンクと通常のURLを持つ人が使えるリンクを区別できます。<a href="/screenshots/share-links-overview-2026-10-13.webp">スクリーンショットを原寸で開く</a>。</figcaption></figure>

## 結果の意味

リストの全員に同じアドレスが送られますが、確認はそれぞれ個別に行います。**A private link needs at least one recipient email**は、誰も開けない制限付きURLを防ぎます。50件を超えると**A share link can have at most 50 recipients**が返されます。Webでは一部送信を**N件中X件に送信しました。届かなかった宛先：...。**と表示します。送信に成功した受信者はアクセスを維持し、失敗したアドレスもリンクの招待リストに残ります。

確認済みのdosyaアカウントを持つ招待された人は**共有 → 共有されたリンク**でも記録を確認できます。この一覧はアカウントのメール確認後にのみ利用でき、共有ページのコード確認の代わりにはなりません。

## 確認できること

リストにある受信者はメールコードの確認を通過して保護された項目を開けます。転送されたURLだけを受け取った人は、招待リストにないアドレスでは確認を通過できません。

## 関連ガイド

- [共有リンクを作成する](/sharing/create-link)
- [パスワードを追加する](/sharing/password-link)
