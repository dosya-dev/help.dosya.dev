---
{
  "articleId": "hc-mobile-backup-retry-failed",
  "locale": "ja",
  "revision": 1,
  "title": "モバイルバックアップの失敗項目を再試行する",
  "summary": "モバイルバックアップのエラー行をまとめてリセットし、フォアグラウンドとバックグラウンドの5回の試行制限の違い、容量によるスキップと重大な一時停止への対処を確認します。",
  "category": "files",
  "articleSlug": "mobile-backup-retry-failed",
  "status": "published",
  "lastReviewed": "2026-11-08",
  "verification": "2026-10-14にapps/mobile/app/backup-failed.tsx、apps/mobile/app/(tabs)/backup.tsx、apps/mobile/src/backup/ledger.ts、apps/mobile/src/backup/orchestrator.ts、apps/mobile/src/backup/transport/backgroundTransport.ts、apps/mobile/src/backup/ui/ActivityFeed.tsx、apps/mobile/src/backup/ui/CoverageRing.tsxを基にローカルでコードを確認しました。本番環境での動作は検証しておらず、この改訂版は公開待ちです。",
  "related": [
    "hc-mobile-backup-progress",
    "hc-mobile-background"
  ],
  "keywords": [
    "モバイルバックアップ 失敗 再試行",
    "モバイルバックアップの状態とウィジェット",
    "dosyaヘルプ",
    "クラウドストレージ"
  ],
  "sourceRevision": 5,
  "sourceHash": "cdd73d03f230debc29185cca3a011fc70fc0e5c5d2040da2707571db274dd5f5"
}
---
dosyaの**失敗した項目**画面には、現在の状態が`error`の台帳行がすべて表示されます。5回の試行に達するまで待つ必要はありません。再試行の動作は、フォアグラウンド処理、バックグラウンドの一時保存、ネイティブのバックグラウンド転送で異なります。

<figure class="help-screenshot"><a class="workflow-map-link" href="/screenshots/mobile-backup-retry-failed-help-workflow-2026-10-14.webp" data-light-href="/screenshots/mobile-backup-retry-failed-help-workflow-2026-10-14.webp" data-dark-href="/screenshots/mobile-backup-retry-failed-help-workflow-2026-10-14-dark.webp"><picture class="workflow-map"><source data-theme-source="dark" media="not all" srcset="/screenshots/mobile-backup-retry-failed-help-workflow-2026-10-14-dark.webp" type="image/webp" /><img src="/screenshots/mobile-backup-retry-failed-help-workflow-2026-10-14.webp" alt="モバイルバックアップの失敗時の手順。失敗項目を開いてすべてのエラー行を確認し、共通の原因を解消して一括再試行し、別の一時停止状態を解除して結果を確認します。" width="1200" height="675" loading="lazy" decoding="async" /></picture></a><figcaption>モバイルバックアップの失敗時の手順：**Failed items**を開いてすべてのエラー行を確認し、共通の原因を解消して一括操作の**_N_をすべて再試行**を使い、別の**Paused**状態を解除して結果を確認します。<a class="workflow-map-full" href="/screenshots/mobile-backup-retry-failed-help-workflow-2026-10-14.webp" data-light-href="/screenshots/mobile-backup-retry-failed-help-workflow-2026-10-14.webp" data-dark-href="/screenshots/mobile-backup-retry-failed-help-workflow-2026-10-14-dark.webp">スクリーンショットを原寸大で開く</a>。</figcaption></figure>

**画面の内容**

バックアップの失敗件数を開くと**失敗した項目**に移動します。現在のワークスペースの`error`行をすべて読み込みます。1回だけ失敗した行も、5回の試行を使い切った行も対象です。リストには最新のエラー行が最大200件表示され、それを超える場合は**_N_件中、最新の200件を表示しています。**と表示されます。ボタンの件数とリセットの対象には実際の台帳の合計数が使われます。

## 手順

1. 表示されたファイル名とエラーの内容を確認し、共通の原因を解消します。原因に応じて、写真へのアクセスの復旧、元ファイルを読み取れる状態への変更、保存先のロック解除や権限付与、再接続、ワークスペースのストレージやメンバーシップの問題の解決を行ってください。
2. 表示されたエラーの原因が分からない場合は**これらの問題を報告**を選択します。レポートには表示上限の200件を超える行も含めた`error`行の合計数が記載されます。
3. **1件を再試行**または**_N_をすべて再試行**を選択します。項目の詳細画面や行ごとの再試行操作はありません。一括操作により、現在のワークスペースのすべての`error`行が`pending`に変更され、試行回数がゼロになり、保存されたエラーが消去されて、バックアップが開始されます。
4. **1件を再試行中**または**_N_件を再試行中**の表示を確認します。リセットや実行の呼び出しで例外が発生した場合、dosyaは**再試行できませんでした：_理由_**と表示します。
5. クラウドの**ファイル**を確認し、**失敗した項目**を開き直します。成功した行はエラー一覧から消えます。現在も失敗している項目は、新しいエラーと試行回数とともに再表示されることがあります。

### 処理経路による5回の試行制限の違い

フォアグラウンド処理では、試行回数が5回未満の`error`行は後の実行で再試行できます。5回目の試行後はスキャナーの対象外になります。一方、ネイティブのバックグラウンド転送ができなかった場合、行は`pending`に戻り、試行回数が1回増えるため、`attempts < 5`の間はプランナーが再試行できます。

ネイティブのバックグラウンド一時保存結果を読み取れない場合も、試行回数が増え、行は`pending`のままです。5回に達するとプランナーの対象外になりますが、`error`行にはならないため、**失敗した項目**には表示されず、**_N_をすべて再試行**の対象にもなりません。元ファイルが読み取れるようになってもこの状態から進まない場合は、失敗画面でリセットされることを期待せず、状況を報告してください。

バックグラウンドで一時保存されたファイルが空の場合や、直接アップロードの初期化が拒否された場合は、直ちに`error`になります。その行は**失敗した項目**に表示され、試行回数が5回未満でも一括再試行操作を待ちます。ネイティブの一時保存の処理上限やデバイスの空き容量不足による停止では、項目の試行回数は増えません。

### スキップされたファイルと重大な一時停止

**サイズ上限によりスキップ**の行は再試行の対象ではありません。**サイズ上限を変更**を使ってください。同じ設定で再試行すると、再びスキップされます。このリストも最新の行を最大200件読み込みますが、実際の合計数は維持されます。

ワークスペースの重大なエラーでは、影響を受けた項目が記録され、後続の項目が始まる前に別の**一時停止中**状態になることがあります。ワークスペースの問題を解消し、メインの**バックアップ**画面に戻って、**タップして再試行**と表示された**一時停止中**バックアップ操作をタップします。**_N_をすべて再試行**はエラー行をリセットしますが、それだけではワークスペースの一時停止は解除されません。

エラー行も容量によるスキップも残っていない場合、画面に**失敗した項目はありません。このワークスペースのすべての項目は完了またはキューに入っています。**と表示されます。画面は`error`行と`skipped_large`行だけを確認するため、この表示には試行上限に達した保留中のバックグラウンド一時保存行が含まれることがあります。

## 実行結果

一括ボタンは、原因を解消した後、現在のワークスペースの表示・非表示を問わずすべての`error`行をリセットし、実行を開始します。容量によるスキップ、別のワークスペースの一時停止、上限に達して`pending`のままのバックグラウンド一時保存行には、それぞれ別の対処が必要です。

## 関連ガイド

- [モバイルバックアップを監視する](/files/mobile-backup-progress)
- [一時停止したバックグラウンドバックアップを修正する](/troubleshooting/mobile-background-backup)
