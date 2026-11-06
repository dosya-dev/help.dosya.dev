---
{
  "articleId": "hc-mobile-preview-ebook",
  "locale": "tr",
  "revision": 1,
  "title": "dosya.dev mobil uygulamasında e-kitap okuyun",
  "summary": "Mobilde desteklenen kitapları okuyup kayıtlı yerden sürdürün. İçindekiler, arama, tema ve yer imlerini kullanın; indirme ve görüntüleme hatalarını giderin.",
  "category": "files",
  "articleSlug": "mobile-preview-ebook",
  "status": "published",
  "lastReviewed": "2026-10-22",
  "verification": "2026-10-14 tarihinde apps/mobile/src/files/format.ts, apps/mobile/app/file/[id]/read.tsx, apps/mobile/src/reader/BookReader.tsx, apps/mobile/src/reader/ReaderMenu.tsx, apps/mobile/src/reader/TocSheet.tsx, apps/mobile/src/reader/SearchSheet.tsx, apps/mobile/src/reader/ThemesSheet.tsx, apps/mobile/src/reader/readerPrefs.ts, apps/mobile/src/reader/reader-page/main.js, apps/mobile/src/reader/bookCache.ts yerel kaynakları incelendi. Üretim davranışı test edilmedi; bu revizyon yayımlanmayı bekliyor.",
  "related": [
    "hc-mobile-browse",
    "hc-mobile-download-file"
  ],
  "keywords": [
    "mobil e-kitap önizleme",
    "mobil belge önizlemeleri",
    "dosya.dev yardım",
    "bulut depolama"
  ],
  "sourceRevision": 5,
  "sourceHash": "9be71b3dcb8bb08fecffce07c696ee94195055af4f4939725a21e998730841ab"
}
---
Mobil okuyucu EPUB, MOBI, AZW, AZW3, CBZ ve FB2 destekler. Birlikte gelen okuyucu RAR kapsayıcısını açamadığından CBR desteklenmez.

<figure class="help-screenshot"><a class="workflow-map-link" href="/screenshots/mobile-preview-ebook-help-workflow-2026-10-14.webp" data-light-href="/screenshots/mobile-preview-ebook-help-workflow-2026-10-14.webp" data-dark-href="/screenshots/mobile-preview-ebook-help-workflow-2026-10-14-dark.webp"><picture class="workflow-map"><source data-theme-source="dark" media="not all" srcset="/screenshots/mobile-preview-ebook-help-workflow-2026-10-14-dark.webp" type="image/webp" /><img src="/screenshots/mobile-preview-ebook-help-workflow-2026-10-14.webp" alt="Kapak ve Oku/Okumaya devam et, indirme hazırlığı, sayfa gezinmesi, okuyucu menüsü ve kayıtlı ilerleme doğrulamasını gösteren mobil e-kitap akışı." width="1200" height="675" loading="lazy" decoding="async" /></picture></a><figcaption>Desteklenen kitabı açıp **Oku** veya **Okumaya devam et** seçin. Hazırlığı bekleyin, sayfalarda gezinip okuyucu araçlarını kullanın ve ilerlemeyi doğrulayın. <a class="workflow-map-full" href="/screenshots/mobile-preview-ebook-help-workflow-2026-10-14.webp" data-light-href="/screenshots/mobile-preview-ebook-help-workflow-2026-10-14.webp" data-dark-href="/screenshots/mobile-preview-ebook-help-workflow-2026-10-14-dark.webp">Tam boy ekran görüntüsünü aç</a>.</figcaption></figure>

Dosya görüntüleyicisi oluşturulan kapağı ve **Oku** düğmesini gösterir. İlerleme kaydedilince yuvarlanmış yüzde görünür; düğme **Okumaya devam et** olur.

## Adımlar

1. Desteklenen kitabı açıp adını, biçimini, boyutunu ve kilit işaretini doğrulayın.
2. **Oku** veya **Okumaya devam et** düğmesine basıp indirme ve hazırlığı bekleyin.
3. Kontroller gizliyken sayfanın orta bölgesinin en soldaki veya sağdaki dörtte birlik kısmına dokunarak çevirin. Ortaya dokunmak kontrolleri gösterir.
4. Menüden **İçindekiler**, **Ara**, **Tema ve yazı ayarları**, **Paylaş** ve **Yer imi** seçeneklerini kullanın.
5. İçindekiler veya arama sonucuyla atlayıp yeni konum ve yüzde kaydedilecek kadar okuyun.
6. Kapatıp açın; kayıtlı yerden sürdüğünü ve beklenen yer imi/ilerlemeyi doğrulayın.

### Okuyucu özellikleri

Kitap biçimlerinde arama en az iki karakterden sonra başlar; PDF ve düz metin modlarında sunulmaz. İçindekiler, kitabın içindekilerini ve kayıtlı yer imlerini içerir. Tema ve yazı boyutu kitaplar arasında korunur. Küçük/büyük **A** kontrolleri %70–%200 aralığında 10 puanlık adımlarla ilerler; sınırlarda durur. Tam kitap araması en fazla 100 konum getirir. Aranan bölüm listede yoksa sorguyu daraltın.

Dış bağlantılar yalnız URL güvenli sayılıyorsa sistem tarayıcısına gönderilir. Paylaş, önbellekteki yerel dosyayı sistem paylaşım paneline iletir.

### İndirme, önbellek ve hatalar

Kısıtsız kitaplar ortak, boyutu sınırlı bayt önbelleğini kullanır; aynı sürüm yeniden indirilmeden açılabilir. Salt görüntüleme kitapları da okunur ama okuyucu kapanınca geçici yerel dosya temizlenir. Açma belirteci olmayan tam kilitli kitap dosya ayrıntılarına döner.

Ağ indirme hatasında ileti ve **Tekrar** görünür. WebView görüntüleme işlemi sonlanırsa veya ayrıştırıcı dosyayı reddederse **Bu kitap açılamadı.** katmanı **Yeniden dene**, **Kitabı kapat** ve **Dosya ayrıntıları** sunar.

## Beklenen sonuç

Kitap kayıtlı yerinden açılır; gezinme ve araçlar çalışır. Yer imleri ve ilerleme kapatınca korunur. Kısıtlı dosyalar kilit ve geçici önbellek kurallarına uyar.

## İlgili kılavuzlar

- [Mobilde dosyalara göz atın](/files/mobile-browse-files)
- [Mobilde indirin](/files/mobile-download-file)
