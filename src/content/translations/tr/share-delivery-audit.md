---
{
  "articleId": "hc-share-delivery-audit",
  "locale": "tr",
  "revision": 1,
  "title": "Hassas dosya teslimini denetleyin",
  "summary": "Hassas paylaşımın hedef kitlesini, parolasını, süresini, indirme ilkesini, alıcı doğrulamasını, olay kanıtını ve son iptal durumunu kontrol edin.",
  "category": "sharing",
  "articleSlug": "audit-delivery",
  "status": "published",
  "lastReviewed": "2026-10-22",
  "verification": "Yerel paylaşım listesi, analiz, geçersiz kılma yolu, genel çözümleyici ve erişim izni testleriyle doğrulandı: apps/web/src/pages/shared.tsx; apps/web/src/pages/share-analytics.tsx; apps/api/src/pages/api/shares/[id]/analytics.ts; apps/api/src/pages/api/shares/[id]/revoke.ts; apps/api/src/lib/repo/contract/shares.contract.unit.test.ts. Üretimdeki teslim değiştirilmedi.",
  "related": [
    "hc-link-activity",
    "hc-named-recipients",
    "hc-revoke-link"
  ],
  "keywords": [
    "teslim denetimi",
    "hassas paylaşım",
    "bağlantı erişimi incelemesi",
    "dosya paylaşımı"
  ],
  "sourceRevision": 6,
  "sourceHash": "52e2003fe93a1694655f05e863ad6fe436bb1ddda30fdcfe0ddf07f923870e5b"
}
---
Teslim denetimi, tek bağlantının mevcut denetimlerini dosya.dev’in sakladığı kanıtlarla eşleştirir. Bir adresin kısıtlı paylaşımı doğruladığını ve açılma/indirme olduğunu gösterebilir. Cihazı kimin kullandığını kanıtlayamaz veya indirilen kopyayı geri alamaz.

<figure class="help-screenshot"><a class="workflow-map-link" href="/screenshots/audit-delivery-workflow-map-2026-10-14.webp" data-light-href="/screenshots/audit-delivery-workflow-map-2026-10-14.webp" data-dark-href="/screenshots/audit-delivery-workflow-map-2026-10-14-dark.webp"><picture class="workflow-map"><source data-theme-source="dark" media="not all" srcset="/screenshots/audit-delivery-workflow-map-2026-10-14-dark.webp" type="image/webp" /><img src="/screenshots/audit-delivery-workflow-map-2026-10-14.webp" alt="Bağlantı kimliği, alıcı kısıtları, güvenlik denetimleri, olay sınırları ve geri alınamaz iptali kapsayan hassas teslim denetimi." width="1200" height="675" loading="lazy" decoding="async" /></picture></a><figcaption>İncelemeyi tek bağlantıya bağlayın. Ayarları gözlenen olaylardan ayırın. Yalnızca kanıtlar ve iş kararı gerektiriyorsa erişimi bitirin. <a class="workflow-map-full" href="/screenshots/audit-delivery-workflow-map-2026-10-14.webp" data-light-href="/screenshots/audit-delivery-workflow-map-2026-10-14.webp" data-dark-href="/screenshots/audit-delivery-workflow-map-2026-10-14-dark.webp">Tam boy ekran görüntüsünü aç</a>.</figcaption></figure>

## Adımlar

1. Tarayıcıda **Paylaşıldı → Paylaştıklarım** bölümünü açıp doğru teslimi bulun. Ad, bölge, geçerlilik süresi ve durumu eşleştirin. **Görüntülenme** hücresindeki tüm zamanların görüntülenme ve indirme sayısını kaydedin. Benzer adlar varsa denetim anahtarı olarak `/shared/{link_id}` yolunu veya görünen paylaşım URL’sini saklayın.
2. Satırı seçip başlıktaki öğeyi, oluşturanı ve ne kadar önce oluşturulduğunu doğrulayın. URL’nin **URL'ye sahip herkese açık** mı yoksa **Davet edilen N adresle sınırlı** mı olduğunu kontrol edin. Gizli içerikte parola ayrıca iletilse de genel bağlantı hedef kitlesini belirlemez.
3. **Bağlantı denetimleri** bölümünü okuyun. Bitiş veya geçerlilik zamanını, **Parola** durumunu, **Erişim** modunu ve **İndirmeler** değerini kaydedin. **Salt görüntüleme**, alıcı arayüzünün indirmeye izin vermediğini; **İzinli** izin verdiğini gösterir. Analiz, ayarlı üst sınırı, kalan indirmeyi veya **Paylaşıldı** listesinden kaydettiğiniz tüm zamanların sayısını göstermez.
4. Kısıtlı paylaşımda **Davet edilenler** listesini onaylı adreslerle karşılaştırın. **Doğrulandı**, dosya baytları sunulmadan adresin tek kullanımlık kodu en az bir kez kabul ettiğini belirtir. **Açılmadı**, kayıtlı doğrulama olmadığını söyler. Davet e-postasının ulaştığını veya okunduğunu garanti etmez.
5. **Zamana göre erişim** için ilgili **7 gün**, **30 gün** veya **90 gün** aralığını seçin. Grafik bu aralıkta günlük ilk açılma ve indirmeleri gösterir. **Paylaşıldı** listesindeki tüm zamanların sayılarının yerine kullanmayın. İlk açılmalar tekilleştirilir; aralık diğer analiz panellerini filtrelemez.
6. **Erişim günlüğü** bölümünü inceleyin. En yeni başta, en fazla 25 satır döner. **Gösterilen olaylar: X/Y**, eski kanıtın ekranda eksik olup olmadığını belirtir. Özel denetim notunuz için gereken zamanı, **Açıldı** veya **İndirildi** olayını, kapalı sekiz karakterlik ziyaretçi tanımını, ülke bilgisinin bulunup bulunmadığını ve çözümlenmiş cihaz etiketini kaydedin.
7. Alıcı doğrulamasını olaylardan ayrı tutun. Veritabanı davetli adresini görüntülenme/indirme satırına bağlamaz. Tek olay, belirli alıcının işlem yaptığını kanıtlamaz. Genel bağlantıda kimlik bilgisi daha azdır; tekil erişim geri döndürülemez IP özetinden çıkarılır.
8. Olağandışı durumları süre sonu, indirme ilkesi ve beklenen alıcı zamanlamasıyla karşılaştırın. Eski/konumu bulunamayan olayın ülkesi olmayabilir. Aynı özetle dönüş yeni ilk açılma eklemez. Ülke özeti yalnızca yüklenen satırları kapsar. Sonuçların yanında bu sınırları belirtin.
9. Teslim açık kalacaksa bağlantıyı değiştirmeyip durumu kaydedin. Sonlandırılacaksa **Geçersiz kıl** seçin, **Bu bağlantıyı geçersiz kıl** onay penceresini açın. Onayı okuyun: onayladığınız anda URL’ye sahip herkesin erişimi biter, erişim günlüğü korunur ve **Bu işlem geri alınamaz.**
10. **Bağlantıyı geçersiz kıl** ile onaylayın. Başarıda **Bağlantı geçersiz kılındı — Paylaşım bağlantısı artık çalışmıyor.** görünür. Genel URL artık `410 Gone` döndürür; analiz yetkili inceleyenlere açık kalır. İptal, alıcı cihazlarına kaydedilmiş dosyaları geri çağıramaz.

<figure class="help-screenshot"><a href="/screenshots/share-activity-overview-2026-10-12.webp"><img src="/screenshots/share-activity-overview-2026-10-12.webp" alt="Alıcı doğrulamasını, anonim olayları, mevcut denetimleri ve iptal sonrası korunan geçmişi karşılaştırmak için teslim kanıtı özeti." width="1440" height="1000" loading="lazy" decoding="async" /></a><figcaption>Sonuçla birlikte kanıtın sınırını kaydedin: doğrulama bir adresi belirtir; tek tek açılma ve indirme satırları anonim kalır. <a href="/screenshots/share-activity-overview-2026-10-12.webp">Tam boy ekran görüntüsünü aç</a>.</figcaption></figure>

## Roller ve hatalar

İnceleyen üye olmalı ve atanmış klasör alt ağacında kalmalıdır. **view_own_shares**, üyenin oluşturduğu bağlantıyı; **view_all_shares**, başka üyenin teslimini kapsar. Gizli veya kaldırılmış hedef, erişilemeyen içeriği açıklamak yerine **Share link not found** veya **Associated resource not found** döndürür.

Geçersiz kılmada aynı kapsam ve sahiplik kuralları, ayrıca paylaşım izni gerekir. Rette **You don't have permission to revoke this share link** gelebilir. Arayüzde başarısızsa **Geçersiz kılınamadı.** ile API mesajı veya **Paylaşım bağlantısı geçersiz kılınamadı. Yeniden deneyin.** görünür. Eski düğmeyi tamamlanmış işlem sanmamak için yeniden denemeden analizi açın.

## Beklenen sonuç

Denetim doğru teslimi belirler, denetimleri ve sınırları belirtilmiş kanıtı kaydeder. Etkin, süresi dolmuş veya iptal edilmiş olduğu açıkça görülür. İptalde alıcı erişimi kalıcı olarak biter; eski günlük satırları yetkili inceleme için kalır.

## İlgili kılavuzlar

- [Paylaşım bağlantısı analizini okuyun](/sharing/analytics)
- [Belirli alıcıları kullanın](/sharing/named-recipients)
- [İndirme olaylarını inceleyin](/sharing/share-review-download-events)
- [Paylaşım bağlantısını geçersiz kılın](/sharing/revoke-link)
