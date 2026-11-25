---
{
  "articleId": "hc-mobile-backup-albums",
  "locale": "ja",
  "revision": 1,
  "title": "モバイルバックアップのアルバムを選ぶ",
  "summary": "AndroidのフォルダーやiPhoneのアルバムを選び、ライブラリへの限定アクセスと、今後のバックアップスキャンに含まれる端末内のメディアを確認します。",
  "category": "files",
  "articleSlug": "mobile-backup-albums",
  "status": "published",
  "lastReviewed": "2026-11-08",
  "verification": "apps/mobile/app/backup-folders.tsx、apps/mobile/src/backup/albumDefaults.ts、scanner.ts、filters.ts、settings.tsと対応する単体テストをローカルのコードで確認しました。この改訂版はまだ本番環境に公開されていません。",
  "related": [
    "hc-mobile-backup-setup",
    "hc-mobile-backup-settings"
  ],
  "keywords": [
    "モバイルバックアップ アルバム",
    "端末フォルダー バックアップ",
    "写真アルバム 選択",
    "クラウドストレージ",
    "ファイルバックアップ"
  ],
  "sourceRevision": 6,
  "sourceHash": "fb3c1a875098b498fad1ab80db8ae68814f4cdac6fc8d7a4680a8465f61f6c9f"
}
---
**デバイスのフォルダー**では、今後のスキャン対象となる写真ライブラリの範囲を絞ります。Androidではカメラ、スクリーンショット、ダウンロード、チャットアプリのフォルダーなどのメディアバケットが表示されます。iPhoneでは、内容が重複することのあるアルバムが表示されます。

<figure class="help-screenshot"><a class="workflow-map-link" href="/screenshots/mobile-backup-albums-workflow-map-2026-10-14.webp" data-light-href="/screenshots/mobile-backup-albums-workflow-map-2026-10-14.webp" data-dark-href="/screenshots/mobile-backup-albums-workflow-map-2026-10-14-dark.webp"><picture class="workflow-map"><source data-theme-source="dark" media="not all" srcset="/screenshots/mobile-backup-albums-workflow-map-2026-10-14-dark.webp" type="image/webp" /><img src="/screenshots/mobile-backup-albums-workflow-map-2026-10-14.webp" alt="すべてのフォルダー、対象リスト、選択なしの警告を示すアルバムと端末フォルダーの選択手順図。" width="1200" height="675" loading="lazy" decoding="async" /></picture></a><figcaption>今後のバックアップスキャンに含める、アクセス可能な写真や動画の対象を選びます。<a class="workflow-map-full" href="/screenshots/mobile-backup-albums-workflow-map-2026-10-14.webp" data-light-href="/screenshots/mobile-backup-albums-workflow-map-2026-10-14.webp" data-dark-href="/screenshots/mobile-backup-albums-workflow-map-2026-10-14-dark.webp">スクリーンショットを原寸大で開く</a>。</figcaption></figure>

## 手順

1. **設定 → バックアップ → デバイスのフォルダー**を開きます。画面がライブラリを読み取り、アルバムデータの読み込み中は**ライブラリを読み込んでいます…**と表示されます。
2. 各フォルダーやアルバムの名前と**N件**の表示を確認します。空の対象は表示されず、項目数の多い順に並びます。
3. **デバイスのフォルダー**で、含めたい対象だけをオンにします。フッターには、アクセス可能な総数のうち選択した項目数が表示されます。
4. **すべてのフォルダー**を使うには、すべてのスイッチをオンのままにします。このモードでは、後から作成されたAndroidのフォルダーやアルバムも自動的に含まれます。
5. すべてのスイッチをオフにすると、空の対象リストが保存され、**フォルダーが選択されていないため、バックアップされません。フォルダーを選択してください。**と表示されます。次のアップロードを行うには、少なくとも1つの対象をオンにしてください。
6. バックアップタブに戻ります。フィルターを変更すると、スキャン待ちの行が削除され、スキャンのウォーターマークがリセットされます。次回の実行時に、アクセス可能なライブラリが新しい選択に基づいて再評価されます。すでにキューに入った処理やアップロード済みの項目はそのまま残ります。

Androidに新規インストールすると、dosyaはCameraまたはDCIMのバケットを探し、標準で選択します。カメラのバケットを識別できない場合は、メディアを通知なく除外せず、すべてのフォルダーを対象にして、一度だけ確認を促します。フィルター導入前からのインストールでも、選択を変更するまでは広い対象範囲が維持されます。

iPhoneでは、標準でアクセス可能なライブラリ全体が対象です。アルバムは重複することがあり、1つの項目が複数のアルバムに属する場合も、どのアルバムにも属さない場合もあります。選択したアルバムのスキャンでは、実行ごとに項目を記録し、同じ項目が2回出力されるのを防ぎます。そのため、同じ写真を含む2つのアルバムを選んでも、クラウドにコピーが2つ作られることはありません。

OSのアクセス権が対象の上限を決めます。iOSの写真への限定アクセスやAndroid 14の選択した写真へのアクセスでは、**すべてのフォルダー**を選んでも、dosyaが一覧表示できるのはアプリに許可された項目だけです。バックアップタブには**写真へのアクセスが制限されています**と表示され、端末の設定を開いてアクセス範囲を広げられます。どのアルバムも読み取れない場合、この画面には**フォルダーが見つかりません。写真へのアクセスを許可して、バックアップ対象を選択します。**と表示されます。

フォルダーの選択ではクラウドの保存場所は変わりません。対象の項目は、設定済みの各ワークスペース内の`Mobile Backup/<device name>/Camera Roll/YYYY/MM`に保存されます。端末のフォルダーを対象から外しても、クラウド上のコピーや端末上のオリジナルは削除されません。

<figure class="help-screenshot"><a href="/screenshots/app-choice-mobile-availability-2026-10-12.webp"><img src="/screenshots/app-choice-mobile-availability-2026-10-12.webp" alt="iPhoneの写真またはAndroid MediaStoreでフォルダー選択を試すためのモバイルアプリのインストール方法。" width="900" height="766" loading="lazy" decoding="async" /></a><figcaption>アルバムの扱いは、インストールしたiOSまたはAndroidアプリのメディアライブラリの仕組みに従います。<a href="/screenshots/app-choice-mobile-availability-2026-10-12.webp">スクリーンショットを原寸大で開く</a>。</figcaption></figure>

## 期待される結果

バックアップ画面の対象範囲には、選択した対象のうちOSからアクセスできるものが反映されます。有効な対象内のバックアップ条件を満たす新しい項目は、次に実行が許可されたときにキューに入ります。無効な対象にしか存在しない新しい項目はバックアップの対象外です。

結果を確認する際は、古いクラウドファイルに頼らず、新しく作った、問題のない項目を2件使ってください。1件は対象に含まれる場所に、もう1件は対象外の場所にだけ置きます。アップロード済みの項目は、現在の選択に関係なく表示されます。

## 関連ガイド

- [モバイルライブラリのコピーを始める](/files/mobile-photo-backup)
- [メディアと保存場所のルールを設定する](/files/mobile-backup-settings)
