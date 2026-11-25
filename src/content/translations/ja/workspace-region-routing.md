---
{
  "articleId": "hc-workspace-region-routing",
  "locale": "ja",
  "revision": 1,
  "title": "ワークスペースのストレージリージョンと経路を理解する",
  "summary": "作成時に選んだワークスペースの場所を確認し、リージョン配置と経路を理解して、別の場所が必要な場合にデータを安全に移行します。",
  "category": "workspaces",
  "articleSlug": "region-and-routing",
  "status": "published",
  "lastReviewed": "2026-11-09",
  "verification": "2026-10-14にapps/web/src/pages/create-workspace.tsx、settings.tsx、apps/api/src/pages/api/regions.ts、workspaces/index.ts、workspaces/[id]/index.ts、lib/workspace/region.ts、lib/workspace-do/location.tsと各テストをローカルで確認しました。本番リクエストは行っていません。",
  "related": [
    "hc-create-workspace-region",
    "hc-switch-workspaces"
  ],
  "keywords": [
    "ストレージリージョン",
    "データの場所",
    "転送経路",
    "クラウドストレージ"
  ],
  "sourceRevision": 7,
  "sourceHash": "e9bc894eb1ca3e5d5244831e358bc674c23c52c706440454ba1341b13f8bc2ba"
}
---
ワークスペースの**保存場所**は作成時に選択します。dosyaは保存された場所を使ってワークスペースサービスの配置先と承認されたリージョンのオブジェクトバケットを選びます。アップロードでファイルごとに場所を上書きすることはできません。

場所はワークスペースごとに固定されます。高速なネットワーク経路、近くのエッジ、プロトコルのエンドポイント、アップロード元の場所によって変更されることはありません。

<figure class="help-screenshot"><a class="workflow-map-link" href="/screenshots/region-and-routing-workflow-map-2026-10-14.webp" data-light-href="/screenshots/region-and-routing-workflow-map-2026-10-14.webp" data-dark-href="/screenshots/region-and-routing-workflow-map-2026-10-14-dark.webp"><picture class="workflow-map"><source data-theme-source="dark" media="not all" srcset="/screenshots/region-and-routing-workflow-map-2026-10-14-dark.webp" type="image/webp" /><img src="/screenshots/region-and-routing-workflow-map-2026-10-14.webp" alt="作成時の変更できない選択、現在の設定値、別の場所へのコピー確認計画を示すワークスペースの場所の確認。" width="1200" height="675" loading="lazy" decoding="async" /></picture></a><figcaption>ワークスペース情報で保存された場所を確認します。要件が変わった場合は移行先のワークスペースを作成し、元のデータを削除する前にコピーを検証してください。<a class="workflow-map-full" href="/screenshots/region-and-routing-workflow-map-2026-10-14.webp" data-light-href="/screenshots/region-and-routing-workflow-map-2026-10-14.webp" data-dark-href="/screenshots/region-and-routing-workflow-map-2026-10-14-dark.webp">スクリーンショットを原寸大で開く</a>。</figcaption></figure>

## 場所の選択方法

作成フォームは現在のカタログを読み込み、リクエストの国または大陸から推奨場所を初期選択します。カタログを読み込めない場合もフォームは使用でき、サーバーが推奨場所を選択します。地域情報がない場合の代替はシドニー（`ap-southeast-2`）です。認識できないコードを送信すると**Unknown location**として拒否されます。

現在カタログには北米、南米、欧州、アジア太平洋、中東、アフリカの46都市があります。作成者には都市名が選択肢として表示されます。複数の都市名が同じリージョンのバケットやサービス配置先のヒントに対応する場合があります。EU加盟国の9つの選択肢にはEUの管轄が適用されます。ロンドンとイスタンブールは欧州の選択肢ですが、このEU管轄には対応しません。

<figure class="help-screenshot"><a href="/screenshots/workspace-location-picker-2026-10-12.webp"><img src="/screenshots/workspace-location-picker-2026-10-12.webp" alt="恒久的なワークスペースの場所を送信する前に都市を選択した、ワークスペース作成画面の場所選択。" width="448" height="780" loading="lazy" decoding="async" /></a><figcaption>作成後は場所を変更できないため、場所の選択欄はワークスペースの作成時に表示されます。<a href="/screenshots/workspace-location-picker-2026-10-12.webp">スクリーンショットを原寸大で開く</a>。</figcaption></figure>

## 手順

1. 場所を確認したいワークスペースに切り替えます。
2. **設定 → ワークスペース情報**を開き、読み取り専用の**保存場所**の行を確認します。都市名と、異なる場合は保存されたリージョンコードが括弧内に表示されます。
3. 組織のデータ保存場所に関する決定に記録されたリージョンと比較します。遅延、IPの位置情報、連携のエンドポイント文字列から保存場所を推測しないでください。
4. 現在の場所で問題なければ変更せずにそのままにします。場所を保存する操作はありません。
5. 別の場所が必要な場合は**ワークスペースを作成**を開き、移行先の**保存場所**を選びます。必要に応じてアカウントの未割り当て容量に収まるストレージ上限を設定します。
6. 管理されたサンプルを新しいワークスペースにコピーまたはアップロードします。全データを移す前に、ファイル名、正確なバイト数、内容、選択した移行先を確認してください。
7. **移行先のアクセス**について、必要に応じてメンバーシップ、API認証情報、共有リンク、ファイルリクエスト、自動化の対象を再作成します。ファイルのバイトデータをコピーしても、これらのワークスペースに紐付くレコードは移行先の対象にはなりません。
8. ファイル数とバイト数を照合し、受信者や連携が新しいリンクを使用するまでは移行元を保持します。移行元ワークスペースを削除すると、残っているファイル、バージョン、ゴミ箱、共有、メンバーは完全に削除されます。

## 場所を変えない経路の詳細

- ワークスペースの設定が有効な場合、アップロード元のおおよその位置がメタデータに記録されることがあります。オブジェクトの配置先とは無関係です。
- ブラウザのアップロードとダウンロードは、そのワークスペースに割り当てられたバケット用の短期間有効な署名付きURLを使用します。Cloudflareのネットワークを通過しても、保存されたワークスペースの選択は変わりません。
- S3互換クライアントは文書化された署名リージョンとゲートウェイエンドポイントを使用します。このプロトコル設定はワークスペースが移動した証拠ではありません。
- 同じワークスペース内でコピーすると既存のファイルメタデータはワークスペースのリージョンを保持します。移行先では、その場所に基づく新しいレコードが作成されます。

## エラーと対処

**Location is fixed when a workspace is created.** サーバーは`default_region`の更新を試みるとHTTP 409を返し、どのロールや権限でも上書きできません。必要な場所にワークスペースを作成し、検証しながら移行してください。

**Couldn't load the list of locations. Try again.** カタログのリクエストを再試行してください。利用できない状態が続く場合、手動選択なしで作成を続けると、サーバーが現在の地域に基づく推奨場所を選びます。

**このワークスペースの保存場所を選択してください。** 選択欄は正常に読み込まれましたが、選択肢が選ばれていません。送信前に承認された都市を選択してください。

**Only … GB of your plan is unallocated.** 移行先の任意の上限が残りの整数GBの割り当てを超えています。新しい上限を下げる、別の所有ワークスペースの上限を下げる、またはストレージを追加してください。

**Free plan allows a maximum of 3 workspaces. Upgrade to create more.** リージョンの選択自体はプランによる制限を受けませんが、無料プランのオーナーが3つの上限に達している場合、アップグレードするか所有ワークスペースを減らすまで移行先を作成できません。

## 期待される結果

更新後もワークスペース情報には同じ変更できない場所が表示されます。移転が必要だった場合、移行先には別途選択した場所が表示され、元データを取り消し不能な方法で削除する前に、検証済みのコピーへアクセスできます。

## 関連ガイド

- [ワークスペースを作成して場所を選ぶ](/workspaces/create-and-choose-region)
- [ワークスペースを切り替える](/account/switch-workspaces)
