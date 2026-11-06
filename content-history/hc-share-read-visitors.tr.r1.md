---
{
  "articleId": "hc-share-read-visitors",
  "locale": "tr",
  "revision": 1,
  "title": "Paylaşım bağlantısı ziyaretçi sayılarını okuyun",
  "summary": "Paylaşılan dosyanın kitlesini ölçerken IP adresi özetiyle tekilleştirilmiş tüm zamanların erişimini doğrulanmış alıcılardan ve 7, 30 veya 90 günlük ilk açılma grafiğinden ayırın.",
  "category": "sharing",
  "articleSlug": "share-read-visitors",
  "status": "published",
  "lastReviewed": "2026-10-22",
  "verification": "Yerel görünürlük, zaman çizelgesi, erişim ve alıcı uygulamalarıyla analiz sözleşmelerinden doğrulandı: apps/web/src/pages/share-analytics.tsx, apps/api/src/pages/api/shares/[id]/analytics.ts, apps/api/src/lib/repo/repo-d1/shares.ts, apps/api/src/lib/repo/contract/shares.contract.unit.test.ts. Üretimde ziyaretçi sayıları incelenmedi.",
  "related": [
    "hc-share-analytics",
    "hc-link-activity"
  ],
  "keywords": [
    "paylaşım ziyaretçilerini okuma",
    "tekil paylaşım ziyaretçileri",
    "doğrulanmış alıcılar",
    "dosya paylaşımı"
  ],
  "sourceRevision": 5,
  "sourceHash": "ca7e12017977c324bfdde539aa7b754214b6371e35f9da7a3bc8b00355c783fa"
}
---
dosya.dev üç farklı kitle ölçüsü sunar: tüm zamanların farklı herkese açık bağlantı ziyaretçileri, doğrulanmış davetli adresler ve seçilen grafik aralığındaki ilk açılmalar. Farklı soruları yanıtlarlar. Birbirlerine eklenmemelidirler.

<figure class="help-screenshot"><a href="/screenshots/share-read-visitors-help-workflow-2026-10-14.webp"><img src="/screenshots/share-read-visitors-help-workflow-2026-10-14.webp" alt="Herkese açık bağlantının özetle sayılan erişimini, sınırlı alıcı doğrulamasını ve aralığa bağlı ilk açılmaları ayıran ziyaretçi sayısı yorumlama akışı." width="1200" height="675" loading="lazy" decoding="async" /></a><figcaption>Tüm zamanların erişimi, doğrulanmış alıcılar veya aralığa özel ilk açılma ölçüsünü seçmeden önce bağlantının erişim modunu belirleyin. <a href="/screenshots/share-read-visitors-help-workflow-2026-10-14.webp">Tam boy ekran görüntüsünü aç</a>.</figcaption></figure>

## Adımlar

1. Tarayıcıda **Paylaşıldı → Paylaştıklarım** bölümünü açıp bağlantıyı seçin. Aynı dosyanın başka bağlantısı karşılaştırmaya karışmasın diye görünen adını ve URL’sini doğrulayın.
2. URL şeridini okuyun. **URL'ye sahip herkese açık** herkese açık paylaşımı, **Davet edilen N adresle sınırlı** ise adı belirtilen alıcı paylaşımını gösterir. Çalışmayan bağlantıda **Bu bağlantı artık çalışmıyor** yazar. Önceki kanıtları yine kullanılabilir.
3. Herkese açık bağlantıda tüm zamanların farklı ziyaretçi erişimi için görünürlük başlığını kullanın. dosya.dev ziyaretçiyi geri döndürülemeyen IP adresi özetiyle süresiz tekilleştirir. Aynı özetin tekrar gelmesi kişi eklemez. Ortak ağlar birden fazla kişiyi birleştirebilir, ağ değişikliği tek kişiyi ayırabilir. Sayı kimlik değil erişim kanıtıdır.
4. Sınırlı bağlantıda doğrulanmış alıcı ifadesini ve **Davet edilenler** listesini kullanın. **Doğrulandı**, herhangi bir bayt sunulmadan e-posta adresinin tek kullanımlık kodla doğrulandığını gösterir. **Açılmadı**, doğrulama zamanının kayıtlı olmadığını belirtir. Bu, tüm zamanları kapsayan doğrulama durumudur. Sonraki olay satırını kimin oluşturduğunu göstermez.
5. Son etkinlikler için **Zamana göre erişim** altında **7 gün**, **30 gün** veya **90 gün** seçin. Varsayılan 30 gündür. **İlk açılmalar**, saklanan her farklı özetin ilk açılması seçilen aralıktaysa onu sayar. Seçici değişince görünürlük, doğrulanmış alıcı toplamı, erişim günlüğü toplamı veya erişim yeniden hesaplanmaz.
6. **İndirmeler** değerini ziyaretçilerden ayrı okuyun. Her kayıtlı indirme, ilk açılma tekilleştirmesi olmadan seçilen aralığın grafiğine eklenir. Bağlantının tüm ömründeki indirme sayısı için **Paylaşıldı → Paylaştıklarım** satırına dönün. Analiz ayrıntısı bu sayacı göstermez.
7. Farklı ziyaretçilerde cihaz ve tarayıcı dağılımı için **Kimler erişti** bölümüne bakın. Sunucu en fazla 5.000 ziyaretçi satırı okur. Kesilirse **İlk 5.000 ziyaretçi üzerinden sayıldı.** gösterilir.
8. Ülke dağılımını tüm ziyaretçilerin değil o anda yüklenmiş erişim olaylarının anlık görüntüsü olarak değerlendirin. Tabloya en yeni en fazla 25 olay girer. Ülkesi olmayanlar bilinmiyor grubundadır.
9. Ölçüyü kapsamıyla kaydedin. Örneğin “tüm zamanlarda özetle sayılmış 12 ziyaretçi”, “davetli 7 adresten 4’ü doğrulandı” veya “son 30 günde 8 ilk açılma”. Bağlantı kimliğini ve gözlem zamanını ekleyin.

<figure class="help-screenshot"><a href="/screenshots/share-activity-overview-2026-10-12.webp"><img src="/screenshots/share-activity-overview-2026-10-12.webp" alt="Görünürlük, aralık kontrolleri, alıcı doğrulaması ve erişimin farklı sayım kurallarını kullandığı analiz özeti." width="1200" height="630" loading="lazy" decoding="async" /></a><figcaption>Doğru kitle açıklaması ilgili panelin bağlantı modunu, zaman kapsamını ve tekilleştirme kuralını içerir. <a href="/screenshots/share-activity-overview-2026-10-12.webp">Tam boy ekran görüntüsünü aç</a>.</figcaption></figure>

## Boş ve kullanılamayan durumlar

Trafik yoksa grafik **Henüz kayıt yok** gösterir ve ilk açılmanın bir dakika içinde görüneceğini belirtir. Kayıtlı açılmalar geçerli aralıktan eskiyse **Son N günde açılma yok. Daha geniş bir aralık deneyin.** der. Bağlantının hiç ziyaret edilmediği sonucuna varmadan daha geniş aralığı seçin.

Erişim ayrı analiz planına değil çalışma alanı kapsamına bağlıdır. Oluşturduğunuz bağlantı için **view_own_shares**, başkasınınki için **view_all_shares** gerekir. Gizli, kaldırılmış veya kapsam dışı hedefler **Bu paylaşım bağlantısı kullanılamıyor** olarak görünebilir.

## Beklenen sonuç

Kitle açıklaması tüm zamanları veya belirli aralığı kapsayan doğru ölçüyü belirtir. Özet, cihaz veya olaydan kişi kimliği çıkarmaz. Sayıları görüntülemek alıcılara bildirim göndermez ve bağlantıyı değiştirmez.

## İlgili kılavuzlar

- [Paylaşım bağlantısı analizini okuyun](/sharing/analytics)
- [Paylaşım erişim olayını inceleyin](/sharing/share-access-event)
- [Dosya indirme olaylarını inceleyin](/sharing/share-review-download-events)
