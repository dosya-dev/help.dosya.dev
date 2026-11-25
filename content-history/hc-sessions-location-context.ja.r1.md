---
{
  "articleId": "hc-sessions-location-context",
  "locale": "ja",
  "revision": 1,
  "title": "セッションの場所とIPアドレスを確認する",
  "summary": "操作する前に、VPN、通信事業者、位置情報の推定に関する注意点を踏まえ、dosyaのセッションの場所とIPアドレスを確認して、見覚えのないサインインかどうかを判断します。",
  "category": "account",
  "articleSlug": "sessions-location-context",
  "status": "published",
  "lastReviewed": "2026-11-08",
  "verification": "apps/api/src/pages/api/me/sessions/index.ts、apps/api/src/lib/geo.ts、apps/api/src/lib/notifications/request-context.tsをもとにローカルのコードを検証しました。本番環境のセッションの動作は確認していません。",
  "related": [
    "hc-sessions",
    "hc-suspicious-activity"
  ],
  "keywords": [
    "セッションの場所の確認",
    "アカウントのセッションとセキュリティの確認",
    "dosyaヘルプ",
    "安全なクラウドストレージ"
  ],
  "sourceRevision": 5,
  "sourceHash": "8ec507e81f57228a7c67ac8d2b5a746b6461231fb8e03fa89735a6ee02e9a9cf"
}
---
ブラウザのセッション行には、サインイン時に記録された場所とIPアドレスが表示されることがあります。現在の一覧ではモバイルアプリの行にこれらの項目は表示されません。場所はIPアドレスから推定された手がかりであり、デバイスのGPSではありません。

<figure class="help-screenshot"><a href="/screenshots/sessions-location-context-help-workflow-2026-10-14.webp"><img src="/screenshots/sessions-location-context-help-workflow-2026-10-14.webp" alt="ブラウザの場所、IPアドレス、デバイスのラベル、経過時間を、VPNや通信事業者による説明と比較するセッションの場所の確認図。" width="1200" height="675" loading="lazy" decoding="async" /></a><figcaption>パスワードを変更してセッションを無効化するか判断する前に、記録されたブラウザ情報と通知時刻を合わせて確認します。<a href="/screenshots/sessions-location-context-help-workflow-2026-10-14.webp">スクリーンショットを原寸で開く</a>。</figcaption></figure>

## 手順

1. **プロフィール → セッション**を開き、自分の**現在のセッション**行を確認します。
2. ブラウザの行では、ブラウザ名の後にある情報を読みます。dosyaは取得できた値を、記録された場所、IPアドレス、セッションの経過時間の順に並べます。
3. 場所やIPアドレスがない場合は省略されます。表示が短いことをセッションが安全な証拠と判断しないでください。
4. アドレスを自宅、職場、VPNの出口、モバイル通信事業者のゲートウェイ、企業のプロキシと比較します。共有ネットワークでは異なるデバイスが同じパブリックIPを使うことがあります。
5. 場所をデバイスのラベルや時刻と比較します。都市名が正しいだけではセッションを認証できず、離れた都市の表示はデータベースの誤りの場合もあります。
6. 複数の情報を合わせても見覚えがない場合は、パスワードを変更して**他のすべてのセッションを無効化**を選択します。サポート用にセキュリティ通知の正確な時刻、ブラウザ、OS、IPアドレスを保存してください。

<figure class="help-screenshot"><a href="/screenshots/sessions-review-2026-10-10.webp"><img src="/screenshots/sessions-review-2026-10-10.webp" alt="Unknown deviceと表示された2件のブラウザ行。Firefox、Brisbane、IPアドレス、現在アクティブの表示があり、下の行にはCurrentバッジがあります。" width="1160" height="730" loading="lazy" decoding="async" /></a><figcaption>この画面のブラウザ行には、Firefoxのラベルと現在アクティブの時刻表示の間に都市名とIPアドレスが表示されています。<a href="/screenshots/sessions-review-2026-10-10.webp">スクリーンショットを原寸で開く</a>。</figcaption></figure>

一覧には大まかな場所とともにIPアドレスがそのまま表示されることがあります。どちらもデバイスの正確な物理的位置を示さず、ブラウザの行はサインイン後の移動を追跡しません。

## 完了後の状態

複数の情報を使い、各ブラウザの場所が一致しているか、説明できるか、不審かを判断します。モバイルの行はアプリのラベルと経過時間で確認します。地理情報だけに頼らず、不審な認証情報を無効化します。

## 関連ガイド

- [有効なセッションを確認する](/account/sessions)
- [不審な操作を報告する](/account/suspicious-activity)
