---
{
  "articleId": "hc-workspace-branding",
  "locale": "ja",
  "revision": 1,
  "title": "ワークスペースのブランディングを設定する",
  "summary": "有料プランのワークスペースのブランディングを設定し、公開共有ページとメールをプレビューして、画像の制限と恒久的な共有ハンドルのルールを確認します。",
  "category": "workspaces",
  "articleSlug": "branding",
  "status": "published",
  "lastReviewed": "2026-11-09",
  "verification": "apps/web/src/pages/settings/branding.tsx、apps/api/src/pages/api/workspaces/[id]/branding.ts、branding/logo.ts、branding/handle.ts、branding/preview-email.ts、apps/api/src/lib/branding/entitlement.ts、マイグレーション0196を照合しました。ローカルの実装確認であり、本番環境の操作は行っていません。",
  "related": [
    "hc-share-branding",
    "hc-share-preview-branding"
  ],
  "keywords": [
    "ワークスペース ブランディング",
    "ワークスペース ロゴ",
    "ブランド設定",
    "クラウドストレージ"
  ],
  "sourceRevision": 6,
  "sourceHash": "f0329dea3ed23e40cf999cc4b52b9119b25682db1eed8f674cd3e8e6622b0c27"
}
---
ワークスペースのブランディングは、公開共有ページと共有通知メールでワークスペース外の人に表示される内容を変更します。この機能は有料プランで利用でき、無料プランではdosyaのブランドが表示されます。

組み込みのオーナーと管理者は**設定へのアクセス**と**ブランディングを管理**の両方を持つため、ブランディングを編集できます。カスタムロールにも両方の権限が必要です。恒久的な共有ハンドルを取得できるのはワークスペースのオーナーだけです。

<figure class="help-screenshot"><a class="workflow-map-link" href="/screenshots/branding-workflow-map-2026-10-14.webp" data-light-href="/screenshots/branding-workflow-map-2026-10-14.webp" data-dark-href="/screenshots/branding-workflow-map-2026-10-14-dark.webp"><picture class="workflow-map"><source data-theme-source="dark" media="not all" srcset="/screenshots/branding-workflow-map-2026-10-14-dark.webp" type="image/webp" /><img src="/screenshots/branding-workflow-map-2026-10-14.webp" alt="設定を開き、公開共有ページをプレビューして、承認済みの名前、ロゴ、色を保存するワークスペースブランディングの流れ。" width="1200" height="675" loading="lazy" decoding="async" /></picture></a><figcaption>保存前に受信者向けのライブプレビューを使用してください。ロゴのアップロードは直ちに反映されますが、名前、色、スイッチは**Save branding**まで反映されません。<a class="workflow-map-full" href="/screenshots/branding-workflow-map-2026-10-14.webp" data-light-href="/screenshots/branding-workflow-map-2026-10-14.webp" data-dark-href="/screenshots/branding-workflow-map-2026-10-14-dark.webp">スクリーンショットを原寸大で開く</a>。</figcaption></figure>

## 各設定の影響

| 設定 | ルールと受信者への表示 |
| --- | --- |
| **ロゴ** | PNG、JPEG、WebPのみで、最大2 MiB（2,097,152バイト）。空ファイル、GIF、SVGは拒否されます。アップロードが成功すると公開ロゴが直ちに置き換わります。 |
| **ブランド名** | 独自のブランディングを表示するために必要です。前後の空白を除いて48文字以内で、改行や制御文字は使用できません。 |
| **ブランドカラー** | 任意の6桁の十六進数（`#B4472E`など）。共有ページのアクセントに使われ、メールは白黒のままです。 |
| **共有ページと共有リンク** | 公開ページに名前、ロゴ、色を表示し、取得したハンドルをURLで使用します。 |
| **メール** | メールのヘッダーと送信者の表示名にブランド名を使用します。アドレスは`noreply@dosya.dev`のままで、件名にもdosya.devが示されます。 |
| **「『dosya』に保存」ボタンを非表示** | 共有ページのブランディングが有効な間だけ、そのボタンを非表示にします。 |

## 手順

1. 対象のワークスペースで**設定 → ワークスペース情報**を開き、**ブランディング**を探します。
2. **設定**を選択します。**ブランディングはStarter以上のプランで利用できます。**と表示される場合、ワークスペースオーナーの現在のプランに機能が含まれていません。**設定**が無効な場合はロールを確認し、ワークスペースでブランディングが無効と表示される場合はサポートに連絡してください。
3. 機密情報を含まないロゴをアップロードします。プレビューで透明な余白、切り抜き、コントラストが両テーマで適切か確認します。
4. **ブランド名**を入力し、必要に応じて**ブランドカラー**も入力します。ロゴ、色、受信者向けスイッチを反映するには名前が必要です。
5. 組織が承認した表示先に応じて**共有ページと共有リンク**、**メール**、**「『dosya』に保存」ボタンを非表示**を選びます。
6. **プレビュー → 表示**を開きます。共有プレビューには未保存のフォームが反映されます。メールプレビューは実際のテンプレートから生成されますが、ブラウザに返されるだけでメッセージは送信されません。
7. **ブランディングを保存**を選択し、サインアウトしたウィンドウで使い捨ての共有リンクを開いて受信者の表示を確認します。

<figure class="help-screenshot"><a href="/screenshots/workspace-policy-security-2026-10-12.webp"><img src="/screenshots/workspace-policy-security-2026-10-12.webp" alt="ブランディングの設定を開く対象のワークスペースを表示する設定画面。" width="1440" height="1000" loading="lazy" decoding="async" /></a><figcaption>ワークスペースごとに受信者向けの表示情報が保存されるため、ブランディングを開く前に現在のワークスペース名を確認してください。<a href="/screenshots/workspace-policy-security-2026-10-12.webp">スクリーンショットを原寸大で開く</a>。</figcaption></figure>

## 共有ハンドルを取得する

オーナーは3〜30文字のハンドルを入力できます。小文字の英字、数字、単一のハイフンを使用し、英字または数字で始めて終える必要があります。予約済みまたは取得済みの名前は使用できません。空き状況の確認はサインインしたユーザーごとに毎分30回までです。

**永続的に取得**を選択する前に確認ダイアログを読んでください。取得したハンドルは`dosya.dev/s/@yourname/…`の形式のURLに使用されます。ワークスペースの画面から変更できず、ブランディングを解除しても解放されません。変更にはサポートが必要です。

## エラーへの対処とリセット

- **PNG、JPEGまたはWebP画像を使用してください。** 申告されたMIMEタイプまたはファイル署名が未対応です。新しいラスター画像を書き出してください。
- **ロゴは2 MB以下にしてください。** 元画像を2,097,152バイト未満に圧縮または縮小してください。
- **A brand name can be at most 48 characters.** 表示名を短くしてください。保存時に前後の空白は取り除かれます。
- **Use a six-digit hex colour, for example #B4472E.** `#`の後に6桁すべてを入力してください。
- **You do not have permission to change branding.** オーナーに**設定へのアクセス**と**ブランディングを管理**の付与を依頼するか、オーナーに変更を依頼してください。
- **Branding is available on paid plans.** ワークスペースオーナーの実効プランに`white_label`機能がありません。保存されたブランディングは後でアップグレードした際に利用できます。
- **「dosya」にリセット**はブランド名と色を消去し、その後ロゴを削除します。3つのスイッチと恒久的なハンドルは変わりません。テキストのリセット後にロゴの削除が失敗すると**一部のみリセットしました。**が表示され、削除を再試行できます。

## 期待される結果

保存した共有ページに承認済みのブランド名と任意のロゴ・色が表示され、受信者向けメールのアドレスと件名はdosya.devの規則を維持します。ブランディングページを更新すると保存された値が戻り、取得したハンドルは読み取り専用のままです。

## 関連ガイド

- [共有のブランディングをカスタマイズする](/sharing/custom-branding)
- [共有のブランディングをプレビューする](/sharing/preview-branding)
