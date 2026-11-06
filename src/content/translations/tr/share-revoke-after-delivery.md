---
{
  "articleId": "hc-share-revoke-after-delivery",
  "locale": "tr",
  "revision": 1,
  "title": "Gönderim sonrası paylaşım bağlantısını geçersiz kılın",
  "summary": "Gönderilen bağlantının erişim geçmişini inceleyip Paylaşıldı’dan geçersiz kılın. Kalıcı alıcı erişim kesintisini ve korunan denetim kaydını anlayın.",
  "category": "sharing",
  "articleSlug": "share-revoke-after-delivery",
  "status": "published",
  "lastReviewed": "2026-10-22",
  "verification": "2026-10-14 tarihinde apps/web/src/pages/shared.tsx, apps/web/src/pages/share-analytics.tsx, apps/mobile/app/shares/[id].tsx ve apps/api/src/pages/api/shares/[id]/revoke.ts ile yerelde kaynak doğrulaması yapıldı. Üretimde URL geçersiz kılınmadı. 2026-10-23 tarihli dar kaynak kontrolü: apps/api/src/pages/api/shares/[id]/revoke.ts ve apps/web/src/pages/share-analytics.tsx. Depo, geçersiz kılmayı başarı yanıtından önce kaydeder. İstemcinin istek hatası, yazmanın yapılmadığını kanıtlamaz. Açık ret ile belirsiz yanıt ayrıldı; tam URL ve durumun yeni oturumda doğrulanması istendi. İlk tam inceleme tarihi korundu; etkin URL geçersiz kılınmadı.",
  "related": [
    "hc-create-link",
    "hc-password-link"
  ],
  "keywords": [
    "paylaşım bağlantısını geçersiz kılma",
    "dosya paylaşımını durdurma",
    "gönderilmiş bağlantıyı kapatma",
    "dosya paylaşımı"
  ],
  "sourceRevision": 6,
  "sourceHash": "4aeec7ecc6e714ddce83cdb60713c92af152190612be784bab1d7afaabcce7c3"
}
---
Gönderim bittiğinde, yanlış kitle aldığında veya süre dolmadan erişim durmalıysa bağlantıyı geçersiz kılın. Bu işlem erişimi kalıcı olarak sonlandırır; URL geri yüklenemez. Erişim geçmişi yetkili çalışma alanı üyelerine açık kalır.

<figure class="help-screenshot"><a href="/screenshots/share-revoke-after-delivery-help-workflow-2026-10-14.webp"><img src="/screenshots/share-revoke-after-delivery-help-workflow-2026-10-14.webp" alt="Erişim incelemesi, Geçersiz kıl onayı ve eski URL’nin Gone döndürmesiyle gönderilmiş bağlantıyı kapatma sırası." width="1200" height="675" loading="lazy" decoding="async" /></a><figcaption>Önce etkinlik kaydını inceleyin. Geri alınamaz işlemi yalnızca gönderimi bitecek bağlantıda kullanın. <a href="/screenshots/share-revoke-after-delivery-help-workflow-2026-10-14.webp">Tam boy ekran görüntüsünü aç</a>.</figcaption></figure>

## İzin ve kapsam kuralları

Oluşturan, rolünde **Kendi paylaşım bağlantılarını görüntüle** varsa kendi bağlantısını geçersiz kılabilir. **Tüm paylaşım bağlantılarını görüntüle** izni olan üye, iş arkadaşının bağlantısını durdurabilir. Üyelik tek başına yetmez. Klasör alt ağacına sınırlı üye dışarıdaki hedefi yönetemez. Gizli hedef, varlığını açıklamak yerine **Share link not found** gibi görünebilir.

Geçersiz kılma web **Paylaşıldı** listesinde, web analizinde ve mobil ayrıntıda vardır. Web’in iki onayı **Geçersiz kıl** veya **Bağlantıyı geçersiz kıl** kullanır; mobil **Geçersiz kılınsın mı?** sorar.

## Adımlar

1. **Paylaşıldı** bölümünü açın. **Paylaştıklarım**, durum filtreleri ve dosya adıyla gönderilen URL’yi bulun.
2. Gönderimin bitip bitmediğine karar verirken analiz için satırı seçin. **Erişim günlüğü**, **Açılmalar** ve **İndirmeler** bölümlerini inceleyin. Olaylar en yeniden sıralanır.
3. Adı ve durumu doğrulayın. Benzer adlı etkin gönderimi geçersiz kılmayın.
4. Web listesinde satırın **Paylaşım bağlantısını geçersiz kıl** işlemini, analizde **Bağlantıyı geçersiz kıl** kullanın. Mobilde **Geçersiz kıl** seçin.
5. Her taşıyanın hemen erişimi kaybedeceği ve işlemin geri alınamayacağı uyarısını okuyun.
6. **Geçersiz kıl** onaylayın. Web’de **Bağlantı geçersiz kılındı — Paylaşım bağlantısı artık çalışmıyor.**, mobilde **İptal** bekleyin.
7. Eski URL’yi oturumsuz açın. Alıcı uç noktası artık `410 Gone` döndürür. Sonra başka bağlantı oluşturmak farklı adres üretir.

<figure class="help-screenshot"><a href="/screenshots/share-links-overview-2026-10-13.webp"><img src="/screenshots/share-links-overview-2026-10-13.webp" alt="Etkin/geçersiz durumlar ve gönderilen bağlantının satır bazlı sonlandırma denetimiyle dosya.dev Paylaşıldı genel görünümü." width="1200" height="630" loading="lazy" decoding="async" /></a><figcaption>Geri alınamaz satır işlemini kullanmadan durum ve hedef adını birlikte kontrol edin. <a href="/screenshots/share-links-overview-2026-10-13.webp">Tam boy ekran görüntüsünü aç</a>.</figcaption></figure>

## Geçersiz kılma sonrası

Süre veya indirme kalmış olsa da alıcı önizleme ve indirmeyi hemen kaybeder. Analiz görünür kalır; grafik geçersiz kılma tarihini gösterebilir. Erişim günlüğü korunur. Bu yüzden gönderim sonrası kanıtı silmek yerine geçersiz kılma kullanılmalıdır.

409 durumuyla **Already revoked**, işlemi önce başka oturumun tamamladığını belirtir. **You don't have permission to revoke this share link**, rolde gerekli kendi/tüm bağlantıları görme izni olmadığını söyler. **Associated resource not found**, erişim izni kontrolünde gereken hedefin kaldırıldığını belirtir. Sunucunun açık reddi, bağlantının o istekle değişmediği anlamına gelir. Yanıt kaybolur veya belirsiz kalırsa geçersiz kılma tamamlanmış olabilir. Yeniden denemeden tam URL’yi yeni, oturum açılmamış pencerede açın ve **Paylaşıldı** bölümündeki durumunu yenileyin.

## Beklenen sonuç

Paylaşıldı kaydı **İptal** gösterir. Eski URL `410 Gone` döndürür. Önceki açılma ve indirmeler, analizi görme izni süren üyelerce okunabilir.

## İlgili kılavuzlar

- [Paylaşım bağlantısı oluşturun](/sharing/create-link)
- [Parola ekleyin](/sharing/password-link)
