---
{
  "articleId": "hc-mobile-file-save-destination",
  "locale": "tr",
  "revision": 1,
  "title": "Mobil dosyayı seçilen cihaz klasörüne kaydedin",
  "summary": "dosya.dev dosyasını tür ve platforma göre doğru mobil hedefe kaydedin. Android’in 64 MiB doğrudan yazma sınırını ve iptal durumlarını öğrenin.",
  "category": "files",
  "articleSlug": "mobile-file-save-destination",
  "status": "published",
  "lastReviewed": "2026-10-23",
  "verification": "2026-10-14 tarihinde apps/mobile/app/(tabs)/(files)/file/[id].tsx, apps/mobile/src/files/saveToDevice.ts, apps/mobile/src/files/downloadModel.ts, apps/mobile/src/files/downloadControl.ts üzerinden yerel kaynak incelemesi yapıldı. Üretim davranışı denenmedi; revizyon yayımlanmayı bekliyor. 2026-10-23 dar alt işlem etiketi kontrolü: apps/mobile/src/viewer/ViewerActions.tsx:61, apps/mobile/src/files/downloadModel.ts:171 içindeki ringLabel kullanır. Boşta işlem İndir olup video aşamasının Kaydet alternatifinden ayrıdır. Davranış değişmedi.",
  "related": [
    "hc-mobile-browse",
    "hc-mobile-download-file"
  ],
  "keywords": [
    "mobil dosya kaydetme hedefi",
    "mobil dosya işlemi ayrıntıları",
    "dosya.dev yardımı",
    "bulut depolama"
  ],
  "sourceRevision": 6,
  "sourceHash": "da0773e67259cb3f7d16630dadef373ef5dbb93d974830139ccb27592ddf144d"
}
---
**İndir** önce dosyanın tamamını önbelleğe indirir. Sonra tür, platform ve boyuta göre cihaz hedefini seçer.

<figure class="help-screenshot"><a class="workflow-map-link" href="/screenshots/mobile-file-save-destination-help-workflow-2026-10-14.webp" data-light-href="/screenshots/mobile-file-save-destination-help-workflow-2026-10-14.webp" data-dark-href="/screenshots/mobile-file-save-destination-help-workflow-2026-10-14-dark.webp"><picture class="workflow-map"><source data-theme-source="dark" media="not all" srcset="/screenshots/mobile-file-save-destination-help-workflow-2026-10-14-dark.webp" type="image/webp" /><img src="/screenshots/mobile-file-save-destination-help-workflow-2026-10-14.webp" alt="İndirme ilerlemesi, bitmiş Galeri/Android klasör yazımı, iOS medya dışı veya Android 64 MiB üstü için sistem paneli devri ve dış doğrulamayla mobil kaydetme akışı." width="1200" height="675" loading="lazy" decoding="async" /></picture></a><figcaption>**İndir** düğmesine dokunup platform yolunu izleyin. Tamamlanan Galeri/Android klasör kaydını sistem paneli devrinden ayırın. Dış kopyayı doğrulayın. <a class="workflow-map-full" href="/screenshots/mobile-file-save-destination-help-workflow-2026-10-14.webp" data-light-href="/screenshots/mobile-file-save-destination-help-workflow-2026-10-14.webp" data-dark-href="/screenshots/mobile-file-save-destination-help-workflow-2026-10-14-dark.webp">Tam boy ekran görüntüsünü aç</a>.</figcaption></figure>

İki platformda fotoğraf/video medya arşivine gider. Diğerleri Android’de 64 MiB dâhil sınıra kadar klasör seçici kullanır. Daha büyük Android ve iOS medya dışı dosyalar sistem paylaşım panelini kullanır.

## Adımlar

1. Dosyayı açıp ad, boyut, tür ve kilit rozetini doğrulayın.
2. İşlem satırında **İndir** düğmesine dokunun. Salt görüntülemede düğme kapalı kalır.
3. Hazırlama, indirme ve kaydetme halkasını izleyin. İkinci aktarım başlatmak yerine etkin halkayla ilerlemeyi açın.
4. Görsel/videoda fotoğraf arşivi izni verip Fotoğraflar/Galeri uygulamasını denetleyin.
5. Diğer dosyada sunulursa Android klasörü seçin. iOS/sistem panelinde **Save to Files** veya başka hedef seçin.
6. Tamamlanan kaydı dosya.dev dışında doğrulayın. **Nereye kaydedileceğini seçin** mesajıyla sistem paneline geçilirse hedefi denetlemeden önce bu paneldeki işlemi tamamlayın.

### Android’in 64 MiB ayrımı

Android Storage Access Framework yazması JavaScript belleğinde base64 gösterimi tutmayı gerektirir. Bellek yetersizliğiyle çökmemek için 64 × 1024 × 1024 bayt üstü dosyalar doğrudan klasör yazmayı atlar. **Dosya doğrudan kaydedilemeyecek kadar büyük. Kayıt yerini seçin.** ile akışlı sistem paylaşım paneli açılır.

Doğrudan Android kaydında klasör seçiciyi iptal etmek **Klasör seçilmedi.** döndürüp aktarım satırını temizler. Medya kaydında izin reddi **Galerinize fotoğraf eklemek için dosya.dev'e izin verin.** döndürür.

### Aktarım denetimleri

Baytlar indirilirken iptal etmek kayıtlı görevi durdurur. Hata durumuna dokunmak yeniden başlatır. Tamamlanan durum kısa süre kalıp normal **İndir** işlemine döner. Kısıtsız dosya zaten önbellekteyse ikinci ağ alımı atlanabilir.

Dışa aktarılan kopya çalışma alanı öğesinden bağımsızdır. Cihazda adlandırma, düzenleme veya silme dosya.dev’i güncellemez. Bulut dosyasını çöp kutusuna taşımak cihaz kopyasını kaldırmaz.

## Beklenen sonuç

Medya Galeri’ye, 64 MiB dâhil Android dosyası seçili klasöre ulaşır. iOS medya dışı ve Android 64 MiB üstü için dosya.dev yalnızca sistem paneline devri doğrular. Dış hedefte tamamlandığını denetleyin. Bulut aslı değişmez; çalışma alanı izinlerine göre erişilebilir kalır.

## İlgili rehberler

- [Mobilde dosyalara göz atma](/files/mobile-browse-files)
- [Mobilde dosya indirme](/files/mobile-download-file)
