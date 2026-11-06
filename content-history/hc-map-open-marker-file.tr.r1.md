---
{
  "articleId": "hc-map-open-marker-file",
  "locale": "tr",
  "revision": 1,
  "title": "Dosyayı harita işaretçisinden açın",
  "summary": "dosya.dev Harita’da fotoğraf, dosya ve klasör işaretçilerini ayırın. İstemcilerde amaçlanan öğeyi açıp kümeleri ve yaklaşık konumları ele alın.",
  "category": "files",
  "articleSlug": "map-open-marker-file",
  "status": "published",
  "lastReviewed": "2026-10-22",
  "verification": "2026-10-14 tarihinde apps/web/src/pages/map.tsx, apps/desktop/src/renderer/pages/MapPage.tsx, apps/mobile/app/map.tsx ve apps/api/src/pages/api/map/pins.ts ile yerel inceleme yapıldı. Bu revizyonda üretim işaretçisi yönlendirmesi test edilmedi.",
  "related": [
    "hc-file-map",
    "hc-preview-files"
  ],
  "keywords": [
    "harita işaretçisinden dosya açma",
    "Fotoğraf haritası akışları",
    "dosya.dev yardım",
    "bulut depolama"
  ],
  "sourceRevision": 5,
  "sourceHash": "f4d19c633fd9321ee6ec1d31376d94855b26f9dddc5e6dfd423afc99685a40a7"
}
---
Harita işaretçisi piksel tabanlı görseli, başka dosya türünü veya klasörü temsil edebilir. Özellikle yüklemelerin aynı yaklaşık koordinatta toplandığı yerde açmadan önce işaretçi biçimini ve konum kaynağını doğrulayın.

<figure class="help-screenshot"><a href="/screenshots/map-open-marker-file-help-workflow-2026-10-14.webp"><img src="/screenshots/map-open-marker-file-help-workflow-2026-10-14.webp" alt="Fotoğraf küçük resimleri, genel dosya/klasör simgeleri, yaklaşık işaretçiler ve sayılı kümeleri ayıran işaretçi açma akışı." width="1200" height="675" loading="lazy" decoding="async" /></a><figcaption>İşaretçinin küçük resmini veya simgesini öğe türüyle eşleyin. Yalnızca koordinata güvenmek yerine açılan görüntüleyici veya klasörü doğrulayın. <a href="/screenshots/map-open-marker-file-help-workflow-2026-10-14.webp">Tam boy ekran görüntüsünü aç</a>.</figcaption></figure>

## Adımlar

1. Doğru çalışma alanında **Harita** bölümünü açıp gereken klasör veya tarih filtresini uygulayın.
2. Web veya masaüstünde işaretçiyi tanıyın. Desteklenen piksel tabanlı dosyalar küçük resim, diğer dosyalar dosya simgesi, klasörler klasör simgesi gösterebilir. Yaklaşık işaretçi ayrıca yaklaşık konuma özgü görünümü taşır.
3. İşaretçide sayı varsa öğe seçmeden önce seçip kümeyi açın. Web veya masaüstünde açılamayan küme ilk örnek dosyayı açar. Görünen kapak öğesi olmayabilir.
4. Tek işaretçi seçin. Web ve masaüstü dosyayı görüntüleyicide açar veya klasörü seçili olarak **Dosyalar** sayfasına yönlendirir.
5. Mobilde sade işaretçiyi seçin. Uygulama dosyayı dosya ekranına, klasörü klasör ekranına yönlendirir.
6. Geçişten sonra adı, klasörü ve önizlemeyi doğrulayın. Amaçlanan öğe değilse görüntüleyiciyi kapatın veya Harita’ya dönün.

<figure class="help-screenshot"><a href="/screenshots/mobile-app-overview-2026-10-13.webp"><img src="/screenshots/mobile-app-overview-2026-10-13.webp" alt="iPhone veya Android’de sade harita işaretçisinden eşleşen dosya veya klasör yoluna gitmek için dosya.dev mobil başvurusu." width="1200" height="630" loading="lazy" decoding="async" /></a><figcaption>Mobil harita seçili işaretçinin kimliğini ve türünü uygulama çerçevesine iletir. Çerçeve dosya veya klasör yolunu seçer. <a href="/screenshots/mobile-app-overview-2026-10-13.webp">Tam boy ekran görüntüsünü aç</a>.</figcaption></figure>

## Beklenen sonuç

Tek dosya işaretçisi temsil ettiği tam dosyayı, klasör işaretçisi ilgili klasörü açar. İşaretçi açmak kayıtlı öğeyi taşımaz, düzenlemez, indirmez veya paylaşmaz.

Yalnızca geçerli üyelik için dönen öğeler işaretçi olabilir. Silinmiş, gizli ve tam kilitli dosyalar dışlanır. Klasörle sınırlı üye yalnızca atanmış alt ağaçtaki koordinatları görür.

## Sorunları giderin

- **Küçük resimle açılan dosya farklı.** Muhtemelen tek işaretçi yerine açılamayan kümeyi seçtiniz. Web ve masaüstü kapak için en fazla altı örnek öğeden birini kullanır ve ilk örnek dosyayı açar.
- **Web veya masaüstünde yalnızca klasörlü kümeyi seçmek işlem yapmıyor.** Klasör işaretçileri ayrılana kadar yakınlaştırın veya filtreleri değiştirin. Sonra tek klasör simgesini seçin.
- **Dosyanın işaretçisi yok.** EXIF GPS veya yükleme konumu bulunduğunu kontrol edin. Bekleyen taramayı bekleyip gizli, silinmiş veya kilitli olmadığını doğrulayın.
- **Konum yanlış görünüyor.** Yaklaşık işaretçi yükleme ağını anlatır. Kaba bağlam sayın, açtıktan sonra dosya ayrıntılarını doğrulayın.

## İlgili kılavuzlar

- [Dosyaları haritada keşfedin](/files/file-map)
- [Dosyaları önizleyin](/files/preview-files)
