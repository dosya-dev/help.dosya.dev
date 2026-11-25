---
{
  "articleId": "hc-share-preview-branding",
  "locale": "ja",
  "revision": 1,
  "title": "ワークスペースの共有ブランディングをプレビューする",
  "summary": "ワークスペースのブランディングを保存する前に、デスクトップとスマートフォンの共有ページ、ロックされた受信者画面、実際のメールテンプレートを比較します。",
  "category": "sharing",
  "articleSlug": "preview-branding",
  "status": "published",
  "lastReviewed": "2026-11-09",
  "verification": "ローカルのプレビュー実装とエンドポイントのテストを確認しました：apps/web/src/pages/settings/branding.tsx；apps/web/src/pages/settings/branding-share-preview.tsx；apps/web/src/pages/settings/branding.test.tsx；apps/api/src/pages/api/workspaces/[id]/branding/preview-email.ts；apps/api/src/pages/api/workspaces/[id]/branding/preview-email.unit.test.ts。公開済みの本番プレビューは操作していません。",
  "related": [
    "hc-share-branding",
    "hc-create-link"
  ],
  "keywords": [
    "ブランディング プレビュー",
    "共有ページ プレビュー",
    "ワークスペース ロゴ",
    "ファイル共有"
  ],
  "sourceRevision": 6,
  "sourceHash": "128a9fd3a27293b6555e39e98add0abcbb716ecde9a1aeca145c9a6a8cc1a626"
}
---
ブランディングのプレビューでは、共有を作成したりメールを送ったりアクセスを変更したりせず、受信者向けの表示を確認できます。**access_settings**を持つメンバーは、ページが読み取り専用でもブラウザ内の**共有ページ**を開けます。権限のある編集者は未保存の変更をプレビューし、サーバーで生成される**メール**も表示できます。

<figure class="help-screenshot"><a class="workflow-map-link" href="/screenshots/preview-branding-workflow-map-2026-10-14.webp" data-light-href="/screenshots/preview-branding-workflow-map-2026-10-14.webp" data-dark-href="/screenshots/preview-branding-workflow-map-2026-10-14-dark.webp"><picture class="workflow-map"><source data-theme-source="dark" media="not all" srcset="/screenshots/preview-branding-workflow-map-2026-10-14-dark.webp" type="image/webp" /><img src="/screenshots/preview-branding-workflow-map-2026-10-14.webp" alt="Share pageとEmailのタブ、DesktopとPhoneの幅、Password protectedのテスト状態を示すブランディングのプレビュー手順。" width="1200" height="675" loading="lazy" decoding="async" /></picture></a><figcaption>各プレビュータブと幅で現在の下書きを確認し、保存してからサインアウトした共有画面と比較してください。<a class="workflow-map-full" href="/screenshots/preview-branding-workflow-map-2026-10-14.webp" data-light-href="/screenshots/preview-branding-workflow-map-2026-10-14.webp" data-dark-href="/screenshots/preview-branding-workflow-map-2026-10-14-dark.webp">スクリーンショットを原寸で開く</a>。</figcaption></figure>

## 手順

1. dosyaのWebアプリで**ワークスペースの設定 → ブランディング**を開いてください。ページの読み込みにはワークスペースのメンバーシップと**access_settings**が必要です。プランの期限切れ、管理者による無効化、**manage_branding**のないロールなど、`can_edit`がfalseの場合も**表示**ボタンは使用できます。これらの状態では保存済みの値が読み取り専用の操作欄に表示されます。
2. 編集できる場合は、候補の**ブランド名**を入力し、6桁の**ブランドカラー**を選び、必要ならロゴをアップロードし、**共有ページをブランディング**、**ブランドメール**、**「『dosya』に保存」ボタンを非表示**を設定してください。読み取り専用の利用者は保存済みのフォームの状態をプレビューします。名前が空欄の場合、不完全なブランディングは実際の受信者に適用されないため、サンプルにはdosyaの表示が使われます。
3. **プレビュー**パネルで**表示**を選択してください。モーダルのタイトルは**宛先に表示される内容**で、**ファイルと送信者はサンプルです。未保存の変更も表示されますが、受信者に反映されるのは保存後です。**と説明されます。
4. **共有ページ**を選び、**デスクトップ**と**電話**を切り替えてください。Phoneではページが390ピクセル幅で表示されます。サンプルファイル`Q4-report.pdf`、2.4 MBの容量、PDF形式、送信者名、**ダウンロード**、**リンクをコピー**、非表示でなければ**「dosya」に保存**を確認してください。共有ページのシミュレーションはアプリのどちらのテーマでも意図的にdosyaの暗い受信者ページの色設定を使うため、明暗の別デザインを期待せず、幅を切り替えて確認してください。
5. **パスワードで保護**をオンにしてください。ロックされたサンプルに**このファイルはパスワードで保護されています**、パスワード欄、**ロック解除**、**アカウントは不要です。**が表示されることを確認してください。ロック解除前はファイル名、容量、送信者が隠されますが、許可されたブランド要素は表示されたままです。オフにすると開いた状態のサンプルに戻ります。
6. **メール**を選択してください。ローカルの共有ページのシミュレーションとは異なり、このタブは下書きをサーバーに送信し、**access_settings**、**manage_branding**、有料プランのブランディング利用資格、無効化されていないワークスペースが必要です。資格がない場合は**Branding is available on paid plans.**、ワークスペースが無効化されている場合は**Branding has been disabled for this workspace. Contact support.**、編集権限がない場合は**You do not have permission to change branding**が返されます。リクエストは最後の下書き変更から400 ms待って送られます。その間は**メールを描画しています。**、描画に失敗すると**メールのプレビューを表示できませんでした。**と表示されます。
7. メールのヘッダー、ロゴ、ワークスペース名を確認してください。ブランドカラーはメールには適用されず、サンプルは白黒のままです。送信元アドレスは`noreply@dosya.dev`のままで、プレビューによってサンプルメールは送信されません。
8. モーダルを閉じ、名前の切れ、アクセントカラーの見づらさ、適さないロゴを修正してから**表示**を開き直してください。問題がなければ設定ページで**ブランディングを保存**を選択してください。ロゴのアップロードや削除はすでに反映されています。名前、カラー、切り替えの変更には保存が必要です。

<figure class="help-screenshot"><a href="/screenshots/workspace-policy-security-2026-10-12.webp"><img src="/screenshots/workspace-policy-security-2026-10-12.webp" alt="受信者向けのセキュリティ設定が維持されているか、ブランディングのプレビューと併せて確認するワークスペースのポリシー画面。" width="1440" height="1000" loading="lazy" decoding="async" /></a><figcaption>外観のプレビューは表示を確認するもので、パスワード、受信者、有効期限、ダウンロードの制御を検証するものではないため、アクセスポリシーは別に確認してください。<a href="/screenshots/workspace-policy-security-2026-10-12.webp">スクリーンショットを原寸で開く</a>。</figcaption></figure>

## プレビューでは確認できないこと

共有ページのサンプルはブラウザ内で再現され、メールパネルはサーバーのテンプレートから生成され、権限のある編集者だけが使えます。どちらのパネルもアクセスログ行の作成、メール送信、ブランディング設定の保存、実際のリンクトークンの検証、受信箱への配送確認は行いません。サンプル値は固定されているため、実際の特に長いファイル名がどう収まるかも確認できません。

## 保存後に確認する

機密情報を含まない有効なリンクを作成または再利用し、サインアウトした状態で開いてください。ワークスペース名、ロゴ、アクセントカラー、ボタン、ロック状態を下書きと比較してください。メールのブランディングが重要な場合は、そのテスト共有を自分が管理するアドレスに送って、受信したメールのヘッダー、送信者名、`noreply@dosya.dev`アドレスを確認してください。この実際の比較により、保存済みの設定、利用資格、受信者への配送が一致するか確認できます。

## 確認できること

2つのプレビュータブには、コンテンツの送信やワークスペースの変更をせずに現在の下書きが表示されます。**ブランディングを保存**後、許可された受信者向けの画面やメールに下書きが適用され、アクセス保護は独立して引き続き動作します。

## 関連ガイド

- [共有ページのブランディングをカスタマイズする](/sharing/custom-branding)
- [共有リンクを作成する](/sharing/create-link)
- [共有リンクの分析を確認する](/sharing/analytics)
