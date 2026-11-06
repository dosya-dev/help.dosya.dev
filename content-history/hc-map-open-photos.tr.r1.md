---
{
  "articleId": "hc-map-open-photos",
  "locale": "tr",
  "revision": 1,
  "title": "dosya.dev haritasında fotoğraf açın",
  "summary": "Web, masaüstü veya mobilde dosya.dev Harita’yı açın. Kesin EXIF işaretçilerini yaklaşık yükleme konumlarından ayırıp eksik konum sorununu giderin.",
  "category": "files",
  "articleSlug": "map-open-photos",
  "status": "published",
  "lastReviewed": "2026-10-22",
  "verification": "2026-10-14 tarihinde apps/api/src/pages/api/map/pins.ts, apps/api/src/lib/location/origin.ts, apps/web/src/pages/map.tsx ve apps/mobile/app/map.tsx üzerinden yerel inceleme yapıldı. Kontrolde üretim çalışma alanı açılmadı.",
  "related": [
    "hc-file-map",
    "hc-preview-files"
  ],
  "keywords": [
    "haritada fotoğraf açma",
    "Fotoğraf haritası akışları",
    "dosya.dev yardım",
    "bulut depolama"
  ],
  "sourceRevision": 5,
  "sourceHash": "6f705b8019f0dabe10c2e13865853e12be61302ddbcee0feb9a0018680012a2b"
}
---
dosya.dev Harita, fotoğrafı EXIF üstverisindeki GPS koordinatında gösterebilir. Çalışma alanı yükleme konumunu kaydediyorsa EXIF GPS’i bulunmayan yüklü dosya için yaklaşık konum da gösterebilir.

<figure class="help-screenshot"><a href="/screenshots/map-open-photos-help-workflow-2026-10-14.webp"><img src="/screenshots/map-open-photos-help-workflow-2026-10-14.webp" alt="EXIF fotoğraf işaretçileri, yaklaşık yükleme konumu işaretçileri, tarama durumu ve kurtarma seçeneklerini gösteren harita açma akışı." width="1200" height="675" loading="lazy" decoding="async" /></a><figcaption>Harita’yı açıp konumun EXIF’ten mi yükleme ağından mı geldiğini belirleyin. Eksik fotoğraf sorununu incelemeden bekleyen konum taramalarını bekleyin. <a href="/screenshots/map-open-photos-help-workflow-2026-10-14.webp">Tam boy ekran görüntüsünü aç</a>.</figcaption></figure>

## Adımlar

1. Doğru çalışma alanını seçip **Harita** bölümünü açın. Hesap, rolünde dosya sayfası erişimi bulunan çalışma alanı üyesi olmalıdır.
2. Web veya masaüstünde harita yanındaki sayaçların güncellenmesini bekleyin. `located` EXIF GPS koordinatı, `approximate` yükleme konumu koordinatı, `scanning…` ise konum çıkarımı bekleyen dosya sayısıdır.
3. Yükleme konumları dâhil olsun diye **Yaklaşık konumları göster** açık kalsın. Yalnızca EXIF konumları için kapatın.
4. Fotoğrafın küçük resim işaretçisini bulun. Birkaç öğe yakınsa sayılı kümeyi seçin veya fotoğraf tek işaretçi olana kadar yakınlaştırın.
5. Fotoğraf işaretçisini seçin. Web ve masaüstü dosya görüntüleyiciyi, mobil o öğenin dosya yolunu açar.

<figure class="help-screenshot"><a href="/screenshots/mobile-app-overview-2026-10-13.webp"><img src="/screenshots/mobile-app-overview-2026-10-13.webp" alt="iPhone veya Android’de Harita ekranını açıp sade dosya işaretçisi seçmek için dosya.dev mobil kullanım başvurusu." width="1200" height="630" loading="lazy" decoding="async" /></a><figcaption>Mobilde Harita sade işaretçiler kullanır. Haritada fotoğraf küçük resmi göstermek yerine seçili dosyayı kendi yolunda açar. <a href="/screenshots/mobile-app-overview-2026-10-13.webp">Tam boy ekran görüntüsünü aç</a>.</figcaption></figure>

## Beklenen sonuç

Seçili dosya kayıtlı koordinatından açılır. Web ve masaüstünde küçük resim desteklenen piksel tabanlı görseli tanımlar. Mobil uygulama harita görünümüne yalnızca işaretçi kimliği, koordinatı ve türünü iletir. Mobil uygulama işaretçi isteğini beş dakika güncel sayar. Yeni taranmış konum için o aralıktan sonra yenileme gerekebilir.

Harita konumu, olayın gerçekleştiği yerin kanıtı değil gezinme verisidir. EXIF koordinatı yükleme öncesi düzenlenmiş olabilir. Yaklaşık işaretçi vekil sunucuyu veya ağ geçidini yansıtabilir.

## Sorunları giderin

- **Yeni fotoğraf yok.** `scanning…` sıfır değilse taramanın bitmesini bekleyip Harita’yı yenileyin. Çıkarım haritaya tıklayınca değil yüklemeden sonra çalışır.
- **Yalnızca yaklaşık işaretçiler var.** Web veya masaüstünde **Yaklaşık konumları göster** açık olsun. Çalışma alanı ayarları yükleme konumu işaretçisi oluşturmayı ve göstermeyi kapatabilir.
- **Mobil harita boş.** Tam boş durum iletisi `No geotagged photos yet` olur. Etkin çalışma alanında okunabilir konumlu dosya bulunduğunu doğrulayın. Gizli, silinmiş ve kilitli dosyalar işaretçi olmaz.
- **Mobil işaretçileri alamıyor.** `Couldn't load your map.` görününce bağlantıyı geri getirip **Tekrar** seçeneğini seçin.

## İlgili kılavuzlar

- [Dosyaları haritada keşfedin](/files/file-map)
- [Dosyaları önizleyin](/files/preview-files)
