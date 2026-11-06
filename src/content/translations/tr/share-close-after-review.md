---
{
  "articleId": "hc-share-close-after-review",
  "locale": "tr",
  "revision": 1,
  "title": "İnceleme bitince paylaşım bağlantısını kapatın",
  "summary": "Gereken etkinlik kanıtını saklayın. Doğru bağlantıyı geçersiz kılıp URL’nin günlükleri silmeden kalıcı kapalı duruma geçtiğini doğrulayın.",
  "category": "sharing",
  "articleSlug": "share-close-after-review",
  "status": "published",
  "lastReviewed": "2026-10-22",
  "verification": "2026-10-14 tarihinde güncel kaynak davranışıyla yerelde incelendi; üretim dağıtımı doğrulanmadı. Kaynaklar: apps/web/src/pages/shared.tsx, apps/web/src/pages/share-analytics.tsx, apps/api/src/pages/api/shares/[id]/revoke.ts, src/components/share/ShareShell.astro.",
  "related": [
    "hc-create-link",
    "hc-share-delivery-audit"
  ],
  "keywords": [
    "inceleme sonrası paylaşımı kapatma",
    "paylaşım bağlantısı gönderim süreci",
    "dosya.dev yardımı",
    "dosya paylaşımı"
  ],
  "sourceRevision": 5,
  "sourceHash": "9b8416b715249585fae2647ea5923f214f1ccd43b54750d4e095e425b5532bd9"
}
---
Geçersiz kılma kalıcıdır. Seçili URL’yi hemen kapatır; analiz kaydını veya temel dosya, klasör ya da dosya grubunu silmez.

<figure class="help-screenshot"><a class="workflow-map-link" href="/screenshots/share-close-after-review-help-workflow-2026-10-14.webp" data-light-href="/screenshots/share-close-after-review-help-workflow-2026-10-14.webp" data-dark-href="/screenshots/share-close-after-review-help-workflow-2026-10-14-dark.webp"><picture class="workflow-map"><source data-theme-source="dark" media="not all" srcset="/screenshots/share-close-after-review-help-workflow-2026-10-14-dark.webp" type="image/webp" /><img src="/screenshots/share-close-after-review-help-workflow-2026-10-14.webp" alt="Dört adım: Tam paylaşımı eşleştirin, analizi koruyun. Geri alınamaz geçersiz kılmayı onaylayıp eski URL’de Link revoked durumunu deneyin." width="1200" height="675" loading="lazy" decoding="async" /></picture></a><figcaption>Tam belirteci geçersiz kılmadan sahibin gereken kanıtını saklayın. Sonra genel URL’nin kalıcı kapalı durumu döndürdüğünü kanıtlayın. <a class="workflow-map-full" href="/screenshots/share-close-after-review-help-workflow-2026-10-14.webp" data-light-href="/screenshots/share-close-after-review-help-workflow-2026-10-14.webp" data-dark-href="/screenshots/share-close-after-review-help-workflow-2026-10-14-dark.webp">Tam boy ekran görüntüsünü aç</a>.</figcaption></figure>

## Adımlar

1. **Paylaşıldı** → **Paylaştıklarım** bölümünü açıp tam bağlantıyı seçin. Görünen adı ve URL’yi karşılaştırın. `view_all_shares` veya sahiplikle birlikte `view_own_shares` gerekir; klasör kapsamı uygulanır.
2. Kapatmadan analizi inceleyin. Gereken 7, 30 veya 90 günlük görünümü ve en yeni olayları kaydedin. Geçersiz kılma silmez; önce bağlamı tutmak incelemeyi kolaylaştırır.
3. Analizde **Geçersiz kıl** seçin. **Bu bağlantıyı geçersiz kıl** uyarısını okuyup **Bağlantıyı geçersiz kıl** onaylayın. Pencere, taşıyanların hemen erişimi kaybedeceğini ve geri alınamadığını belirtir.
4. **Bağlantı geçersiz kılındı** bildirimini bekleyin. Sayfa **İptal** olur, **Bağlantıyı kopyala** kalkar ve **Yeni bağlantı oluştur** sunulur. İkinci geçersiz kılma **Already revoked** döndürür.
5. Eski URL’yi gizli açın. **Link revoked** ve **The owner revoked this share link.** görünmelidir; genel API HTTP 410 döndürür.
6. **Paylaşıldı** bölümüne dönüp geçersiz satırı denetim kaydı olarak koruyun. Yalnızca erişim yeniden başlayacaksa farklı bağlantı oluşturun; eski belirteç etkinleşmez.

<figure class="help-screenshot"><a href="/screenshots/share-created-2026-10-10.webp"><img src="/screenshots/share-created-2026-10-10.webp" alt="Sonra kapatılacak bağlantıyı belirleyen URL ve gönderim denetimleriyle paylaşım oluşturma onayı." width="454" height="331" loading="lazy" decoding="async" /></a><figcaption>Oluştururken tam URL’yi kaydedin. Sonraki **Geçersiz kıl** işlemi ve gizli pencere testi doğru bağlantıyı hedeflesin. <a href="/screenshots/share-created-2026-10-10.webp">Tam boy ekran görüntüsünü aç</a>.</figcaption></figure>

## Beklenen sonuç

Eski URL kalıcı olarak kullanılamaz. Analiz ve geçersiz kılma zamanı görünür kalır; kaynak içerik çalışma alanında durur.

**Geçersiz kılma bağlantıya özeldir; aynı içeriğin diğer bağlantıları çalışır.**
**Yol ilişkili kaynağı gerektirdiği için eksik hedef, sahibin geçersiz kılmasını engelleyebilir.**

## İlgili kılavuzlar

- [Bağlantı oluşturun](/sharing/create-link)
- [Gönderimi denetleyin](/sharing/audit-delivery)
