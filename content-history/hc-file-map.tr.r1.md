---
{
  "articleId": "hc-file-map",
  "locale": "tr",
  "revision": 1,
  "title": "Dosyaları haritada keşfedin",
  "summary": "dosya.dev Harita’da EXIF veya yükleme konumuyla dosya ve klasör bulun. Tarih ve klasör filtrelerini kullanıp gizlilik ve erişim kurallarını öğrenin.",
  "category": "files",
  "articleSlug": "file-map",
  "status": "published",
  "lastReviewed": "2026-10-22",
  "verification": "2026-10-14 tarihinde apps/api/src/pages/api/map/pins.ts, apps/api/src/lib/location/origin.ts, apps/web/src/pages/map.tsx ve apps/web/src/components/map-filter-panel.tsx üzerinden yerel doğrulama yapıldı. Üretim Harita’sı bağımsız sorgulanmadı. 2026-10-23 tarihinde apps/api/src/lib/location/origin.ts ve apps/api/src/lib/location/exif.ts ile dar kaynak kontrolü yapıldı. Koordinat doğrulaması Null Island (0,0) çiftini dışlar. Geçerli her sıfır enlem veya boylamı dışlamaz. İlk tam inceleme tarihi korundu. Üretim Harita’sı sorgulanmadı.",
  "related": [
    "hc-search-files",
    "hc-preview-files"
  ],
  "keywords": [
    "dosya haritası",
    "konum etiketli fotoğraflar",
    "konum üstverisi",
    "bulut depolama",
    "dosya yönetimi"
  ],
  "sourceRevision": 7,
  "sourceHash": "2c4e75f99da34f2c859372639f23daa01b33f9a9b3ecf89d28f1110b43da6539"
}
---
Harita, geçerli çalışma alanı ve atanmış klasör kapsamı için dönen konumlu dosya ve klasör işaretçilerini çizer. Dosya, görsel üstverisinden kesin GPS veya yaklaşık yükleme konumu kullanabilir. Klasör koordinatları her zaman yükleme konumudur.

<figure class="help-screenshot"><a class="workflow-map-link" href="/screenshots/file-map-workflow-map-2026-10-14.webp" data-light-href="/screenshots/file-map-workflow-map-2026-10-14.webp" data-dark-href="/screenshots/file-map-workflow-map-2026-10-14-dark.webp"><picture class="workflow-map"><source data-theme-source="dark" media="not all" srcset="/screenshots/file-map-workflow-map-2026-10-14-dark.webp" type="image/webp" /><img src="/screenshots/file-map-workflow-map-2026-10-14.webp" alt="EXIF GPS işaretçileri, yaklaşık yükleme konumları, bekleyen taramalar, klasör ve tarih filtrelerini ayıran dosya.dev Harita akışı." width="1200" height="675" loading="lazy" decoding="async" /></picture></a><figcaption>Haritalanmış öğeyi açmadan sayaç ve filtrelerle kesin EXIF konumlarını yaklaşık yükleme konumlarından ayırın. <a class="workflow-map-full" href="/screenshots/file-map-workflow-map-2026-10-14.webp" data-light-href="/screenshots/file-map-workflow-map-2026-10-14.webp" data-dark-href="/screenshots/file-map-workflow-map-2026-10-14-dark.webp">Tam boy ekran görüntüsünü aç</a>.</figcaption></figure>

## Konum verisini kullanmadan önce

dosya.dev yükleme konumunu istekle sağlanan ağ konumundan alır. Yaklaşıktır. Dosyanın oluşturulduğu yer yerine VPN çıkışını, ofis ağ geçidini veya mobil ağı gösterebilir. Sonraki tarama EXIF GPS bulursa dosyanın yükleme konumunun yerini kesin koordinat alır. Klasörde EXIF yoktur. Yaklaşık konumunu korur.

Çalışma alanında yükleme konumu kaydını kapatmak IP’den türeyen dosya ve klasör işaretçilerini Harita’dan kaldırır. EXIF işaretçileri yine görünebilir. Eksik, aralık dışı koordinatlar ve `(0, 0)` çifti kaydedilmez. Ekvator veya başlangıç meridyenindeki geçerli nokta sırf bir koordinatı sıfır diye reddedilmez. Konumlar hassas seyahat veya iş düzenini açığa çıkarabilir. Haritanın gösterdiğini paylaşmadan kaynak etiketini doğrulayın.

## Adımlar

1. Amaçlanan çalışma alanında **Harita** bölümünü açın. Rolünüz dosya sayfasına erişebilmelidir. Yoksa API `You don't have access to the files page` döndürür.
2. Durum değerlerini okuyun. `located` EXIF GPS işaretçilerini, `approximate` yükleme konumu işaretçilerini sayar. `scanning…` konum çıkarımı bekleyen dosyaları bildirir.
3. Web veya masaüstünde **Yaklaşık konumları göster** seçeneğini yalnızca kaba yükleme konumları yararlıysa seçin. Yaklaşık işaretçiler varsayılan olarak görünür. Anahtar görünür kalıp kalmayacaklarını kontrol eder.
4. Klasör seçmek için webde **Tüm klasörler**, masaüstünde **Tüm klasörler** kullanın. Seçim o klasörü ve tüm altlarını kapsar. Klasörle sınırlı üye harita filtresini atanan alt ağacın dışına taşıyamaz.
5. Gerekirse **Başlangıç** veya **Bitiş** tarihi girin. Web seçili günü UTC sınırı, masaüstü yerel gün sınırı sayar. Dosyalarda varsa çekim, yoksa yükleme zamanı kullanılır. Klasörlerde oluşturulma zamanı kullanılır.
6. İlgili alana kaydırın veya yakınlaştırın. İşaretçi ya da küme seçip devam etmeden dosya veya klasör adını doğrulayın.

<figure class="help-screenshot"><a href="/screenshots/preview-supported-image-2026-10-12.webp"><img src="/screenshots/preview-supported-image-2026-10-12.webp" alt="Harita işaretçisinden açılan öğenin kimlik ve ayrıntılarını kontrol etmek için dosya.dev görüntüleyici başvurusu." width="1440" height="1000" loading="lazy" decoding="async" /></a><figcaption>Harita dosyasını açınca görüntüleyici ayrıntılarını seçtiğiniz işaretçiyle karşılaştırın. Yakın konumları karıştırmayın. <a href="/screenshots/preview-supported-image-2026-10-12.webp">Tam boy ekran görüntüsünü aç</a>.</figcaption></figure>

## Beklenen sonuç

Harita koordinatları geçerli çalışma alanı ve atanmış klasör alt ağacıyla sınırlar. Dosya işaretçileri silinmiş, gizli ve kilitli dosyaları dışlar. Klasör işaretçileri silinmiş klasörleri dışlar, aynı alt ağaç ve tarih filtrelerine uyar. Klasör işaretçisi sorgusu dosyanın gizli/kilitli olma koşullarını uygulamaz. Piksel tabanlı görseller küçük resim kullanabilir. Diğer dosya ve klasörler simge kullanır. Dosya işaretçisi görüntüleyiciyi, klasör işaretçisi Dosyalar’da o klasörü açar.

Harita istekleri `Cache-Control: no-store` ile döner. Mobil uygulama alınmış işaretçi sorgusunu beş dakika güncel tutar. Mobil uygulama, web ve masaüstündeki filtre paneli olmadan sade işaretçiler gösterir.

## Sorunları giderin

- **`No geotagged photos yet` veya `No files or folders with a location yet` görünüyor.** Dosyada EXIF GPS bulunduğunu, yükleme konumu kaydının açık olduğunu ve taramanın hâlâ bekleyip beklemediğini kontrol edin.
- **`All located items are approximate - enable the toggle above to see them.` görünüyor.** **Yaklaşık konumları göster** seçeneğini açın veya EXIF GPS’li görsel yükleyin.
- **Filtrelemeden sonra `No pins to show` görünüyor.** Daha geniş klasör seçin, tarih sınırını kaldırın veya **Temizle** kullanın. Harita’daki **Temizle**, klasörü, **Başlangıç** ve **Bitiş** alanlarını sıfırlar. Yaklaşık konum anahtarını değiştirmez.
- **Mobilde `Couldn't load your map.` yazıyor.** Etkin çalışma alanını ve ağı doğrulayıp **Tekrar** seçin.

## İlgili kılavuzlar

- [Dosya arayın](/files/search-files)
- [Dosyaları önizleyin](/files/preview-files)
