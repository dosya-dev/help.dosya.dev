---
{
  "articleId": "hc-request-change-destination",
  "locale": "tr",
  "revision": 1,
  "title": "Dosya isteğinin hedef klasörünü değiştirin",
  "summary": "Mevcut dosyaları taşımadan sonraki istek yüklemelerini başka alan klasörüne yöneltin. Kapsam, kilit, izin ve görünürlük kurallarını kontrol edin.",
  "category": "sharing",
  "articleSlug": "request-change-destination",
  "status": "published",
  "lastReviewed": "2026-10-22",
  "verification": "apps/web/src/components/file-request-edit-dialog.tsx; apps/api/src/pages/api/file-requests/[id].ts; apps/api/src/lib/access/manage-own.ts; apps/api/src/pages/api/upload-request/[token]/upload.ts ve apps/api/src/pages/api/upload-request/[token]/multipart/init.ts kaynaklarıyla doğrulandı. Üretim davranışı denenmedi.",
  "related": [
    "hc-file-request",
    "hc-request-manage"
  ],
  "keywords": [
    "istek hedefi değiştirme",
    "Dosya isteği sahip denetimleri",
    "dosya.dev yardım",
    "dosya paylaşımı"
  ],
  "sourceRevision": 5,
  "sourceHash": "96f287920da01bc4a058d8041deaae71e1124cba57b80d4f2ff712535d10c470"
}
---
**Yükleme hedefi** değiştirmek kayıt sonrası kabul edilen dosyaları yöneltir. dosya.dev kayıtlı gönderimleri taşımaz. İstekte eski dosyalar eski klasörde, yenileri yeni klasörde olabilir.

<figure class="help-screenshot"><a href="/screenshots/request-change-destination-help-workflow-2026-10-14.webp"><img src="/screenshots/request-change-destination-help-workflow-2026-10-14.webp" alt="İstek düzenleme formu, klasör seçimi, kayıt ve sonraki yükleme kontrolüyle hedef değiştirme haritası." width="1200" height="675" loading="lazy" decoding="async" /></a><figcaption>Sonraki gönderimlerin alıcısını değiştirin. Önceki dosyaları asıl yerinde tutarak zararsız yüklemeyle doğrulayın. <a href="/screenshots/request-change-destination-help-workflow-2026-10-14.webp">Ekran görüntüsünü tam boyutta açın</a>.</figcaption></figure>

## Kullanılabilirlik ve izinler

Hedef seçicisi web uygulamasındadır. Masaüstü ve mobilde istek başlığı ve mesajı düzenlenebilir ama istek ekranlarında hedef denetimi yoktur.

Düzenleyen isteği yönetebilmeli, **Dosya yükle** iznine sahip olmalıdır. **Tüm paylaşım bağlantılarını görüntüle** her isteği, **Kendi paylaşım bağlantılarını görüntüle** yalnızca oturum açan üyenin oluşturduğu isteği yönetir. Sahip ve Yönetici normalde tüm paylaşımlara erişir. Üye kendi isteğini yönetir, Görüntüleyen istek yönetmez. Hedef güncelleme uç noktasında ayrı ücretli düzey kontrolü yoktur.

Klasörle sınırlı üye yalnızca izinli alt ağaçta mevcut, görünür klasör seçebilir. Alan kökü seçimi sınırdan çıkmak yerine üyenin sabit kapsam klasörüne yönlenir.

## Adımlar

1. Web uygulamasında **Dosya istekleri** açın. Başlık, durum ve oluşturma tarihiyle doğru isteği bulun.
2. **Düzenle**, ardından **Yükleme hedefi** açın.
3. Yeni klasörü seçin. Sonraki gönderimler gerçekten köke aitse **Kök (çalışma alanının en üst düzeyi)** seçin. Sınırlı üyenin etkin kökü atanmış klasörüdür.
4. Klasör etkin, rolünüze görünür ve tam kilitli olmasın. İstek açıkken silmeyin veya kilitlemeyin.
5. **Değişiklikleri kaydet** seçin. Başarılı web kaydı **İstek güncellendi**, ardından **Değişiklikleriniz kaydedildi.** gösterir.
6. Mevcut istek bağlantısından küçük, hassas olmayan test dosyası gönderin. Alıcılar devam etmeden önce dosyayı yeni klasörde bulun.
7. Eski gönderimleri eski klasörde ayrıca kontrol edin. Yalnızca saklama ve erişim kurallarınız izin verirse elle taşıyın.

<figure class="help-screenshot"><a href="/screenshots/file-request-overview-2026-10-13.webp"><img src="/screenshots/file-request-overview-2026-10-13.webp" alt="Sonraki kabul edilen yüklemeyi yöneltmeden önce doğru etkin isteği seçmek için istek genel bakışı." width="1200" height="630" loading="lazy" decoding="async" /></a><figcaption>Düzenlemeden doğru istek satırını bulun. Alıcı klasörü değişince aynı genel bağlantı çalışmayı sürdürür. <a href="/screenshots/file-request-overview-2026-10-13.webp">Ekran görüntüsünü tam boyutta açın</a>.</figcaption></figure>

## Kaydetme sonrası klasör davranışı

Genel istek URL, alıcı URL adresleri, başlık, mesaj, parola, geçerlilik süresi, uzantı kuralı, boyut ve dosya sayısı sınırı değişmez. dosya.dev hedef değişimini alıcılara e-postalamaz. Yükleyenler normalde sahibin iç klasör yolunu değil, alanı ve istek yönergelerini görür.

İstekte **Her yükleyen için ayrı klasör oluştur** açıksa sonraki yükleyen klasörleri yeni hedefin altında oluşur. Hedef düzenleme bunları eski konumdaki yükleyen klasörleriyle birleştirmez.

Tamamlanan yüklemeler mevcut alan dosyalarına bağlı kalır. Sahip görünümü farklı konumda saklanan dosyaları listeleyebilir. Eski klasör yeniden seçilerek sonraki dosyaların hedefi geri alınabilir ama tamamlanmış yükleme asla geri alınmaz.

## Beklenen sonuç

İstek mevcut genel adresini tutar, sonraki geçerli dosyayı yeni klasöre kabul eder. Eskiler yerinde kalır. Alıcıya iç yönlendirme değişimi için otomatik bildirim gitmez.

## Sorun giderme

**Seçici yok.** dosya.dev hizmetini web tarayıcısında açın. Masaüstü ve mobil düzenleyici şu anda klasör seçimi olmadan **Başlığı ve mesajı düzenle** sunar.

**Kaydetme “You don't have upload permission in this workspace.” döndürüyor.** Alan yöneticisinden **Dosya yükle** izni isteyin veya uygun yöneticiye yaptırın. Paylaşım yönetimi izni hedef düzenlemeye tek başına yetmez.

**dosya.dev “Folder not found in workspace.” bildiriyor.** Klasör kaldırılmış, başka alanda, rolünüze gizli veya alt ağacınızın dışında olabilir. Kapsam içi görünür klasör seçin.

**API `folder_locked` döndürüyor.** Tam klasör kilidi yeni içeriği engeller. Başka alıcı yüklemeden kilidi açın veya isteği kilitsiz hedefe yöneltin.

**Yeni yükleme eski yerde.** Kayıtlı hedefi doğrulamak için **İsteği düzenle** açın. Yüklemenin değişiklikten sonra bittiğini doğrulayın. Kayıttan önce kabul edilen içerik tasarım gereği eski klasörde kalır.

## İlgili rehberler

- [Dosya isteği oluşturun](/sharing/file-request)
- [Dosya isteğini yönetin](/sharing/manage-file-request)
