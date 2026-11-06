---
{
  "articleId": "hc-cloud-import-confirm-destination",
  "locale": "tr",
  "revision": 1,
  "title": "Buluttan içe aktarma hedefini bilinçli seçin",
  "summary": "İçe aktarmadan önce etkin çalışma alanını ve seçicideki çalışma alanı kökü hedefini doğrulayın; seçilen her kökü dosya.dev Dosyalar içinde güvenle kontrol edin.",
  "category": "integrations",
  "articleSlug": "cloud-import-confirm-destination",
  "status": "published",
  "lastReviewed": "2026-10-22",
  "verification": "2026-10-14 tarihinde apps/web/src/pages/integrations/google.tsx, apps/web/src/pages/integrations/onedrive.tsx, apps/web/src/pages/integrations/dropbox.tsx, apps/web/src/components/cloud-import/provider-picker-dialog.tsx ve apps/api/src/pages/api/cloud/imports/index.ts üzerinden yerel koddan incelendi. Canlı hedefler değiştirilmedi.",
  "related": [
    "hc-cloud-import-connect",
    "hc-cloud-import-browse-provider"
  ],
  "keywords": [
    "buluttan içe aktarma hedefi",
    "çalışma alanı köküne içe aktarma",
    "bulut depolama taşıma klasörü",
    "dosya.dev etkin çalışma alanı"
  ],
  "sourceRevision": 5,
  "sourceHash": "7f3093c51253549a8ded6260ef4db74443e0882e3685c1156d540cb0553956d9"
}
---
Yayımlanmış Google Drive, OneDrive ve Dropbox entegrasyon sayfaları, **etkin dosya.dev çalışma alanının köküne** içe aktarır. Sağlayıcı seçicisinde şu anda dosya.dev hedef klasörü denetimi yoktur. Gezinti yolu sağlayıcı hesabında dolaşır; dosya.dev klasörü seçmez.

<figure class="help-screenshot"><a href="/screenshots/cloud-import-confirm-destination-help-workflow-2026-10-14.webp"><img src="/screenshots/cloud-import-confirm-destination-help-workflow-2026-10-14.webp" alt="Etkin dosya.dev çalışma alanını, sağlayıcı seçimlerini ve köke içe aktarmayı doğrulayan alt bilgiyi gösteren hedef kontrolü." width="1200" height="675" loading="lazy" decoding="async" /></a><figcaption>Sağlayıcı seçicisini açmadan etkin çalışma alanını değiştirerek hedefi seçin; ardından kök hedefini belirten alt bilgiyi okuyun. <a href="/screenshots/cloud-import-confirm-destination-help-workflow-2026-10-14.webp">Tam boy ekran görüntüsünü aç</a>.</figcaption></figure>

## Başlamadan önce

Hedefin üyesi olmalısınız; rolünüz dosya yüklemeye izin vermelidir. Başlatma isteği, üyelik yoksa **Not a member of this workspace**, rol dosya ekleyemiyorsa **No upload permission** döndürür.

Seçili sağlayıcı kökleriyle istemeden birleşebilecek mevcut hedef klasörlerini temizleyin veya yeniden adlandırın. İçe aktarıcı, aynı üst klasördeki aynı adlı klasörü yeniden kullanır. Her iş için yalıtılmış taşıma anlık görüntüsü oluşturmaz.

## Adımlar

1. Entegrasyonu açmadan önce dosya.dev çalışma alanı seçicisiyle hedef alanı seçin.
2. **Entegrasyonlar** sayfasını açıp Google Drive, OneDrive veya Dropbox seçin; ilgili bağlı hesapta **İçe aktar** kullanın.
3. Sağlayıcının içe aktarma ağacına göz atın. Birden fazla hesap bağlıysa işaretlemeden önce seçicideki e-postayı doğrulayın.
4. Gereken dosyaları ve kök klasörleri seçin. İşaretli klasör, pencerede açılmasa da tüm alt ağacını getirir.
5. Göndermeden alt bilgiyi okuyun: **N seçildi · İçe aktarma hedefi: çalışma alanı kökü** yazmalıdır. `N`, nihai dosya sayısı değil işaretli kök sayısıdır.
6. **İçe aktar** seçin. İstek gönderilirken düğme **Başlatılıyor…** olur; sonra dosya.dev **İçe aktarma başladı** bildirir. Hesap biliniyorsa **Kaynak: account@example.com** görünür.
7. **İçe aktarma tamamlandı** sonrasında **Dosyalar** sayfasına dönüp çalışma alanı kökünü inceleyin. Doğrudan seçilen dosyalar oradadır; her işaretli klasör aynı adlı bir köke eşlenir, ancak aynı adlı mevcut klasör yeniden kullanılabilir.

<figure class="help-screenshot"><a href="/screenshots/import-google-picker-selected-2026-10-11.webp"><img src="/screenshots/import-google-picker-selected-2026-10-11.webp" alt="Seçili kaynak öğeleri ve dosya.dev çalışma alanı kökü hedefini belirten alt bilgiyle Google Drive seçicisi." width="1200" height="630" loading="lazy" decoding="async" /></a><figcaption>Sağlayıcı gezinti yolu kaynak konumunu gösterir; seçicinin alt bilgisi mevcut dosya.dev hedefini belirtir. <a href="/screenshots/import-google-picker-selected-2026-10-11.webp">Tam boy ekran görüntüsünü aç</a>.</figcaption></figure>

## Alt klasör hedefi gerekiyorsa

Sağlayıcı gezinti yolundan dosya.dev yolu çıkarmayın. Entegrasyon sayfası hedef olarak `workspace root` verir; bu akışta yayımlanmış alt klasör seçici yoktur. Doğru çalışma alanına kontrollü küme aktarın, tamamlandığını doğrulayın; sonra normal taşıma izinleriyle gelen dosyaları ve kök klasörleri **Dosyalar** içinde taşıyın.

İş başlayınca çalışma alanı ve hedef kaydedilir. Sonradan görünen alanı değiştirmek çalışan içe aktarmayı başka hedefe yöneltmez. İzlemek ve doğrulamak için başta seçilen alana dönün.

## Sorun giderme

- **İçe aktarma başlatılamadı** ardından **No upload permission** gelirse rol değişmelidir; sağlayıcıyı yeniden bağlamak dosya.dev izinlerini değiştirmez.
- **Destination folder not found**, içe aktarma API’sine klasör kimliği gönderen istemciler içindir. Mevcut sağlayıcı entegrasyon sayfaları klasör kimliği göndermez, kökü kullanır.
- **İçe aktarmadan önce bu hesabı yeniden bağlamanız gerekiyor.**, sağlayıcı yetkilendirmesinin eskidiğini belirtir. **Yeniden bağlan** seçip sağlayıcı akışını tamamlayın ve seçiciyi yeniden açın.
- Sıklık sınırı mesajında sağlayıcının **N saniye sonra otomatik olarak yeniden denenecek.** bildirimi görünür. Yinelenen iş oluşturmak yerine geri sayımı bekleyin.

İçe aktarılanları sonradan taşımak ayrı bulut veri değişikliğidir. Yinelenen kaynak veya hedef içeriği silmeden önce taşınan ağacı doğrulayın; içe aktarma sağlayıcıyı okur ve sağlayıcı verisini kaldırmaz.

## Beklenen sonuç

Seçilen sağlayıcı hesabı, gönderim sırasında etkin olan çalışma alanının köküne aktarır. dosya.dev Dosyalar, doğrudan seçimleri kökte, seçili sağlayıcı klasörlerini kendi adlı yerel köklerinde gösterir; gerektiğinde mevcut aynı adlı kök bilinçli yeniden kullanılır.

## İlgili kılavuzlar

- [Bulut hesabı bağlayın](/integrations/connect-cloud-account)
- [Sağlayıcı dosyalarına göz atın](/integrations/cloud-import-browse-provider)
