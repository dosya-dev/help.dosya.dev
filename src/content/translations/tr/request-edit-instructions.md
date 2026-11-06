---
{
  "articleId": "hc-request-edit-instructions",
  "locale": "tr",
  "revision": 1,
  "title": "Dosya isteği yönergelerini düzenleyin",
  "summary": "Desteklenen istemcilerde istek başlığını ve yükleyen mesajını düzenleyin. İzin kurallarını ve mevcut davetlilere neyin değiştiğini doğrulayın.",
  "category": "sharing",
  "articleSlug": "request-edit-instructions",
  "status": "published",
  "lastReviewed": "2026-10-22",
  "verification": "apps/web/src/components/file-request-edit-dialog.tsx; apps/desktop/src/renderer/pages/FileRequestsPage.tsx; apps/mobile/app/file-requests/[id].tsx; apps/api/src/pages/api/file-requests/[id].ts ve apps/api/src/lib/access/manage-own.ts kaynaklarıyla doğrulandı. Üretim davranışı denenmedi.",
  "related": [
    "hc-file-request",
    "hc-request-manage"
  ],
  "keywords": [
    "istek yönergesi düzenleme",
    "Dosya isteği sahip denetimleri",
    "dosya.dev yardım",
    "dosya paylaşımı"
  ],
  "sourceRevision": 5,
  "sourceHash": "b801e24ddb342385925f82dd531016423db08eb19f514a2eb9190beb681ad5c1"
}
---
İsteğin **Başlık** alanı yükleyene hangi dosyaların toplandığını gösterir. **Mesaj (isteğe bağlı)** ad biçimi veya son tarih gibi yönerge taşır. İki alanın güncellemesi yeniden yüklenen genel sayfayı değiştirir. Bağlantıyı değiştirmez, dosya taşımaz, önceki davetliye yeni e-posta göndermez.

<figure class="help-screenshot"><a href="/screenshots/request-edit-instructions-help-workflow-2026-10-14.webp"><img src="/screenshots/request-edit-instructions-help-workflow-2026-10-14.webp" alt="İsteği açma, başlık/mesajı değiştirme, kaydetme ve yükleyen sayfasını kontrol etme haritası." width="1200" height="675" loading="lazy" decoding="async" /></a><figcaption>Hedef veya erişim bağlantısını değiştirmeden istek listesinden güncel yükleyen metnine sahip yolunu izleyin. <a href="/screenshots/request-edit-instructions-help-workflow-2026-10-14.webp">Ekran görüntüsünü tam boyutta açın</a>.</figcaption></figure>

## Metni kim düzenleyebilir

Sahip veya Yönetici normalde alandaki tüm istekleri yönetir. **Kendi paylaşım bağlantılarını görüntüle** izinli Üye oluşturduğu isteği düzenler. Görüntüleyen varsayılan olarak ne kendi paylaşımlarını ne de tüm paylaşımları yönetir. **Tüm paylaşım bağlantılarını görüntüle** izinli özel rol her isteği yönetir. **Kendi paylaşım bağlantılarını görüntüle** kişiyi oluşturduğu isteklerle sınırlar.

Yalnızca başlık veya mesaj değişimi **Dosya yükle** izni gerektirmez. Süre, parola, hedef, uzantı, boyut ve dosya sayısı değişimi ek izni gerektirir. Uç noktalarda bu metin alanları için ücretli plan koşulu yoktur. Erişimi alan izinleri belirler.

Web, masaüstü veya mobil uygulama kullanın. Web komutu **Düzenle**. Masaüstü ve mobil bu alanları **Başlığı ve mesajı düzenle** altında toplar.

## Adımlar

1. İsteğin ait olduğu alanda **Dosya istekleri** açın.
2. Web üzerinde isteği bulup **Düzenle** seçin. Masaüstü veya mobilde ayrıntısını açıp **Başlığı ve mesajı düzenle** seçin.
3. **Başlık** veya **Mesaj (isteğe bağlı)** değiştirin. Kayıtta baştaki/sondaki boşluk çıkarılır. Alanı boş bırakmak temizler.
4. Web üzerinde **Değişiklikleri kaydet**, yerel istemcide ilgili kayıt eylemini seçin. Web **İstek güncellendi** ve **Değişiklikleriniz kaydedildi.** ile onaylar.
5. Mevcut bağlantıyı özel pencerede yeniden yükleyin. Başlık/mesajı yükleyenin göreceği gibi kontrol edin.
6. Alıcı yeni metni kutusunda görecekse daveti ayrıca yeniden gönderin. Yalnızca kaydetmek e-postalamaz.

<figure class="help-screenshot"><a href="/screenshots/file-request-overview-2026-10-13.webp"><img src="/screenshots/file-request-overview-2026-10-13.webp" alt="Tek isteğin başlık ve mesaj formunu açan Düzenle denetimiyle Dosya istekleri genel bakışı." width="1200" height="630" loading="lazy" decoding="async" /></a><figcaption>Genel bakış seçilen istek yanında **Düzenle** tutar. Başka etkin istek değişmesin diye formu açmadan satır başlığını doğrulayın. <a href="/screenshots/file-request-overview-2026-10-13.webp">Ekran görüntüsünü tam boyutta açın</a>.</figcaption></figure>

## Yükleyen için ne değişir

Sonraki genel sayfa güncel başlık ve mesajı gösterir. Teslim edilen davet e-postası eski metni korur ama bağlantısı güncel sayfayı açar. İstek ve kişisel alıcı belirteci, parola, süre, kabul edilen uzantı, en büyük boyut, dosya sayısı ve alıcı klasör değişmez.

Metin düzenleme dosyayı taşımaz veya adlandırmaz. Mevcut yükleme kayıtları ve alıcı durumları kalır. Mesajı temizlemek yalnızca isteğe bağlı paragrafı genel sayfadan kaldırır.

## Beklenen sonuç

Sahip formu yeniden açınca kayıtlı metni, yükleyen genel isteği yenileyince aynı güncel metni görür. Mevcut davet yeniden düzenlenmez, önceki dosyalar kayıtlı yerinde kalır.

## Sorun giderme

**“You don't have permission to change this file request.” görüyorsunuz.** İsteği oluşturduğunuzu ve **Kendi paylaşım bağlantılarını görüntüle** iznini doğrulayın veya **Tüm paylaşım bağlantılarını görüntüle** izinli rolden düzenlemesini isteyin. Yalnızca **Dosya yükle** almak istek yönetimi vermez.

**İstek açılamıyor.** Web ayrıntısı **Bu dosya isteği mevcut değil veya erişim izniniz yok.** bildirir. Alan ve hesabı kontrol edin. Yöneticiden isteğin varlığını ve klasör kapsamınızda olduğunu doğrulamasını isteyin.

**Alıcı eski metni görüyor.** Genel bağlantıyı yenilemesini isteyin. Eski davet mesajını okuyorsa yeni metni doğrulayıp **Alıcılar** ve **Yeniden gönder** kullanın.

**Hedef veya sınır değişecek.** **Dosya yükle** izniyle web **İsteği düzenle** penceresini kullanın. Ayarlar yüklemeyi değiştirir, bağımsız doğrulanmalıdır.

## İlgili rehberler

- [Dosya isteği oluşturun](/sharing/file-request)
- [Dosya isteğini yönetin](/sharing/manage-file-request)
