---
{
  "articleId": "hc-remote-download-source-changed",
  "locale": "ja",
  "revision": 1,
  "title": "リモートの転送元ファイルが変わった場合に再試行する",
  "summary": "dosyaが長さや検証情報の変更を検出したら、変更される可能性のある転送元URLを差し替えます。新しいジョブを開始し、最初から転送したファイルを確認します。",
  "category": "integrations",
  "articleSlug": "remote-download-source-changed",
  "status": "published",
  "lastReviewed": "2026-11-08",
  "verification": "「リモートの転送元ファイルが変わった場合に再試行する」について、2026-10-14にリリース済みの実装と照合してローカルで確認しました：`apps/web/src/pages/integrations/remote-download.tsx`、`apps/api/src/lib/remote-download/chunks.ts`、`apps/api/src/lib/remote-download/durable-object.ts`。本番画面は引き続き`apps/web/src/router.tsx`と対応するAPIハンドラーでルーティングされています。未リリースの動作は記載していません。",
  "related": [
    "hc-remote-download-errors",
    "hc-remote-download-start"
  ],
  "keywords": [
    "リモートダウンロード 転送元 変更",
    "リモートダウンロードの失敗の詳細",
    "dosyaヘルプ",
    "クラウドストレージ連携"
  ],
  "sourceRevision": 5,
  "sourceHash": "4655b68664fc2589958d315d03eb0868d03d65fe8c8bb493955f2e2d965cd455"
}
---
dosyaは転送前に転送元を事前確認し、完了まで同じオブジェクトであることを前提とします。範囲ジョブは`If-Range`を通じて強いETagを送信します。`206`を想定したところ`200`のレスポンスが返された場合、検証情報が一致しなくなったことを示します。ストリームモードでも受信したバイト数を事前確認時のサイズと比較します。

<figure class="help-screenshot"><a class="workflow-map-link" href="/screenshots/remote-download-source-changed-help-workflow-2026-10-14.webp" data-light-href="/screenshots/remote-download-source-changed-help-workflow-2026-10-14.webp" data-dark-href="/screenshots/remote-download-source-changed-help-workflow-2026-10-14-dark.webp"><picture class="workflow-map"><source data-theme-source="dark" media="not all" srcset="/screenshots/remote-download-source-changed-help-workflow-2026-10-14-dark.webp" type="image/webp" /><img src="/screenshots/remote-download-source-changed-help-workflow-2026-10-14.webp" alt="リモートの転送元ファイルが変わった場合に再試行する4段階のフロー図。予定サイズと現在の進捗を記録し、失敗した行を証拠として残します。変更される最新ファイルのリンクを避け、変更されない1つのリビジョンのURLを取得します。新しい転送をゼロバイトから開始します。転送元が変わった部分データは再開できません。保存された長さを最終的な転送元と比較し、バイト数が一致してから片付けます。" width="1200" height="675" loading="lazy" decoding="async" /></picture></a><figcaption>この図は、予定サイズと現在の進捗を記録し、失敗した行を証拠として残すところから始まります。変更される最新ファイルのリンクを避け、変更されない1つのリビジョンのURLを取得します。新しい転送をゼロバイトから開始します。転送元が変わった部分データは再開できません。保存された長さを最終的な転送元と比較し、バイト数が一致してから片付けます。<a class="workflow-map-full" href="/screenshots/remote-download-source-changed-help-workflow-2026-10-14.webp" data-light-href="/screenshots/remote-download-source-changed-help-workflow-2026-10-14.webp" data-dark-href="/screenshots/remote-download-source-changed-help-workflow-2026-10-14-dark.webp">スクリーンショットを原寸大で開く</a>。</figcaption></figure>

## 始める前に

**ダウンロード元のサーバーでファイルが変更されました**は終了した状態として扱ってください。dosyaは部分オブジェクトを片付け、2つのリビジョンのバイトを混ぜて転送を続けることはありません。

署名付きURLでも、提供元が同じアドレスの内容を再生成すると、内容が変わる可能性があります。変更されないバージョンのURLか、転送中ずっと内容が変わらない新しいエクスポートを選んでください。

## 手順

1. 失敗した行のファイル名、予定された合計、進捗を記録し、転送元を確認する間は行を表示したままにします。
2. dosyaのジョブ開始後にオブジェクトが置き換えられた、再生成された、切り詰められたか、またはまだアップロード中だったかを転送元の所有者に確認します。
3. 転送元ファイルの作成を完了し、変更されるエンドポイントを再利用せず、最終バージョンに紐付いた新しい公開HTTPS URLを取得します。
4. URLを非公開でテストし、2回のリクエストで報告される合計が変わらないことを確認します。範囲リクエストに対応する転送元は合計と強いETagを伴う`206`を返す必要があります。
5. 意図したフォルダーに向けて新しいリモートダウンロードジョブを開始します。失敗した行には部分データから再開する操作はありません。
6. **完了**を確認し、保存されたバイト数を最終的な転送元と比較してから、終了した行のXで古い行を消します。

<figure class="help-screenshot"><a href="/screenshots/remote-downloads-overview-2026-10-13.webp"><img src="/screenshots/remote-downloads-overview-2026-10-13.webp" alt="リモートの転送元ファイルが変わった場合の再試行に関する参考画面：dosyaのRemote Downloads概要ページ。" width="1200" height="630" loading="lazy" decoding="async" /></a><figcaption>リモートの転送元ファイルが変わった場合の再試行に関する参考画面：dosyaのRemote Downloads概要ページ。<a href="/screenshots/remote-downloads-overview-2026-10-13.webp">スクリーンショットを原寸大で開く</a>。</figcaption></figure>

## 期待される結果

新しい転送はゼロバイトから始まり、1つの転送元リビジョンだけから全体が転送されます。変更されたジョブの部分データがdosyaのファイルになることはありません。

提供元が同じURLを継続的に書き換える場合は、完成したオブジェクトをローカルにダウンロードしてからdosyaでアップロードしてください。不安定なアドレスに新しいリモートジョブを送ると、同じエラーが再発することがあります。

## 関連ガイド

- [リモートダウンロードの問題を解決する](/integrations/remote-download-errors)
- [リモートダウンロードを開始する](/integrations/remote-download-start)
