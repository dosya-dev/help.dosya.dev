---
{
  "articleId": "hc-remote-download-address-not-allowed",
  "locale": "ja",
  "revision": 2,
  "title": "リモートダウンロードの「アドレスは許可されていません」エラーを確認する",
  "summary": "ブロックされたローカル、プライベート、HTTPS以外、またはリダイレクトされるアドレスを公開HTTPSファイルURLに置き換え、新しいダウンロードジョブがdosyaに受け付けられることを確認します。",
  "category": "integrations",
  "articleSlug": "remote-download-address-not-allowed",
  "status": "published",
  "lastReviewed": "2026-12-18",
  "verification": "「リモートダウンロードのアドレス拒否エラー」について、2026-10-14にリリース済みの実装と照合してローカルで確認しました：`apps/web/src/pages/integrations/remote-download.tsx`、`apps/api/src/lib/ssrf-guard.ts`、`apps/api/src/lib/remote-download/probe.ts`、`apps/api/src/pages/api/remote-downloads/index.ts`。本番画面は引き続き`apps/web/src/router.tsx`と対応するAPIハンドラーでルーティングされています。未リリースの動作は記載していません。2026-12-18にapps/api/src/lib/remote-download/daily-cap.tsのプラン別リモートダウンロード上限に合わせて改訂しました。",
  "related": [
    "hc-remote-download-errors",
    "hc-remote-download-start"
  ],
  "keywords": [
    "リモートダウンロード アドレス 許可されない",
    "リモートダウンロードの失敗の詳細",
    "dosyaヘルプ",
    "クラウドストレージ連携"
  ],
  "sourceRevision": 6,
  "sourceHash": "6353497320193fd96ba56c6f91a1b8885fc28249782a2796204ab307bf00a845"
}
---
dosyaのサーバー側ダウンロードでは公開HTTPSソースのみを受け付けます。アドレスのチェックはジョブの行が作成される前に安全でない入力を拒否するため、この問題は表の失敗した項目ではなく、**ダウンロードを開始できませんでした。**という通知の**This address isn’t allowed**として表示されます。

<figure class="help-screenshot"><a class="workflow-map-link" href="/screenshots/remote-download-address-not-allowed-help-workflow-2026-10-14.webp" data-light-href="/screenshots/remote-download-address-not-allowed-help-workflow-2026-10-14.webp" data-dark-href="/screenshots/remote-download-address-not-allowed-help-workflow-2026-10-14-dark.webp"><picture class="workflow-map"><source data-theme-source="dark" media="not all" srcset="/screenshots/remote-download-address-not-allowed-help-workflow-2026-10-14-dark.webp" type="image/webp" /><img src="/screenshots/remote-download-address-not-allowed-help-workflow-2026-10-14.webp" alt="アドレス拒否エラーを確認する4段階のフロー図。拒否されたURLとリダイレクトを調べ、スキーム、ホスト、ポート、最終アドレスを記録します。ローカルおよびプライベートの宛先を除き、ポート443の公開HTTPSを使います。公開ファイルURLを1回送信し、Fetch fileを選んで通知を待ちます。Download startedの通知と新しいQueued行を確認します。" width="1200" height="675" loading="lazy" decoding="async" /></picture></a><figcaption>この図は、拒否されたURLとリダイレクトを調べてスキーム、ホスト、ポート、最終アドレスを記録し、ローカルとプライベートの宛先を除いてポート443の公開HTTPSを使う流れを示します。公開ファイルURLを1回送信してFetch fileを選び、通知を待ちます。Download startedの通知と新しいQueued行を確認します。<a class="workflow-map-full" href="/screenshots/remote-download-address-not-allowed-help-workflow-2026-10-14.webp" data-light-href="/screenshots/remote-download-address-not-allowed-help-workflow-2026-10-14.webp" data-dark-href="/screenshots/remote-download-address-not-allowed-help-workflow-2026-10-14-dark.webp">スクリーンショットを原寸大で開く</a>。</figcaption></figure>

## 始める前に

対象のワークスペースで**連携 → リモートダウンロード**を開きます。メンバーであり、ファイルを追加できるロール権限が必要です。所有者がdosyaのサーバーによる取得を許可したソースURLを用意してください。

チェックではHTTPS以外のスキーム、明示された`443`以外のポート、`localhost`、`.local`、`.internal`のホストを拒否します。IPv4ではループバック、プライベート、リンクローカル、キャリアグレードNAT、dosya自身のオリジン、`224.0.0.0/3`のマルチキャストおよび予約済み範囲をブロックします。IPv6では`::`、`::1`、`fc00::/7`、`fe80::/10`と、埋め込まれたIPv4アドレスがブロック対象であるIPv4マッピング形式または互換形式をブロックします。DNSの応答もチェックし、リダイレクトのたびに再チェックします。リダイレクトは5回まで許可されます。

## 手順

1. 拒否されたアドレスを非公開のメモにコピーし、埋め込まれたトークンを公開せずにスキーム、ホスト名、指定されているポート、リダイレクト先を確認します。
2. `http://`をプロバイダーが発行した実際の`https://`ダウンロードURLに置き換えます。HTTPSエンドポイントが引き続きブロック対象のアドレスに解決される場合、文字列だけを変更しても解決しません。
3. 443以外のポートを削除し、ローカルマシン名、ルーターのアドレス、プライベートクラウドのエンドポイント、内部ネットワークへのリダイレクトURLを避けます。
4. 置き換えたURLをブラウザのプライベートウィンドウで試し、VPN、ローカルDNS、Cookie、対話的なサインインなしで公開ファイルの応答が返ることを確認します。
5. Remote download欄に新しいURLを貼り付け、目的の保存先が選択された状態で**ファイルを取得**を1回選択します。
6. **ダウンロードを開始しました。**通知と新しい**待機中**行を確認します。同じ拒否が再発した場合は、元のURLを繰り返し送信せず、すべてのリダイレクトを調べてください。

<figure class="help-screenshot"><a href="/screenshots/remote-downloads-overview-2026-10-13.webp"><img src="/screenshots/remote-downloads-overview-2026-10-13.webp" alt="アドレス拒否エラーの参考画面：dosyaのRemote Downloads概要ページ。" width="1200" height="630" loading="lazy" decoding="async" /></a><figcaption>アドレス拒否エラーの参考画面：dosyaのRemote Downloads概要ページ。<a href="/screenshots/remote-downloads-overview-2026-10-13.webp">スクリーンショットを原寸大で開く</a>。</figcaption></figure>

## 期待される結果

dosyaが公開HTTPSソースを受け付け、キューに入ったジョブを作成します。転送はdosyaのサーバーで実行されるため、成功の通知が表示されたらブラウザを閉じることができます。

DNSの名前解決に失敗すると**Couldn’t reach that URL**と表示されます。一方、プライベートな宛先へリダイレクトする公開URLは、安全でないアドレスとして拒否されます。拒否された試行ではジョブが作成されないため、実行中ジョブの枠も、直近24時間のリモートダウンロードの件数も消費しません。

## 関連ガイド

- [リモートダウンロードのトラブルシューティング](/integrations/remote-download-errors)
- [リモートダウンロードを開始する](/integrations/remote-download-start)
