---
{
  "articleId": "hc-rotate-protocol-key",
  "locale": "tr",
  "revision": 3,
  "title": "Protokol erişim bilgilerini güvenle yenileyin",
  "summary": "Protokol anahtarının kısıtlamalarını çoğaltın. Yeni gizli anahtarı hedef protokolde deneyin, tüm istemcileri yeni anahtara geçirin ve eski anahtarı güvenle geçersiz kılın.",
  "category": "integrations",
  "articleSlug": "rotate-protocol-key",
  "status": "published",
  "lastReviewed": "2026-10-22",
  "verification": "“Protokol erişim bilgilerini güvenle yenileme”, 2026-10-14 tarihinde yayımlanmış uygulamayla yerelde incelendi: `apps/web/src/components/api-keys/api-keys-section.tsx`, `apps/web/src/components/api-keys/create-key-dialog.tsx`, `apps/web/src/lib/api-keys.ts`, `apps/api/src/pages/api/me/api-keys/[id].ts`. Üretim arayüzü `apps/web/src/router.tsx` ve ilgili API işleyicileriyle yönlendirilir. Yayımlanmamış davranış anlatılmaz. Dar kapsamlı geçersiz kılma önbelleği düzeltmesi, 2026-10-22 tarihinde apps/api/src/pages/api/me/api-keys/[id].ts, apps/api/src/lib/api-key-auth.ts, apps/api/src/lib/kv-cache.ts ve ilgili API anahtarı/önbellek testleriyle kaynak kodundan kontrol edildi. Tam makalenin lastReviewed tarihi değişmedi. Üretim erişim bilgisi kullanılmadı.",
  "related": [
    "hc-webdav-connect",
    "hc-api-key-protocols"
  ],
  "keywords": [
    "protokol anahtarı yenileme",
    "protokol istemcisi akışları",
    "dosya.dev yardımı",
    "bulut depolama"
  ],
  "sourceRevision": 7,
  "sourceHash": "4ad775b6aebc804d87d2796d7d8ade0afc2a386dfd52f26a2890d9063b0efad5"
}
---
dosya.dev API anahtarları düzenlenemez. Yenilemede **Ayarları çoğalt** ile ayrı anahtar oluşturulur, kontrollü protokol testi yapılır, istemciler yeni anahtara geçirilir ve eski satırda geri alınamaz **Geçersiz kıl** işlemi uygulanır.

<figure class="help-screenshot"><a class="workflow-map-link" href="/screenshots/rotate-protocol-key-workflow-map-2026-10-14.webp" data-light-href="/screenshots/rotate-protocol-key-workflow-map-2026-10-14.webp" data-dark-href="/screenshots/rotate-protocol-key-workflow-map-2026-10-14-dark.webp"><picture class="workflow-map"><source data-theme-source="dark" media="not all" srcset="/screenshots/rotate-protocol-key-workflow-map-2026-10-14-dark.webp" type="image/webp" /><img src="/screenshots/rotate-protocol-key-workflow-map-2026-10-14.webp" alt="Protokol erişim bilgilerini yenileme akışı: Kısıtlamaları inceleyip eski anahtarı çoğaltın, protokol sınırlarını koruyun. Pencereyi kapatmadan yeni gizli anahtarı kopyalayıp istemcinin güvenli deposuna alın. Tüm istemcileri yeni anahtara geçirip izin kapsamına uygun okuma veya yazmayı deneyin. Geçiş doğrulandıktan sonra eskiyi geçersiz kılın, reddedildiğini kontrol edin." width="1200" height="675" loading="lazy" decoding="async" /></picture></a><figcaption>Protokol erişim bilgilerini güvenle yenileme akışı: Kısıtlamaları inceleyip eski anahtarı çoğaltın ve protokol sınırlarını koruyun. Pencereyi kapatmadan yeni gizli anahtarı kopyalayıp istemcinin güvenli deposuna alın. Tüm istemcileri yeni anahtara geçirip izin kapsamına uygun okuma veya yazmayı tekrar deneyin. Geçiş doğrulandıktan sonra eski anahtarı geçersiz kılıp reddedildiğini doğrulayın. <a class="workflow-map-full" href="/screenshots/rotate-protocol-key-workflow-map-2026-10-14.webp" data-light-href="/screenshots/rotate-protocol-key-workflow-map-2026-10-14.webp" data-dark-href="/screenshots/rotate-protocol-key-workflow-map-2026-10-14-dark.webp">Ekran görüntüsünü tam boyutta açın</a>.</figcaption></figure>

## Başlamadan önce

Eski anahtarı kullanan tüm istemcileri listeleyin. REST, WebDAV veya SFTP’de `dos_…` belirteciyle mı, ayrı S3 anahtar çiftiyle mi doğrulandıklarını belirleyin. Yeni anahtar kutusu izin kapsamını, protokolleri, çalışma alanı/klasör erişimini, IP aralıklarını ve etkin saatleri koruyabilir. Kullanım sınırları boşalır, geçerlilik **Süresiz** olur. Bunları elle kontrol edin.

Her API anahtarının gizli değeri bir kez gösterilir. S3 ayrıca 21 karakterli `DOSYA…` erişim anahtarı kimliği ve 40 karakterli gizli anahtar oluşturur. Erişim anahtarı kimliği yeniden gösterilebilir; gizli anahtar yalnızca bir kez gösterilir.

## Adımlar

1. **Profil → API anahtarları** açın. Eski satırı genişletip görünen kısıtlamaları ve **Son kullanım** değerini kaydedin. **Ayarları çoğalt** seçin.
2. Yeni anahtara farklı ad verin. **Hangi işlemleri yapabilir?** ile **Kısıtlamalar ve geçerlilik süresi** altındaki her öğeyi kontrol edip **Anahtar oluştur** seçin.
3. Bir kez gösterilen gizli anahtarı istemcinin güvenli erişim deposuna kopyalayın. S3 için yeni satırda **Etkinleştir** seçip **S3 kimlik bilgileri** içindeki iki değeri kaydedin.
4. Anahtarın kullanacağı tam çalışma alanı, klasör, protokol, adres ve zaman aralığında izinli bir okuma veya yazmayı deneyin.
5. Zamanlanmış tüm işleri ve etkileşimli istemcileri güncelleyin. Yalnızca yeni erişim bilgileriyle testi yineleyin.
6. Eski satırı açıp **Geçersiz kıl** seçin. **Bu anahtarları kullanan araçların erişimi hemen kesilir (1 anahtar). Bu işlem geri alınamaz.** uyarısını okuyun. Yalnızca geçiş kanıtları tamamlanınca onaylayın.

<figure class="help-screenshot"><a href="/screenshots/webdav-cyberduck-connection-2026-10-11.webp"><img src="/screenshots/webdav-cyberduck-connection-2026-10-11.webp" alt="Protokol erişim bilgilerini yenileme örneği: dosya.dev WebDAV uç noktasına ayarlı Cyberduck bağlantısı." width="1040" height="750" loading="lazy" decoding="async" /></a><figcaption>Protokol erişim bilgilerini yenileme örneği: dosya.dev WebDAV uç noktasına ayarlı Cyberduck bağlantısı. <a href="/screenshots/webdav-cyberduck-connection-2026-10-11.webp">Ekran görüntüsünü tam boyutta açın</a>.</figcaption></figure>

## Beklenen sonuç

Yeni anahtar amaçlanan aynı sınırlar içinde kimlik doğrular, tüm istemciler yeni anahtara geçirilir ve eski anahtar silinir. Silme, API anahtarı ve bağlı S3 önbelleklerini geçersiz kılmayı başlatır. Başka bir yalıtılmış çalışma örneği veya uç önbellek arayüz onayından sonra kısa süre yetkilendirmeyi koruyabilir. API anahtarı önbelleğinin yaşam süresi beş dakikadır. Arayüz onayını kanıt saymayın. Eski erişim bilgisiyle kimlik doğrulama reddedilene kadar zararsız istekler gönderin.

**Anahtar oluştur** reddedilirse hesap sınırına ulaşılmış olabilir. Genel sınır 20, ücretsiz planda adil kullanım sınırı üç anahtardır. İlgisiz eski anahtarı yalnızca kullanılmadığını doğruladıktan sonra geçersiz kılın.

## İlgili kılavuzlar

- [WebDAV ile bağlanma](/integrations/webdav)
- [Protokol erişimini kısıtlama](/developers/api-key-protocols)
