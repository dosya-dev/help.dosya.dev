---
{
  "articleId": "hc-report-security-issue",
  "locale": "ja",
  "revision": 1,
  "title": "セキュリティの脆弱性を安全に報告する",
  "summary": "dosyaのバグ報奨金フォームから再現可能な脆弱性を報告し、他のユーザーのデータを守りながら、セキュリティ調査と不正利用やサポートの依頼を区別します。",
  "category": "troubleshooting",
  "articleSlug": "report-security-issue",
  "status": "published",
  "lastReviewed": "2026-11-08",
  "verification": "2026-10-15にsrc/pages/bug-bounty.astro、public/.well-known/security.txt、src/pages/report-abuse.astro、現在の送信フォームの項目と処理をローカルで照合しました。脆弱性の調査や外部への送信は行っていません。",
  "related": [
    "hc-contact-support-safely",
    "hc-support-privacy",
    "hc-suspicious-activity",
    "hc-encryption-at-rest"
  ],
  "keywords": [
    "セキュリティの脆弱性を報告",
    "dosyaバグ報奨金",
    "責任ある開示",
    "セキュリティ問題",
    "脆弱性報告",
    "security.txt セキュリティ"
  ],
  "sourceRevision": 1,
  "sourceHash": "7cc8c9c22feabb1068cc0ca68e6b415053ce630be77bb7c92c962fa9cec0ac17"
}
---
製品の脆弱性は[dosya.dev/bug-bounty](https://dosya.dev/bug-bounty/)にあるdosyaの**バグ報奨金フォーム**から報告してください。このフォームは報告の送信先であり、トリアージに必要な項目が用意されています。**security@dosya.dev**はプログラムに関する質問の窓口であり、脆弱性の報告先ではありません。

テストには**自分のアカウント**、ワークスペース、ファイル、データだけを使用してください。問題の実証に必要な最小限の証拠を得たら停止してください。他の人の内容にアクセスしたり、変更、ダウンロード、削除したりせず、破壊的なスキャンや大量のスキャンも行わないでください。

<figure class="help-screenshot"><a class="workflow-map-link" href="/screenshots/report-security-issue-workflow-map-2026-10-15.webp" data-light-href="/screenshots/report-security-issue-workflow-map-2026-10-15.webp" data-dark-href="/screenshots/report-security-issue-workflow-map-2026-10-15-dark.webp"><picture class="workflow-map"><source data-theme-source="dark" media="not all" srcset="/screenshots/report-security-issue-workflow-map-2026-10-15-dark.webp" type="image/webp" /><img src="/screenshots/report-security-issue-workflow-map-2026-10-15.webp" alt="範囲を限定した再現からフォーム送信、14日間のトリアージ目標までの安全な脆弱性報告の流れ。" width="1200" height="675" loading="lazy" decoding="async" /></picture></a><figcaption>安全な最小限の証拠を集め、影響を受ける対象と重大度を選び、専用フォームから再現可能な文章を送信してください。<a class="workflow-map-full" href="/screenshots/report-security-issue-workflow-map-2026-10-15.webp" data-light-href="/screenshots/report-security-issue-workflow-map-2026-10-15.webp" data-dark-href="/screenshots/report-security-issue-workflow-map-2026-10-15-dark.webp">スクリーンショットを原寸で開く</a>。</figcaption></figure>

## 手順：役立つ報告を送信する

1. 自分のアカウント内の専用テスト項目で動作を再現し、セキュリティ上の影響が明らかになったらすぐに停止してください。
2. 影響を受けるURLまたはコンポーネント、アカウントのロール、プラットフォーム、アプリのバージョン、時刻、前提条件、再現に必要な正確な手順を記録してください。
3. コンソール出力、リクエストのトレース、スクリーンショットから、秘密情報、セッションCookie、APIキー、個人データ、無関係なファイルの内容を除いてください。
4. [バグ報奨金フォーム](https://dosya.dev/bug-bounty/)を開き、**名前を入力**と**メール**を入力して、**Severity**と**Affected asset**を選択してください。
5. 再現手順、影響、安全な証拠を貼り付けてください。**ファイルは添付しないでください**。視覚的な証拠が必要な場合は、管理下にある動画または説明へのリンクを記載してください。
6. 1回だけ送信し、控えを保管してください。問題が重大で現在悪用可能な場合を除き、受付確認とトリアージの判断まで公開されている**14日間**を待ってください。

## 記載する内容

脆弱な対象と攻撃者が何を実行できるかを明記してください。期待される安全な動作と実際の結果も記載してください。リクエストが関係する場合は、機密情報を伏せたリクエストとレスポンス、HTTPメソッドとステータス、テストアカウントに属する識別子を示してください。

フォームで、**Web app (app.dosya.dev)**、**API (api.dosya.dev)**、**デスクトップアプリ**、**モバイルアプリ**、**CLI**、**WebDAV gateway**、**S3-compatible gateway**、**SFTP**、**Admin portal**、**SDK / public repositories**などから、影響を受ける対象に最も近いものを選択してください。仮定の攻撃連鎖ではなく実証された影響に基づいてCritical、High、Medium、Lowを選んでください。

回答目標は14日以内の受付確認とトリアージ判断です。判断は重大度を伴う受理、重複、または理由を伴う対象外です。受理された報告は報奨金と修正の協議に進みます。開示方針の標準は**90日**です。公開時期はセキュリティチームと調整してください。

## 状況に応じて別の窓口を選ぶ

- 違法または有害な共有コンテンツは、`/bug-bounty`ではなく[dosya.dev/report-abuse](https://dosya.dev/report-abuse/)から報告してください。
- セキュリティの脆弱性がないサインイン、請求、アップロード、ファイル復旧の問題はサポートに連絡してください。
- 自分のアカウントで不審なアクティビティを見つけた場合は、アカウントを保護し、サポートの調査中はセッションの証拠を保全してください。
- 対象が範囲内か不明な場合はテスト前にsecurity@dosya.devへ範囲やプログラムについて質問してください。

## 期待される結果

セキュリティチームが適切なフォームから、機密情報を伏せた再現可能な報告を1件受け取ります。他のユーザーの情報を露出させたりサービスを不安定にしたりせず、影響をトリアージするために十分な、範囲を限定した証拠が含まれます。

## 調査の境界

ソーシャルエンジニアリング、サービス拒否、クレデンシャルスタッフィング、可用性に影響する自動トラフィック、テスト後にデータを保持しようとする行為は避けてください。検証後はテストデータを削除してください。他の人の情報が予期せず表示された場合は停止し、コピーせず、報告でその境界を説明してください。

## 関連ガイド

- [プライバシーに配慮したサポート依頼の準備](/troubleshooting/contact-support-safely)
- [診断情報をサポートと安全に共有する](/troubleshooting/support-privacy)
- [不審なアカウントアクティビティへの対応](/account/suspicious-activity)
- [保存時と転送時の暗号化](/account/encryption-at-rest)

