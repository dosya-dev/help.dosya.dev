---
{
  "articleId": "hc-share-email-message",
  "locale": "tr",
  "revision": 1,
  "title": "Paylaşım bağlantısını mesajla e-postalayın",
  "summary": "Tek dosya.dev paylaşım URL’sini ve 500 karakterlik notu en fazla 50 kişiye e-postalayın. Web gönderim ayrıntılarıyla mobilin daha basit sonucunu ayırt edin.",
  "category": "sharing",
  "articleSlug": "share-email-message",
  "status": "published",
  "lastReviewed": "2026-10-22",
  "verification": "2026-10-14 tarihinde apps/web/src/components/share-modal.tsx, apps/mobile/src/share/CreateShareSheet.tsx, apps/mobile/src/share/hooks.ts, apps/api/src/lib/share/email.ts, apps/api/src/pages/api/files/[id]/share-email.ts ve apps/api/src/pages/api/files/share-message-cap.unit.test.ts üzerinden kaynak kodu yerelde doğrulandı. Üretim durumu: e-posta gönderilmedi.",
  "related": [
    "hc-create-link",
    "hc-link-activity"
  ],
  "keywords": [
    "paylaşım bağlantısını mesajla e-postalama",
    "bulut dosyasını e-postayla gönderme",
    "dosya paylaşımı alıcıları",
    "dosya.dev e-posta paylaşımı"
  ],
  "sourceRevision": 6,
  "sourceHash": "874a252ad81f323f577bf9272123dddf4765654a136a06f9adaa54ac3b2e1f01"
}
---
dosya.dev tek paylaşım URL’si oluşturup alıcılara e-postalayabilir ve aynı markalı mesaja isteğe bağlı kişisel not ekleyebilir. Not, alıcıya bilgi verir. Gerçek erişim denetimleri; süre, parola, salt görüntüleme, indirme sınırı ve belirli alıcı doğrulamasıdır.

<figure class="help-screenshot"><a class="workflow-map-link" href="/screenshots/share-email-message-workflow-map-2026-10-14.webp" data-light-href="/screenshots/share-email-message-workflow-map-2026-10-14.webp" data-dark-href="/screenshots/share-email-message-workflow-map-2026-10-14-dark.webp"><picture class="workflow-map"><source data-theme-source="dark" media="not all" srcset="/screenshots/share-email-message-workflow-map-2026-10-14-dark.webp" type="image/webp" /><img src="/screenshots/share-email-message-workflow-map-2026-10-14.webp" alt="Alıcı girişi, sınırlı kişisel not, bağlantı ilkesi incelemesi ve gönderim sonucuyla e-posta paylaşımı akışı." width="1200" height="675" loading="lazy" decoding="async" /></picture></a><figcaption>Not alanına alıcıya gereken bilgiyi yazın. Sırları ayrı kanalda tutup erişimi bağlantı ayarlarıyla uygulayın. <a class="workflow-map-full" href="/screenshots/share-email-message-workflow-map-2026-10-14.webp" data-light-href="/screenshots/share-email-message-workflow-map-2026-10-14.webp" data-dark-href="/screenshots/share-email-message-workflow-map-2026-10-14-dark.webp">Tam boy ekran görüntüsünü aç</a>.</figcaption></figure>

## Sınırlar ve gönderim davranışı

Tek bağlantı en fazla 50 normalleştirilmiş, benzersiz e-posta kabul eder. İsteğe bağlı mesaj, başındaki ve sonundaki boşluklar silinince en fazla 500 karakter olabilir. API daha uzun notu paylaşımı oluşturmadan **Message is too long (max 500 characters)** ile reddeder. Seçilen her alıcı notu alacağı için bağlantı parolasını, doğrulama kodunu veya gizli içeriği buraya koymayın.

Göndermek için **Paylaşım bağlantısı oluştur** izni ve hedefe erişim gerekir. Çalışma alanı paylaşım kuralları ve ücretsiz plan sınırları uygulanır. Kayıtlı alıcılar e-postaya ek olarak uygulama içi gelen kutusu kaydı ve anlık bildirim alabilir. Dış alıcılar URL içeren e-postayı alır.

## Adımlar

1. Dosya veya klasörün **Paylaş** denetimini açın. Web’de önce çoklu dosya seçerek tek dosya grubu bağlantısı e-postalayabilirsiniz.
2. Web penceresinde **E-postayla**, mobil sayfada **E-postayla gönder** seçin.
3. **Alıcılar** veya **Kime** altına istenen adresleri ekleyin. Son alıcı kitlesine ait olmayan adres kutularını kaldırın.
4. **Mesaj** alanına istenen işlem ve son tarih gibi kısa not yazın. En fazla 500 karakter olsun.
5. **Yalnızca bu kişiler açabilir.** ayarını açıp açmayacağınıza karar verin. Açıksa her alıcı davetli adresini doğrulamalıdır. Kapalıysa iletilmiş URL’yi alan herkes bağlantıyı kullanabilir.
6. **Bağlantı süresi** veya **Sona erme** ayarını inceleyip parola ve indirme kısıtlarını ayarlayın.
7. Web’de **Gönder**, mobilde **N kişiye gönder** seçin.
8. Kapatmadan sonucu okuyun. Web’de tüm gönderimler başarılıysa **N alıcı ile paylaşıldı.** görünür. Karma sonuç, ulaşılamayan adresleri belirtir. Mobil, başarılı her HTTP yanıtında bunun yerine **E-posta gitti** gösterir.

<figure class="help-screenshot"><a href="/screenshots/share-activity-overview-2026-10-12.webp"><img src="/screenshots/share-activity-overview-2026-10-12.webp" alt="E-postalanan paylaşım sonrası posta iletimini değil, alıcı doğrulaması, açılma ve indirmeyi incelemek için bağlantı analiz ekranı." width="1440" height="1000" loading="lazy" decoding="async" /></a><figcaption>Analiz alıcı doğrulaması ve bağlantı erişimiyle başlar. Kişisel not için e-posta iletim onayı değildir. <a href="/screenshots/share-activity-overview-2026-10-12.webp">Tam boy ekran görüntüsünü aç</a>.</figcaption></figure>

## Gönderim sonucunu yorumlayın

Web istemcisi kısıtlı gönderimde **Özel paylaşım gönderildi**, herkese açık gönderimde **Paylaşım gönderildi** gösterir. Yalnızca bazı mesajlar hata verirse **N alıcıdan X alıcıya gönderildi. Ulaşılamayanlar: address...** bildirir. Bu hatalar başarılı e-postaları iptal etmez veya oluşmuş bağlantıyı kaldırmaz.

Mobil istemci yanıtın gönderim sayısını ve hatalı adres listesini kullanmaz. Yalnızca bazı alıcılara ulaşılsa bile başarılı HTTP yanıtında **E-posta gitti** gösterir. Gönderenin hatalı adresleri bilmesi gerekiyorsa web akışını kullanın. Tümü hata verirse sunucu iki istemciye de **Could not send email** döndürür. Bağlantı, postadan önce oluştuğu için yeniden göndermeden **Paylaşıldı** bölümünü inceleyin.

Sahibin **Erişim günlüğü** bölümü SMTP gönderimini değil, açılma ve indirmeleri kaydeder. Kısıtlı bağlantıda alıcı kod denetimini tamamlayınca **Davet edilenler** panelindeki **Açılmadı**, **Doğrulandı** olur. Herkese açık e-posta paylaşımı, iletilmiş adresi hangi posta kutusu sahibinin kullandığını kanıtlayamaz.

## Beklenen sonuç

Ulaşılan her adres aynı denetimli URL’yi ve yazılı notu alır. Web tam veya kısmi gönderim ayrıntısını bildirir; mobil yalnızca isteğin başarılı olduğunu doğrular. Sonraki analiz alıcılar doğrulama, açma veya indirme yaptığında başlar.

## İlgili kılavuzlar

- [Bağlantı oluşturun](/sharing/create-link)
- [Bağlantı etkinliğini okuyun](/sharing/link-activity)
