---
{
  "articleId": "hc-mobile-photo-map",
  "locale": "tr",
  "revision": 1,
  "title": "Mobil haritada konum etiketli fotoğrafları keşfedin",
  "summary": "Mobil haritanın çalışma alanı işaretçilerini ve kümelerini kullanın. Beş dakikalık veri önbelleğini öğrenin. Konumdan doğru dosya veya klasörü açın.",
  "category": "files",
  "articleSlug": "mobile-photo-map",
  "status": "published",
  "lastReviewed": "2026-10-23",
  "verification": "2026-10-14 tarihinde apps/mobile/app/map.tsx, apps/mobile/src/map/api.ts, apps/mobile/src/map/map-page/main.js, apps/mobile/src/map/mapHtml.generated.ts üzerinden yerel kaynak incelemesi yapıldı. Üretim davranışı denenmedi. Bu revizyon yayımlanmayı bekliyor.",
  "related": [
    "hc-mobile-browse",
    "hc-review-duplicates"
  ],
  "keywords": [
    "mobil fotoğraf haritası",
    "mobil dosya araçları",
    "dosya.dev yardımı",
    "bulut depolama"
  ],
  "sourceRevision": 5,
  "sourceHash": "f36fd3ad8acff0c2c94f5658dd4770913f8b5a1349e71fcb5959f6ca1e92b823"
}
---
Mobil **Harita**, koordinatlı çalışma alanı dosya/klasörlerini çizer. Yerel harita sayfasına yalnızca kimlik, boylam, enlem ve tür gönderir. İşaretçiler ad veya küçük fotoğraf içermez.

<figure class="help-screenshot"><a class="workflow-map-link" href="/screenshots/mobile-photo-map-help-workflow-2026-10-14.webp" data-light-href="/screenshots/mobile-photo-map-help-workflow-2026-10-14.webp" data-dark-href="/screenshots/mobile-photo-map-help-workflow-2026-10-14-dark.webp"><picture class="workflow-map"><source data-theme-source="dark" media="not all" srcset="/screenshots/mobile-photo-map-help-workflow-2026-10-14-dark.webp" type="image/webp" /><img src="/screenshots/mobile-photo-map-help-workflow-2026-10-14.webp" alt="Alan seçimi, kümeyi genişletme veya türüne göre ilk alt öğeye yönlendirme, tek işaretçi açma ve dosya/klasör doğrulamasıyla fotoğraf haritası." width="1200" height="675" loading="lazy" decoding="async" /></picture></a><figcaption>Haritada alanı doğrulayın. Kümeyi genişletin veya ilk dönen alt öğeyi açın. Kayıtlı işaretçi türüne göre dosya/klasör hedefini doğrulayın. <a class="workflow-map-full" href="/screenshots/mobile-photo-map-help-workflow-2026-10-14.webp" data-light-href="/screenshots/mobile-photo-map-help-workflow-2026-10-14.webp" data-dark-href="/screenshots/mobile-photo-map-help-workflow-2026-10-14-dark.webp">Tam boy ekran görüntüsünü aç</a>.</figcaption></figure>

İşaretçi sorgusu, önbelleği 5 dakika güncel sayar. Bu, yeniden kullanım uygunluğudur; zamanlı yenileme aralığı değildir. Harita alan başına işaretçileri bir kez çerçeveler. Sonraki veri alımında elle kaydırma/yakınlaştırmayı korur.

## Adımlar

1. Etkin alanı doğrulayıp **Ayarlar** → **Harita** ekranını açın.
2. Harita/işaretçi sorgusunu bekleyin. Nokta varsa **_N_ konumlu** rozetini okuyun.
3. Hedefe kaydırıp yakınlaştırın. Alt harita etiketsiz/yok olsa da kümeye dokunarak haritayı yakınlaştırın.
4. Küme üst sınırdan fazla genişleyemiyorsa dokunmak ilk dönen alt öğeyi açar. Dosya veya klasör olabilir.
5. Tek işaretçiye dokunun. Kayıtlı tür dosya/klasör yolunu belirler.
6. İşlemden önce dosyada ad, önizleme ve ayrıntıyı; klasörde başlığı ve içeriği doğrulayın.

### Küme davranışı

MapLibre yakın koordinatları 60 piksel yarıçapla kümeler. Yüksek yakınlaştırmada aynı koordinatlar ayrılamaz. Dokunmak ilk küme alt öğesini açıp kayıtlı türüne göre yönlendirir. Hedef görüntüleyici veya klasör olabilir. Diğerleri için haritaya dönün veya dosya listesini kullanın.

Ekran, sunucunun GPS/yaklaşık/bekleyen dökümünü değil çizilen işaretçi sayısını gösterir. **Henüz konum etiketli fotoğraf yok**, başarılı sorguda işaretçi yok demektir. **Haritanız yüklenemedi.**, alan veya ağ isteği hatasıdır; **Tekrar** seçeneği sunulur.

### Eksik alt harita veya yeni yüklemeler

dosya.dev alt haritayı ayrı yoklar. Karolar yoksa düz açık/koyu zemin çizer, koordinatları yine gösterir. Yeni yükleme veya konum taraması beş dakikalık sayaç başlatmaz. Sorgu eskidiğinde Harita ekranının sonraki açılışı yeniden alabilir. İstek hatasından sonra **Tekrar** sorguyu hemen yeniden çağırır.

## Beklenen sonuç

Harita etkin alanın konumlu öğelerini gösterir. Normal kümeleri genişletir. İşaretçi doğru dosya/klasöre yönlendirir. Etiket, küçük görsel veya karo eksikliği işaretçiyle gezinmeyi engellemez.

## İlgili rehberler

- [Mobilde dosyalara göz atma](/files/mobile-browse-files)
- [Yinelenen dosyaları inceleme](/files/review-duplicates)
