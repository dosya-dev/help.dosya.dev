---
{
  "articleId": "hc-lightroom-gallery-password",
  "locale": "ja",
  "revision": 1,
  "title": "Lightroomギャラリーをパスワードで保護する",
  "summary": "Lightroomギャラリーに前後の空白を除いて8文字以上のパスワードを設定し、すぐに適用されることとワークスペースの強制設定を確認します。",
  "category": "integrations",
  "articleSlug": "lightroom-gallery-password",
  "status": "published",
  "lastReviewed": "2026-11-08",
  "verification": "2026-10-14にapps/lightroom/dosya.lrdevplugin/DosyaUI.lua、apps/lightroom/dosya.lrdevplugin/DosyaPublishServiceProvider.lua、apps/lightroom/dosya.lrdevplugin/DosyaGallery.lua、apps/api/src/lib/share/update.tsと照合しました。本番環境の動作は確認していません。この改訂は公開待ちです。",
  "related": [
    "hc-lightroom-publish-gallery",
    "hc-password-link"
  ],
  "keywords": [
    "Lightroom ギャラリー パスワード",
    "Lightroom ギャラリー オプション",
    "dosyaヘルプ",
    "クラウドストレージ連携"
  ],
  "sourceRevision": 5,
  "sourceHash": "61a5e5e8148d314dfcf8054131be8161da2e5d6619c227e79c2a11df22e0d832"
}
---
ギャラリーのパスワードは既存のクライアントリンクを保護します。Lightroomは2つの入力値の比較と最小文字数の確認の前に、先頭と末尾の空白を取り除きます。保存されるパスワードは、空白を取り除いた後に8文字以上必要です。

<figure class="help-screenshot"><a class="workflow-map-link" href="/screenshots/lightroom-gallery-password-help-workflow-2026-10-14.webp" data-light-href="/screenshots/lightroom-gallery-password-help-workflow-2026-10-14.webp" data-dark-href="/screenshots/lightroom-gallery-password-help-workflow-2026-10-14-dark.webp"><picture class="workflow-map"><source data-theme-source="dark" media="not all" srcset="/screenshots/lightroom-gallery-password-help-workflow-2026-10-14-dark.webp" type="image/webp" /><img src="/screenshots/lightroom-gallery-password-help-workflow-2026-10-14.webp" alt="Lightroomギャラリーをパスワードで保護する4段階の手順図。コレクションのEdit Galleryダイアログでパスワードの設定欄を探します。短い入力や不一致を修正し、前後の空白を除いて8文字以上にします。キャッシュ済みのセッションを避けてプライベートブラウザで試し、パスワードを別の手段で共有して、新しいセッションで削除を確認します。" width="1200" height="675" loading="lazy" decoding="async" /></picture></a><figcaption>手順図は「コレクションのEdit Galleryダイアログを開き、パスワードの設定欄を探す」から始まり、「パスワードを別の手段で共有し、新しいセッションで削除を確認する」で終わります。<a class="workflow-map-full" href="/screenshots/lightroom-gallery-password-help-workflow-2026-10-14.webp" data-light-href="/screenshots/lightroom-gallery-password-help-workflow-2026-10-14.webp" data-dark-href="/screenshots/lightroom-gallery-password-help-workflow-2026-10-14-dark.webp">スクリーンショットを原寸で開く</a>。</figcaption></figure>

## 手順

1. 対象のdosya公開コレクションを右クリックし、**Edit Gallery**を選択して、**dosya gallery**の**パスワード**行を探してください。
2. **Set password...**を選択してください。**Password:**と**Confirm:**に同じ値を入力します。先頭と末尾の空白を除き、8文字以上にしてください。
3. `The password needs at least 8 characters.`または`The two passwords do not match.`と表示された場合は、入力を修正してからコレクションのダイアログに戻ってください。
4. 状態が`Password set. Applied right away when you save (or on the first publish).`と表示されていることを確認し、**Edit Gallery**を保存してください。
5. プライベートブラウザでギャラリーを開き、前後の空白を除いたパスワードを入力してください。認証済みのセッションでは入力画面が表示されない場合があるため、新しいセッションでの確認が確実です。
6. パスワードは別の手段で共有してください。後で削除するには、**パスワードを外す**を選んで保存し、状態と新しいプライベートセッションでの動作を確認してください。

**パスワードの取り扱い。** 適用待ちの平文はLightroomのパスワードストアに保存され、コレクション設定には秘密情報ではない参照とシリアルが保持されます。dosyaが変更を受け付けると、プラグインはそのシリアルを適用済みにし、適用待ちのパスワード値を消去します。

**ワークスペースのポリシー。** 共有パスワードが必須のワークスペースでは、削除が拒否され、`This workspace requires a password on all share links`と表示されます。更新できなかった場合は`Gallery settings were not updated: ...`と表示され、以前の保護が引き続き有効です。

## 想定される結果

新しいプライベートセッションでは、設定されたパスワードなしではギャラリーを開けません。正しく入力すると同じリンクが開き、適用後はLightroomに適用待ちの値が残りません。

## 関連ガイド

- [Lightroomギャラリーを公開する](/integrations/lightroom-publish-gallery)
- [共有をパスワードで保護する](/sharing/password-link)
