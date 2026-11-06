---
{
  "articleId": "hc-mobile-file-details",
  "locale": "tr",
  "revision": 1,
  "title": "Mobil dosya ayrıntılarını ve işlemlerini inceleyin",
  "summary": "Mobil dosya kaydını açın. Görünen önizleme üstverisini genişletilmiş ayrıntılardan ayırın. Hangi satırların yalnızca veri varsa göründüğünü öğrenin.",
  "category": "files",
  "articleSlug": "mobile-file-details",
  "status": "published",
  "lastReviewed": "2026-10-22",
  "verification": "2026-10-14 tarihinde apps/mobile/app/(tabs)/(files)/file/[id].tsx, apps/mobile/src/viewer/ViewerSheet.tsx, apps/mobile/src/viewer/ViewerDetails.tsx, apps/mobile/src/viewer/ViewerMoreSheet.tsx, apps/mobile/src/viewer/viewerModel.ts üzerinden yerel kaynak incelemesi yapıldı. Üretim davranışı denenmedi. Bu revizyon yayımlanmayı bekliyor. 2026-10-23 dar alt işlem etiketi kontrolü: apps/mobile/src/viewer/ViewerActions.tsx:61, apps/mobile/src/files/downloadModel.ts:171 içindeki ringLabel kullanır. Boşta işlem İndir olup video aşamasının Kaydet alternatifinden ayrıdır. Davranış değişmedi.",
  "related": [
    "hc-mobile-browse",
    "hc-review-duplicates"
  ],
  "keywords": [
    "mobil dosya ayrıntıları",
    "mobil dosya araçları",
    "dosya.dev yardımı",
    "bulut depolama"
  ],
  "sourceRevision": 6,
  "sourceHash": "29d24947a90640bc8117d114d828f327288b0854d6c63f5c0b3718acae4bb40a"
}
---
Mobil görüntüleyici kısa üstveri satırını genişletilmiş **Ayrıntılar** kaydından ayırır. Bilinmeyen alanlar **Bilinmiyor** yazmak yerine atlanır. İki dosya farklı satırlar gösterebilir.

<figure class="help-screenshot"><a class="workflow-map-link" href="/screenshots/mobile-file-details-help-workflow-2026-10-14.webp" data-light-href="/screenshots/mobile-file-details-help-workflow-2026-10-14.webp" data-dark-href="/screenshots/mobile-file-details-help-workflow-2026-10-14-dark.webp"><picture class="workflow-map"><source data-theme-source="dark" media="not all" srcset="/screenshots/mobile-file-details-help-workflow-2026-10-14-dark.webp" type="image/webp" /><img src="/screenshots/mobile-file-details-help-workflow-2026-10-14.webp" alt="Görüntüleyici panelini, üstveri satırını, Dosya ayrıntılarını, genişleyen satırları ve varsa aynı klasörde yakın dosyaları gösteren mobil akış." width="1200" height="675" loading="lazy" decoding="async" /></picture></a><figcaption>Dosyayı açıp özeti ve kilit rozetini okuyun. **Dosya ayrıntıları** bölümünü genişletin. Var olan satırları inceleyip işlemden önce seçili adı doğrulayın. <a class="workflow-map-full" href="/screenshots/mobile-file-details-help-workflow-2026-10-14.webp" data-light-href="/screenshots/mobile-file-details-help-workflow-2026-10-14.webp" data-dark-href="/screenshots/mobile-file-details-help-workflow-2026-10-14-dark.webp">Tam boy ekran görüntüsünü aç</a>.</figcaption></figure>

Özet boyut ve **JPEG görseli**, **PDF**, **Markdown** veya **Word belgesi** gibi okunabilir türle başlar. Sonra ölçülmüş türe özel bilgileri ve eklenme tarihini ekler.

## Adımlar

1. **Dosyalar** içinden dosyayı açıp alttaki adını doğrulayın.
2. Ad yanındaki rozeti okuyun. **Kilitli** parola ister. **Salt görüntüleme** görüntülemeye izin verir, kaydetmeyi kapatır.
3. Boyut, tür ve eklenme tarihini okuyun. Görselde boyutlar, medyada süre, belgede sayfa/satır, kişilerde sayı, kitapta okuma ilerlemesi eklenebilir.
4. Alt paneli yukarı çekin. Ya da kapalıyken **Diğer işlemler** → **Dosya ayrıntıları** seçeneğini seçin.
5. Var olan satırları inceleyin: **Tür**, **Boyut**, **Eklendi** ve isteğe bağlı **Değiştirilme tarihi**, **Ekleyen**, **Konum**, **Sürüm**, **Bağlantılar**, **Uzantı**.
6. İndir, Bağlantı, Sürümler, Diğer işlemler veya yıkıcı işlem seçmeden adı ve önizlemeyi tekrar denetleyin.

### Ayrıntı kuralları

**Değiştirilme tarihi** yalnızca **Eklendi** değerinden farklıysa görünür. **Konum** klasör yolunu değil depolama bölgesinin şehrini adlandırır. **Sürüm** yalnızca sürüm 1’den büyükse, **Bağlantılar** en az bir etkin paylaşım bağlantısı varsa görünür.

Klasör listesinden açıldıysa Ayrıntıları genişletmek **Bu klasörde** küçük görsellerini gösterebilir. Birini seçmek Geri geçmişine yol eklemeden dosyayı değiştirir. Derin bağlantı veya arama sonucunda aynı klasördeki diğer dosyaların bilgisi bulunmayabilir.

### Diğer işlemler menüsü

Menü; **Yeniden adlandır**, **Klasöre taşı**, **Kopyasını yap**, **Paylaş…**, VCF için **Telefona geri yükle**, **Dosya ayrıntıları**, Office türlerinde **Belgeyi düzenle**, **Yorumlar**, **Çöp kutusuna taşı** seçeneklerini içerebilir. Kullanılabilirlik tür, kilit modu, genişletme ve izinlere bağlıdır. Live Photo sabit görselini çöp kutusuna taşımak eş videonun da silinip silinmeyeceğini sorar.

## Beklenen sonuç

Genişletilmiş kayıt, seçili dosyayı API’nin verdiği tüm üstverilerle tanımlar. Eksikler gizli kalır. İşleminiz görüntüleyici ve Diğer işlemler panelindeki ada bağlıdır.

## İlgili rehberler

- [Mobilde dosyalara göz atma](/files/mobile-browse-files)
- [Yinelenen dosyaları inceleme](/files/review-duplicates)
