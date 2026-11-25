---
{
  "articleId": "hc-webdav-map-windows",
  "locale": "ja",
  "revision": 1,
  "title": "WindowsでdosyaのWebDAVを割り当てる",
  "summary": "コピーしたHTTPS WebDAV URLをWindowsのエクスプローラーで割り当て、WebClientの制限と目的のリモートツリーを確認します。互換性はテストされていません。",
  "category": "integrations",
  "articleSlug": "webdav-map-windows",
  "status": "published",
  "lastReviewed": "2026-11-08",
  "verification": "2026-10-14にローカルの実装を確認: apps/web/src/pages/integrations/webdav.tsx; apps/web/src/components/api-keys/create-key-dialog.tsx; apps/api/src/lib/webdav/auth.ts; apps/api/src/pages/webdav/[...path].ts; apps/api/src/lib/webdav/path-resolver.ts; apps/api/src/lib/webdav/methods/propfind.ts; apps/api/src/lib/webdav/methods/put.ts; apps/api/src/lib/webdav/methods/get.ts; apps/api/src/lib/webdav/methods/delete.ts; apps/api/src/lib/webdav/views.ts; apps/api/src/lib/usage/plan-limits.ts; apps/api/src/lib/versioned-write.ts; apps/api/src/lib/folder-trash.ts; apps/api/src/pages/api/internal/files/purge-trash.ts; apps/api/src/pages/api/internal/files/trim-versions.ts; apps/api/src/lib/repo/repo-d1/files.ts。Windows標準の割り当てはテストしていません。プロセス図は出典に基づく手順を示しており、Windowsの画面ではありません。公式資料: https://learn.microsoft.com/en-us/iis/publish/using-webdav/using-the-webdav-redirector; https://support.microsoft.com/en-us/windows/experience/connectivity-networking/file-sharing-over-a-network-in-windows; https://learn.microsoft.com/en-us/windows/whats-new/deprecated-features; https://docs.cyberduck.io/cyberduck/bookmarks/.",
  "related": [
    "hc-webdav-connect",
    "hc-webdav-cyberduck"
  ],
  "keywords": [
    "WebDAV Windows 割り当て",
    "WebDAV マウントドライブ操作",
    "dosya ヘルプ",
    "クラウドストレージ連携"
  ],
  "sourceRevision": 5,
  "sourceHash": "789ec750f0aa2b2340257ab1da427195fe6aca27acc04f0c35a3d3ba5b275708"
}
---
Windowsのエクスプローラーでは、**WebClient**サービスとリダイレクターが利用可能な場合にHTTPS WebDAVアドレスを割り当てられます。dosyaの完全なマウントURLを使い、パスワードにはAPIキーを使ってください。MicrosoftはWebClientを非推奨としているため、この標準機能はWindowsのインストール環境とポリシーに依存します。リダイレクターが利用できない場合は[Cyberduck](/integrations/webdav-cyberduck)を代わりに使えます。

この手順は、Microsoftが文書化したWebDAVの割り当てと現在のWindowsエクスプローラーの操作を組み合わせたものです。Windowsコンピューターからdosyaに対しては試していません。以下はプロセス図であり、Windowsのダイアログの画面キャプチャではありません。

<figure class="help-screenshot"><a class="workflow-map-link" href="/screenshots/webdav-map-windows-process-2026-10-14.webp" data-light-href="/screenshots/webdav-map-windows-process-2026-10-14.webp" data-dark-href="/screenshots/webdav-map-windows-process-2026-10-14-dark.webp"><picture class="workflow-map"><source data-theme-source="dark" media="not all" srcset="/screenshots/webdav-map-windows-process-2026-10-14-dark.webp" type="image/webp" /><img src="/screenshots/webdav-map-windows-process-2026-10-14.webp" alt="WindowsのWebDAV手順: WebClientを確認し、コピーしたHTTPS URLを割り当て、メールアドレスとAPIキーで認証してAllのツリーを確認します。" width="1200" height="675" loading="lazy" decoding="async" /></picture></a><figcaption>割り当てるとリモートドライブへの接続が作成されます。重要なクラウドファイルを開く前に、Allの接続先をテストしてください。<a class="workflow-map-full" href="/screenshots/webdav-map-windows-process-2026-10-14.webp" data-light-href="/screenshots/webdav-map-windows-process-2026-10-14.webp" data-dark-href="/screenshots/webdav-map-windows-process-2026-10-14-dark.webp">スクリーンショットを原寸で開く</a>。</figcaption></figure>

## Windows接続の準備

目的のワークスペースでdosyaの**連携 → WebDAV**を開きます。**エンドポイントと認証情報**の下にあるURLを、マウントパスと末尾のスラッシュを含めてすべてコピーしてください。マーケティングページ、共有リンク、ホスト名だけではなく、`https://api.dosya.dev/…`を使います。

**プロフィール → API（APIキー） → API：APIキーを作成**で専用キーを作成します。閲覧には**読み取り専用**、アップロードと管理には**フルアクセス**を選択してください。**制限と有効期限 → プロトコル → 選択したもののみ → WebDAV**を選択し、目的の**ワークスペース**を固定します。**キーを生成**の後に完全なシークレットをコピーします。ワークスペースのロールでも、WebDAVと実行するファイル操作が別途許可されている必要があります。

Windowsで**サービス**を開き、**WebClient**を確認します。存在していて停止中の場合は、組織のポリシーが許せば管理者が起動できます。サービスが存在しない場合やポリシーで無効になっている場合は、現在のすべてのWindowsエディションで利用できると考えず、別のHTTPS WebDAVクライアントを使ってください。Microsoftは[Windows機能に関する通知](https://learn.microsoft.com/en-us/windows/whats-new/deprecated-features)でWebClientを非推奨としています。

## 手順: エクスプローラーでドライブ文字を割り当てる

1. **File Explorer → This PC**を開きます。**More (…) → Map network drive**を選択するか、**This PC**を右クリックして同じコマンドを選択します。現在の操作方法は[Microsoftのネットワークドライブの手順](https://support.microsoft.com/en-us/windows/experience/connectivity-networking/file-sharing-over-a-network-in-windows)に記載されています。
2. 未使用の**Drive**文字を選択します。**Folder**にコピーしたHTTPS WebDAV URLを完全なパスとともに貼り付けます。Microsoftの[WebDAVリダイレクターの手順](https://learn.microsoft.com/en-us/iis/publish/using-webdav/using-the-webdav-redirector)には、このウィザードでウェブURLを使う方法が明記されています。
3. 表示される場合は**Connect using different credentials**を使います。**Reconnect at sign-in**を選ぶか決めてください。この設定はWindowsに後で再接続を要求しますが、キーの期限切れ、ネットワークに接続できない状態、ポリシーによって再接続できないことがあります。
4. **Finish**を選択します。認証情報を求められたら、ユーザー名にキーのオーナーの正確なメールアドレス、パスワードに完全な`dos_…` APIキーを入力します。Windowsアカウントやdosyaのサインインパスワードは使わないでください。共有コンピューターでは認証情報を保存しないようにしてください。
5. 作成されたドライブを開きます。通常のマウントでは**All**に入り、実際のファイルツリーにアクセスします。**Documents**、**Videos**、**Images**、**Shared**、**Deleted**は読み取り専用ビューです。アンカー付きキーでは、許可されたフォルダーの子項目が直接表示されます。

**Add a network location**はドライブ文字の割り当てではなく、名前付きの場所を作成します。文書化された**Map network drive**の手順には不要です。2つを切り替えて操作し、ドライブ文字が割り当てられたと思い込まないでください。WindowsのウィザードでコピーしたHTTPS URLを受け付けない場合は、SMB共有アドレスを推測せず、操作を止めてCyberduckを使ってください。

## 期待される結果: リモートの場所を確認する

まず既知の小さなファイルを開き、別のローカルフォルダーにコピーをダウンロードします。バイト単位の大きさと内容を比較してください。フルアクセスとアップロード権限がある場合は、一意の名前を付けた使い捨てのテキストファイルを**All**または許可されたフォルダーにコピーします。コピーの完了を待ち、dosyaの該当するワークスペースで**ファイル**を更新して、ファイル名、大きさ、ダウンロードした内容を確認してください。

エクスプローラーはクラウド上のファイルにアクセスしています。ドライブを割り当てただけではオフライン同期は設定されません。エディターを開いて既存のリモートファイル名で保存すると、内容が置き換わることがあります。まず使い捨てファイルでアプリの保存動作をテストしてください。バージョンには保持期間などの制限があるため、復元に備えて別の場所に元ファイルを保管してください。クラウド項目を削除するとdosyaのゴミ箱に移動され、共有リンクが無効になることがあります。完全に削除されたコピーは復元できません。

## Windowsの制限とエラー

Microsoftの文書では、WebClientの既定値は転送用の**FileSizeLimitInBytes**が**50,000,000 bytes**、コレクションのプロパティ用の**FileAttributesLimitInBytes**が**1,000,000 bytes**です。これらはWindowsクライアントの設定であり、dosyaのストレージ容量ではありません。小さなサンプルで成功しても、大きなファイルや大量の一覧が機能するとは限りません。そのような場合は、管理者によるレジストリ変更を検討する前にCyberduckを使ってください。

文書化された**BasicAuthLevel**の既定値**1**はHTTPSでのみBasic認証を許可します。**0**は無効にします。dosyaのメールアドレスとAPIキーによる認証にはHTTPSを使ってください。**2**に設定すると暗号化されていないHTTPも許可され、このエンドポイントには不要です。ローカルのポリシーは文書の既定値と異なる場合があります。

| 症状 | 確認すること |
| --- | --- |
| **System error 67** / **The network name cannot be found** | WebClientが利用可能か、HTTPS URLが完全かを確認します。このメッセージだけでキーが間違っていると判断しないでください。 |
| **System error 5** / **Access is denied**または繰り返される認証要求 | オーナーのメールアドレスと完全なキーを再入力し、有効期限、WebDAVプロトコルの許可、ロールのアクセス権を確認します。 |
| 小さなファイルでしか動作しない | Windowsの転送とコレクションの制限を確認し、専用クライアントで同じ操作を再試行します。 |
| 閲覧できるがドライブのルートにコピーできない | Allまたはアンカーで指定された書き込み先に入ります。読み取り専用ビューは書き込みを拒否します。 |
| dosyaから**429**、**413**、**423**または**507**が返される | Windowsの認証設定を変更せず、再試行までの待機時間、大きさポリシー、ロック、ストレージの拒否に従います。 |

Microsoftのリダイレクターの文書は古いWindowsリリースを対象としています。現在のエクスプローラーの操作名と非推奨の通知は別の出典に基づきます。いずれも、お使いのデバイスでdosyaとの互換性がテストされたことを示すものではありません。さらに調査が必要な場合は、ローカルで表示された正確なエラーと時刻を記録してください。

## クラウドファイルを削除せずに接続解除する

使用後はThis PCで割り当てたドライブを接続解除してください。Z:として作成した割り当てには`net use Z: /delete`も使えます。Windowsが認証情報を保存した場合は、**Credential Manager → Windows Credentials**から該当する保存済み項目を外します。今後の使用を防ぐため、dosyaで専用キーを無効にしてください。これらの接続解除操作ではアップロード済みのファイルは消去されません。クラウドからの削除は別の操作です。

## 関連ガイド

- [CyberduckのWebDAV設定](/integrations/webdav-cyberduck)
- [WebDAVの制限と復元の詳細](/integrations/webdav)
