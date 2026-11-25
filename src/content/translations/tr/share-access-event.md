---
{
  "articleId": "hc-share-access-event",
  "locale": "tr",
  "revision": 3,
  "title": "Paylaşım erişim olayının ayrıntılarını inceleyin",
  "summary": "Bir erişim kaydının zamanını, olayını, ziyaretçi tanıtıcısını, ülkesini ve cihazını inceleyin. Kimliği açığa çıkarmayan bu ölçümleri alıcının kimliğiyle karıştırmayın.",
  "category": "sharing",
  "articleSlug": "share-access-event",
  "status": "published",
  "lastReviewed": "2026-10-22",
  "verification": "Yerel olay tablosu, analiz yanıtı açıklamaları, depo sıralaması ve sayfa testleriyle incelendi: apps/web/src/pages/share-analytics.tsx; apps/web/src/pages/share-analytics.test.tsx; apps/api/src/pages/api/shares/[id]/analytics.ts; apps/api/src/lib/repo/repo-d1/shares.ts. Üretimde olay açılmadı veya oluşturulmadı.",
  "related": [
    "hc-create-link",
    "hc-link-activity"
  ],
  "keywords": [
    "paylaşım erişim olayı",
    "paylaşım erişim günlüğü",
    "ziyaretçi cihaz ayrıntıları",
    "dosya paylaşımı"
  ],
  "sourceRevision": 6,
  "sourceHash": "6d45f49fcc9e396812fff557dbd1fca3e5c229bbcca2393ccff1f143a02d526b"
}
---
Paylaşım erişim olayı, bağlantının **Erişim günlüğü** bölümündeki tek satırdır. Satırlar tıklanamaz; dosya.dev’de olay ayrıntısı paneli yoktur. Sunulan tüm ayrıntılar zaten tablodadır.

<figure class="help-screenshot"><a class="workflow-map-link" href="/screenshots/share-access-event-workflow-map-2026-10-14.webp" data-light-href="/screenshots/share-access-event-workflow-map-2026-10-14.webp" data-dark-href="/screenshots/share-access-event-workflow-map-2026-10-14-dark.webp"><picture class="workflow-map"><source data-theme-source="dark" media="not all" srcset="/screenshots/share-access-event-workflow-map-2026-10-14-dark.webp" type="image/webp" /><img src="/screenshots/share-access-event-workflow-map-2026-10-14.webp" alt="Görünen Zaman, Olay, Ziyaretçi, Ülke ve Cihaz sütunlarıyla gizlilik sınırlarına odaklanan erişim olayı okuma akışı." width="1200" height="675" loading="lazy" decoding="async" /></picture></a><figcaption>Görünen günlük satırını bağlamıyla inceleyin. Ham adres, alıcı e-postası veya ek istek verisi içeren gizli panel yoktur. <a class="workflow-map-full" href="/screenshots/share-access-event-workflow-map-2026-10-14.webp" data-light-href="/screenshots/share-access-event-workflow-map-2026-10-14.webp" data-dark-href="/screenshots/share-access-event-workflow-map-2026-10-14-dark.webp">Tam boy ekran görüntüsünü aç</a>.</figcaption></figure>

## Adımlar

1. Web’de **Paylaşıldı → Paylaştıklarım** bölümünü açıp bağlantıyı seçin. Üyelik ve hedefi görebilme gerekir. Kendi bağlantınız için **view_own_shares**, ekip arkadaşınınki için **view_all_shares** gerekir.
2. **Erişim günlüğü — Tüm açılma ve indirmeler, en yenisinden başlayarak** bölümüne kaydırın. En yeni 25 olay döner. **Gösterilen olaylar: X/Y** satırında `Y` daha büyükse eski satırlar vardır; bu ekranda sayfalama veya daha fazla yükleme düğmesi yoktur.
3. **Tümü**, **Açılmalar** veya **İndirmeler** seçin. Tarayıcı yüklenen satırları filtreler. Eski eşleşmeleri getirmez veya tüm zamanların bağlantı sayaçlarını değiştirmez.
4. **Zaman**, olayın kayıtlı zamanıdır. Olaylar en yeni başta olacak şekilde sıralanır. Kontrollü test veya olay zaman çizelgesiyle karşılaştırırken yalnızca satır sırasını değil bu değeri kullanın.
5. **Olay**, **Açıldı** veya **İndirildi** olur. Aynı kayıtlı özetle dönüşler tekilleştirildiği için açılmalar analizde ilk açılma kanıtıdır. İndirmeler bu tekilleştirme olmadan kaydedilir.
6. **Ziyaretçi** değerini içeriği anlaşılamayan bir ilişkilendirme etiketi sayın. Geri döndürülemez IP özetinin ilk sekiz karakteridir; eksikse `unknown` olur. Ham IP veya tam özet sayfaya gönderilmez. Kısa değer, kişinin kimliği değildir.
7. **Ülke**, olay anında uç hizmetin verdiği iki harfli konum kodudur. Eksik değerin üzerine gelince **Bu olay için bilinmiyor** görünür. Eski veya konumu bulunamayan trafikte konum eksik olabilir; ülkeyi tahmin etmeyin.
8. **Cihaz**, kayıtlı kullanıcı aracısından çözümlenen okunaklı etikettir. Tarayıcı/cihaz yazılımını anlatır; yanlış veya ortak olabilir. Kullanıcının kimliğini doğrulamaz.
9. Belirli alıcılara açık bağlantıda ayrı **Davet edilenler** paneliyle yalnızca bağlam için karşılaştırın. **Doğrulandı**, adresin tek kullanımlık kod kontrolünü tamamladığını kanıtlar. Erişim izni çerezi ve olay satırı bu adresi içermez. Tek açılma veya indirmeyi bu sayfadan alıcıya atfedemezsiniz.
10. Olay beklenmedikse geçersiz kılmaya karar vermeden URL’yi, erişim modunu, parolayı, geçerlilik süresini ve indirme ilkesini doğrulayın. Olayı okumak/filtrelemek veri değiştirmez veya bildirim göndermez.

<figure class="help-screenshot"><a href="/screenshots/share-activity-overview-2026-10-12.webp"><img src="/screenshots/share-activity-overview-2026-10-12.webp" alt="Her anonim açılma veya indirme satırının beş alanını vurgulayan paylaşım etkinliği tablosu." width="1440" height="1000" loading="lazy" decoding="async" /></a><figcaption>Erişim tablosu, en yeni 25 satır ve anonim ziyaretçi sınırları içinde tek bağlantıya ilişkin operasyonel bilgi sunar. <a href="/screenshots/share-activity-overview-2026-10-12.webp">Tam boy ekran görüntüsünü aç</a>.</figcaption></figure>

## Eksik satırlar veya sayfa hataları

Kontrollü ilk açılmanın bir dakika içinde grafiğe gelmesi beklenir. Sonra yenileyip aynı bağlantıyı açtığınızı doğrulayın. Liste 25’e ulaştığında yeni olay eski satırı görünümden çıkarabilir; tüm zamanların toplamı onu içermeye devam eder.

**Bu paylaşım bağlantısı kullanılamıyor** görünürse **Paylaşılanlara dön** ile dönüp kapsamı ve sahipliği kontrol edin. API mesajı tam olarak **Share link not found**, **Associated resource not found**, **You don't have permission to view share links** veya **You don't have permission to view this share link** olabilir.

## Beklenen sonuç

Görünen olayın kayıtlı zamanını, işlemini, kısa ziyaretçi tanımını, ülke bilgisinin bulunup bulunmadığını ve çözümlenmiş cihazını açıklayabilirsiniz. Verilerin kapsamına ve kişiye atfedilmesine ilişkin sınırları da belirtin. Satırı seçerek ek ayrıntı alamazsınız.

## İlgili kılavuzlar

- [Paylaşım bağlantısı analizini okuyun](/sharing/analytics)
- [Paylaşım bağlantısı ziyaretçi sayılarını okuyun](/sharing/share-read-visitors)
- [Dosya indirme olaylarını inceleyin](/sharing/share-review-download-events)
- [Hassas teslimi denetleyin](/sharing/audit-delivery)
