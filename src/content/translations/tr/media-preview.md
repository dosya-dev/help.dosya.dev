---
{
  "articleId": "hc-media-preview",
  "locale": "tr",
  "revision": 1,
  "title": "Görsel, ses ve video önizleme kontrollerini kullanın",
  "summary": "dosya.dev’de görsel, ses ve video önizleyin. Her biçimin gerçek kontrollerini kullanın. Tarayıcı sınırlarını öğrenip asıl dosyaları değiştirmeden sorunları giderin.",
  "category": "files",
  "articleSlug": "media-preview-controls",
  "status": "published",
  "lastReviewed": "2026-10-22",
  "verification": "apps/web/src/components/file-viewer.tsx, apps/web/src/components/file-preview-image.tsx, apps/web/src/lib/helpers.ts ve apps/mobile/src/viewer/useFilePreview.ts üzerinden yerel doğrulama yapıldı. Üretimde önizleme sunumu test edilmedi, işlem yapılmadı. 2026-10-23 tarihli dar kaynak kontrolü apps/web/src/components/file-viewer.tsx, apps/web/src/components/video/video-player.tsx, packages/video-player/src/controls.ts ve packages/video-player/src/player.ts: güncel web videosu tarayıcının kendi arayüzü yerine dosya.dev kontrollerini, on saniyelik atlamaları, oynatma hızını ve zaman çizelgesi yorum işaretlerini kullanır. Görüntüleyici başlığının indirmesi hâlâ güncel sürümü hedefler. Geçmiş indirmeler sürüm satırı bağlantılarını kullanır. İlk tam inceleme tarihi korundu. Üretimde medya işlemi yapılmadı.",
  "related": [
    "hc-preview-files",
    "hc-download-files"
  ],
  "keywords": [
    "görsel önizleme",
    "video önizleme",
    "ses önizleme",
    "bulut depolama",
    "dosya yönetimi"
  ],
  "sourceRevision": 7,
  "sourceHash": "a5a470505b6a9468ad51ad1e05384eebca51f22220f7d06c064b28e4ec0e6545"
}
---
dosya.dev kayıtlı medyayı baytlarını değiştirmeden önizler. Önizleme asıl dosyayı veya üretilmiş küçük resmi okuyabilir. Oynatma, yakınlaştırma, konum seçme ve panel değiştirme yeni dosya sürümü oluşturmaz.

<figure class="help-screenshot"><a class="workflow-map-link" href="/screenshots/media-preview-controls-workflow-map-2026-10-14.webp" data-light-href="/screenshots/media-preview-controls-workflow-map-2026-10-14.webp" data-dark-href="/screenshots/media-preview-controls-workflow-map-2026-10-14-dark.webp"><picture class="workflow-map"><source data-theme-source="dark" media="not all" srcset="/screenshots/media-preview-controls-workflow-map-2026-10-14-dark.webp" type="image/webp" /><img src="/screenshots/media-preview-controls-workflow-map-2026-10-14.webp" alt="Görsel yakınlaştırma, tarayıcıda video oynatma, ses kontrolleri ve asıl dosyayı indirme seçeneğini gösteren dosya.dev medya akışı." width="1200" height="675" loading="lazy" decoding="async" /></picture></a><figcaption>Geçerli medya türünün kontrollerini seçin. Tarayıcı kayıtlı biçimi çözümleyemiyorsa İndir kullanın. <a class="workflow-map-full" href="/screenshots/media-preview-controls-workflow-map-2026-10-14.webp" data-light-href="/screenshots/media-preview-controls-workflow-map-2026-10-14.webp" data-dark-href="/screenshots/media-preview-controls-workflow-map-2026-10-14-dark.webp">Tam boy ekran görüntüsünü aç</a>.</figcaption></figure>

## Başlamadan önce

- Medyanın bulunduğu çalışma alanında **Dosyalar** bölümünü açın. Klasör kapsamı, gizli öğe kuralları ve **tam kilit** parolası baytlara erişimi kontrol etmeye devam eder.
- Adı, uzantıyı, görünen boyutu ve sürümü doğrulayın. Görüntüleyici **Sürümler** üzerinden eski sürümü açabilir. Her zaman en yeni baytları gösterdiğini varsaymayın.
- Tarayıcı oynatması hem kapsayıcıya hem kodeğe bağlıdır. dosya.dev PNG, JPEG, GIF, WebP, AVIF, BMP, SVG, ICO, HEIC ve HEIF dâhil görselleri tanır. Video veya sesi tanıması her tarayıcının çözümleyebileceğini garanti etmez.

## Adımlar

1. **Dosyalar** içinde medya seçip tam ekran görüntüleyiciyi açın. Yüklenmiş dosyalarda ilerlemek için **Önceki dosya**, **Sonraki dosya** veya sol/sağ ok tuşlarını kullanın.
2. Görselde **Uzaklaştır**, **Yakınlaştır** ve **Ekrana sığdır** kullanın. Masaüstü web yakınlaştırması %25–%300 arasında 25 puanlık adımlarla değişir. **Ekrana sığdır** %100’e döndürür. Dar ekranlarda bu başlık kontrolleri gizlidir.
3. Videoda dosya.dev’in oynat/duraklat, zaman çizelgesi, ses düzeyi, oynatma hızı ve tam ekran kontrollerini kullanın. On saniye geri/ileri atlama da vardır. Tarayıcı ilkesi izin verirse oynatma otomatik başlar.
4. Seste **Oynat** veya **Duraklat**, konum seçme, 15 saniye geri/ileri, ses düzeyi ve oynatma hızı kullanın. 80 MiB üstünde dalga biçimi analizi atlanır. Basit konum kaydırıcısı kalır.
5. Tür, bölge, yükleyen ve boyutu doğrulamak için **Ayrıntılar** bölümünü açın. Güncel sürümün yerel kopyası için başlıktaki **İndir** kullanın. Eski önizlemeyi seçmek o bağlantıyı değiştirmez. Geçmiş baytlar için Dosyalar ayrıntı panelindeki sürüm satırı indirme simgesini kullanın.

<figure class="help-screenshot"><a href="/screenshots/preview-supported-image-2026-10-12.webp"><img src="/screenshots/preview-supported-image-2026-10-12.webp" alt="Görseli Ayrıntılar panelinin yanında ortalanmış, dosya.dev’de açık desteklenen PNG." width="1440" height="1000" loading="lazy" decoding="async" /></a><figcaption>Görsel alanında ad ve üstveri görünür kalır. Yakınlaştırma yalnızca ekrandaki gösterimi değiştirir. <a href="/screenshots/preview-supported-image-2026-10-12.webp">Tam boy ekran görüntüsünü aç</a>.</figcaption></figure>

## Çözümleme hataları ve gizlilik

Video çözümlenemezse dosya.dev **Bu tarayıcı bu videoyu çözümleyemiyor. İndirip tüm biçimleri çözümleyen VLC gibi bir oynatıcıda açın.** der. Seste **Bu tarayıcı bu ses biçimini çözümleyemiyor. Dosyayı indirip başka bir uygulamada oynatın.** kullanılır. HEIC küçük resmi yüklenemezse asıl dosyayı değiştirmek yerine dosya simgesi gösterilir.

Önizleme istekleri açık oturumu kullanır. İndirme, dosya.dev depolama kontrollerinin dışında yerel kopya oluşturur. Sonraki bulut silme, geçersiz kılma veya değiştirme o kopyayı geri alamaz. **Düzenle** ayrı veri değişikliğidir ve yeni sürüm yükleyebilir. Amaç yalnızca incelemeyse açmayın.

## Beklenen sonuç

Desteklenen görüntüleyici yakınlaştırma, konum seçme veya oynatmaya yanıt verirken dosya değişmez. Desteklenmeyen çözümlemede süresiz boş alan yerine açık indirme yolu sunulur.

## İlgili kılavuzlar

- [Dosyaları önizleyin](/files/preview-files)
- [Dosyaları indirin](/uploading/download-files)
