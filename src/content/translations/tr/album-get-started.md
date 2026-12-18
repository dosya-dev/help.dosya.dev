---
{
  "articleId": "hc-album-get-started",
  "locale": "tr",
  "revision": 1,
  "title": "Albüm’de fotoğraf ve videolarınıza göz atın",
  "summary": "Albüm’ü açın, çalışma alanındaki tüm fotoğraf ve videoları aya ve güne göre görün, zaman çizelgesini filtreleyin ve seçtiğiniz fotoğrafları bir albüme ekleyin.",
  "category": "files",
  "articleSlug": "album-photos",
  "status": "published",
  "lastReviewed": "2026-12-18",
  "verification": "2026-12-18 tarihinde apps/web/src/pages/album/{layout,onboarding,albums,album-detail,photos,archive,people,places,place-trip,search-place,memories-settings}.tsx, apps/web/src/components/album/*, apps/web/src/components/files-sidebar.tsx, apps/web/src/lib/live-photos.ts, apps/web/src/i18n/messages/en.json, apps/api/src/lib/album/{gate,home-folder,search}.ts, apps/api/src/lib/album/memories/{build,curate}.ts, apps/api/src/lib/album/links/limits.ts, apps/api/src/lib/library/kinds.ts, apps/api/src/pages/api/albums/*, apps/api/src/pages/api/photos/archive.ts, apps/mobile/app/album/* ve apps/desktop/src/renderer/pages/album/AlbumLayout.tsx kaynak dosyalarıyla yerelde karşılaştırılarak incelendi. Çok büyük çalışma alanlarında zaman çizelgesinin yüklenme hızı ve telefon genişliğindeki web düzeni sınanmadı.",
  "related": [
    "hc-album-create",
    "hc-album-search",
    "hc-album-archive",
    "hc-live-photos",
    "hc-google-takeout-import"
  ],
  "keywords": [
    "Albüm",
    "fotoğraf zaman çizelgesi",
    "tüm fotoğraflarımı görme",
    "fotoğrafları tarihe göre görme",
    "Fotoğraflar sekmesi",
    "ekran görüntüsü filtresi",
    "video filtresi",
    "fotoğraf galerisi"
  ],
  "sourceRevision": 1,
  "sourceHash": "788b56b1aed2e86c3cd04a55110ac2762c89a158f954dd9a0e073609a8453c0f"
}
---
Albüm, bir çalışma alanındaki tüm fotoğraf ve videoları tarihe, kişiye ve yere göre tek yerde gösterir. Dosyalar’da zaten tuttuğunuz dosyaları okur. Klasörleriniz olduğu gibi kalır ve hiçbir şey kopyalanmaz.

<figure class="help-screenshot"><a class="workflow-map-link" href="/screenshots/album-photos-help-workflow-2026-12-18.webp" data-light-href="/screenshots/album-photos-help-workflow-2026-12-18.webp" data-dark-href="/screenshots/album-photos-help-workflow-2026-12-18-dark.webp"><picture class="workflow-map"><source data-theme-source="dark" media="not all" srcset="/screenshots/album-photos-help-workflow-2026-12-18-dark.webp" type="image/webp" /><img src="/screenshots/album-photos-help-workflow-2026-12-18.webp" alt="Dört panel: Dosyalar kenar çubuğundan Albüm’ü açma, Fotoğraflar’a geçme, zaman çizelgesini filtreleme ve seçimi bir albüme ekleme." width="1200" height="675" loading="lazy" decoding="async" /></picture></a><figcaption>Albüm, klasörlerinizde zaten bulunan fotoğrafları okur. Hiçbir şey taşınmaz veya kopyalanmaz. <a class="workflow-map-full" href="/screenshots/album-photos-help-workflow-2026-12-18.webp" data-light-href="/screenshots/album-photos-help-workflow-2026-12-18.webp" data-dark-href="/screenshots/album-photos-help-workflow-2026-12-18-dark.webp">Ekran görüntüsünü tam boyutta açın</a>.</figcaption></figure>

## Başlamadan önce

- Albüm, uçtan uca şifreli olmayan her çalışma alanında bulunur. **Albüm bu çalışma alanında kullanılamıyor.** mesajını görüyorsanız çalışma alanında bu özellik kapalıdır. Destek ekibine yazın, sizin için kontrol edelim.
- Çalışma alanı rolünüzde **Albüme erişim** izni olmalıdır. Sahip, Yönetici, Üye ve Görüntüleyen rollerinde bu izin varsayılan olarak açıktır. [Yerleşik ve özel çalışma alanı rollerini seçin](/workspaces/roles) rehberine bakın.
- Dosyalar’da açabildiğiniz fotoğrafları görürsünüz. Klasör kısıtlamaları, kilitli klasörler ve gizli öğeler burada da geçerlidir. Bu yüzden iki üye farklı bir zaman çizelgesi görebilir.

## Albüm nerede

- **Web ve masaüstü uygulaması:** Dosyalar kenar çubuğunda **Albüm** seçin. Görseller ve Personas’ın altında yer alır. Sekmeler Albümler, Fotoğraflar, Kişiler, Yerler ve Arşiv’dir.
- **Telefon uygulaması:** Dosyalar menüsünü açıp **Albüm** öğesine dokunun. Telefonda ilk sekme Fotoğraflar’dır.

Albüm’ü tarayıcıda ilk kez açtığınızda bir karşılama ekranında **Fotoğraflarınıza bir yuva** yazar ve bulduğumuz fotoğrafların sayısı gösterilir. Zaman çizelgesine gitmek için **Fotoğraflarımı göster** seçin. Aynı ekrandan fotoğraf yükleyebilir, fotoğraf yedeklemesi için telefon uygulamasını edinebilir veya Google Fotoğraflar’dan taşımayı başlatabilirsiniz.

## Fotoğraflar’da neler görünür

Fotoğraflar, fotoğraf ve videoları en yeniden eskiye doğru sıralar, önce aya sonra güne göre gruplar. Geniş ekranda sağdaki yıl ve ay kaydırıcısıyla zamanda hızlıca ilerleyebilirsiniz.

- **Fotoğraflar:** JPG, PNG, HEIC, HEIF, WebP, AVIF, GIF, SVG, BMP ve TIFF.
- **Videolar:** MP4, MOV, M4V, WebM, MKV, AVI, 3GP, MPG ve WMV.
- DNG veya CR2 gibi RAW kamera dosyaları zaman çizelgesinde görünmez. Dosyalar’da kalırlar.
- Bir Live Photo’nun durağan görüntüsü ile kısa videosu aynı adı taşıyor ve aynı klasörde duruyorsa tek kutucuk olarak görünür. [Live Photo ve eşlenmiş medyayla çalışın](/files/live-photos) rehberine bakın.

Zaman çizelgesini daraltmak için üstteki seçicileri kullanın: **Tümü**, **Favoriler**, **Videolar**, **Live** ve **Ekran görüntüleri**. Ekran görüntüleri, adı “screenshot” veya “screen shot” ile başlayan PNG dosyalarıdır.

## Adımlar

1. Dosyalar kenar çubuğunda **Albüm** seçin, ardından **Fotoğraflar** sekmesini açın.
2. Zaman çizelgesini kaydırın veya doğru güne ulaşmak için yıl ve ay kaydırıcısını kullanın.
3. Yalnızca bazı öğeleri görmek istiyorsanız **Videolar** veya **Favoriler** gibi bir seçici belirleyin.
4. Bir veya daha fazla fotoğraf seçin. Alttaki çubuk kaç öğe seçildiğini gösterir.
5. **Albüme ekle** seçin, ardından bir albüm belirleyin ya da **Yeni albüm** altına bir ad yazıp **Oluştur** seçin.
6. Albümün adını veren bildirimi kontrol edin, ardından fotoğrafların orada olduğunu doğrulamak için o albümü açın.

Aynı çubukta **Arşivle**, **Favorilere ekle** ve **Temizle** seçenekleri de bulunur. Bir fotoğrafa sağ tıkladığınızda Dosyalar’ın alışılmış menüsüne ek olarak **Albüme ekle** ve **Arşivle** çıkar.

## Beklenen sonuç

Zaman çizelgesi, arşivlediğiniz öğeler dışında Dosyalar’da açabildiğiniz her şeyle eşleşir. Bir albüme eklediğiniz fotoğraflar asıl klasörlerinde kalır. Albüm yalnızca onları gösterir.

## İlgili rehberler

- [Albüm oluşturup yönetin](/files/album-create)
- [Fotoğraflarınızı kişiye, yere veya tarihe göre arayın](/files/album-search)
- [Zaman çizelgenizi düzenlemek için fotoğrafları arşivleyin](/files/album-archive)
- [Google Takeout ile fotoğraf ve dosya içe aktarın](/integrations/google-takeout-import)
