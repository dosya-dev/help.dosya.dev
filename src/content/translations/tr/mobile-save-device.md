---
{
  "articleId": "hc-mobile-save-device",
  "locale": "tr",
  "revision": 1,
  "title": "Bir dosya.dev dosyasını cihaza kaydedin",
  "summary": "Buluttaki asıl dosyayı ve sürümünü koruyarak dosya.dev dosyasını Fotoğraflar, Dosyalar, İndirilenler, Android klasörü veya başka sağlayıcıya kaydedin.",
  "category": "files",
  "articleSlug": "mobile-save-device",
  "status": "published",
  "lastReviewed": "2026-10-22",
  "verification": "apps/mobile/src/files/saveToDevice.ts, apps/mobile/src/files/download.ts, apps/mobile/src/files/cachePolicy.ts, apps/mobile/app/(tabs)/(files)/file/[id].tsx, apps/mobile/src/files/lock.ts ve apps/api/src/lib/files/download-grant-core.ts ile yerel olarak incelendi. Bu belge güncellemesinde üretim davranışı denenmedi.",
  "related": [
    "hc-mobile-browse",
    "hc-mobile-permissions"
  ],
  "keywords": [
    "mobil cihaza kaydetme",
    "mobil dosya işlemleri",
    "dosya.dev yardım",
    "bulut depolama",
    "dosya yedeği"
  ],
  "sourceRevision": 6,
  "sourceHash": "083fd2a3dadc9603da0e7e6351be562478d3e48cc9530440cbd3c0cff499addf"
}
---
Kaydetme, dosya.dev bulut dosyasının cihazda şifrelenmemiş kopyasını oluşturur. Mobil uygulama hedef akışını dosya türü, işletim sistemi ve boyuta göre seçer. Platformların tümünde ortak tek İndirilenler klasörü yoktur.

<figure class="help-screenshot"><a class="workflow-map-link" href="/screenshots/mobile-save-device-workflow-map-2026-10-14.webp" data-light-href="/screenshots/mobile-save-device-workflow-map-2026-10-14.webp" data-dark-href="/screenshots/mobile-save-device-workflow-map-2026-10-14-dark.webp"><picture class="workflow-map"><source data-theme-source="dark" media="not all" srcset="/screenshots/mobile-save-device-workflow-map-2026-10-14-dark.webp" type="image/webp" /><img src="/screenshots/mobile-save-device-workflow-map-2026-10-14.webp" alt="dosya.dev dosyasını Galeriye, Android klasörüne veya iOS paylaşım menüsüne kaydetmek için platform karar haritası." width="1200" height="675" loading="lazy" decoding="async" /></picture></a><figcaption>Kayıt hedefi medya, Android belgeleri, iOS belgeleri ve 64 MiB üzerindeki Android dosyaları için değişir. <a class="workflow-map-full" href="/screenshots/mobile-save-device-workflow-map-2026-10-14.webp" data-light-href="/screenshots/mobile-save-device-workflow-map-2026-10-14.webp" data-dark-href="/screenshots/mobile-save-device-workflow-map-2026-10-14-dark.webp">Tam boy ekran görüntüsünü aç</a>.</figcaption></figure>

## Başlamadan önce

- Mobil görüntüleyicide dosyayı ve çalışma alanını doğrulayın. Kaydetme kullanılabilirliğini önbellekteki rol değil kilit durumu belirler: **Salt görüntüleme** kaydetmeyi kapatır. Tam kilitli dosya için geçerli kilit açma belirteci gerekir.
- Basıldıktan sonra sunucu yine dosya erişimi, üyelik, klasör sınırı ve rolün `download_files` iznini denetler. Kontrol açık olsa bile rol reddi **You don't have download permission** olarak görünür.
- Hem uygulamanın geçici veya tutulan önbelleği hem dışa aktarılan kopya için boş alanı kontrol edin.
- Hedefi dosya.dev korumasının dışında kabul edin. Hedef ayarlarına göre diğer uygulamalar, cihaz yedekleri, galeri eşitlemesi veya seçilen bulut sağlayıcısı erişebilir.

## Adımlar

1. Dosyayı açıp işlem satırında **İndir** seçeneğine dokunun. Ana görüntüleyici işlemi kaydetme olan türlerde dolu düğme de aynı akışı başlatır.
2. İşlemin **Hazırlanıyor** ve **İndiriliyor** durumlarından **Kaydediliyor** durumuna geçmesini bekleyin.
3. **Kaydediliyor** sırasında gösterilen sistem adımını tamamlayın:
   - Görsel veya video için fotoğraf erişimine izin verin. dosya.dev öğeyi telefonun Fotoğraflar veya Galeri arşivine yazar.
   - Android üzerinde 64 MiB veya altındaki diğer dosyalar için sistem seçicisinde klasör seçin. dosya.dev orada asıl ad ve MIME türüyle dosya oluşturur.
   - iOS üzerinde medya dışındaki dosyalar için paylaşım menüsünden **Save to Files** veya başka hedef seçin.
   - Android üzerinde 64 MiB üstündeki medya dışı dosyalar için paylaşım menüsünde akışla aktarım hedefi seçin. Android klasörüne doğrudan yazma bellekte base64 kullandığından bu sınırın üzerinde bilinçli olarak kullanılmaz.
4. **Galeriye kaydedildi**, **Telefona kaydedildi** veya hedef istemini okuyun. Ardından dış kopyayı seçtiğiniz uygulama ya da klasörden açın.
5. İçerik hassassa cihaz kopyasını gerek kalmadığında hedefinden kaldırın. Bulut öğesini sonradan silmek dışa aktarılan kopyaları geri almaz.

<figure class="help-screenshot"><a href="/screenshots/app-choice-mobile-availability-2026-10-12.webp"><img src="/screenshots/app-choice-mobile-availability-2026-10-12.webp" alt="İki farklı yerel kayıt akışını temsil eden iPhone ve Android dosya.dev istemci kartları." width="900" height="766" loading="lazy" decoding="async" /></a><figcaption>iOS ve Android üzerinde aynı kontrolleri beklemek yerine platform isteminde belirtilen hedefi kullanın. <a href="/screenshots/app-choice-mobile-availability-2026-10-12.webp">Tam boy ekran görüntüsünü aç</a>.</figcaption></figure>

## Beklenen sonuç

**Galeriye kaydedildi**, fotoğraf veya videonun medya arşivine eklendiğini belirtir. **Telefona kaydedildi**, Android klasörüne yazıldığını doğrular. **Nereye kaydedileceğini seçin** ve **Dosya doğrudan kaydedilemeyecek kadar büyük. Kayıt yerini seçin.**, sistem menüsünde hâlâ hedef seçmeniz gerektiğini belirtir. Her durumda dosya.dev bulutundaki asıl dosya değişmez.

## Sorun giderme

**Kaydetme kontrolü kullanılamıyor.** Dosya **Salt görüntüleme** durumundadır veya **Tam kilit** mevcut görüntüleyicide açılmamıştır. Düğmenin gösterimini rol izni belirlemez. Basıldığında **You don't have download permission** dönerse çalışma alanı sahibinden veya rol yöneticisinden `download_files` izni isteyin. Cihaz izinleri sunucunun kararını değiştiremez.

**Galeri izni reddedildi.** dosya.dev “Galerinize fotoğraf eklemek için dosya.dev'e izin verin.” iletisini gösterir. Telefon ayarlarında arşive ekleme iznini açıp dosyayı yeniden açın ve deneyin.

**Android “Klasör seçilmedi.” diyor.** Klasör seçicisi kapatılmış veya erişim verilmemiştir. Kaydetmeyi yeniden başlatıp İndirilenler, SD kart ya da desteklenen sağlayıcıda yazılabilir klasör seçin.

**“Bu cihazda paylaşım kullanılamıyor” görünüyor.** iOS medya dışı dosya akışı veya büyük Android dosyaları için alternatif akış sistem paylaşım hedefini açamıyor. Sistemi/istemciyi güncelleyin veya desteklenen başka cihazdan kaydedin.

**Dışa aktarılan dosya sonradan güncellenmiyor.** Bağımsız bir anlık görüntüdür. Daha yeni dosya.dev sürümünü kaydetmek başka cihaz kopyası oluşturur. Mevcut dış dosya eşitlenmez.

## İlgili rehberler

- [Mobilde dosyalara göz atın](/files/mobile-browse-files)
- [Mobil izinler](/account/mobile-permissions)
