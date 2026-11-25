---
{
  "articleId": "hc-share-branding",
  "locale": "ja",
  "revision": 1,
  "title": "共有ページのブランディングをカスタマイズする",
  "summary": "ワークスペースのロゴ、名前、カラー、恒久的な共有ハンドルを追加し、共有ファイルやメールで受信者に表示するブランド情報を設定します。",
  "category": "sharing",
  "articleSlug": "custom-branding",
  "status": "published",
  "lastReviewed": "2026-11-08",
  "verification": "ローカルのブランディングUI、利用資格、ハンドル、ロゴ、メールテンプレート、APIテストの内容と照合しました：apps/web/src/pages/settings/branding.tsx；apps/api/src/pages/api/workspaces/[id]/branding.ts；apps/api/src/pages/api/workspaces/[id]/branding/logo.ts；apps/api/src/pages/api/workspaces/[id]/branding/handle.ts；apps/api/src/lib/branding/entitlement.ts；apps/api/src/lib/branding/handle.ts。このブランディング手順について本番環境の動作は確認していません。",
  "related": [
    "hc-share-preview-branding",
    "hc-create-link"
  ],
  "keywords": [
    "共有のブランディング",
    "カスタムロゴ",
    "共有ページのカラー",
    "ファイル共有"
  ],
  "sourceRevision": 6,
  "sourceHash": "cfa46a0f94c190fa069b11993944087875e490c6c8179f1871b89131ae38b2f7"
}
---
ワークスペースのブランディングでは、受信者向けの共有に名前、ロゴ、カラー、恒久的なハンドルを追加できます。アクセスは引き続きパスワード、有効期限、受信者の指定、ダウンロードの設定によって決まります。

ブランディングはStarter以上の有料プランで利用できます。変更には**access_settings**と**manage_branding**の両方の権限が必要です。片方しか持たないカスタムロールでは保存やアップロードができません。ワークスペースのハンドルを取得できるのはオーナーのみです。

<figure class="help-screenshot"><a class="workflow-map-link" href="/screenshots/custom-branding-workflow-map-2026-10-14.webp" data-light-href="/screenshots/custom-branding-workflow-map-2026-10-14.webp" data-dark-href="/screenshots/custom-branding-workflow-map-2026-10-14-dark.webp"><picture class="workflow-map"><source data-theme-source="dark" media="not all" srcset="/screenshots/custom-branding-workflow-map-2026-10-14-dark.webp" type="image/webp" /><img src="/screenshots/custom-branding-workflow-map-2026-10-14.webp" alt="ロゴのアップロード、名前とカラーの入力欄、受信者向けの切り替え、恒久的なハンドルの取得、プレビュー、保存を示すワークスペースのBrandingの手順。" width="1200" height="675" loading="lazy" decoding="async" /></picture></a><figcaption>まず外観を設定し、受信者向けのどの画面やメールに適用するかを決めて、プレビューを確認してからテキストと切り替えの変更を保存してください。<a class="workflow-map-full" href="/screenshots/custom-branding-workflow-map-2026-10-14.webp" data-light-href="/screenshots/custom-branding-workflow-map-2026-10-14.webp" data-dark-href="/screenshots/custom-branding-workflow-map-2026-10-14-dark.webp">スクリーンショットを原寸で開く</a>。</figcaption></figure>

## 手順

1. Webアプリで**ワークスペースの設定 → ブランディング**を開いてください。読み取り専用のメンバーは保存済みの値を確認できますが、**これらの設定は表示できますが、現在のロールでは変更できません。**が表示されます。ワークスペースが無効化された場合は代わりに**このワークスペースではブランディングが無効です。設定値は以下に表示されますが、変更できません。理由はサポートにお問い合わせください。**が表示されます。
2. **ロゴ**で**アップロード**を選択してください。2 MiB以下のPNG、JPEG、WebPファイルを使用してください。SVGには**SVGのロゴは使用できません。ロゴをPNG、JPEGまたはWebP画像として書き出してください。**、非対応の形式には**PNG、JPEGまたはWebP画像を使用してください。**、空のファイルには**That file is empty.**、容量超過の画像には**ロゴは2 MB以下にしてください。**が表示され、受け付けられません。アップロードは即座に適用され、以前の公開ロゴ識別子が置き換わります。最後の保存まで保留されることはありません。
3. **ブランド名**を入力してください。受信者にブランディングを適用するには必須です。最大48文字で、改行や制御文字は使用できません。該当する検証メッセージは**ブランド名は48文字以内です。**と**ブランド名に改行や制御文字は使用できません。**です。名前を保存しない場合、カラーやロゴがあっても共有とメールにはdosyaの標準設定が適用されます。
4. **ブランドカラー**に、`#`で始まる6桁の十六進数のカラーコードを設定してください。例：`#B4472E`。入力欄には**#で始まる六桁の十六進数カラーコードを使用してください。**が表示されます。このアクセントカラーは共有ページに適用され、ブランディングを適用したメールは白黒のままです。
5. **共有ページと共有リンク**を設定してください。**共有ページをブランディング**を有効にすると、ワークスペース名、ロゴ、アクセントカラー、取得済みハンドルが使用されます。**「『dosya』に保存」ボタンを非表示**は共有ページのブランディングが有効な間だけ、その受信者向け操作を非表示にします。**ダウンロード**や**リンクをコピー**は非表示になりません。
6. 配信メールに名前とロゴを使用する場合は、**メール**で**ブランドメール**をオンにしてください。表示される送信者名は変わりますが、メールは引き続き`noreply@dosya.dev`から送信されます。件名は送信者と共有項目から生成されます。例：**Firat shared a file with you: Q4-report.pdf**。ブランディングによってこの件名の生成方法は変わりません。
7. ワークスペースにハンドルがない場合は、**共有ハンドル**に半角英小文字、数字、または単独のハイフンを3〜30文字で入力してください。先頭と末尾は英字か数字にし、連続するハイフンや予約語は使用できません。400 ms後に使用可能か確認され、**確認中…**、取得可能な場合は続いて**このハンドルは使用できます。**が表示されます。
8. **ハンドルを取得**を選択し、**このハンドルを取得しますか？**を確認してから**永続的に取得**を選択してください。この操作はオーナーのみが実行でき、取得後はUIから変更できません。後でブランディングやワークスペースが無効になっても予約されたままで、変更にはサポートへの連絡が必要です。拒否時のメッセージには**Only the workspace owner can claim a share handle.**、**That handle is taken. Pick another.**、**This workspace already has a share handle. Contact support to change it.**があります。
9. **プレビュー → 表示**で下書きを確認し、**ブランディングを保存**を選択してください。設定の保存に成功すると**保存済み — ブランディングを更新しました。**と表示されます。リクエストを完了できない場合は**保存できませんでした。**とAPIの理由または**サーバーに接続できませんでした。もう一度お試しください。**が表示されます。

<figure class="help-screenshot"><a href="/screenshots/workspace-policy-security-2026-10-12.webp"><img src="/screenshots/workspace-policy-security-2026-10-12.webp" alt="ブランディングを適用した共有にも有効なワークスペースのアクセスポリシーが適用されることを確認するためのセキュリティ画面。" width="1440" height="1000" loading="lazy" decoding="async" /></a><figcaption>ブランドの表示は、受信者のアクセスを管理するワークスペースの権限やリンクごとの保護に代わるものではありません。<a href="/screenshots/workspace-policy-security-2026-10-12.webp">スクリーンショットを原寸で開く</a>。</figcaption></figure>

## 保存したブランドを確認する

サインアウトしたブラウザで機密情報を含まない共有URLを開いてください。保存した名前と設定した場合はロゴが表示されること、アクセントカラーを使っても操作が読み取れること、共有のブランディングが有効な場合は取得した`@handle`がURLに含まれること、保護されたリンクでは引き続きパスワードまたはワンタイムコードが要求されることを確認してください。

有料プランの期限が切れるとブランドは適用されなくなりますが、保存済みの値は保持されます。対象プランに戻ると再アップロードせずに復元されます。管理者による無効化でもブランドは表示されなくなり、編集できなくなります。

## ブランディングを外す、またはリセットする

Logoの下にある**外す**は即座に反映されます。**「dosya」にリセット → リセット**は名前、カラー、ロゴを消去しますが、3つのブランディングの切り替えと恒久的なハンドルは変更しません。元に戻すことはできません。誤ってリセットした場合は名前を再入力し、ロゴを新たにアップロードしてください。完全にリセットされると**リセットしました。 — ブランド名、カラー、ロゴをクリアしました。**と表示されます。テキスト欄の消去後にオブジェクトの削除ができなかった場合は**一部のみリセットしました。 — ブランド名とカラーはクリアしましたが、ロゴは外せませんでした。**と表示されます。

## 確認できること

ワークスペースが利用資格を維持し、ブランディングが有効な間は、新規および既存の有効な共有URLに、保存した受信者向けの表示が適用されます。アクセス制限、ファイルのデータ、すでにダウンロードされたコピーには影響しません。

## 関連ガイド

- [ワークスペースの共有ブランディングをプレビューする](/sharing/preview-branding)
- [共有リンクを作成する](/sharing/create-link)
- [機密性の高い送付を監査する](/sharing/audit-delivery)
