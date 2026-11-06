---
{
  "articleId": "hc-desktop-photo-map",
  "locale": "tr",
  "revision": 1,
  "title": "Masaüstü uygulamasında fotoğraf haritasını açın",
  "summary": "Etkin çalışma alanı haritasını açın. GPS ve yaklaşık konumları ayırın, tarama veya harita arka planı sorunlarını giderin, eşlenen dosya ve klasörleri açın.",
  "category": "desktop",
  "articleSlug": "desktop-photo-map",
  "status": "published",
  "lastReviewed": "2026-10-22",
  "verification": "2026-10-14 tarihinde apps/desktop/src/renderer/pages/MapPage.tsx, apps/desktop/src/renderer/lib/map/map-pins.ts, apps/desktop/src/renderer/lib/map/map-cluster.ts, apps/api/src/pages/api/map/pins.ts, apps/api/src/lib/location/origin.ts ve apps/desktop/tests/e2e/map.spec.ts üzerinden yerel kaynak incelemesi yapıldı. EXIF/IP kaynakları, yükleme konumu kaydı ayarı, sayı etiketleri, boş ve harita arka planı durumları, ilk sığdırma, tıklama hedefleri ve salt okunur davranış doğrulandı. Üretim davranışı yeniden denenmedi.",
  "related": [
    "hc-file-map",
    "hc-review-duplicates"
  ],
  "keywords": [
    "masaüstü fotoğraf haritası",
    "masaüstü harita yinelenen dosyalar ve medya",
    "dosya.dev yardımı",
    "masaüstü bulut depolama"
  ],
  "sourceRevision": 5,
  "sourceHash": "715f051dfa1b54aa714d79e834913c8885a67ebe5c5f3aaff3dd7ac4c0f43fa9"
}
---
Masaüstü **Harita**, etkin çalışma alanında kullanılabilir konumları gösterir. Fotoğraf GPS üstverisi kesin işaretçiler oluşturur. Çalışma alanında yükleme konumu kaydı açıksa yükleme IP’sinden yaklaşık dosya veya klasör konumları oluşturulabilir. Harita bunları varsayılan olarak gösterir.

<figure class="help-screenshot"><a href="/screenshots/desktop-photo-map-help-workflow-2026-10-14.webp"><img src="/screenshots/desktop-photo-map-help-workflow-2026-10-14.webp" alt="Kesin GPS işaretçileri, yaklaşık yükleme konumları, sayılar ve boş durumlarla çalışma alanı haritası." width="1200" height="675" loading="lazy" decoding="async" /></a><figcaption>Durum rozeti etkin çalışma alanında GPS, yaklaşık ve hâlâ taranan konum kayıtlarını ayırır. <a href="/screenshots/desktop-photo-map-help-workflow-2026-10-14.webp">Tam boy ekran görüntüsünü aç</a>.</figcaption></figure>

## Başlamadan önce

Oturum açıp istediğiniz çalışma alanını seçin. Masaüstü gezinmesinde **Harita** seçeneğini seçin. Harita erişilebilir konum kayıtlarını okur. Açmak GPS üstverisi eklemez, dosya taşımaz veya yükleme geçmişini değiştirmez.

## Adımlar

1. Durum rozetini okuyun. **Konumu belirlenen: 2**, **3 yaklaşık konum** ve **1 taranıyor…** gibi değerler bildirir.
2. Kaydedilen yükleme IP’si konumlarını dâhil etmek için **Yaklaşık konumları göster** açık kalsın. Yalnızca GPS öğeleri için kapatın. Anahtar, çalışma alanının yükleme konumu ayarının kaydetmediği yaklaşık verileri geri getiremez.
3. İlk sonuçlara görünümün otomatik ayarlanmasını bekleyin. Yakın işaretçilerin bağlamını korumak için ilk sığdırma en fazla 12 yakınlaştırma düzeyindedir.
4. Dosya işaretçisi dosya görüntüleyicisini açar. Klasör işaretçisi **Dosyalar** içinde o klasöre götürür.

<figure class="help-screenshot"><a href="/screenshots/desktop-app-overview-2026-10-13.webp"><img src="/screenshots/desktop-app-overview-2026-10-13.webp" alt="Harita hedefi ve Dosyalar dönüş yoluyla dosya.dev masaüstü çalışma alanı gezinmesi." width="1200" height="630" loading="lazy" decoding="async" /></a><figcaption>Seçilen dosya işaretçisi görüntüleyiciyi açar. Klasör işaretçisi Dosyalar içindeki konumuna döner. <a href="/screenshots/desktop-app-overview-2026-10-13.webp">Tam boy ekran görüntüsünü aç</a>.</figcaption></figure>

Kesin koordinatlar EXIF verisinden gelir. Yaklaşık koordinatlar içeriğin oluşturulduğu yeri değil, yükleme ağını gösterebilir. İşaretçiyi kişinin konumuna kanıt saymadan önce bu farkı düşünün.

## Beklenen sonuç

Seçilen çalışma alanında erişilebilir konumlu öğeler görünür. İşaretçiyi seçmek, ilgili dosya veya klasörü değiştirmeden açar.

## Sorun giderme

**“Harita arka planı şu anda kullanılamıyor. İşaretçileriniz çalışmaya devam ediyor.”** arka planın yüklenemediğini belirtir. İşaretçiler kullanılabilir.

Hiç konum yoksa **“Henüz konum etiketli fotoğraf yok”** görünür. İşleme sürüyorsa bunun yerine **“Henüz konumu olan dosya veya klasör yok”** ve **“Dosyalarınızda konum bilgisi taranıyor…”** gösterilir. Yaklaşık konumlar gizliyse **“Gösterilecek işaretçi yok”** ardından **“Belirlenen konumların tümü yaklaşık. Görmek için yukarıdaki anahtarı açın.”** gelebilir.

Yaklaşık işaretçi veya klasör yoksa çalışma alanında yükleme konumu kaydının açık olduğunu kontrol edin. Kapatılması IP kaynaklı kayıtları haritadan çıkarır. Yaklaşık konum anahtarı yalnızca API’nin döndürdüğü kayıtları filtreler.

## İlgili rehberler

- [Haritayı keşfedin](/files/file-map)
- [Yinelenen dosyaları inceleyin](/files/review-duplicates)
