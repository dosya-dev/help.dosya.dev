---
{
  "articleId": "hc-cloud-import-confirm-destination",
  "locale": "ja",
  "revision": 2,
  "title": "クラウドインポート先を確認して選ぶ",
  "summary": "インポート前に現在のワークスペースと、インポート先がその最上位であることを確認します。選択した各ルートはdosyaのファイル画面で安全に確認します。",
  "category": "integrations",
  "articleSlug": "cloud-import-confirm-destination",
  "status": "published",
  "lastReviewed": "2026-11-08",
  "verification": "2026-10-14にapps/web/src/pages/integrations/google.tsx、apps/web/src/pages/integrations/onedrive.tsx、apps/web/src/pages/integrations/dropbox.tsx、apps/web/src/components/cloud-import/provider-picker-dialog.tsx、apps/api/src/pages/api/cloud/imports/index.tsを照合し、ローカルでコードを確認しました。本番環境のインポート先は変更していません。",
  "related": [
    "hc-cloud-import-connect",
    "hc-cloud-import-browse-provider"
  ],
  "keywords": [
    "クラウドインポート先",
    "ワークスペースルートにインポート",
    "クラウドストレージ移行フォルダー",
    "dosya 現在のワークスペース"
  ],
  "sourceRevision": 5,
  "sourceHash": "7f3093c51253549a8ded6260ef4db74443e0882e3685c1156d540cb0553956d9"
}
---
公開済みのGoogle Drive、OneDrive、Dropbox連携ページは**現在のdosyaワークスペースのルート**にインポートします。現在、サービスの選択画面にはdosyaのインポート先フォルダーを選ぶ操作はありません。パンくずリストはサービスのアカウント内を移動するもので、dosyaのフォルダーを選ぶものではありません。

<figure class="help-screenshot"><a href="/screenshots/cloud-import-confirm-destination-help-workflow-2026-10-14.webp"><img src="/screenshots/cloud-import-confirm-destination-help-workflow-2026-10-14.webp" alt="現在のdosyaワークスペース、サービス側の選択項目、ワークスペースルートへのインポートを示す選択画面のフッターを確認する図。" width="1200" height="675" loading="lazy" decoding="async" /></a><figcaption>サービスの選択画面を開く前に現在のワークスペースを切り替えてインポート先を選び、ルートを示すフッターを確認します。<a href="/screenshots/cloud-import-confirm-destination-help-workflow-2026-10-14.webp">スクリーンショットを原寸で開く</a>。</figcaption></figure>

## 始める前に

インポート先のメンバーであり、ファイルのアップロードが許可されたロールを持っている必要があります。メンバーでない場合、開始リクエストは**Not a member of this workspace**を返し、ロールにファイル追加の権限がない場合は**No upload permission**を返します。

選択したサービス側のルートと意図せず結合される可能性がある、インポート先の有効なフォルダーは整理するか名前を変更してください。インポートでは同じ親の下にある同名フォルダーを再利用します。ジョブごとに分離された移行用スナップショットは作成されません。

## 手順

1. 連携画面を開く前に、dosyaのワークスペース切り替えでインポート先のワークスペースを選択してください。
2. **連携**を開き、Google Drive、OneDrive、Dropboxのいずれかを選び、対象の接続済みアカウントで**インポート**を選択してください。
3. サービスの階層を参照してください。複数のアカウントが接続されている場合は、チェックを入れる前にアカウント選択欄のメールアドレスを確認してください。
4. 必要なファイルとフォルダーのルートを選択してください。チェックしたフォルダーは、ダイアログで展開していなくても配下の階層全体が対象になります。
5. 送信前にフッターを確認してください。**選択済み：N件／インポート先：ワークスペースの最上位**と表示される必要があります。`N`はチェックしたルート数であり、最終的なファイル数ではありません。
6. **インポート**を選択してください。リクエストの送信中はボタンが**開始中**に変わり、dosyaに**インポートを開始しました。**が表示されます。アカウントが判明している場合は**account@example.comから**も表示されます。
7. **インポート完了**の後、**ファイル**に戻ってワークスペースルートを確認してください。直接選択したファイルはルートに置かれ、チェックした各フォルダーは名前付きのルートになります。同名の有効なフォルダーがある場合は再利用されることがあります。

<figure class="help-screenshot"><a href="/screenshots/import-google-picker-selected-2026-10-11.webp"><img src="/screenshots/import-google-picker-selected-2026-10-11.webp" alt="インポート元の項目にチェックが入ったGoogle Driveの選択画面と、dosyaワークスペースルートをインポート先として示すフッター。" width="1200" height="630" loading="lazy" decoding="async" /></a><figcaption>サービス側のパンくずリストはインポート元の場所を示し、選択画面のフッターは現在のdosyaのインポート先を示します。<a href="/screenshots/import-google-picker-selected-2026-10-11.webp">スクリーンショットを原寸で開く</a>。</figcaption></figure>

## サブフォルダーをインポート先にする場合

サービス側のパンくずリストからdosyaのパスを推測しないでください。連携ページはインポート先に`workspace root`を指定し、このフローには公開済みのサブフォルダー選択機能はありません。対象を絞って正しいワークスペースにインポートし、完了を確認してから、通常の移動権限を使って**ファイル**でファイルとルートフォルダーを移動してください。

ジョブを開始するとワークスペースとインポート先が記録されます。その後、表示中のワークスペースを切り替えても、実行中のインポート先は変わりません。監視と確認を行うには、最初に選んだワークスペースに戻ってください。

## トラブルシューティング

- **インポートを開始できませんでした。**の後に**No upload permission**と表示された場合は、ロールの変更が必要です。サービスに再接続してもdosyaの権限は変わりません。
- **Destination folder not found**はインポートAPIでフォルダーIDを送信する場合に適用されます。現在のサービス連携ページはフォルダーIDを送信せず、ルートを使用します。
- **インポートするには、このアカウントを再接続する必要があります。**はサービスの認可が古くなったことを示します。**再接続**を選択し、サービス側の手順を完了してから選択画面を開き直してください。
- 回数制限のバナーに**N秒後に自動で再試行します。**と表示された場合は、重複するジョブを作成せずにカウントダウンを待ってください。

インポート後の移動は別のクラウド上の変更です。重複したインポート元またはインポート先のデータを削除する前に、移動後の階層を確認してください。インポート自体はサービスから読み取る操作で、サービス側のデータを削除しません。

## 確認できること

選択したサービスのアカウントから、送信時に使用中だったワークスペースのルートにインポートされます。dosyaのファイル画面には、直接選択した項目がルートに表示され、選択した各サービス側フォルダーは同名のローカルルートの下に表示されます。該当する場合は既存の同名ルートが意図どおり再利用されます。

## 関連ガイド

- [クラウドアカウントを接続する](/integrations/connect-cloud-account)
- [サービスのファイルを参照する](/integrations/cloud-import-browse-provider)
