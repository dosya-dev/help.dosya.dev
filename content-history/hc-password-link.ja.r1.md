---
{
  "articleId": "hc-password-link",
  "locale": "ja",
  "revision": 1,
  "title": "ファイル共有リンクをパスワードで保護する",
  "summary": "ファイル、フォルダー、ファイル一式のパスワード付きリンクを作成してテストし、非公開受信者の確認、解除回数の制限、ワークスペースのポリシーエラーを理解します。",
  "category": "sharing",
  "articleSlug": "password-link",
  "status": "published",
  "lastReviewed": "2026-11-09",
  "verification": "2026-10-14にapps/web/src/components/share-modal.tsx、src/components/share/ShareShell.astro、apps/api/src/lib/share/create.ts、apps/api/src/lib/share/recipients.ts、apps/api/src/lib/auth.ts、apps/api/src/pages/api/share/[token]/unlock.ts、apps/api/src/pages/api/share/[token]/request-code.ts、apps/api/src/pages/api/share/[token]/verify-code.ts、apps/api/src/pages/api/files/[id]/share.ts、apps/api/src/pages/api/folders/[id]/share.tsと作成、解除、受信者コード、アクセスのテストでローカルの実装を確認しました。共有リンク作成権限、前後の空白を除いて8文字以上という要件、パスワード必須と完全ロックのルール、トークンとIPごとに15分間で5回のパスワード試行、15分間有効で5回試行できるコードによる別の制限付き受信者確認、受信者とパスワードそれぞれの30分の許可、閲覧のみで画像形式に応じた配信を確認しました。既存のWebと受信者の画像は現在も正確です。",
  "related": [
    "hc-create-link",
    "hc-share-change-password",
    "hc-named-recipients",
    "hc-revoke-link",
    "hc-share-preflight-private-window"
  ],
  "keywords": [
    "パスワード付き ファイル共有",
    "安全な共有リンク パスワード",
    "非公開ファイル共有リンク",
    "共有パスワード 間違い",
    "受信者確認コード",
    "30分 共有アクセス",
    "ファイル共有 セキュリティ"
  ],
  "sourceRevision": 3,
  "sourceHash": "b86e54b5870eeb382c1051e6ce9316148d4fa749e1530d67fa07eff726e27738"
}
---
共有リンクを生成または送信する前にパスワードを追加してください。各リンクは独自の設定を持つため、新しいURLを保護しても同じファイルやフォルダーへの古いURLは変更されません。

パスワードはその公開トークンを通じたアクセスを制御します。保存された項目の暗号化、受信者の特定、ワークスペースのメンバーシップの変更、すでにダウンロードされたコピーの回収は行いません。

## 手順：保護された公開リンクを作成する

1. **ファイル**を開き、ファイル、フォルダー、または選択したファイル一式を探してください。
2. **共有**を開き、**リンクで共有**を選択してください。
3. **有効期限**を確認してください。有効期限とパスワードは独立した設定です。
4. **詳細設定**を展開してください。
5. **パスワード（任意）**に送信用のパスワードを入力してください。プレースホルダーには**8文字以上**と表示されます。
6. 必要に応じて**閲覧のみ。**、**Remove photo metadata.**、**ダウンロード回数の制限（任意）**など別の設定を選択してください。
7. **リンクを生成**を選択してください。
8. **共有リンクを作成しました**でURLをコピーし、**完了**を選択してください。

dosyaはパスワードの前後の空白を取り除きます。空でない結果が8文字未満の場合は**Password must be at least 8 characters**が返されます。

メンバーのロールには**create_share_links**権限が必要です。ワークスペースのポリシーにより**Share links are disabled for this workspace**と表示され、作成を拒否されることがあります。パスワードが必須のワークスペースでは、欄が空の場合に**このワークスペースではすべての共有リンクにパスワードが必要です。**が返されます。**full_lock**のリンクにもパスワードが必要です。

<figure class="help-screenshot">
  <a href="/screenshots/share-password-2026-10-10.webp" target="_blank" rel="noopener noreferrer" aria-label="Open the full sharing-dialog password screenshot"><img src="/screenshots/share-password-2026-10-10.webp" width="454" height="748" loading="lazy" decoding="async" alt="詳細オプションが開き、伏せられたPassword欄と保護されたURLを作成するGenerate linkが表示された共有ダイアログ。" /></a>
  <figcaption><strong>Password (optional)</strong>を入力してから<strong>Generate link</strong>を選択してください。パスワードは作成中のURLだけに適用されます。<a href="/screenshots/share-password-2026-10-10.webp" target="_blank" rel="noopener noreferrer">スクリーンショットを原寸で開く</a>。</figcaption>
</figure>

## 初めてアクセスする受信者の画面をテストする

1. このURLにアクセスしたことのない新しいプライベートブラウザウィンドウを開いてください。
2. 完全なリンクを貼り付けてください。ファイルの場合、ロックされたページに**This file is password protected**と表示されます。
3. **Password**に送信用パスワードを入力してください。
4. 人間による操作の確認が表示されたら完了し、**Unlock**を選択してください。
5. 期待するファイル名、フォルダー、ファイルの集まりが表示されることを確認してください。
6. プレビューとダウンロードの操作がリンク設定と一致することを確認してください。テストダウンロードでもダウンロード回数制限の1回を消費する場合があります。

パスワードの入力に成功すると、このリンクトークンに対する署名付きの30分間のブラウザ許可が作成されます。許可が有効な間は更新しても再入力を求められない場合があります。新しい受信者の画面を再現する際は、毎回新しいプライベートウィンドウでテストしてください。

<figure class="help-screenshot">
  <a href="/screenshots/password-recipient-2026-10-10.webp" target="_blank" rel="noopener noreferrer" aria-label="Open the full recipient password-prompt screenshot"><img src="/screenshots/password-recipient-2026-10-10.webp" width="660" height="600" loading="lazy" decoding="async" alt="This file is password protectedと表示され、Password入力欄とUnlock操作が示された公開ファイルページ。" /></a>
  <figcaption>受信者はリンクのパスワードを入力し、<strong>Unlock</strong>を選択します。dosyaアカウントへのサインインとは別です。<a href="/screenshots/password-recipient-2026-10-10.webp" target="_blank" rel="noopener noreferrer">スクリーンショットを原寸で開く</a>。</figcaption>
</figure>

<figure class="help-screenshot">
  <a href="/screenshots/password-unlocked-2026-10-10.webp" target="_blank" rel="noopener noreferrer" aria-label="Open the full unlocked-file header screenshot"><img src="/screenshots/password-unlocked-2026-10-10.webp" width="400" height="80" loading="lazy" decoding="async" alt="パスワードが正しく入力された後にproject-notes.txtを表示する解除済み公開ファイルページのヘッダー。" /></a>
  <figcaption>コピーしたパスワードを誤った共有URLで試さないよう、解除後に項目名を確認してください。<a href="/screenshots/password-unlocked-2026-10-10.webp" target="_blank" rel="noopener noreferrer">スクリーンショットを原寸で開く</a>。</figcaption>
</figure>

## パスワードの試行回数制限

パスワードのエンドポイントは共有トークンとクライアントIPごとに15分間で5回まで試行できます。複数のIPに分散した推測から保護するため、リンクには連続失敗による別のロックもあります。エラーには**Incorrect password**と**Too many attempts, try again later.**があります。

パスワードが使えない場合は推測をやめてください。既知の非公開の手段で送信者にURLとパスワードを確認してください。繰り返し試すと、ロックが解除されるかオーナーがAPIでパスワードを変更するまで、正しい受信者もブロックされる場合があります。

パスワードは英字の大文字と小文字を区別します。確認前に前後の空白が取り除かれます。

## パスワードと指定受信者のアクセスを組み合わせる

**共有 → メールで共有**で送信者は**招待した人のみ開けます**を選択できます。これによって制限付きリンクが作成されます。この場合、URLとパスワードを持っているだけでは不十分です。

1. 受信者は共有を受け取ったアドレスを入力します。
2. **Send code**は招待済みかどうかにかかわらず同じ共通メッセージを返し、受信者一覧の探索を防ぎます。
3. 招待されたアドレスには15分で期限切れになる6桁のコードが届きます。
4. コードの誤入力は5回までです。期限切れまたは5回失敗した後は新しいコードをリクエストしてください。
5. 確認に成功すると、別の30分間の受信者許可が作られます。
6. リンクにパスワードもある場合、その後パスワードが求められ、別の30分間のパスワード許可が作られます。

2つの許可は異なるCookieと署名された対象を使用します。メール確認はパスワードの代わりにならず、パスワード許可も指定受信者の確認を回避できません。

公開ファイルリクエストは別の招待方式を使います。受信者URLでアドレスを紐付け、メールによる確認コードは使用しません。

## アクセス情報を安全に送信して保管する

可能であれば、テスト済みURLと正確なパスワードを別々の信頼できる手段で送信してください。指定受信者にも制限されていなければ、URLとパスワードの両方を得た人は、それらを転送できます。

送信後に**共有 → 自分が作成**を開き、対象、パスワードの表示、有効期限、アクセスモード、ダウンロード設定を確認してください。同じ項目への古いリンクも確認してください。不要なURLは失効させてください。失効するとそのトークンは直ちに終了し、元に戻せません。

パスワード保護は受信者が保存したダウンロードを削除しません。**閲覧のみ。**は通常のダウンロード操作を取り除き、対応するコンテンツをインラインで表示します。JPEG、PNG、HEIC画像は長辺が最大1,600 pxのWebP派生画像に再エンコードされます。WebP、AVIF、GIF、SVG、BMP、ICOは元のバイトのままインライン配信される場合があるため、閲覧のみはすべてのプレビュー可能な画像で元データを渡さないことを保証しません。見える内容はキャプチャすることもできます。

## 後からパスワードを変更または削除する

現在のWebアプリでは既存リンクのパスワードを編集できません。Webでは古いURLを失効させ、新しいパスワードで代替リンクを作成します。代替リンクは別のトークンを使うため、古いアクセスは直ちに遮断されます。

APIでは有効なリンクをそのまま更新できます。新しい解除には変更後のパスワードが必要ですが、発行済みのパスワード許可は30分間の残り期間中有効な場合があります。ワークスペースのポリシーでパスワードが必須の場合やリンクが完全ロックを使用する場合、API更新でもパスワードは削除できません。

両方の手順については[共有リンクのパスワードを変更する](/sharing/share-change-password)を参照してください。

## トラブルシューティング

**パスワード入力が表示されません。** 新しいプライベートウィンドウを使用し、古い保護されていないリンクではなく、保護されたURLをコピーしたことを確認してください。

**正しいパスワードで非公開リンクのエラーが返ります。** 先に指定受信者のメール確認を完了してください。サーバーはパスワードより先に受信者の確認を判定します。

**APIでパスワードを変更した後もリンクが開きます。** ブラウザに有効な30分の許可が残っている場合があります。直ちに遮断するにはリンクを失効させてください。

**保護されたリンクが期限切れまたは失効しています。** パスワードでは再び開けません。送信者は編集可能な有効リンクの期限を延長するか、失効後に代替リンクを作成する必要があります。

**項目が利用できないと表示されます。** 共有対象が削除された、完全ロックの下に移動した、または作成者から非表示になった可能性があります。オーナーが対象の状態を修正するか、別のリンクを発行する必要があります。

## 期待される結果

公開リンクに初めてアクセスする受信者は、dosyaが共有コンテンツを表示する前にリンクのパスワードを入力する必要があります。両方の制限がある場合、制限付き受信者は先に招待された受信箱を管理していることを証明し、その後パスワードを入力します。

## 関連ガイド

- [安全なファイル共有リンクを作成する](/sharing/create-link)
- [共有リンクのパスワードを変更する](/sharing/share-change-password)
- [リンクを指定受信者に制限する](/sharing/named-recipients)
- [ファイル共有リンクを失効させる](/sharing/revoke-link)
- [プライベートブラウザでリンクをテストする](/sharing/share-preflight-private-window)
