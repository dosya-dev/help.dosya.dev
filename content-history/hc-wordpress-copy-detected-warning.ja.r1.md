---
{
  "articleId": "hc-wordpress-copy-detected-warning",
  "locale": "ja",
  "revision": 1,
  "title": "WordPressのコピー検出の警告に対応する",
  "summary": "クローンを特定して新しいバックアップを停止し、継続するインストールを接続して、WordPressのコピー検出の警告に対処します。",
  "category": "integrations",
  "articleSlug": "wordpress-copy-detected-warning",
  "status": "published",
  "lastReviewed": "2026-11-09",
  "verification": "2026-10-14にapps/api/src/pages/api/wp/sites/[id]/heartbeat.ts、apps/api/src/pages/api/wp/backups/index.ts、apps/wordpress/src/Wp/Connector.php、apps/web/src/pages/integrations/wordpress.tsx、apps/wordpress/src/Wp/Admin/ViewModel/ConnectCard.phpの実装をローカルで確認しました。WordPressの本手順の本番環境の動作は試しておらず、この改訂版は公開待ちです。",
  "related": [
    "hc-wordpress-backups",
    "hc-wordpress-review-backup-status"
  ],
  "keywords": [
    "WordPress コピー検出 警告",
    "WordPressバックアップの詳細",
    "dosyaヘルプ",
    "クラウドストレージ連携"
  ],
  "sourceRevision": 5,
  "sourceHash": "292a0612b7b9bf3f6210f9109ce9189ea92ac26f0dffb307a435c4beaf64c7a9"
}
---
dosyaは保存されたフィンガープリントでWordPressインストールを識別します。同じ認証情報から異なるサイトURLまたはホームURLが報告された場合、クローンが元のサイトのバックアップチェーンに通知なく書き込むことを防ぐため、その接続を**コピーが検出されました。サイトを確認してください。**としてマークします。

<figure class="help-screenshot"><a class="workflow-map-link" href="/screenshots/wordpress-copy-detected-warning-help-workflow-2026-10-14.webp" data-light-href="/screenshots/wordpress-copy-detected-warning-help-workflow-2026-10-14.webp" data-dark-href="/screenshots/wordpress-copy-detected-warning-help-workflow-2026-10-14-dark.webp"><picture class="workflow-map"><source data-theme-source="dark" media="not all" srcset="/screenshots/wordpress-copy-detected-warning-help-workflow-2026-10-14-dark.webp" type="image/webp" /><img src="/screenshots/wordpress-copy-detected-warning-help-workflow-2026-10-14.webp" alt="コピー検出の行を記録し、元のサイトとクローンを区別し、コピーされた認証情報を接続解除して、対象サイトの別のフォルダーを確認する4つのパネル。" width="1200" height="675" loading="lazy" decoding="async" /></picture></a><figcaption>コピー検出の行を記録し、元のサイトとクローンを区別して、コピーされた認証情報を接続解除し、対象サイトの別のフォルダーを確認してください。<a class="workflow-map-full" href="/screenshots/wordpress-copy-detected-warning-help-workflow-2026-10-14.webp" data-light-href="/screenshots/wordpress-copy-detected-warning-help-workflow-2026-10-14.webp" data-dark-href="/screenshots/wordpress-copy-detected-warning-help-workflow-2026-10-14-dark.webp">スクリーンショットを原寸で開く</a>。</figcaption></figure>

## 手順

1. dosyaで**連携 → WordPress**を開き、**コピーが検出されました。サイトを確認してください。**と表示された行を確認してください。どちらかのインストールを変更する前に、サイト名、URL、ワークスペース、最後のバックアップを記録してください。
2. URLの変更が意図した移行、ステージングのクローン、想定外のデータベースコピーのどれによるものか判断してください。両方のインストールで同じ保存済みサイトキーを使い続けないでください。
3. 接続を引き継がないコピーで定期バックアップを一時停止してください。クローンの疑いがあるサイトは状態を報告でき、すでに進行中のバックアップを完了できる場合もありますが、APIはすべての新規バックアップ登録を拒否します。
4. 継続するインストールで**dosya Backup → dosya**を開き、コピーされた認証情報がまだ読み取れる場合は接続解除してください。保存済みのdosyaバックアップは保持されます。
5. **Connect again**を選択し、目的のワークスペースを承認して、新しい制限付き接続を作成してください。再接続では接尾辞の付いた新しいサイトフォルダーが作成される場合があります。古いチェーンは結合されません。
6. 対象のインストールから手動バックアップを1回実行してください。新しいサイトの行とフォルダーを確認し、新しいコピーを確認してから古いサイト接続を別途保持または削除してください。

コピーの警告は認証情報の識別を保護するためのもので、侵害の証拠ではありません。想定外のコピーであった場合は、両方のURLと最後に成功した時刻を記録してください。

<figure class="help-screenshot"><a href="/screenshots/wordpress-integration-overview-2026-10-13.webp"><img src="/screenshots/wordpress-integration-overview-2026-10-13.webp" alt="WordPressのコピー検出の警告に対応する際の参考となるdosya WordPressプラグインの概要ページ。" width="1200" height="630" loading="lazy" decoding="async" /></a><figcaption>WordPressのコピー検出の警告に対応する際の参考となるdosya WordPressプラグインの概要ページ。<a href="/screenshots/wordpress-integration-overview-2026-10-13.webp">スクリーンショットを原寸で開く</a>。</figcaption></figure>

## 確認できること

対象のWordPressインストールだけが新しい認証情報で新規バックアップを登録できます。以前のリモートバックアップは元のフォルダーに残り、新しい接続はクローンのデータを古い記録に通知なく追加せず、独自のチェーンを開始します。

## 関連ガイド

- [WordPressのバックアップを管理する](/integrations/wordpress-backups)
- [バックアップの状態を確認する](/integrations/wordpress-review-backup-status)
