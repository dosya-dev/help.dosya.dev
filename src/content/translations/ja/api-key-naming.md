---
{
  "articleId": "hc-api-key-naming",
  "locale": "ja",
  "revision": 1,
  "title": "APIキーにオーナーと用途がわかる名前を付ける",
  "summary": "クライアントと用途がわかる検索可能な64文字以内のキー名を付け、名前を変更する必要がある場合は認証情報を安全に置き換えます。",
  "category": "developers",
  "articleSlug": "api-key-naming",
  "status": "published",
  "lastReviewed": "2026-11-08",
  "verification": "2026-10-15にapps/web/src/components/api-keys/create-key-dialog.tsx、apps/web/src/components/api-keys/api-keys-section.tsx、apps/web/src/lib/api-keys.ts、apps/api/src/lib/api-key-limits.tsを照合してローカルで確認しました。改訂した命名と置き換えの手順は本番環境では確認していません。",
  "related": [
    "hc-api-key",
    "hc-api-key-scopes"
  ],
  "keywords": [
    "APIキーの命名",
    "APIキーの操作",
    "dosyaヘルプ",
    "クラウドストレージAPI"
  ],
  "sourceRevision": 5,
  "sourceHash": "b50f196712df3a7b903dab95e4fdf50bc4bd2be57b734fb95c94ea2fefd09774"
}
---
APIキーの名前は認証情報とともに保存される検索可能なラベルです。dosyaは名前をオーナー、環境、用途のフィールドに分解しません。同じ名前を複数使用できます。

<figure class="help-screenshot"><a class="workflow-map-link" href="/screenshots/api-key-naming-help-workflow-2026-10-14.webp" data-light-href="/screenshots/api-key-naming-help-workflow-2026-10-14.webp" data-dark-href="/screenshots/api-key-naming-help-workflow-2026-10-14-dark.webp"><picture class="workflow-map"><source data-theme-source="dark" media="not all" srcset="/screenshots/api-key-naming-help-workflow-2026-10-14-dark.webp" type="image/webp" /><img src="/screenshots/api-key-naming-help-workflow-2026-10-14.webp" alt="4つのパネルに、クライアントと用途を示す命名規則の選択、64文字以内の名前の入力、検索によるマスク済みの行の特定、名前が実態に合わなくなった場合のキーの置き換えが表示されています。" width="1200" height="675" loading="lazy" decoding="async" /></picture></a><figcaption>4つのパネルに、クライアントと用途を示す命名規則の選択、64文字以内の名前の入力、検索によるマスク済みの行の特定、名前が実態に合わなくなった場合のキーの置き換えが表示されています。 <a class="workflow-map-full" href="/screenshots/api-key-naming-help-workflow-2026-10-14.webp" data-light-href="/screenshots/api-key-naming-help-workflow-2026-10-14.webp" data-dark-href="/screenshots/api-key-naming-help-workflow-2026-10-14-dark.webp">スクリーンショットを原寸で開く</a>。</figcaption></figure>

## わかりやすい命名規則を選ぶ

**プロフィール → API（APIキー）**の**新しいAPIキー**ダイアログの**用途**欄には「例：rclone バックアップ」と表示されます。`e.g. rclone backup`も名前の例です。`rclone-prod-ops`のように、`client-environment-owner`や`client-purpose`を使うと便利です。これは運用上のルールであり、サーバーが強制する形式ではありません。

## 手順

1. 認証情報を使用する1つのアプリケーション、環境、担当チームまたは担当者を特定してください。
2. 区別に必要な情報を含む簡潔な名前を作成してください。シークレット、顧客データ、一時的なチケット番号は含めないでください。
3. **用途**に入力し、64文字以内に収めてください。
4. 権限と制限を設定し、**キーを生成**を押して、一度だけ表示される`dos_…`の値を名前とは別に保存してください。
5. APIキーの一覧に戻り、**名前またはプレフィックスで検索**を使って新しい行を確実に特定できることを確認してください。
6. 後で名前が実態に合わなくなった場合は、同じ設定で正しい名前のキーを作成し、クライアントを移行してから古いキーを無効化してください。

## 入力の検証と識別

APIが返すエラーは`Name is required`と`Name must be 64 characters or less`です。Web画面の補足には**後で識別するためのラベルです。**と表示されます。名前は認証に使う値ではなく、一意である必要もありません。

一覧にはマスクされたフィンガープリントが表示され、名前または保存されたプレフィックスで検索できます。既存の名前は直接編集できません。置き換えると別のシークレットが作成されるため、クライアントを更新してから古いキーを無効化してください。

アカウントには最大20件のAPIキーを保持できます。無料プランでは3件までです。有効期限が切れた行も削除するまで件数に含まれます。

## 期待される結果

認証情報を見せることなく、名前とマスクされたフィンガープリントで行を識別できます。キーをローテーションまたは無効化する前に、使用しているクライアントを特定できます。

<figure class="help-screenshot"><a href="/screenshots/developer-api-overview-2026-10-13.webp"><img src="/screenshots/developer-api-overview-2026-10-13.webp" alt="「APIキーにオーナーと用途がわかる名前を付ける」の参考画面。Get API KeyとView SDKsのリンクがあるdosya REST APIの概要ページ。" width="1200" height="630" loading="lazy" decoding="async" /></a><figcaption>「APIキーにオーナーと用途がわかる名前を付ける」の参考画面。Get API KeyとView SDKsのリンクがあるdosya REST APIの概要ページ。 <a href="/screenshots/developer-api-overview-2026-10-13.webp">スクリーンショットを原寸で開く</a>。</figcaption></figure>

## 関連ガイド

- [APIキーを作成する](/developers/api-key)
- [キーのスコープを選ぶ](/developers/api-key-scopes)
