---
{
  "articleId": "hc-unavailable-link",
  "locale": "ja",
  "revision": 1,
  "title": "利用できない共有リンクを調べる",
  "summary": "公開共有ページの表示から、有効期限、失効、削除、ロック、受信者の確認、パスワード、ダウンロード制御、地域ルール、転送の利用枠を確認します。",
  "category": "sharing",
  "articleSlug": "unavailable-link",
  "status": "published",
  "lastReviewed": "2026-11-09",
  "verification": "2026-10-14にsrc/components/share/ShareShell.astro、src/lib/share-viewers/util.ts、apps/web/src/pages/shared.tsx、apps/web/src/pages/share-analytics.tsx、apps/api/src/lib/share/access.ts、apps/api/src/lib/share/lock-gate.ts、apps/api/src/lib/share/egress.ts、apps/api/src/lib/share/downloads.ts、apps/api/src/pages/api/share/[token].ts、apps/api/src/pages/api/share/[token]/unlock.ts、apps/api/src/pages/api/share/[token]/download.ts、apps/api/src/pages/api/share/[token]/download-all.ts、apps/api/src/pages/api/files/[id]/unlock.ts、apps/api/src/pages/api/files/[id]/lock.tsでローカルの実装を確認しました。公開エラー文、確認順序、パスワードと受信者の30分の許可、パスワード誤入力の制限、設定済み完全ロックの解除または変更後に限る対象の再利用、メンバー専用の1時間の解除許可が公開共有に影響しないこと、失効と期限切れの詳細画面の操作、失効が元に戻せないこと、ダウンロード上限の文言、閲覧のみの拒否、無料プランのUTC日ごと10 GBの利用枠、フォルダーアーカイブの上限を確認しました。期限切れと失効の既存画像を確認し、現在も正確です。",
  "related": [
    "hc-create-link",
    "hc-link-expiry",
    "hc-revoke-link",
    "hc-named-recipients",
    "hc-share-disable-downloads",
    "hc-link-activity"
  ],
  "keywords": [
    "共有リンク 利用できない",
    "共有リンク 期限切れ",
    "共有リンク 失効",
    "ファイル共有 パスワードエラー",
    "非公開 受信者確認",
    "ダウンロード上限",
    "閲覧のみ 共有リンク"
  ],
  "sourceRevision": 2,
  "sourceHash": "1f65bbcfbf2128c8d0a97dd87d9707c6e553b06548aafb39c03920493ac3264d"
}
---
正確なURLをプライベートブラウザで開き、ページの見出しまたはダウンロードエラーから対応方法を選んでください。共有ページが利用できてもダウンロードが意図的にブロックされることがあるため、「リンクを開けない」と「項目をダウンロードできない」を区別してください。

## 手順

### 受信者が最初に確認すること

1. 完全なURLをもう一度コピーしてください。長い共有アドレスはメールやチャットで改行されることがあります。
2. 古いパスワードや受信者のCookieで現在の確認が隠れないよう、プライベートウィンドウで開いてください。
3. 非公開URLを公開せず、正確な見出し、メッセージ、時刻を記録してください。
4. 信頼できる手段で送信者と対象ファイルを確認してください。

### 表示と原因を照合する

| 表示 | 意味 | 次の操作 |
| --- | --- | --- |
| **Link expired** | 有効期限が過ぎています | オーナーが**ファイル**で対象を開き、**共有**で新しいリンクを作成します |
| **Link turned off**（旧表記：**Link revoked**） | オーナーがそのトークンを永久に終了しました | 新しい共有URLを依頼します |
| **No longer available**（旧表記：**File deleted**） | 対象が有効なファイルとして存在しません | オーナーが復元または再共有する必要があります |
| **Not available in your region** | ワークスペースの国別ポリシーがリクエスト元の場所を拒否しました | オーナーが許可リストまたはブロックリストを確認します |
| **This file was shared privately** | 指定された受信者アドレスのみ受け付けます | 招待された正確なアドレスを入力し、メールのワンタイムコードを確認します |
| **This file is password protected** | 共有リンク専用のパスワードが必要です | 送信者から受け取ったパスワードを入力します |
| **This content has been locked by its owner** | 共有後に対象または祖先に完全ロックが設定されました | 権限のあるオーナーが設定済みの**完全ロック**を解除または変更します |
| **Link unavailable** | トークン、非表示の対象、その他の保護状態について詳細を開示できません | オーナーに**共有 → 自分が作成**からリンクと項目を確認してもらいます |

受信者制限とパスワード保護の両方があるリンクでは、先に受信者のメール確認、次にパスワードが求められます。成功した各許可はそのブラウザで30分間有効です。別のブラウザや期限切れ後にURLを開くと、該当する確認が再度必要になります。

<figure class="help-screenshot">
  <a href="/screenshots/share-link-revoked-2026-10-12.webp"><img src="/screenshots/share-link-revoked-2026-10-12.webp" alt="共有URLをオーナーが失効させた旨とLink revokedの見出しが表示されたdosyaの公開共有ページ。" width="1440" height="1000" loading="lazy" decoding="async" /></a>
  <figcaption><strong>Link revoked</strong>はそのURLの終了を意味します。アクセスを再開するには送信者が別のリンクを作成して配布する必要があります。<a href="/screenshots/share-link-revoked-2026-10-12.webp">スクリーンショットを原寸で開く</a>。</figcaption>
</figure>

### オーナーが共有画面で確認すること

1. **共有**を開き、**自分が作成**を選択し、終了した行も表示されるようフィルターを**すべて**に設定してください。
2. 項目を探してリンクの詳細を開き、表示されたURLを受信者が使用したアドレスと比較してください。
3. **状態**、**有効期限**、**アクセス**、**パスワード**、**ダウンロード**を確認してください。同じファイルやフォルダーに複数の独立したリンクが存在する場合があります。
4. **ファイル**で対象を開き、有効であること、リンクの作成者から見えること、完全ロックの下にないことを確認してください。
5. 制限付きリンクでは招待一覧を確認してください。受信者は一覧のアドレスを使用する必要があり、URLを転送しただけでは追加されません。
6. **リンクをコピー**は有効な行でのみ使用してください。失効した詳細行には**新しいリンクを作成**があります。期限切れの詳細には期限の編集や代替リンクのボタンがないため、**ファイル**で対象を探し、**共有**を使って送信前に新しいURLを非公開でテストしてください。

対象または祖先の設定済み**完全ロック**を解除・変更するか、対象を再表示すると、有効なリンクが再び使えることがあります。公開アクセスはリクエストごとに再確認されるためです。メンバーがパスワードで解除すると、そのサインイン済みメンバーに1時間の許可が作られますが、設定済みロックは変わらず匿名の公開共有も復旧しません。失効は元に戻せません。失効した詳細には**新しいリンクを作成**があり、期限切れの場合は**ファイル**の対象から代替リンクを作成する必要があります。

<figure class="help-screenshot">
  <a href="/screenshots/share-link-expired-2026-10-12.webp"><img src="/screenshots/share-link-expired-2026-10-12.webp" alt="共有URLが利用できなくなった旨とLink expiredの見出しが表示されたdosyaの公開共有ページ。" width="1440" height="1000" loading="lazy" decoding="async" /></a>
  <figcaption>期限切れURLは新しいリクエストへの応答を停止しますが、オーナーが別途削除しない限りワークスペースのファイルは保存されたままです。<a href="/screenshots/share-link-expired-2026-10-12.webp">スクリーンショットを原寸で開く</a>。</figcaption>
</figure>

## ページは開くがダウンロードできない場合

**`This file is view-only. Downloads are not allowed.`** 送信者が閲覧のみのアクセスを有効にしています。対応するコンテンツはブラウザで開ける場合がありますが、元のファイルは提供されません。ローカルコピーが必要な場合はダウンロード可能なリンクを依頼してください。

**`This folder is view-only. Downloads are not allowed.`** フォルダーページは閲覧できますが、送信者のリンク設定によりアーカイブ操作が無効です。

**`This link has reached the number of downloads its sender allowed.`** リンクのダウンロード上限に達しました。回数は一体の処理で制限されます。受信者が繰り返し試すのではなく、オーナーがアクセスを作成または変更する必要があります。

**`This link's owner has reached their free plan's daily share-transfer allowance.`** 無料プランのオーナーは公開共有リンク全体でUTC日ごとに10 GBの送信利用枠を共有します。受信者はリセット後に再試行でき、オーナーはアップグレードして共有の転送量制限をなくせます。

**`Too many files to archive at once (max 10000)`または`Archive too large (max 5 GiB)`。** フォルダーにはアクセスできますが、展開された階層を1つのZIPに収められません。オーナーに小さいフォルダーを共有またはまとめてもらってください。

表示に成功してもダウンロードできるとは限りません。パスワード、受信者、有効なリンクの確認はページへのアクセスを許可しますが、閲覧のみ、リンク上限、日ごとの転送利用枠によってダウンロードできるかが決まります。

## パスワードと受信者の復旧

- リンクパスワードが間違っている場合は**Incorrect password**が返されます。解除ルートはトークンとIPごとに15分間で5回まで試行でき、リンクには連続失敗による別のロックもあります。推測をやめて送信者に現在のパスワードを確認してください。
- メール確認とパスワードによるアクセスは独立しています。一方を完了しても他方の代わりにはなりません。
- アドレスは招待された受信者と一致する必要があります。ワンタイムコードは受信箱の管理を証明するもので、dosyaアカウントは必要ありません。
- 受信者またはパスワードの許可は30分後に期限切れになります。長いセッションで再度確認されてもリンクが失効したとは限りません。

## 期待される結果

受信者はテスト済みの有効なURLから意図したアクセスを回復するか、オーナーだけが修正できる正確な理由を確認できます。オーナーは元のURLが復旧可能か、代替リンクの配布が必要かを判断できます。

## 復旧で元に戻せないこと

期限切れや失効では元の項目は削除されず、1つのリンクを終了しても同じ対象への別の有効なリンクは終了しません。すでにダウンロード、エクスポート、キャプチャされたコピーも回収できません。予期しないアクセスの調査にはリンクのアクティビティと非公開のサポート情報を使い、URLが意図した対象外に漏れた場合は認証情報を速やかに更新または失効させてください。

## 関連ガイド

- [安全な共有リンクを作成する](/sharing/create-link)
- [リンクの有効期限を設定する](/sharing/link-expiry)
- [共有URLを失効させる](/sharing/revoke-link)
- [指定した受信者と共有する](/sharing/named-recipients)
- [リンクのダウンロードを無効にする](/sharing/share-disable-downloads)
- [リンクのアクティビティを確認する](/sharing/link-activity)
- [共有リンクのパスワードを変更する](/sharing/share-change-password)
