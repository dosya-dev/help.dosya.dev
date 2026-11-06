---
{
  "articleId": "hc-map-missing-photo",
  "locale": "tr",
  "revision": 1,
  "title": "Haritada görünmeyen fotoğrafın sorununu giderin",
  "summary": "Harita’da eksik fotoğraf için tarama, GPS üstverisi, yaklaşık yükleme konumu, filtreler, kilit, gizleme, silme ve yenilemeyi kontrol edin.",
  "category": "files",
  "articleSlug": "map-missing-photo",
  "status": "published",
  "lastReviewed": "2026-10-22",
  "verification": "2026-10-14 tarihinde apps/api/src/pages/api/map/pins.ts, apps/api/src/lib/location/origin.ts, apps/web/src/pages/map.tsx ve apps/mobile/app/map.tsx üzerinden yerel kaynaklar incelendi. Üretim davranışı denenmedi. Bu revizyon yayımlanmayı bekliyor.",
  "related": [
    "hc-file-map",
    "hc-preview-files"
  ],
  "keywords": [
    "haritada eksik fotoğraf",
    "Fotoğraf haritası akışları",
    "dosya.dev yardım",
    "bulut depolama"
  ],
  "sourceRevision": 5,
  "sourceHash": "6b33bff0043e58d52091aba6ae4224ccf8103761074db095aeffb4479b839709"
}
---
Fotoğraf Harita’da yalnızca dosya.dev’in kullanılabilir konumu varsa ve geçerli üyenin işaretçiyi almaya izni bulunuyorsa görünür. Sırayla üstveri, işleme, görünürlük ve filtreleri inceleyin.

<figure class="help-screenshot"><a href="/screenshots/map-missing-photo-help-workflow-2026-10-14.webp"><img src="/screenshots/map-missing-photo-help-workflow-2026-10-14.webp" alt="Harita, fotoğraf ayrıntıları, üstveri doğrulaması ve eksik fotoğraf için yenilemeyi gösteren koyu dört adımlı akış." width="1200" height="675" loading="lazy" decoding="async" /></a><figcaption>Kartlar etkin Harita’dan öğe ayrıntılarına, konum üstverisi doğrulamasına ve işlemden sonra yeniden açılan görünüme yönlendirir. <a href="/screenshots/map-missing-photo-help-workflow-2026-10-14.webp">Tam boy ekran görüntüsünü aç</a>.</figcaption></figure>

**İşaretçi nereden gelir?**

dosya.dev görseldeki gömülü EXIF GPS koordinatlarını veya yüklemede kaydedilmiş yaklaşık konumu kullanabilir. Yaklaşık konum çekim yeri yerine ağ geçidini veya VPN’i gösterebilir. Yükleme konumu kaydı kapalı ve dosyada EXIF GPS yoksa işaretçi oluşturacak konum bulunmaz.

## Adımlar

1. **Dosyalar** içinde doğru fotoğrafı bulup çöp kutusunda olmadığını doğrulayın. Adını, klasörünü, yükleme zamanını, kilit durumunu ve geçerli üyenin açıp açamadığını kaydedin.
2. Tarayıcıda **Harita** bölümünü açın. Başlık **Taranıyor…** gösteriyorsa konum taramasının bitmesini bekleyip yenileyin. Yeni işlenen görsel zaten ekrandaki yanıtta bulunmayabilir.
3. Klasör, **Başlangıç** ve **Bitiş** filtrelerini temizleyin. Ardından **Yaklaşık konumları göster** anahtarını ayrıca kontrol edin. **Temizle** o anahtarı değiştirmez.
4. Fotoğraf kameradan geldiyse asıl dosyada GPS üstverisini inceleyin. Kaynakta kalsa bile boyutu değiştirilmiş, dışa aktarılmış veya gizlilik için temizlenmiş kopya EXIF koordinatlarını kaybetmiş olabilir.
5. Erişimi etkilenen üyeyle kontrol edin. Silinmiş, gizli ve kilitli dosya işaretçileri dışlanır. Atanmış kök sınırı harita filtresinden önce bir klasörü dışlayabilir.


**Boş durumunu okuyun**

**Henüz konum etiketli fotoğraf yok**, görünür işaretçi veya bekleyen tarama kalmadığını belirtir. **Henüz konumu olan dosya veya klasör yok** ile **Dosyalarınızda konum bilgisi taranıyor…**, işlemenin hâlâ beklediğini belirtir. Yaklaşık konum iletisiyle **Gösterilecek işaretçi yok**, anahtarın geçerli tüm sonuçları gizlediğini belirtir.

Mobil harita tarayıcının klasör ve tarih panelini sunmaz. Yanıtı beş dakikaya kadar yeniden kullanabilir. Sunucu taramasından sonra tekrar açın veya önce tarayıcıda doğrulayın. Konum gösterimi fotoğrafı yeniden yazmaz. Yaklaşık işaretçileri kapatmak yalnızca geçerli görünümü değiştirir.

## Beklenen sonuç

İşlemden sonra fotoğraf, EXIF GPS veya izinli yükleme konumu varsa, etkin filtrelerden geçiyorsa ve üye için görünür/kilidi açıksa haritada görünür.

## İlgili kılavuzlar

- [Dosyaları haritada keşfedin](/files/file-map)
- [Dosyaları önizleyin](/files/preview-files)
