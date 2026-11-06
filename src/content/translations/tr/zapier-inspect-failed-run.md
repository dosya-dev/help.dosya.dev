---
{
  "articleId": "hc-zapier-inspect-failed-run",
  "locale": "tr",
  "revision": 1,
  "title": "Başarısız Zapier çalışmasını inceleyin",
  "summary": "Başarısız Zapier görevini inceleyin. dosya.dev kimlik doğrulama, kapsam, sıklık veya girdi hatasını sınıflandırıp güvenli yeniden deneme için kanıt saklayın.",
  "category": "integrations",
  "articleSlug": "zapier-inspect-failed-run",
  "status": "published",
  "lastReviewed": "2026-10-22",
  "verification": "2026-10-14 tarihinde apps/zapier/src/middleware.js, apps/zapier/src/authentication.js, apps/zapier/src/lib/files.js ve apps/zapier/test/middleware.test.js üzerinde yerel kaynak incelemesi yapıldı. “Başarısız Zapier çalışmasını inceleme” üretimde denenmedi. Bu revizyon yayımlanmayı bekliyor.",
  "related": [
    "hc-zapier-connect",
    "hc-zapier-troubleshoot"
  ],
  "keywords": [
    "zapier başarısız çalışmayı inceleme",
    "Zapier iş akışı güvenilirlik ayrıntıları",
    "dosya.dev yardım",
    "bulut depolama entegrasyonu"
  ],
  "sourceRevision": 5,
  "sourceHash": "b9a59fe304bc89c0198e355cfc1c5355f8d17fad7f118058910eb03b61a73d32"
}
---
dosya.dev adımı, çoğu hatada API hata metnini ve HTTP durumunu korur. Kimlik doğrulama, klasöre bağlı anahtar ve istek sıklığı yanıtları farklı Zapier hatalarına çevrilir. Sonraki işlemi yanıt sınıfı belirler.

<figure class="help-screenshot"><a class="workflow-map-link" href="/screenshots/zapier-inspect-failed-run-help-workflow-2026-10-14.webp" data-light-href="/screenshots/zapier-inspect-failed-run-help-workflow-2026-10-14.webp" data-dark-href="/screenshots/zapier-inspect-failed-run-help-workflow-2026-10-14-dark.webp"><picture class="workflow-map"><source data-theme-source="dark" media="not all" srcset="/screenshots/zapier-inspect-failed-run-help-workflow-2026-10-14-dark.webp" type="image/webp" /><img src="/screenshots/zapier-inspect-failed-run-help-workflow-2026-10-14.webp" alt="İlk başarısız adımı açma, gizli verileri ayıklanmış kanıt kaydı, 401 sonrası yeniden bağlantı ve tekrar öncesi dosya.dev kontrolü." width="1200" height="675" loading="lazy" decoding="async" /></picture></a><figcaption>Dört panel: ilk başarısız dosya.dev adımını açma, gizli verileri ayıklanmış kanıt kaydı, 401 için yeniden bağlantı ve tekrar öncesi dosya.dev kontrolü. <a class="workflow-map-full" href="/screenshots/zapier-inspect-failed-run-help-workflow-2026-10-14.webp" data-light-href="/screenshots/zapier-inspect-failed-run-help-workflow-2026-10-14.webp" data-dark-href="/screenshots/zapier-inspect-failed-run-help-workflow-2026-10-14-dark.webp">Tam boy ekran görüntüsünü aç</a>.</figcaption></figure>

## Adımlar

1. Zapier geçmişinde başarısız Zap çalışmasını açıp ilk başarısız dosya.dev adımını seçin. Bu nedenle atlanmış sonraki adımı seçmeyin.
2. Zap adını, çalışma kimliğini, adım etiketini, zamanı, HTTP durumunu ve gizli verileri ayıklanmış dosya.dev yanıtını kaydedin. `dos_…` API anahtarını, Authorization başlığını, erişim kodunu veya alıcı sırrını asla kopyalamayın.
3. `401` durumunu bağlantı hatası olarak sınıflandırın. Entegrasyon, Zapier içinde yeniden bağlantı gerektiğini belirten hatayı verir. Erişim bilgisini güncel, tam kapsamlı, klasöre bağlı olmayan anahtarla değiştirin.
4. `403` için tam mesajı okuyun. Klasöre bağlı anahtar **Create a key with no folder anchor and full scope, then reconnect.** düzeltme metnini üretir. Okuma veya yükleme anahtarı da web kancası tetikleyicileri için yeterli değildir.
5. `429` için `Retry-After` değerini saklayın. dosya.dev bu beklemeyle sıklık sınırı hatası verir. Yanıtta kullanılabilir başlık yoksa 60 saniye kullanılır.
6. Diğer durumlarda yeniden çalıştırmadan önce korunan dosya.dev mesajını veya eşlenen girdiyi düzeltin. Zaman aşımından sonra dosya.dev içinde oluşmuş sonucu kontrol edin. Bazı işlemler, Zapier yanıtı kaybetmeden önce tamamlanmış olabilir.

Erişim bilgisi ara katmanı, anahtarı yalnızca tam dosya.dev API kaynağına ekler ve kimliği doğrulanmış isteklerde yönlendirme takibini kapatır. Üçüncü taraf dosya kaynağındaki hata, yanlışlıkla dosya.dev yeniden bağlantı sorunu diye etiketlenmez. O sağlayıcının hatası olarak kalır.

<figure class="help-screenshot"><a href="/screenshots/zapier-integration-overview-2026-10-13.webp"><img src="/screenshots/zapier-integration-overview-2026-10-13.webp" alt="Başarısız Zapier çalışmasını inceleme: dosya.dev Zapier entegrasyonu genel bakış sayfası." width="1200" height="630" loading="lazy" decoding="async" /></a><figcaption>Başarısız Zapier çalışmasını inceleme: dosya.dev Zapier entegrasyonu genel bakış sayfası. <a href="/screenshots/zapier-integration-overview-2026-10-13.webp">Tam boy ekran görüntüsünü aç</a>.</figcaption></figure>

## Beklenen sonuç

Başarısız çalışma tek adıma, istek sınıfına ve gizli bilgi içermeyen kanıtlara bağlanır. Kimlik doğrulama hatalarında yeniden bağlanılır. Sıklık sınırında verilen süre beklenir. Girdi veya izin hataları düzeltilir. Belirsiz yazmalar yeniden çalıştırmadan önce kontrol edilir.

## İlgili kılavuzlar

- [dosya.dev ile Zapier bağlantısı](/integrations/zapier)
- [Zapier sorunlarını giderme](/troubleshooting/zapier)
