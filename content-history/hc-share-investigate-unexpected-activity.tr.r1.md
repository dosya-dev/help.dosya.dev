---
{
  "articleId": "hc-share-investigate-unexpected-activity",
  "locale": "tr",
  "revision": 1,
  "title": "Beklenmeyen paylaşım bağlantısı etkinliğini inceleyin",
  "summary": "En yeni olay kanıtlarını koruyun. Anonim ziyaretçi ve ülke alanlarını doğru yorumlayın. Bağlantıyı geçersiz kılıp erişimin durduğunu doğrulayın.",
  "category": "sharing",
  "articleSlug": "share-investigate-unexpected-activity",
  "status": "published",
  "lastReviewed": "2026-10-22",
  "verification": "2026-10-14 tarihinde güncel kaynak davranışı yerel olarak incelendi. Üretime dağıtım doğrulanmadı. Kaynaklar: apps/web/src/pages/share-analytics.tsx, apps/api/src/pages/api/shares/[id]/analytics.ts, apps/api/src/pages/api/shares/[id]/revoke.ts, src/components/share/ShareShell.astro, src/pages/report-abuse.astro.",
  "related": [
    "hc-share-analytics",
    "hc-link-activity"
  ],
  "keywords": [
    "paylaşımda beklenmeyen etkinliği inceleme",
    "Paylaşım analizi ayrıntıları",
    "dosya.dev yardım",
    "dosya paylaşımı"
  ],
  "sourceRevision": 5,
  "sourceHash": "6352ed92c09cfd4da5a2beeff25bdaefefb66ed78bb83667fb02845a2ace05ee"
}
---
Beklenmeyen analiz verileri bağlantının açıldığını veya indirildiğini gösterebilir. Kimin yaptığını kanıtlayamaz. Kişiyi başka kaynaklardan araştırmadan önce görünen kanıtları koruyup bağlantıyı geçersiz kılın.

<figure class="help-screenshot"><a class="workflow-map-link" href="/screenshots/share-investigate-unexpected-activity-help-workflow-2026-10-14.webp" data-light-href="/screenshots/share-investigate-unexpected-activity-help-workflow-2026-10-14.webp" data-dark-href="/screenshots/share-investigate-unexpected-activity-help-workflow-2026-10-14-dark.webp"><picture class="workflow-map"><source data-theme-source="dark" media="not all" srcset="/screenshots/share-investigate-unexpected-activity-help-workflow-2026-10-14-dark.webp" type="image/webp" /><img src="/screenshots/share-investigate-unexpected-activity-help-workflow-2026-10-14.webp" alt="Bağlantı denetimleri ve olay kanıtlarını kaydetme, URL’yi kalıcı olarak geçersiz kılma ve gizli pencerede Link revoked doğrulama için dört adımlı şema." width="1200" height="675" loading="lazy" decoding="async" /></picture></a><figcaption>Önce gizlilik nedeniyle sınırlı etkinlik kanıtlarını kaydedin. Ardından doğru belirteci geçersiz kılıp kalıcı ret yanıtını doğrulayın. <a class="workflow-map-full" href="/screenshots/share-investigate-unexpected-activity-help-workflow-2026-10-14.webp" data-light-href="/screenshots/share-investigate-unexpected-activity-help-workflow-2026-10-14.webp" data-dark-href="/screenshots/share-investigate-unexpected-activity-help-workflow-2026-10-14-dark.webp">Tam boy ekran görüntüsünü aç</a>.</figcaption></figure>

## Adımlar

1. **Paylaşıldı** → **Paylaştıklarım** üzerinden bağlantıyı açın. **Bağlantı denetimleri** bölümünde URL’yi, erişim kuralını, parola durumunu, geçerlilik süresini ve **İndirmeler** ayarını doğrulayın.
2. İlgili 7, 30 veya 90 günlük aralığı seçip en yeni günlük satırlarını **Açılmalar** veya **İndirmeler** ile süzün. Zamanı, kişiyi tanımlamayan ziyaretçi tanıtıcısını, cihaz etiketini ve ülkeyi veya **Bilinmiyor** değerini kaydedin.
3. Sınırlı bağlantılarda **Doğrulandı** alıcı satırlarını ayrıca karşılaştırın. Doğrulanmış adres gelen kutusuna erişimi kanıtlar. Tek bir erişim günlüğü satırı o kişiye atanamaz.
4. Kanıt sınırını not edin. Tablo en yeni 25 olayı yükler. Tekrarlanan ziyaretler ilk açılma satırı eklemez. Herkese açık bağlantı ziyaretçileri anonimdir. Erişim verileri 5.000 farklı ziyaretçiden sonra kesilebilir.
5. **Geçersiz kıl** seçip **Bağlantıyı geçersiz kıl** ile onaylayın ve **Geçersiz kılındı** zamanını saklayın. Geçersiz kılma kalıcıdır, URL’yi hemen kapatır ve analiz kaydını korur.
6. URL’yi gizli pencerede açıp **Link revoked** yanıtını doğrulayın. Amaçlanan alıcılara ayrıca ulaşın. İçerik veya URL kötüye kullanım içeriyorsa herkese açık sayfadaki **Report abuse**, bu paylaşım URL’siyle doldurulmuş formu açar.

<figure class="help-screenshot"><a href="/screenshots/share-activity-overview-2026-10-12.webp"><img src="/screenshots/share-activity-overview-2026-10-12.webp" alt="Alıcı erişimi ve indirme olaylarını gösteren paylaşım etkinliği özeti." width="1440" height="1000" loading="lazy" decoding="async" /></a><figcaption>Etkinlik özetinden olay zamanını, ziyaretçi tanıtıcısını, konum bilgisinin bulunup bulunmadığını ve cihazı kaydedin. Ardından ilgili URL’yi kalıcı olarak geçersiz kılın. <a href="/screenshots/share-activity-overview-2026-10-12.webp">Tam boy ekran görüntüsünü aç</a>.</figcaption></figure>

## Beklenen sonuç

Şüpheli URL kalıcı olarak kapatılır. Mevcut olay kanıtları analizde kalır. Kişiyi belirlemeye yönelik sonuçlar dosya.dev’in kaydettiği verinin sınırları içinde kalır.

**Mobil düzenleyicide parola değiştirilebilir. Ancak erişimin sürmesi kabul edilemiyorsa bağlantıyı geçersiz kılın.**
**Aynı içeriğin diğer etkin bağlantılarını ayrıca inceleyin.**

## İlgili kılavuzlar

- [Paylaşım analizini okuyun](/sharing/analytics)
- [Bağlantı etkinliğini okuyun](/sharing/link-activity)
